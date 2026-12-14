import { useEffect, useRef } from "react";

import {
  TILT_DEFAULTS,
  getResetTransform,
  getTiltTransform,
  getTiltTransition,
} from "../utils/tilt";

// Mouse-only tilt that behaves like react-tilt: the transition is used only for
// `speed` ms after the mouse enters and when it leaves, so the card follows the
// mouse directly in between. Touch input is not handled.
function useTilt(options) {
  const settings = { ...TILT_DEFAULTS, ...options };
  const ref = useRef(null);
  const box = useRef(null);
  const moveFrame = useRef(null);
  const resetFrame = useRef(null);
  const transitionTimeout = useRef(null);

  function setTransition() {
    const el = ref.current;
    clearTimeout(transitionTimeout.current);
    el.style.transition = getTiltTransition(settings.speed, settings.easing);
    transitionTimeout.current = setTimeout(() => {
      el.style.transition = "";
    }, settings.speed);
  }

  function onMouseEnter() {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    box.current = {
      left: rect.left,
      top: rect.top,
      width: el.offsetWidth,
      height: el.offsetHeight,
    };
    el.style.willChange = "transform";
    setTransition();
  }

  function onMouseMove(e) {
    if (!box.current) return;
    const pointer = { clientX: e.clientX, clientY: e.clientY };
    cancelAnimationFrame(moveFrame.current);
    moveFrame.current = requestAnimationFrame(() => {
      ref.current.style.transform = getTiltTransform(pointer, box.current, settings);
      moveFrame.current = null;
    });
  }

  function onMouseLeave() {
    setTransition();
    if (settings.reset) {
      resetFrame.current = requestAnimationFrame(() => {
        ref.current.style.transform = getResetTransform(settings.perspective);
      });
    }
  }

  useEffect(() => {
    return () => {
      clearTimeout(transitionTimeout.current);
      cancelAnimationFrame(moveFrame.current);
      cancelAnimationFrame(resetFrame.current);
    };
  }, []);

  return { ref, handlers: { onMouseEnter, onMouseMove, onMouseLeave } };
}

export default useTilt;
