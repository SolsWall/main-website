/**
 * Compositions for the signature surface. A composition is one or more ribbon
 * layers; each layer is a band of squares swept along a gently curved path that
 * meanders, twists and waves. World units: the visible height at depth 0 is 2
 * (y from -1 to 1), the visible width is 2 × aspect.
 */

type V4 = [number, number, number, number];

export type Layer = {
  /** path radius, start angle, end angle (rad), ribbon width */
  arc: V4;
  /** base angle (rad; 0 = band lies flat in the path plane, π/2 = band stands up), amplitude, frequency, speed */
  twist: V4;
  waveA: V4;
  waveB: V4;
  /** depth meander amplitude, frequency; in-plane meander amplitude, frequency */
  bend: V4;
  /** core, lane, pulse, rim */
  light: V4;
  /** fixed red position (0–1 along the ribbon), width, amount; travelling red amount */
  red: V4;
  /** gain, flow speed, seed, pulse count */
  tone: V4;
  /** orientation, radians */
  rot: [number, number, number];
  /** ribbon midpoint: x in half-widths, y in half-heights, z in world units */
  anchor: [number, number, number];
  scale: number;
  /** target spacing between squares, CSS px */
  pitch: number;
};

export type Composition = {
  /** camera drift and pointer response, radians */
  camera: { drift: number; pointer: number };
  layers: (aspect: number) => Layer[];
};

const deg = (d: number) => (d * Math.PI) / 180;

/** A path of the given length on a circle of radius `bow`, centred on its midpoint. */
const path = (length: number, bow: number, width: number): V4 => {
  const span = length / bow;
  return [bow, Math.PI / 2 + span / 2, Math.PI / 2 - span / 2, width];
};

const calmWaves = { waveA: [0.04, 10, 5, 0.8] as V4, waveB: [0.02, 17, -7, 1.2] as V4 };

export const compositions = {
  /** Hero: a free-flowing ribbon rising through the right half, crimson at its root. */
  hero: {
    camera: { drift: 0.05, pointer: 0.045 },
    layers: (aspect) => {
      const p = aspect < 1;
      return [
        {
          arc: path(p ? 2.4 : 4.0, p ? 2.4 : 3.4, p ? 0.5 : 0.72),
          twist: [0.3, 1.0, 2.6, 0.2],
          ...calmWaves,
          bend: [0.3, 3.2, p ? 0.16 : 0.22, 4.2],
          light: [0.8, 1.15, 0.85, 0.85],
          red: [0.05, 0.09, 0.9, 0.6],
          tone: [1.65, 1, 0, 1.3],
          rot: [0.2, -0.45, deg(p ? 72 : 58)],
          anchor: p ? [0.35, -0.42, 0] : [0.44, 0.06, 0],
          scale: 1,
          pitch: 6,
        },
        {
          arc: path(p ? 2.5 : 3.8, p ? 2.8 : 3.6, p ? 0.34 : 0.45),
          twist: [0.6, 0.8, 2.0, -0.16],
          waveA: [0.05, 7, 4, 0.6],
          waveB: [0.02, 13, -5, 1.0],
          bend: [0.35, 2.6, p ? 0.18 : 0.25, 3.4],
          light: [0.6, 0.9, 0.7, 1.2],
          red: [0, 0, 0, 0.35],
          tone: [1.05, 0.8, 4.7, 1],
          rot: [0.2, -0.45, deg(p ? 76 : 62)],
          anchor: p ? [0.5, -0.32, -1] : [0.62, 0.1, -1],
          scale: 1,
          pitch: 7,
        },
      ];
    },
  },

  /** About: a calmer, horizontal S that crosses its frame. */
  about: {
    camera: { drift: 0.04, pointer: 0.03 },
    layers: (aspect) => [
      {
        arc: path(2 * aspect * 1.1, 4.5, 0.6),
        twist: [0.2, 1.2, 2.2, 0.14],
        ...calmWaves,
        bend: [0.25, 3, 0.3, 3.6],
        light: [0.8, 1.1, 0.7, 1.1],
        red: [0, 0, 0, 0.3],
        tone: [1.7, 0.8, 1.9, 1.1],
        rot: [0.35, 0.25, deg(-10)],
        anchor: [0, 0, 0],
        scale: 1,
        pitch: 5,
      },
    ],
  },

  /** Services: a long, low ribbon that drifts along the lower right. */
  services: {
    camera: { drift: 0.035, pointer: 0.03 },
    layers: (aspect) => {
      const p = aspect < 1;
      return [
        {
          arc: path(2 * aspect * (p ? 1.3 : 0.85), 5, p ? 0.38 : 0.5),
          twist: [0.4, 1.1, 2.4, 0.16],
          ...calmWaves,
          bend: [0.3, 3.4, 0.22, 3.8],
          light: [0.8, 1.1, 0.8, 1.1],
          red: [0.92, 0.07, 0.6, 0.3],
          tone: [1.55, 0.85, 2.6, 1.2],
          rot: [0.5, -0.25, deg(p ? 18 : 9)],
          anchor: p ? [0.1, -0.62, 0] : [0.4, -0.42, 0],
          scale: 1,
          pitch: 6,
        },
      ];
    },
  },

  /** Work: a tighter curl standing on the right, quiet enough to sit beside project imagery. */
  work: {
    camera: { drift: 0.04, pointer: 0.035 },
    layers: (aspect) => {
      const p = aspect < 1;
      return [
        {
          arc: path(p ? 1.8 : 2.8, p ? 1.6 : 2.4, p ? 0.45 : 0.7),
          twist: [0.4, 0.9, 2.2, 0.16],
          ...calmWaves,
          bend: [0.25, 2.4, 0.06, 2.6],
          light: [0.8, 1.1, 0.8, 1.1],
          red: [0.95, 0.06, 0.7, 0.3],
          tone: [1.6, 0.85, 3.4, 1.2],
          rot: [0.25, -0.55, deg(p ? 100 : 108)],
          anchor: p ? [0.45, -0.5, 0] : [0.62, -0.05, 0],
          scale: 1,
          pitch: 6,
        },
      ];
    },
  },

  /** Call to action: a ribbon flowing in from the right toward the button, ending in red. */
  cta: {
    camera: { drift: 0.04, pointer: 0.04 },
    layers: (aspect) => {
      const p = aspect < 1.2;
      return [
        {
          arc: path(2 * aspect * (p ? 1.1 : 0.75), p ? 2.6 : 3.4, p ? 0.42 : 0.55),
          twist: [0.35, 1.1, 2.4, 0.2],
          ...calmWaves,
          bend: [0.28, 3, 0.16, 3.6],
          light: [0.8, 1.15, 0.9, 1.1],
          red: [0.9, 0.1, 0.95, 0.4],
          tone: [1.8, 1, 5.3, 1.3],
          rot: [0.25, 0.3, deg(p ? 195 : 200)],
          anchor: p ? [0.1, -0.45, 0] : [0.42, -0.05, 0],
          scale: 1,
          pitch: 6,
        },
      ];
    },
  },
} satisfies Record<string, Composition>;

export type CompositionName = keyof typeof compositions;
