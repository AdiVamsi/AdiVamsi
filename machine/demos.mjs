/* The three main projects as small machines. Illustrations of how each works, not screenshots. */
import { C, card, esc, glow, hue, num } from './kit.mjs';

const T = 9;
const pc = (t) => `${num((t / T) * 100)}%`;

export function demos(narrow) {
  const css = [];
  const PW = narrow ? 420 : 288, PH = 380;
  const show = (id, a, b = T - 0.5, from = 'transform:translateY(6px);') => {
    css.push(`@keyframes ${id}{0%,${pc(a)}{opacity:0;${from}}${pc(a + 0.35)},${pc(b)}{opacity:1;transform:none}${pc(b + 0.35)},100%{opacity:0}}.${id}{animation:${id} ${T}s linear infinite}`);
    return id;
  };
  const panel = (h, title, note, inner) => `<rect width="${PW}" height="${PH}" rx="18" fill="#101224b0" stroke="${hue(h, 0.45, 0.12)}"/><text x="20" y="38" font-size="19" font-weight="700" fill="${C.text}">${title}</text>${note.map((l, i) => `<text x="20" y="${62 + i * 20}" font-size="14.5" fill="${C.soft}">${esc(l)}</text>`).join('')}<g transform="translate(20 108)">${inner}</g>`;
  const w = PW - 40;

  /* 1. Check permission, then search, then cite */
  const a = hue(318), docs = ['Help article', 'Release notes', 'Their plan', 'Another customer’s plan'];
  let one = `<g class="${show('d0', 0.1)}"><rect width="${w}" height="36" rx="18" fill="${C.pill}" stroke="#3a3f63"/><text x="16" y="23" font-size="14.5" fill="${C.text}">“Is this in my plan?”</text></g>`;
  docs.forEach((d, i) => {
    const y = 52 + i * 34, no = i === 3;
    one += `<g class="${show(`e${i}`, 0.7 + i * 0.22)}"><rect x="0" y="${y}" width="${w}" height="27" rx="7" fill="#171a33"/><text x="32" y="${y + 18}" font-size="13.5" fill="${no ? C.grey : C.text}">${esc(d)}</text></g>`;
    one += no
      ? `<g class="${show('e9', 1.9)}"><path d="M30 ${y + 13.5}h${w - 60}" stroke="${C.grey}" stroke-width="1.5"/><rect x="11" y="${y + 12}" width="12" height="9" rx="2" fill="${C.grey}"/><path d="M13.5 ${y + 12}v-3a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="${C.grey}" stroke-width="2"/></g>`
      : `<path class="${show(`f${i}`, 2.5 + i * 0.25, T - 0.5, '')}" d="M11 ${y + 14}l4 5l8-10" fill="none" stroke="${a}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  one += `<g class="${show('g0', 3.8)}"><rect y="200" width="${w}" height="52" rx="14" fill="${hue(318, 0.34, 0.13)}"/><text x="16" y="222" font-size="14.5" font-weight="700" fill="#fff">Answer, with links</text>${['1', '2', '3'].map((n, i) => `<circle cx="${24 + i * 24}" cy="237" r="8.5" fill="${a}"/><text x="${24 + i * 24}" y="241" text-anchor="middle" font-size="11" font-weight="700" fill="${C.bg}">${n}</text>`).join('')}</g>`;

  /* 2. Line the deploys up with the spike */
  const b = hue(285, 0.78, 0.15), hot = hue(350, 0.76, 0.18);
  const ys = [92, 88, 94, 90, 93, 89, 91, 34, 20, 26, 40, 72, 88, 92, 90];
  const pts = ys.map((y, i) => `${num((i * w) / (ys.length - 1))} ${y}`);
  css.push(`@keyframes dr{0%,5%{stroke-dashoffset:1}32%,94%{stroke-dashoffset:0;opacity:1}99%,100%{stroke-dashoffset:0;opacity:0}}.dr{stroke-dasharray:1;animation:dr ${T}s linear infinite}`);
  const deploys = [1.6, 6.3, 11.4].map((k) => (k * w) / (ys.length - 1));
  let two = `<path d="M0 108h${w}" stroke="${C.line}"/><text x="0" y="8" font-size="12.5" fill="${C.dim}">errors</text><path class="dr" pathLength="1" d="M${pts.join('L')}" fill="none" stroke="${hot}" stroke-width="3" stroke-linejoin="round"/>`;
  deploys.forEach((x, i) => {
    two += `<g class="${show(`h${i}`, 3 + i * 0.2)}"><path d="M${num(x)} 14v94" stroke="${i === 1 ? b : C.grey}" stroke-width="${i === 1 ? 2.4 : 1.4}" stroke-dasharray="3 4"/><circle cx="${num(x)}" cy="108" r="5" fill="${i === 1 ? b : C.grey}"/><text x="${num(x)}" y="130" text-anchor="middle" font-size="12" fill="${i === 1 ? b : C.dim}">deploy ${i + 1}</text></g>`;
  });
  [['Deploy 2', 1, 'logs, metrics'], ['Traffic', 0.42, 'metrics'], ['Deploy 3', 0.16, 'none']].forEach(([n, v, ev], i) => {
    const y = 160 + i * 33, W = (w - 150) * v, col = i ? (i === 2 ? C.grey : hue(285, 0.6, 0.12)) : b;
    css.push(`@keyframes w${i}{0%,${pc(4.3 + i * 0.25)}{transform:scaleX(0);opacity:1}${pc(5 + i * 0.25)},${pc(T - 0.5)}{transform:scaleX(1);opacity:1}${pc(T - 0.15)},100%{transform:scaleX(1);opacity:0}}.w${i}{transform-box:fill-box;transform-origin:left;animation:w${i} ${T}s ease-out infinite}`);
    two += `<g class="${show(`i${i}`, 4.1 + i * 0.25)}"><text x="0" y="${y + 13}" font-size="13.5" font-weight="${i ? 400 : 700}" fill="${i === 2 ? C.grey : C.text}">${n}</text><text x="${w}" y="${y + 13}" text-anchor="end" font-size="12.5" fill="${i === 2 ? C.grey : C.soft}">${ev}</text></g><rect class="w${i}" x="66" y="${y + 2}" width="${num(W)}" height="13" rx="6.5" fill="${col}"/>`;
  });

  /* 3. Question, SQL, check, answer */
  const c = hue(350, 0.78, 0.15), q = '“Do new users come back?”';
  let three = `<g class="${show('j0', 0.1)}"><rect width="${w}" height="36" rx="18" fill="${C.pill}" stroke="#3a3f63"/><text x="16" y="23" font-size="14.5" fill="${C.text}">${q}</text></g><g class="${show('j1', 1)}"><rect y="50" width="${w}" height="92" rx="10" fill="#171a33"/></g>`;
  [['select', ' week, retained'], ['from', ' analytics.cohorts'], ['where', ' signup_week = 1']].forEach(([k, rest], i) => {
    three += `<text class="${show(`k${i}`, 1.3 + i * 0.45)} m" x="14" y="${75 + i * 24}" font-size="13.5" fill="${C.text}"><tspan fill="${c}">${k}</tspan>${esc(rest)}</text>`;
  });
  ['read-only', 'joins checked'].forEach((t, i) => {
    const x = i * (narrow ? 130 : 104);
    three += `<g class="${show(`m${i}`, 3 + i * 0.4)}"><path d="M${x + 2} 165l4 5l8-10" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="${x + 21}" y="171" font-size="13" fill="${C.soft}">${t}</text></g>`;
  });
  [1, 0.74, 0.6, 0.52, 0.47, 0.45].forEach((v, i) => {
    const bw = (w - 5 * 8) / 6, h = 66 * v;
    css.push(`@keyframes n${i}{0%,${pc(4 + i * 0.12)}{transform:scaleY(0);opacity:1}${pc(4.6 + i * 0.12)},${pc(T - 0.5)}{transform:scaleY(1);opacity:1}${pc(T - 0.15)},100%{transform:scaleY(1);opacity:0}}.n${i}{transform-box:fill-box;transform-origin:bottom;animation:n${i} ${T}s ease-out infinite}`);
    three += `<rect class="n${i}" x="${num(i * (bw + 8))}" y="${num(254 - h)}" width="${num(bw)}" height="${num(h)}" rx="5" fill="${hue(300 + i * 12, 0.74, 0.16)}"/>`;
  });

  const ps = [panel(318, 'Support Copilot', ['Checks what you’re allowed', 'to see before it searches.'], one), panel(285, 'Incident Triage', ['Lines deploys up with the', 'spike, then ranks the causes.'], two), panel(350, 'Product Analytics', ['Writes the SQL, checks it,', 'and shows its work.'], three)];
  const G = 20, M = narrow ? 30 : 48, W = narrow ? 480 : 1000, H = narrow ? M * 2 + PH * 3 + G * 2 : M * 2 + PH;
  const body = ps.map((p, i) => `<g transform="translate(${narrow ? M : M + i * (PW + G)} ${narrow ? M + i * (PH + G) : M})">${p}</g>`).join('');
  return card(W, H, 'Support Copilot checks permissions before it searches and links its sources. Incident Triage lines deploys up with error spikes and ranks likely causes. Product Analytics writes SQL, checks it, and shows its work.', css.join(''), body, glow('p1', 318, W * 0.08, H * 0.1, 400, 0.5) + glow('p2', 270, W * 0.55, H * 0.9, 420, 0.5) + glow('p3', 352, W * 0.98, H * 0.2, 380, 0.42));
}
