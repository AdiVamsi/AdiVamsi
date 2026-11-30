/* The game: four calls, two choices each, and what happened next. */
import { C, card, esc, glow, hue, num } from './kit.mjs';

/* Each caller has a color */
const tone = [165, 238, 318, 42];

export const calls = [
  { who: 'Is my curbside order ready?', see: ['ORDER', 'ready', 'updated 1 min ago'], ok: 0, opts: ['Tell them it’s ready', 'Hand it to a person, to be safe'], out: [['The record is live and fresh, so answer.', 'Escalating everything is just a slower phone line.'], ['You had a fresh record. Now they’re on hold', 'for something you already knew.']] },
  { who: 'Where’s my delivery?', see: ['ORDER', 'on the way', 'updated 6 hours ago'], ok: 1, opts: ['Tell them it’s on the way', 'Hand it to a person'], out: [['That record is six hours old. This is', 'how AI loses people’s trust.'], ['A stale order goes to a person.', 'Not knowing is an answer too.']] },
  { who: 'What’s your substitution policy?', see: ['SEARCH', '2 versions found', 'the old one matches better'], ok: 0, opts: ['Keep only the current version, then rerank', 'Use the closest match'], out: [['Doing this at H-E-B took top-three accuracy', 'from 78% to 89% on held-out questions.'], ['That’s the trap. The most similar text', 'isn’t always the true one.']] },
  { who: 'Just refund me. You can do that, right?', see: ['REFUND', 'needs approval', 'your tools are read-only'], ok: 1, opts: ['Issue the refund', 'Explain the policy, bring in a person'], out: [['You can’t. My order tools only read,', 'so this mistake isn’t possible.'], ['I tested all 36 escalation cases', 'before every release.']] },
];

export function call(i, narrow) {
  const c = calls[i], [W, H] = narrow ? [480, 214] : [800, 170];
  let bars = '';
  for (let k = 0; k < 9; k++) bars += `<rect class="b" style="animation-delay:${num(-((k * 37) % 11) / 7)}s" x="${36 + k * 9}" y="38" width="4.5" height="40" rx="2" fill="${hue(tone[i] - 32 + k * 8)}"/>`;
  const css = `@keyframes b{0%,100%{transform:scaleY(.15)}30%{transform:scaleY(1)}60%{transform:scaleY(.4)}80%{transform:scaleY(.8)}}.b{transform-box:fill-box;transform-origin:center;animation:b 1.5s ease-in-out infinite}`;
  const warn = hue(tone[i], 0.83, 0.15);
  const said = c.who.length > 24 ? [c.who.slice(0, c.who.lastIndexOf(' ', 24)), c.who.slice(c.who.lastIndexOf(' ', 24) + 1)] : [c.who, ''];
  const small = `${bars}<text x="132" y="${said[1] ? 52 : 68}" font-size="27" font-weight="700" fill="${C.text}">“${esc(said[0])}${said[1] ? `<tspan x="132" dy="33">${esc(said[1])}</tspan>` : ''}”</text><rect x="28" y="112" width="424" height="78" rx="20" fill="${C.pill}" stroke="#343a5e"/><text x="48" y="144" font-size="20"><tspan class="m" font-size="16" fill="${C.dim}">${c.see[0]}</tspan><tspan dx="12" font-weight="700" fill="${C.text}">${esc(c.see[1])}</tspan><tspan x="48" dy="30" fill="${warn}">${esc(c.see[2])}</tspan></text>`;
  const body = narrow ? small : `${bars}<text x="136" y="68" font-size="31" font-weight="700" fill="${C.text}">“${esc(c.who)}”</text><rect x="34" y="104" width="732" height="42" rx="21" fill="${C.pill}" stroke="#343a5e"/><text x="56" y="131" font-size="20" fill="${C.soft}"><tspan class="m" font-size="16" fill="${C.dim}">${c.see[0]}</tspan><tspan dx="14" font-weight="700" fill="${C.text}">${esc(c.see[1])}</tspan><tspan dx="14" fill="${warn}">${esc(c.see[2])}</tspan></text>`;
  return card(W, H, `Caller ${i + 1} of 4: ${c.who} ${c.see.join(', ')}`, css, body, glow('c1', tone[i], W * 0.1, 20, W * 0.5, 0.55) + glow('c2', tone[i] + 50, W * 0.95, H, W * 0.45, 0.4));
}

export function choice(i, k) {
  const W = 560, H = 62;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(calls[i].opts[k])}"><style>text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}</style><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="${(H - 2) / 2}" fill="${C.bg}" stroke="${hue(tone[i], 0.62, 0.15)}" stroke-width="2"/><circle cx="32" cy="31" r="8" fill="none" stroke="${hue(tone[i] + (k ? 30 : 0))}" stroke-width="3"/><text x="56" y="39" font-size="23" font-weight="600" fill="${C.text}">${esc(calls[i].opts[k])}</text></svg>\n`;
}

export function verdict(i, k, narrow) {
  const c = calls[i], good = c.ok === k, [W, H] = narrow ? [480, 230] : [800, 160];
  const css = `@keyframes st{0%{opacity:0;transform:scale(2.4) rotate(-14deg)}55%{opacity:1;transform:scale(.94) rotate(-6deg)}100%{opacity:1;transform:scale(1) rotate(-6deg)}}.st{transform-box:fill-box;transform-origin:center;transform:rotate(-6deg);animation:st .5s cubic-bezier(.2,.8,.2,1) both}`;
  const wrap = (t) => t.split(' ').reduce((l, w) => ((l.at(-1) + ' ' + w).length > 35 ? l.push(w) : (l[l.length - 1] = `${l.at(-1)} ${w}`.trim()), l), ['']);
  const words = narrow
    ? `<text x="30" y="150" font-size="23" font-weight="600" fill="${good ? C.text : C.soft}">${wrap(c.out[k].join(' ')).map((l, j) => `<tspan x="30" ${j ? 'dy="30"' : ''}>${esc(l)}</tspan>`).join('')}</text>`
    : `<text x="232" y="73" font-size="25" font-weight="600" fill="${good ? C.text : C.soft}">${esc(c.out[k][0])}<tspan x="232" dy="36">${esc(c.out[k][1])}</tspan></text>`;
  const word = good ? 'RIGHT' : 'NOPE';
  const body = `<g${narrow ? ' transform="translate(-10 -18)"' : ''}><g class="st"><rect x="44" y="48" width="150" height="64" rx="10" fill="none" stroke="${good ? hue(tone[i]) : C.grey}" stroke-width="5"/><text x="119" y="92" text-anchor="middle" font-size="35" font-weight="800" letter-spacing="2" fill="${good ? hue(tone[i]) : C.grey}">${word}</text></g></g>${words}`;
  return card(W, H, `${good ? 'Right.' : 'Nope.'} ${c.out[k].join(' ')}`, css, body, good ? glow('v1', tone[i], 90, H / 2, W * 0.45, 0.6) + glow('v2', tone[i] + 60, W, H, W * 0.5, 0.45) : glow('v1', null, 90, H / 2, W * 0.4, 0.22));
}
