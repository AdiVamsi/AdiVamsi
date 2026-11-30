/* Shared pieces for the drawings on the profile. Plain SVG and CSS, no dependencies. */
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const num = (n) => String(+n.toFixed(3));

/* OKLCH to hex, so every hue looks equally bright */
export function hue(h, l = 0.8, c = 0.15) {
  const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3, M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3, S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S];
  return '#' + rgb.map((v) => Math.round(255 * Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))).toString(16).padStart(2, '0')).join('');
}

/* Color means there is a source. Each part of the career has its own. Grey means there isn't one. */
export const part = { heb: hue(42, 0.79, 0.16), microsoft: hue(238, 0.8, 0.13), projects: hue(318, 0.78, 0.17), skills: hue(165, 0.84, 0.16) };
export const spread = { skills: [10, 370], heb: [14, 88], microsoft: [196, 274], projects: [288, 358] };
export const C = { bg: '#0a0b16', line: '#2b2f4a', dim: '#8a90b4', soft: '#b3b8d6', text: '#f6f7ff', grey: '#7d819b', pill: '#12142a' };
export const fonts = 'text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}.m{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}';
export const still = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';

export const ramp = (id, hues, l = 0.8, c = 0.16, attrs = '') => `<linearGradient id="${id}" ${attrs}>${hues.map((h, i) => `<stop offset="${num(i / (hues.length - 1))}" stop-color="${hue(h, l, c)}"/>`).join('')}</linearGradient>`;

/* A soft pool of light */
export const glow = (id, h, x, y, r, o = 0.5, cls = '') => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="${h === null ? '#565a75' : hue(h, 0.55, 0.19)}" stop-opacity="${o}"/><stop offset="1" stop-color="${C.bg}" stop-opacity="0"/></radialGradient><circle ${cls ? `class="${cls}" ` : ''}cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;

export function card(W, H, label, css, body, light = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}"><style>${fonts}${css}${still}</style><defs><clipPath id="card"><rect width="${W}" height="${H}" rx="22"/></clipPath>${ramp('all', [25, 75, 150, 200, 255, 310, 355])}</defs><g clip-path="url(#card)"><rect width="${W}" height="${H}" fill="${C.bg}"/>${light}${body}</g></svg>\n`;
}
