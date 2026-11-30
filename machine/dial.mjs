/* The dial strangers draw: a line at each fact that answered a question, longer the more it is asked about. */
import { C, card, esc, glow, hue, num, ramp } from './kit.mjs';

/* The same colors as the header */
const hues = { 'H-E-B': [18, 70], Microsoft: [215, 262], Projects: [290, 340], Skills: [150, 178], Education: [100, 115], 'How I work': [80, 95], 'This site': [290, 300], Contact: [0, 14] };

export function dial(log, groups, total, narrow) {
  const [W, H, cx, cy, R] = narrow ? [480, 690, 232, 492, 106] : [800, 430, 545, 222, 122];
  const x = narrow ? 30 : 40;
  const answered = log.filter((e) => e.fact >= 0), refused = log.length - answered.length;
  const at = (a, r) => `${num(cx + r * Math.sin(a))} ${num(cy - r * Math.cos(a))}`;
  const angle = (i) => ((i + 0.5) / total) * 2 * Math.PI;
  const tone = (i, l, c) => {
    const g = groups.find(({ from, to }) => i >= from && i < to);
    const [a, b] = hues[g?.name] ?? [0, 0];
    return hue(a + ((b - a) * (i - (g?.from ?? 0))) / Math.max(1, (g?.to ?? 1) - (g?.from ?? 0)), l, c);
  };
  let base = '', lit = '', grey = '', labels = '';
  for (let i = 0; i < total; i++) base += `<path d="M${at(angle(i), R)}L${at(angle(i), R + 9)}" stroke="${tone(i, 0.62, 0.13)}" stroke-width="2"/>`;
  const height = {};
  answered.forEach(({ fact }) => (height[fact] = (height[fact] ?? 0) + 1));
  for (const [f, n] of Object.entries(height)) lit += `<path d="M${at(angle(+f), R)}L${at(angle(+f), R + 14 + Math.min(30, n * 5))}" stroke="${tone(+f, 0.82, 0.16)}" stroke-width="4" stroke-linecap="round"/>`;
  const shown = Math.min(refused, 240);
  for (let i = 0; i < shown; i++) { const a = i * 2.39996; grey += `M${at(a, R - 10)}L${at(a, R - 34)}`; }
  groups.forEach(({ name, from, to }) => {
    const a = ((from + to) / 2 / total) * 2 * Math.PI;
    if (to - from < 3) return;
    const [lx, ly] = at(a, R + 56).split(' ').map(Number), s = Math.sin(a);
    labels += `<text x="${num(lx)}" y="${num(ly + 5)}" text-anchor="${s > 0.3 ? 'start' : s < -0.3 ? 'end' : 'middle'}" font-size="16" fill="${tone((from + to) / 2, 0.82, 0.12)}">${esc(name)}</text>`;
  });
  const css = '';
  const n = log.length;
  const body = `${ramp('btn', [165, 215, 265], 0.84, 0.13)}${base}<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.line}"/>${lit}${grey ? `<path d="${grey}" stroke="${C.grey}" stroke-width="2.4" stroke-linecap="round"/>` : ''}${labels}<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="44" font-weight="800" fill="${C.text}">${n}</text><text x="${cx}" y="${cy + 38}" text-anchor="middle" font-size="15" fill="${C.soft}">${n === 1 ? 'question' : 'questions'}</text><text x="${x}" y="${narrow ? 78 : 104}" font-size="34" font-weight="800" letter-spacing="-.6" fill="${C.text}">Now ask<tspan x="${x}" dy="40">it yourself.</tspan></text><text x="${x}" y="${narrow ? 158 : 186}" font-size="18" fill="${C.soft}">${n ? `<tspan fill="${C.text}" font-weight="700">${answered.length} answered,</tspan> <tspan fill="${C.grey}" font-weight="700">${refused} refused.</tspan>` : 'Nobody has asked yet.'}<tspan x="${x}" dy="27">${n ? 'The more a fact is asked' : 'Your question draws'}</tspan><tspan x="${x}" dy="25">${n ? 'about, the longer its line.' : 'the first line.'}</tspan></text><g><rect x="${x}" y="${narrow ? 232 : 288}" width="246" height="62" rx="31" fill="url(#btn)"/><text x="${x + 123}" y="${narrow ? 271 : 327}" text-anchor="middle" font-size="22" font-weight="700" fill="${C.bg}">Ask a question</text></g>`;
  return card(W, H, `Ask this profile a question. ${answered.length} answered, ${refused} refused so far.`, css, body, glow('d1', 25, cx + 60, cy - R, R * 2, 0.36) + glow('d2', 160, cx + R * 0.6, cy + R, R * 2, 0.3) + glow('d3', 275, cx - R, cy + 10, R * 2.3, 0.45));
}
