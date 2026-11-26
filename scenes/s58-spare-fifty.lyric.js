// The words of s58-spare-fifty, on a plane that travels with its camera.
import scene from '/song/scenes/s58-spare-fifty.js';
import { layer, gauge, titleCard, ease } from '/song/lib/type.js';

export default (P) => layer(P, scene(P), { sy: 0.55, sx: 0, frac: 0.74, shade: 0.55, aspect: 3 });
