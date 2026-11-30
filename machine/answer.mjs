/*
 * Answers one question with the search engine from my portfolio, then redraws the dial.
 * Runs in GitHub Actions. The question is untrusted: it is searched, never shown, stored or run.
 * The only things kept are which fact answered it and the date.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { dial } from './dial.mjs';

const SITE = 'https://portfolio-orpin-rho-13.vercel.app/';
const DAILY = 100;
const engineDir = resolve(process.env.ENGINE_DIR ?? 'engine');
const load = (path) => import(pathToFileURL(resolve(engineDir, path)).href);
const { facts, groupOf, groupOrder } = await load('lib/evidence.ts');
const { parseModel, SearchEngine } = await load('lib/mind/engine.ts');

const order = facts.map((f, i) => ({ f, i })).sort((a, b) => groupOrder.indexOf(groupOf(a.f)) - groupOrder.indexOf(groupOf(b.f)) || a.i - b.i);
const place = new Map(order.map(({ f }, at) => [f.id, at]));
const groups = [];
order.forEach(({ f }, at) => {
  const name = f.kind === 'project' ? 'Projects' : groupOf(f);
  if (groups.at(-1)?.name === name) groups.at(-1).to = at + 1;
  else groups.push({ name, from: at, to: at + 1 });
});

const file = 'machine/asked.json';
const log = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
const draw = () => {
  const lines = log.map((e) => ({ ...e, fact: e.id === null ? -1 : (place.get(e.id) ?? -1) }));
  writeFileSync('images/live/dial.svg', dial(lines, groups, facts.length, false));
  writeFileSync('images/live/dial-phone.svg', dial(lines, groups, facts.length, true));
};

const question = (process.env.QUESTION ?? '').replace(/^\s*ask\s*:\s*/i, '').slice(0, 200).trim();
if (process.argv.includes('--draw')) {
  draw();
} else {
  const manifest = JSON.parse(readFileSync(resolve(engineDir, 'lib/mind/manifest.json'), 'utf8'));
  const bytes = readFileSync(resolve(engineDir, 'public/mind', manifest.file));
  const engine = new SearchEngine(facts, parseModel(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)));
  const { kind, hits, missing: named } = engine.search(question);
  const missing = named.filter((name) => /^[\w.+# ]{1,24}$/.test(name)).map((name) => name[0].toUpperCase() + name.slice(1));
  const link = (href) => (href.startsWith('#') ? SITE + href : href);
  const cite = ({ fact }) => `> ${fact.text}\n>\n> Source: [${fact.source}](${link(fact.href)})`;
  const answered = (kind === 'found' || kind === 'overview') && hits.length > 0;
  const lines = [];
  if (kind === 'empty') lines.push('That one came through empty. Open another and put your question after `ask:`.');
  else if (kind === 'private') lines.push(`**Refused.** That one is better [asked directly](${SITE}#contact).`);
  else if (!answered) lines.push('**Refused.** I looked through everything and nothing says so. I don’t guess.', ...(missing.length ? [`I haven’t listed ${missing.join(' or ')}.`] : []));
  else {
    if (missing.length) lines.push(`I haven’t listed ${missing.join(' or ')}, but this is close:`);
    lines.push(...hits.slice(0, kind === 'overview' ? 3 : 2).map(cite));
  }
  lines.push('<sub>Answered by the search from my portfolio, running in GitHub Actions. No language model wrote this. Your question is now on [the dial](https://github.com/AdiVamsi).</sub>');
  writeFileSync(process.env.REPLY_FILE ?? 'reply.md', lines.join('\n\n') + '\n');

  const today = new Date().toISOString().slice(0, 10);
  if (kind !== 'empty' && log.filter((e) => e.date === today).length < DAILY) {
    log.push({ id: answered ? hits[0].fact.id : null, date: today });
    writeFileSync(file, `[\n${log.map((e) => `  ${JSON.stringify(e)}`).join(',\n')}\n]\n`);
  }
  draw();
}
