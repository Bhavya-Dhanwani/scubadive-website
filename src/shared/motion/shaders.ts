/** The light in the water. Drawn small and stretched: the blur is what makes it look like water. */
export const SEA = `
uniform vec2 size; uniform float time, scroll;
void main(){
  vec2 uv = gl_FragCoord.xy / size;
  vec2 p = (gl_FragCoord.xy - .5 * size) / size.y * 3.2; p.y -= scroll * 1.1;
  vec2 q = p; float c = 0.;
  for (int i = 0; i < 4; i++) {
    float n = float(i) + 1.;
    q = p + vec2(cos(time * .22 / n + q.y * 1.6 + n) + sin(q.x * 1.1 - time * .17), sin(time * .2 - q.x * 1.5 + n * 2.) + cos(q.y * 1.2 + time * .15)) * .62;
    c += pow(1. - abs(sin(q.x * 1.25 + q.y * .9)), 5.) / n;
  }
  vec3 low = vec3(.835, .925, .965), high = vec3(.965, .987, .996);
  vec3 col = mix(low, high, smoothstep(-.1, 1., uv.y));
  col = mix(col, vec3(1.), clamp(c * .5, 0., 1.) * (.25 + .6 * uv.y));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) / 160.; // hides banding
  gl_FragColor = vec4(col, 1.);
}`;

/**
 * The app's own logo, drawn live in the units of its SVG: the drop, its four lights,
 * the soft white rim, and the mask that looks where you point.
 */
export const DROP = `
uniform float size, swirl, sleep; uniform vec2 look;
float erf(float x){ return sign(x) * sqrt(1. - exp(-1.2732 * x * x)); }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
vec2 curve(float t){ float u = 1. - t; return u*u*u * vec2(14., 2.8) + 3.*u*u*t * vec2(16., 2.8) + 3.*u*t*t * vec2(23., 11.) + t*t*t * vec2(23., 16.6); }
float shape(vec2 p){
  p.x = 14. + abs(p.x - 14.);
  float d = p.y > 16.6 ? abs(length(p - vec2(14., 16.6)) - 9.) : 1e3, inside = p.y > 16.6 ? step(length(p - vec2(14., 16.6)), 9.) : 0.;
  vec2 a = curve(0.);
  for (int i = 1; i <= 26; i++) {
    vec2 b = curve(float(i) / 26.), pa = p - a, ba = b - a;
    d = min(d, length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)));
    if (p.y >= a.y && p.y < b.y && p.x < mix(a.x, b.x, (p.y - a.y) / (b.y - a.y))) inside = 1.;
    a = b;
  }
  return inside > .5 ? -d : d;
}
vec3 light(vec3 col, vec2 p, vec2 c, float r, vec3 tint, float way){
  float a = way * (.22 + .65 * sin(swirl * (way > 0. ? 1. : 1.28))), s = sin(a), k = cos(a);
  c = vec2(14., 16.) + mat2(k, s, -s, k) * (c - vec2(14., 16.)) - look * .8;
  float on = .5 + .5 * erf((r - length(p - c)) / 2.97);
  return mix(col, lin(tint), on * (1. - exp(-r * r / 8.82)));
}
void main(){
  vec2 p = vec2(14., 14.9) + (gl_FragCoord.xy / size - .5) * vec2(30., -30.);
  float d = shape(p), px = 30. / size;
  vec3 col = lin(vec3(.184, .608, 1.));
  col = light(col, p, vec2(17.5, 11.), 5., vec3(.310, .941, 1.), 1.);
  col = light(col, p, vec2(8.5, 19.), 5., vec3(.122, .490, 1.), -1.);
  col = light(col, p, vec2(18., 22.5), 4., vec3(.416, .471, 1.), 1.);
  col = light(col, p, vec2(11., 8.), 3.5, vec3(.561, .902, 1.), -1.);
  col = pow(col, vec3(1. / 2.2));
  col = mix(col, vec3(dot(col, vec3(.3, .5, .2))) * vec3(.80, .94, 1.08), sleep * .55);
  col = mix(col, vec3(1.), .5 * (erf((d + 1.) / .99) - erf((d - 1.) / .99)));
  // the mask slides over the curve of the drop, so it narrows a little as it turns away
  vec2 m = (p - vec2(14., 17.) - look * vec2(1.5, 1.2)) / vec2(1. - abs(look.x) * .07, 1. - abs(look.y) * .06 - sleep * .22);
  vec2 q = abs(m) - vec2(6., 3.8) + 3.6;
  float mask = min(max(q.x, q.y), 0.) + length(max(q, 0.)) - 3.6;
  vec2 g0 = vec2(-2.9, -1.6) + look * .5, g1 = vec2(-3.7, .8) + look * .5;
  g0 = mix(g0, vec2(-1.7, .3), sleep); g1 = mix(g1, vec2(-3.9, .3), sleep);
  vec2 ba = g1 - g0; float glint = length(m - g0 - ba * clamp(dot(m - g0, ba) / dot(ba, ba), 0., 1.)) - .45;
  col = mix(col, vec3(.051), smoothstep(px, -px, mask));
  col = mix(col, vec3(1.), smoothstep(px, -px, glint) * mix(.75, .45, sleep));
  float body = smoothstep(px, -px, d);
  float halo = .34 * (.5 + .5 * erf((8. - length(p - vec2(14., 19.))) / 3.4)) * smoothstep(15., 12.6, length(p - vec2(14., 14.9))) * (1. - sleep * .6);
  gl_FragColor = vec4(mix(vec3(.227, .651, 1.) * halo, col, body), body + halo * (1. - body));
}`;
