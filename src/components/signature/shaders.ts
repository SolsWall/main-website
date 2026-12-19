/**
 * Signature pixel-light surface.
 *
 * Every square is one GPU instance. Its position is not stored anywhere: the vertex
 * shader derives (u, v) from gl_InstanceID, places the point on a twisting, waving
 * ribbon that sweeps along a circular arc, works out the local surface normal by
 * finite differences, and lights it. Squares are screen-aligned billboards so they
 * stay perfectly square at any angle; their size follows perspective, so nearer
 * parts of the surface read as nearer.
 *
 * Two passes share the shader: a sparse, soft "glow" pass (uGlow = 1) drawn first,
 * then the crisp core squares. Both blend additively, so overlaps read as light.
 */

export const VERT = /* glsl */ `#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec2 aCorner;

uniform mat4 uProj;
uniform mat4 uView;
uniform vec3 uCam;
uniform float uDist;      // camera distance to the z = 0 plane
uniform vec2 uRes;        // drawing buffer size, device px
uniform float uTime;      // seconds

uniform ivec2 uGrid;      // columns along the ribbon, rows across it
uniform int uStep;        // instance stride (glow pass draws a sparser grid)
uniform float uPx;        // square size in device px at the reference depth
uniform float uGlow;      // 0 = crisp squares, 1 = soft glow pass

uniform mat3 uRot;        // layer orientation
uniform vec3 uOffset;     // layer position
uniform float uScale;

uniform vec4 uArc;        // radius, start angle, end angle, ribbon width
uniform vec4 uTwist;      // base angle, amplitude, frequency, speed
uniform vec4 uWaveA;      // amplitude, frequency along, frequency across, speed
uniform vec4 uWaveB;
uniform vec4 uBend;       // z amplitude, z frequency, radial amplitude, radial frequency
uniform vec4 uLight;      // core, lane, pulse, rim weights
uniform vec4 uRed;        // fixed red: position, width, amount; travelling red amount
uniform vec4 uTone;       // gain, flow speed, seed, pulse count
uniform vec3 uPointer;    // pointer position on the z = 0 plane, amount

out vec3 vColor;
out float vAlpha;
out vec2 vQuad;

float hash(float n) { return fract(sin(n) * 43758.5453123); }

vec3 surf(float u, float v, float t) {
  float a = mix(uArc.y, uArc.z, u);
  vec3 radial = vec3(cos(a), sin(a), 0.0);
  vec3 tang = vec3(-radial.y, radial.x, 0.0);

  float s = uTone.z; // seed: shifts every phase so each placement has its own shape

  // spine: a gentle arc (origin at its midpoint) carrying travelling meanders,
  // in the arc plane and in depth, each with a second harmonic for a freer flow
  float r = uArc.x
          + uBend.z * sin(u * uBend.w - t * 0.35 + s * 1.3)
          + uBend.z * 0.35 * sin(u * uBend.w * 2.1 + t * 0.27 + s * 0.7);
  float mid = 0.5 * (uArc.y + uArc.z);
  vec3 c = radial * r - uArc.x * vec3(cos(mid), sin(mid), 0.0);
  c.z += uBend.x * sin(u * uBend.y + t * 0.4 + s)
       + uBend.x * 0.4 * sin(u * uBend.y * 1.9 - t * 0.31 + s * 2.3);

  // cross-section direction twists slowly along the ribbon
  float th = uTwist.x + uTwist.y * sin(u * uTwist.z + t * uTwist.w + s * 0.9);
  vec3 dir = cos(th) * radial + sin(th) * vec3(0.0, 0.0, 1.0);
  vec3 nrm = cross(tang, dir);

  float taper = mix(0.35, 1.0, smoothstep(0.0, 0.22, u) * smoothstep(1.0, 0.78, u));
  float w = (v - 0.5) * uArc.w * taper;

  // two travelling waves displace the fabric along its normal
  float d = uWaveA.x * sin(u * uWaveA.y + v * uWaveA.z - t * uWaveA.w)
          + uWaveB.x * sin(u * uWaveB.y + v * uWaveB.z - t * uWaveB.w);

  return uRot * ((c + dir * w + nrm * d) * uScale) + uOffset;
}

void main() {
  int gc = (uGrid.x + uStep - 1) / uStep;
  int ix = (gl_InstanceID % gc) * uStep;
  int iy = (gl_InstanceID / gc) * uStep;
  float u = (float(ix) + 0.5) / float(uGrid.x);
  float v = (float(iy) + 0.5) / float(uGrid.y);
  float t = uTime * uTone.y;

  vec3 p = surf(u, v, t);
  float eu = 1.0 / float(uGrid.x);
  float ev = 1.0 / float(uGrid.y);
  vec3 n = normalize(cross(surf(u + eu, v, t) - surf(u - eu, v, t), surf(u, v + ev, t) - surf(u, v - ev, t)));

  // very gentle swell toward the pointer
  vec2 dp = p.xy - uPointer.xy;
  p.z += uPointer.z * 0.07 * exp(-dot(dp, dp) * 2.5);

  vec3 V = normalize(uCam - p);
  float facing = abs(dot(n, V));
  float rim = pow(1.0 - facing, 2.0);
  float key = abs(dot(n, normalize(vec3(-0.45, 0.7, 0.55))));

  float h = hash(float(ix) * 12.9898 + float(iy) * 78.233 + uTone.z * 17.0);

  // light: a soft core along the middle, a highlight lane that wanders across the
  // width, and pulses that travel the length of the ribbon
  float across = 1.0 - abs(v - 0.5) * 2.0;
  float core = pow(max(across, 0.0), 2.2);
  float lanePos = 0.5 + 0.3 * sin(u * 3.4 - t * 0.33 + uTone.z);
  float lane = exp(-pow((v - lanePos) / 0.065, 2.0));
  float ph = fract(u * uTone.w - t * 0.05 + uTone.z * 0.13);
  float pulse = exp(-pow((ph - 0.5) / 0.06, 2.0));
  float ends = smoothstep(0.0, 0.1, u) * smoothstep(1.0, 0.9, u);
  float twinkle = 0.8 + 0.2 * sin(uTime * (0.4 + h * 1.1) + h * 40.0);
  float dist = length(uCam - p);
  float depth = clamp(1.0 - (dist - uDist) * 0.22, 0.3, 1.3);

  float I = (uLight.x * core + uLight.y * lane + uLight.z * pulse * (0.3 + core))
          * (0.4 + uLight.w * rim + 0.35 * key) * twinkle * ends * depth * uTone.x;
  if (I < h * 0.22) I *= 0.3; // sparse, dithered falloff at the dim edges
  I = I < 0.9 ? I : 0.9 + (1.0 - exp(-(I - 0.9) * 1.6)) * 0.45; // soft knee: highlights stay textured

  // crimson: one fixed zone per layer plus a slow pass that sweeps the ribbon
  float rT = fract(uTime * 0.016 + uTone.z * 0.29);
  float rPos = mix(-0.4, 1.4, rT);
  float red = clamp(exp(-pow((u - rPos) / 0.1, 2.0)) * uRed.w + exp(-pow((u - uRed.x) / max(uRed.y, 0.001), 2.0)) * uRed.z, 0.0, 1.0);

  float k = clamp(I, 0.0, 1.4);
  vec3 cb = mix(vec3(0.02, 0.06, 0.30), vec3(0.13, 0.36, 1.0), smoothstep(0.0, 0.45, k));
  cb = mix(cb, vec3(0.55, 0.74, 1.0), smoothstep(0.55, 0.95, k));
  cb = mix(cb, vec3(0.96, 0.98, 1.0), smoothstep(0.95, 1.35, k));
  vec3 cr = mix(vec3(0.30, 0.01, 0.05), vec3(0.90, 0.13, 0.22), smoothstep(0.0, 0.45, k));
  cr = mix(cr, vec3(1.0, 0.62, 0.68), smoothstep(0.8, 1.3, k));
  vColor = mix(cb, cr, red);

  vec4 clip = uProj * uView * vec4(p, 1.0);
  float persp = uDist / clip.w;
  float size;
  if (uGlow > 0.5) {
    if (I < 0.3) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    size = uPx * float(uStep) * 3.8 * persp;
    vAlpha = (I - 0.3) * 0.24;
  } else {
    if (I < 0.03) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    size = uPx * persp * mix(0.5, 1.0, smoothstep(0.05, 0.8, I));
    vAlpha = clamp(I, 0.0, 0.92);
  }
  vQuad = aCorner;
  clip.xy += aCorner * (size / uRes) * clip.w;
  gl_Position = clip;
}
`;

export const FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec3 vColor;
in float vAlpha;
in vec2 vQuad;
uniform float uGlow;
out vec4 outColor;
void main() {
  float a = vAlpha;
  if (uGlow > 0.5) a *= exp(-dot(vQuad, vQuad) * 3.0);
  outColor = vec4(vColor * a, a);
}
`;
