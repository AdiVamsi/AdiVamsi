/* Two endings: winning the game, and the one question the machine won't answer. */
import { C, card, esc, glow, hue, num } from './kit.mjs';

export function win(narrow) {
  const [W, H] = narrow ? [480, 300] : [800, 230];
  let bits = '', css = '';
  for (let i = 0; i < 46; i++) {
    const x = (i * 137.5) % W, d = -((i * 0.61) % 5), s = 4 + ((i * 7) % 6), t = 4 + ((i * 3) % 4) * 0.7;
    bits += `<rect class="c" style="animation-delay:${num(d)}s;animation-duration:${num(t)}s" x="${num(x)}" y="-14" width="${s}" height="${num(s * 1.7)}" rx="1.5" fill="${hue((i * 47) % 360, 0.8, 0.16)}"/>`;
  }
  css += `@keyframes c{0%{transform:translateY(0) rotate(0);opacity:1}85%{opacity:1}100%{transform:translateY(${H + 30}px) rotate(400deg);opacity:0}}.c{transform-box:fill-box;transform-origin:center;animation:c 5s linear infinite}`;
  const x = narrow ? 32 : 48, f = narrow ? 34 : 42;
  const body = `<g opacity=".55">${bits}</g><text x="${x}" y="${narrow ? 100 : 98}" font-size="${f}" font-weight="800" letter-spacing="-.8" fill="url(#all)">Shift complete.</text><text x="${x}" y="${narrow ? 146 : 142}" font-size="${narrow ? 22 : 22.5}" font-weight="600" fill="${C.text}">${narrow ? `<tspan>You answered when you knew, and</tspan><tspan x="${x}" dy="30">asked a person when you didn’t.</tspan><tspan x="${x}" dy="44" fill="${C.soft}">That’s the whole job.</tspan>` : `<tspan>You answered when you knew, and asked a person when you didn’t.</tspan><tspan x="${x}" dy="36" fill="${C.soft}">That’s the whole job.</tspan>`}</text>`;
  return card(W, H, 'Shift complete. You answered when you knew, and asked a person when you didn’t. That’s the whole job.', css, body, glow('w1', 25, 0, 0, W * 0.6, 0.5) + glow('w2', 255, W, H, W * 0.6, 0.55) + glow('w3', 165, W * 0.5, H, W * 0.4, 0.3));
}

export function last(narrow) {
  const T = 12, pc = (t) => `${num((t / T) * 100)}%`;
  const [W, H] = narrow ? [480, 560] : [1000, 400];
  const x = narrow ? 30 : 56, css = [];
  const q = 'Should we hire Adi?', cw = 12.04;
  const show = (id, a, extra = 'transform:translateY(8px);') => css.push(`@keyframes ${id}{0%,${pc(a)}{opacity:0;${extra}}${pc(a + 0.5)},${pc(11.2)}{opacity:1;transform:none}${pc(11.6)},100%{opacity:0}}.${id}{animation:${id} ${T}s linear infinite}`);
  css.push(`@keyframes ty{0%,${pc(0.4)}{transform:scaleX(0);animation-timing-function:steps(${q.length})}${pc(1.6)},100%{transform:scaleX(1)}}.ty{transform-box:fill-box;transform-origin:left;animation:ty ${T}s linear infinite}`);
  show('a', 2.6); show('b', 3.8); show('d', 5.2);
  /* A signal leaves the machine and reaches a person */
  const mx = narrow ? 120 : 720, my = narrow ? 455 : 205, px = narrow ? 370 : 905;
  css.push(`@keyframes go{0%,${pc(3.8)}{transform:translateX(0);opacity:0}${pc(4)}{opacity:1}${pc(5)}{transform:translateX(${px - mx - 74}px);opacity:1}${pc(5.1)},100%{transform:translateX(${px - mx - 74}px);opacity:0}}.go{animation:go ${T}s linear infinite}@keyframes off{0%,${pc(4.2)}{opacity:1}${pc(4.8)},${pc(11.3)}{opacity:.25}${pc(11.9)},100%{opacity:1}}.off{animation:off ${T}s linear infinite}@keyframes on{0%,${pc(5)}{opacity:0}${pc(5.5)},${pc(11.2)}{opacity:1}${pc(11.6)},100%{opacity:0}}.on{animation:on ${T}s linear infinite}`);
  let ring = '';
  for (let i = 0; i < 48; i++) { const t = (i / 48) * 2 * Math.PI, r = 40; ring += `<path d="M${num(mx + r * Math.cos(t))} ${num(my + r * Math.sin(t))}L${num(mx + (r + (i % 4 ? 7 : 12)) * Math.cos(t))} ${num(my + (r + (i % 4 ? 7 : 12)) * Math.sin(t))}" stroke="${hue(i * 7.5)}" stroke-width="2"/>`; }
  const person = (col, o = '') => `<g ${o}><circle cx="${px}" cy="${my - 14}" r="17" fill="none" stroke="${col}" stroke-width="4"/><path d="M${px - 34} ${my + 42}a34 34 0 0 1 68 0" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/></g>`;
  const f = narrow ? 31 : 36;
  const body = `<rect x="${x}" y="48" width="420" height="50" rx="25" fill="${C.pill}" stroke="#3a3f63"/><clipPath id="k"><rect class="ty" x="${x + 22}" y="48" width="${num(q.length * cw + 8)}" height="50"/></clipPath><text class="m" x="${x + 22}" y="80" font-size="20" fill="${C.text}" clip-path="url(#k)">${q}</text><text class="a" x="${x}" y="${narrow ? 158 : 160}" font-size="${f}" font-weight="700" letter-spacing="-.6" fill="${C.text}">I can’t decide that.</text><text class="b" x="${x}" y="${narrow ? 200 : 206}" font-size="${f}" font-weight="700" letter-spacing="-.6" fill="url(#all)">Bringing in a person.</text><g class="d"><rect x="${x}" y="${narrow ? 240 : 252}" width="264" height="60" rx="30" fill="${hue(165, 0.86, 0.13)}"/><text x="${x + 132}" y="${narrow ? 278 : 290}" text-anchor="middle" font-size="21" font-weight="700" fill="${C.bg}">Email the human</text><text x="${x}" y="${narrow ? 334 : 346}" font-size="16.5" fill="${C.soft}">In San Antonio, happy to move anywhere in the U.S.</text></g><path d="M${mx + 66} ${my}H${px - 48}" stroke="${C.line}" stroke-width="2" stroke-dasharray="3 7"/><g class="off">${ring}</g><circle class="go" cx="${mx + 70}" cy="${my}" r="7" fill="#fff"/>${person(C.line)}${person(hue(165, 0.86, 0.13), 'class="on"')}`;
  return card(W, H, 'Should we hire Adi? I can’t decide that. Bringing in a person. Email Adi: in San Antonio, happy to move anywhere in the U.S.', css.join(''), body, glow('e1', 255, mx, my, narrow ? 260 : 330, 0.5) + `<g class="on">${glow('e2', 165, px, my, narrow ? 260 : 330, 0.5)}</g>`);
}
