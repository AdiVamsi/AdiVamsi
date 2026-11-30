/* The header: a fall through four rings of words, stopping wherever the answer is. */
import { C, card, esc, num } from './kit.mjs';

const T = 34;
const GAP = 2.35; // size of each ring relative to the one inside it
const SLOTS = 5; // four rings and an empty one
const pc = (t) => `${num((t / T) * 100)}%`;
const ease = (x) => (x < 0.5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2);
const gentle = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

const rings = [
  'Python|Java|C#|SQL|TypeScript|FastAPI|Spring Boot|LangChain|LangGraph|RAG|embeddings|reranking|ChromaDB|PostgreSQL|Redis|Kafka|Airflow|AWS|Azure|Docker|Kubernetes|PyTorch|pandas|NumPy',
  'live orders|right policy|78% to 89%|240 questions|36 cases|28 failures|read-only|policy version|reranking|guardrails|handoffs|LangGraph|ChromaDB|FastAPI|Bedrock|Lambda|Kafka|Airflow|Redis|Kubernetes|4.2 to 3.1 s|Claude|Gemini|OpenAI',
  '480 to 350 ms|8 endpoints|45 checks|90 to 55 min|3 services|request IDs|contract tests|retries|timeouts|REST APIs|microservices|Java|C#|Python|Spring Boot|SQL Server|Azure SQL|Cosmos DB|PostgreSQL|AKS|App Service|Functions|Docker|load tests',
  'every source|permissions|hybrid search|citations|replay|evidence|timeline|telemetry|text-to-SQL|metrics|validation|shows its SQL|Claims RAG|exact clause|3 gates|refusal|audit trail|SME Engine|WhatsApp|lead scoring|Agent Hub|15 agents|rollbacks|tests',
].map((r) => r.split('|'));

/* [from, to, start, end, easing] for the fall */
const moves = [[0, 1, 4.6, 6.6, ease], [1, 2, 11.4, 13.4, ease], [2, 3, 18, 20, ease], [3, 9, 25.4, 28.9, gentle], [9, 10, 32.1, 33.9, ease]];
const depth = (t) => {
  let p = 0;
  for (const [a, b, s, e, f] of moves) {
    if (t >= e) p = b;
    else if (t >= s) return a + (b - a) * f((t - s) / (e - s));
  }
  return p;
};
const times = [0];
for (const [a, b, s, e] of moves) {
  const n = Math.round((e - s) / (b - a > 1 ? 0.035 : 0.06));
  for (let i = 0; i <= n; i++) times.push(s + ((e - s) * i) / n);
}
times.push(T);

const scenes = [
  { q: 'What did you build at H-E-B?', a: ['A support assistant that checks', 'live orders, finds the right policy,', 'and hands off when it should.'], src: 'SOURCE  H-E-B, GenAI Developer', ask: 4.5, at: 6.5, end: 11.4, ring: 1 },
  { q: 'Did you make anything faster?', a: ['A busy endpoint went from', '480 to 350 ms in load tests.'], src: 'SOURCE  Microsoft, Software Engineer', ask: 11.6, at: 13.3, end: 18, ring: 2 },
  { q: 'What if it makes things up?', a: ['In my three main projects, you', 'can see where the answer', 'came from.'], src: 'SOURCE  Projects', ask: 18.2, at: 19.9, end: 24.4, ring: 3 },
  { q: 'Can you play the violin?', a: ['I looked through everything.', 'Nothing says so, and I don’t guess.'], src: 'REFUSED  no source found', ask: 24.6, at: 28.9, end: 32.1, bad: true },
];

