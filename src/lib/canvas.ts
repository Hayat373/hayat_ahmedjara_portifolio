export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Size a canvas to its box. Returns CSS pixel size; context is scaled to match. */
export function fit(canvas: HTMLCanvasElement, maxDpr = 2) {
  const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio || 1, maxDpr);
  canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
  canvas.getContext('2d')!.setTransform(d, 0, 0, d, 0, 0);
  return { w, h };
}
