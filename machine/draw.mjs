/* Redraws everything except the dial. Run: node machine/draw.mjs */
import { mkdirSync, writeFileSync } from 'node:fs';
import { hero } from './hero.mjs';
import { feel } from './feel.mjs';
import { demos } from './demos.mjs';
import { last, win } from './finale.mjs';
import { call, calls, choice, verdict } from './shift.mjs';

mkdirSync('images/live', { recursive: true });
const save = (name, svg) => writeFileSync(`images/live/${name}.svg`, svg);
save('hero', hero(false)); save('hero-phone', hero(true));
save('feel', feel(false)); save('feel-phone', feel(true));
save('demos', demos(false)); save('demos-phone', demos(true));
save('win', win(false)); save('win-phone', win(true));
save('last', last(false)); save('last-phone', last(true));
calls.forEach((c, i) => {
  save(`call-${i + 1}`, call(i)); save(`call-${i + 1}-phone`, call(i, true));
  c.opts.forEach((_, k) => { save(`choice-${i + 1}${'ab'[k]}`, choice(i, k)); save(`verdict-${i + 1}${'ab'[k]}`, verdict(i, k)); save(`verdict-${i + 1}${'ab'[k]}-phone`, verdict(i, k, true)); });
});
