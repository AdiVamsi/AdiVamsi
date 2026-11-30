/* Shared pieces for the drawings on the profile. Plain SVG and CSS, no dependencies. */
export const C = { bg: '#07130f', glow: '#0f3a30', line: '#2a4a43', dim: '#74a596', soft: '#8fbfb0', text: '#f4fbf8', mint: '#2ee6b0', amber: '#ffb454' };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const num = (n) => String(+n.toFixed(3));
export const fonts = 'text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}.m{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}';
export const still = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';

export function card(W, H, label, css, body, glow = '78% 50%') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}"><style>${fonts}${css}${still}</style><defs><clipPath id="card"><rect width="${W}" height="${H}" rx="22"/></clipPath><radialGradient id="g" cx="${glow.split(' ')[0]}" cy="${glow.split(' ')[1]}" r="62%"><stop offset="0" stop-color="${C.glow}"/><stop offset="1" stop-color="${C.bg}"/></radialGradient></defs><g clip-path="url(#card)"><rect width="${W}" height="${H}" fill="url(#g)"/>${body}</g></svg>\n`;
}
