// The words of s70-end, on a plane that travels with its camera.
import scene from '/song/scenes/s70-end.js';
import { layer, gauge, titleCard, ease } from '/song/lib/type.js';

export default (P) => layer(P, scene(P), { sy: 0.4, sx: 0, frac: 0.8, shade: 0.25, aspect: 3, words: false, extra: (ctx, t, H) => { titleCard(ctx, H, ease.inOut3((t - P.from - 0.6) / 1.0), ease.inOut3((t - P.from - 0.1) / 1.2), 1 - ease.inOut3((t - 326.6) / 0.9)); } });
