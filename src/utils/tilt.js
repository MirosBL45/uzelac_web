// Same defaults and math as react-tilt 1.0.2 (the library the site used before)
export const TILT_DEFAULTS = {
  max: 35,
  perspective: 1000,
  easing: "cubic-bezier(.03,.98,.52,.99)",
  scale: 1.1,
  speed: 1000,
  reset: true,
};

const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

/**
 * Transform for a pointer position over the element.
 * The tilt range is ±max/2 on each axis, exactly like react-tilt.
 * @param {{ clientX: number, clientY: number }} pointer
 * @param {{ left: number, top: number, width: number, height: number }} box
 * @param {{ max: number, perspective: number, scale: number }} settings
 */
export function getTiltTransform(pointer, box, { max, perspective, scale }) {
  const x = clamp01((pointer.clientX - box.left) / box.width);
  const y = clamp01((pointer.clientY - box.top) / box.height);
  const rotateY = (max / 2 - x * max).toFixed(2);
  const rotateX = (y * max - max / 2).toFixed(2);

  return `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
}

export function getResetTransform(perspective) {
  return `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
}

export function getTiltTransition(speed, easing) {
  return `${speed}ms ${easing}`;
}