export function hero(narrow) {
  const [W, H, cx, cy, R] = narrow ? [480, 770, 262, 566, 186] : [1000, 480, 735, 240, 226];
  const x0 = narrow ? 30 : 48;
  const y0 = narrow ? 166 : 178;
  const css = [];
  const fade = (name, a, b, from = 'transform:translateY(9px);') => {
    css.push(`@keyframes ${name}{0%,${pc(a)}{opacity:0;${from}}${pc(a + 0.45)},${pc(b - 0.3)}{opacity:1;transform:none}${pc(b)},100%{opacity:0}}.${name}{opacity:0;animation:${name} ${T}s linear infinite}`);
  };

  const ringSvg = rings.map((words, k) => {
    const frames = times.map((t) => {
      let x = (((depth(t) - k + SLOTS / 2) % SLOTS) + SLOTS) % SLOTS - SLOTS / 2;
      if (Math.abs(x) < 1e-9) x = 0;
      const scale = GAP ** x;
      const op = x > 0 ? Math.max(0, 1 - x / 0.85) : Math.max(0, x > -1.0 ? 1 + x * 0.62 : 0.38 * (1 - (-x - 1) / 1.2));
      /* Nothing at all in the empty slot, so a refusal looks like one */
      const away = Math.abs((((depth(t) % SLOTS) + SLOTS) % SLOTS) - 4);
      const seen = k === 0 && x < 0 ? Math.min(1, away * 2) : 1;
      return `${pc(t)}{transform:scale(${num(scale)}) rotate(${num(x * 80)}deg);opacity:${num(op * seen)}}`;
    });
    css.push(`@keyframes r${k}{${frames.join('')}}.r${k}{animation:r${k} ${T}s linear infinite;${k ? `opacity:${k === 1 ? 0.38 : 0};transform:scale(${num(GAP ** -k)})` : ''}}`);
    const fs = narrow ? 15.5 : 18;
    let s = `<circle r="${R}" fill="none" stroke="${C.line}" stroke-width="1.3"/>`;
    let d = '';
    for (let i = 0; i < 144; i++) {
      const a = (i / 144) * 2 * Math.PI, l = i % 6 ? (i % 3 ? 5 : 8) : 13;
      d += `M${num(-R * Math.cos(a))} ${num(-R * Math.sin(a))}L${num(-(R + l) * Math.cos(a))} ${num(-(R + l) * Math.sin(a))}`;
    }
    s += `<path d="${d}" stroke="#3f7a6b" stroke-width="1.1"/>`;
    const sc = scenes.find((v) => v.ring === k);
    words.forEach((w, i) => {
      if (sc && !i) return;
      s += `<text x="${num(-R + 9)}" y="${num(fs * 0.34)}" font-size="${fs}" fill="${C.dim}" transform="rotate(${i * 15})">${esc(w)}</text>`;
    });
    if (sc) {
      s += `<text class="hit${k}" x="${num(-R + 9)}" y="${num(fs * 0.34)}" font-size="${fs}" font-weight="600">${esc(words[0])}</text>`;
      css.push(`@keyframes hit${k}{0%,${pc(sc.at - 0.4)}{fill:${C.dim}}${pc(sc.at)},${pc(sc.end - 0.2)}{fill:${C.mint}}${pc(sc.end + 0.2)},100%{fill:${C.dim}}}.hit${k}{fill:${C.dim};animation:hit${k} ${T}s linear infinite}`);
    }
    return `<g class="r${k}">${s}</g>`;
  });

  let body = `<g transform="translate(${cx} ${cy})">${ringSvg.join('')}</g>`;
  body += narrow
    ? `<linearGradient id="sh" x1="0" x2="0" y1="0" y2="1"><stop offset=".72" stop-color="${C.bg}" stop-opacity=".96"/><stop offset="1" stop-color="${C.bg}" stop-opacity="0"/></linearGradient><rect width="${W}" height="362" fill="url(#sh)"/>`
    : `<linearGradient id="sh" x1="0" x2="1"><stop offset=".84" stop-color="${C.bg}" stop-opacity=".95"/><stop offset="1" stop-color="${C.bg}" stop-opacity="0"/></linearGradient><rect width="500" height="${H}" fill="url(#sh)"/>`;
  const nx = cx - R;
  scenes.forEach((s, i) => {
    fade(`n${i}`, s.at - 0.35, s.end, '');
    const col = s.bad ? C.amber : C.mint;
    body += s.bad
      ? `<g class="n${i}"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.amber}" stroke-width="1.4" stroke-dasharray="2 8"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="18" fill="${C.amber}">nothing here</text></g>`
      : `<path class="n${i}" d="M${nx - 38} ${cy}h36" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
  });

  body += `<text x="${x0}" y="${narrow ? 66 : 76}" font-size="${narrow ? 36 : 34}" font-weight="800" letter-spacing="-.7" fill="#fff">Adi Vamsi Sai</text><text x="${x0}" y="${narrow ? 96 : 105}" font-size="${narrow ? 18 : 17}" fill="${C.soft}">Generative AI engineer, six years in software</text>`;

  /* Opening line. Visible on the first frame, so it also works as a still. */
  css.push(`@keyframes open{0%,${pc(4.2)}{opacity:1}${pc(4.6)},${pc(33.3)}{opacity:0}${pc(33.9)},100%{opacity:1}}.open{animation:open ${T}s linear infinite}`);
  const big = narrow ? 37 : 43;
  body += `<g class="open"><text x="${x0}" y="${y0 + 62}" font-size="${big}" font-weight="700" letter-spacing="-.9" fill="${C.soft}"><tspan>Most AI will</tspan><tspan x="${x0}" dy="${big * 1.14}">answer anything.</tspan></text><text x="${x0}" y="${y0 + 62 + big * 2.62}" font-size="${big}" font-weight="700" letter-spacing="-.9" fill="${C.mint}">${narrow ? 'Mine has to prove it.' : '<tspan>Mine has to</tspan><tspan x="' + x0 + '" dy="' + big * 1.14 + '">prove it.</tspan>'}</text></g>`;

  const pw = narrow ? 420 : 420, py = y0 - 24, fq = 18.5, cw = fq * 0.602;
  css.push(`@keyframes pill{0%,${pc(4.4)}{opacity:0}${pc(4.8)},${pc(32)}{opacity:1}${pc(32.5)},100%{opacity:0}}.pill{opacity:0;animation:pill ${T}s linear infinite}`);
  body += `<g class="pill"><rect x="${x0}" y="${py}" width="${pw}" height="50" rx="25" fill="#0c211b" stroke="#2c6353"/><circle cx="${x0 + pw - 26}" cy="${py + 25}" r="15" fill="${C.mint}"/><path d="M${x0 + pw - 26} ${py + 32}v-14m-5 5l5-5l5 5" fill="none" stroke="${C.bg}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  scenes.forEach((s, i) => {
    const n = s.q.length;
    css.push(`@keyframes t${i}{0%,${pc(s.ask + 0.2)}{transform:scaleX(0);animation-timing-function:steps(${n})}${pc(s.ask + 0.2 + n * 0.034)},100%{transform:scaleX(1)}}.t${i}{transform-box:fill-box;transform-origin:left;animation:t${i} ${T}s linear infinite}`);
    fade(`q${i}`, s.ask, s.end, '');
    body += `<clipPath id="k${i}"><rect class="t${i}" x="${x0 + 22}" y="${py}" width="${num(n * cw + 6)}" height="50"/></clipPath><g class="q${i}"><text class="m" x="${x0 + 22}" y="${py + 31}" font-size="${fq}" fill="#e8f5f0" clip-path="url(#k${i})">${esc(s.q)}</text></g>`;
    const fs = narrow ? 24.5 : 25.5;
    s.a.forEach((line, j) => {
      fade(`a${i}${j}`, s.at + j * 0.15, s.end);
      body += `<text class="a${i}${j}" x="${x0}" y="${num(py + 96 + j * fs * 1.28)}" font-size="${fs}" font-weight="600" fill="${C.text}">${esc(line)}</text>`;
    });
    fade(`s${i}`, s.at + 0.6, s.end);
    body += `<text class="s${i} m" x="${x0}" y="${num(py + 96 + s.a.length * fs * 1.28 + 6)}" font-size="14" letter-spacing=".4" fill="${s.bad ? C.amber : C.mint}">${esc(s.src)}</text>`;
  });
  return card(W, H, 'Adi Vamsi Sai, generative AI engineer, six years in software. Most AI will answer anything. Mine has to prove it.', css.join(''), body, narrow ? '55% 70%' : '74% 50%');
}
