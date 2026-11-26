// The words of s56-far-be-it, on a plane that travels with its camera.
import scene from '/song/scenes/s56-far-be-it.js';
import { layer, gauge, titleCard, ease } from '/song/lib/type.js';

export default (P) => layer(P, scene(P), { sy: 0.55, sx: 0, frac: 0.74, shade: 0.55, aspect: 3 });
