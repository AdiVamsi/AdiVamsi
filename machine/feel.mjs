/* Results drawn at the speed they happened. */
import { C, card, esc, num } from './kit.mjs';

export function feel(narrow) {
  const css = [];
  const PW = narrow ? 420 : 440, PH = 226;
  const panel = (title, note, inner) => `<rect width="${PW}" height="${PH}" rx="16" fill="#0a1d17" stroke="#1d4a3d"/><text x="22" y="38" font-size="20" font-weight="700" fill="${C.text}">${esc(title)}</text><text x="22" y="62" font-size="14.5" fill="${C.soft}">${esc(note)}</text>${inner}`;
  const lane = (id, y, secs, label, when, col) => {
    const L = PW - 44 - 96;
    css.push(`@keyframes ${id}{from{transform:none}to{transform:translateX(${L}px)}}.${id}{animation:${id} ${secs}s linear infinite}`);
    return `<text x="22" y="${y - 15}" font-size="13.5" fill="${C.dim}">${when}</text><path d="M22 ${y}h${L + 12}" stroke="${C.line}" stroke-width="2"/><circle class="${id}" cx="28" cy="${y}" r="7" fill="${col}"/><text class="m" x="${PW - 22}" y="${y + 6}" text-anchor="end" font-size="18" font-weight="700" fill="${col}">${label}</text>`;
  };
  const p1 = panel('A slow reply at H-E-B', 'One crossing is one reply, in real time', lane('l1', 124, 4.2, '4.2 s', 'before', C.amber) + lane('l2', 188, 3.1, '3.1 s', 'after', C.mint));
  const p2 = panel('A busy endpoint at Microsoft', 'One crossing is one request, in real time', lane('l3', 124, 0.48, '480 ms', 'before', C.amber) + lane('l4', 188, 0.35, '350 ms', 'after', C.mint));

  /* 100 dots: 78 found before, 11 more after, 11 still missed */
  css.push(`@keyframes pop{0%,16%{fill:${C.line};transform:scale(1)}20%{fill:${C.mint};transform:scale(1.7)}25%,92%{fill:${C.mint};transform:scale(1)}100%{fill:${C.line}}}.pop{transform-box:fill-box;transform-origin:center;fill:${C.mint};animation:pop 9s infinite both}`);
  let dots = '';
  for (let i = 0; i < 100; i++) {
    const x = 30 + (i % 25) * ((PW - 60) / 24), y = 92 + Math.floor(i / 25) * 21;
    dots += i < 78 ? `<circle cx="${num(x)}" cy="${y}" r="5.4" fill="#2a7b64"/>` : i < 89 ? `<circle class="pop" style="animation-delay:${num((i - 78) * 0.16)}s" cx="${num(x)}" cy="${y}" r="5.4"/>` : `<circle cx="${num(x)}" cy="${y}" r="5.4" fill="${C.line}"/>`;
  }
  const p3 = panel('Finding the right policy', 'Right one in the top three, out of every 100 held out', `${dots}<text x="22" y="202" font-size="19" font-weight="700" fill="${C.text}">78% <tspan fill="${C.dim}" font-weight="400">before,</tspan> <tspan fill="${C.mint}">89%</tspan> <tspan fill="${C.dim}" font-weight="400">after</tspan></text>`);

  css.push(`@keyframes flip{0%,8%{opacity:1}12%,94%{opacity:0}100%{opacity:1}}@keyframes tick{0%,8%{opacity:0}12%,94%{opacity:1}100%{opacity:0}}.x{opacity:0;animation:flip 9s infinite both}.k{animation:tick 9s infinite both}`);
  let marks = '';
  for (let i = 0; i < 28; i++) {
    const x = 34 + (i % 14) * ((PW - 68) / 13), y = 104 + Math.floor(i / 14) * 42, d = num(i * 0.17);
    marks += `<path class="x" style="animation-delay:${d}s" d="M${num(x - 6)} ${y - 6}l12 12m0-12l-12 12" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/><path class="k" style="animation-delay:${d}s" d="M${num(x - 7)} ${y}l5 6l10-12" fill="none" stroke="${C.mint}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const p4 = panel('28 things it kept getting wrong', 'Each one is a regression test now', `${marks}<text x="22" y="202" font-size="15.5" fill="${C.dim}">Every time it failed the same way, I wrote the test.</text>`);
  const ps = [p1, p3, p2, p4];
  const G = narrow ? 18 : 24, M = narrow ? 30 : 48;
  const W = narrow ? 480 : 1000;
  const H = narrow ? M * 2 + PH * 4 + G * 3 : M * 2 + PH * 2 + G;
  const body = ps.map((p, i) => `<g transform="translate(${narrow ? M : M + (i % 2) * (PW + G)} ${narrow ? M + i * (PH + G) : M + Math.floor(i / 2) * (PH + G)})">${p}</g>`).join('');
  return card(W, H, 'Slow replies at H-E-B went from 4.2 to 3.1 seconds. Top-three retrieval accuracy went from 78% to 89%. A busy endpoint at Microsoft went from 480 to 350 milliseconds. 28 recurring failures became regression tests.', css.join(''), body, '50% 40%');
}
