import { useCallback, useRef, useState } from "react";
import { PerspectiveCamera, Scene } from "three";
import { createPortal, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import Ball from "./Ball";
import SceneReady from "./SceneReady";

function createView() {
  // The same camera that <Canvas> creates by default
  const camera = new PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.z = 5;
  const clock = { elapsedTime: 0 };

  return {
    scene: new Scene(),
    // Overrides the state of the shared canvas for everything inside this view
    state: { camera, clock },
    setTime: (time) => {
      clock.elapsedTime = time;
    },
  };
}

// One ball with its own scene, camera and clock, drawn into the part of the shared canvas
// that lies under its tile
function BallView({ name, icon, tile, onReady }) {
  const [view] = useState(createView);
  const isMoved = useRef(true);
  const lastSize = useRef(null);
  const handleReady = useCallback(() => onReady(name), [name, onReady]);

  // Every frame draws all balls, but a ball floats on only when it is dragged itself or after
  // a scroll or resize (a new `size`). Otherwise dragging one ball would move the others too.
  useFrame(({ clock, size }) => {
    if (!isMoved.current && lastSize.current === size) return;
    isMoved.current = false;
    lastSize.current = size;
    view.setTime(clock.elapsedTime);
  }, -2);

  // A positive priority turns off the automatic render of the shared canvas
  useFrame(({ gl }) => {
    const canvas = gl.domElement.getBoundingClientRect();
    const { left, bottom, width, height } = tile.getBoundingClientRect();
    const area = [left - canvas.left, canvas.bottom - bottom, width, height];
    gl.setViewport(...area);
    gl.setScissor(...area);
    gl.setScissorTest(true);
    gl.render(view.scene, view.state.camera);
  }, 1);

  return createPortal(
    <>
      <OrbitControls
        domElement={tile}
        enableZoom={false}
        onChange={() => {
          isMoved.current = true;
        }}
      />
      <Ball imgUrl={icon} />
      <SceneReady onReady={handleReady} />
    </>,
    view.scene,
    view.state
  );
}

export default BallView;
