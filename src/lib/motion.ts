export const motion = {
  y: 0,
  smoothY: 0,
  velocity: 0,
  progress: 0,
  reduced: false,
};

export const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);
