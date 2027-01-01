import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { getReleaseVelocity, isFlick, isSidewaysSwipe } from "../../utils/swipe";

// OrbitControls move the camera with a delay (damping). This drops what is left of that movement
// and keeps the camera where it is now.
function dropDamping(controls) {
  const position = controls.object.position.clone();
  controls.enableDamping = false;
  controls.update();
  controls.enableDamping = true;
  controls.object.position.copy(position);
}

// OrbitControls that leave the page scroll to the finger: a sideways swipe turns the scene,
// a swipe up or down scrolls the page. Nothing changes for a mouse.
// `onTouch` is called when a finger touches the scene, `onFlick` when it is released during
// a fast swipe. Both must be stable.
function SceneControls({ domElement, onTouch, onFlick, ...props }) {
  const controls = useRef(null);
  const canvasElement = useThree((state) => state.events.connected);
  const element = domElement || canvasElement;

  useEffect(() => {
    if (!element) return;
    let moves = [];
    let isTurning = false;

    const addMove = (e) => moves.push({ x: e.clientX, y: e.clientY, time: e.timeStamp });
    const handleDown = (e) => {
      if (e.pointerType !== "touch") return;
      moves = [];
      isTurning = false;
      addMove(e);
      onTouch?.();
    };
    // OrbitControls listen on the document, so they get no movement until the swipe is sideways.
    // Otherwise the first few pixels of every scroll would turn the scene too.
    const handleMove = (e) => {
      if (e.pointerType !== "touch" || moves.length === 0) return;
      addMove(e);
      isTurning ||= isSidewaysSwipe(e.clientX - moves[0].x, e.clientY - moves[0].y);
      if (!isTurning) e.stopPropagation();
    };
    const handleUp = (e) => {
      if (e.pointerType !== "touch" || !isTurning || !onFlick) return;
      const velocity = getReleaseVelocity(moves, e.timeStamp);
      if (!isFlick(velocity)) return;
      dropDamping(controls.current);
      onFlick(velocity);
    };
    element.addEventListener("pointerdown", handleDown);
    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerup", handleUp);
    // OrbitControls have just set this to "none", which blocks the scroll
    element.style.setProperty("touch-action", "pan-y pinch-zoom");

    return () => {
      element.removeEventListener("pointerdown", handleDown);
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerup", handleUp);
    };
  }, [element, onTouch, onFlick]);

  return <OrbitControls ref={controls} domElement={domElement} {...props} />;
}

export default SceneControls;
