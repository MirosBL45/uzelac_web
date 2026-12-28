import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

import SceneControls from "./SceneControls";
import SceneLoader from "./SceneLoader";
import SceneReady from "./SceneReady";

function Earth() {
  const earth = useGLTF("./planet/scene.gltf");

  return <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />;
}

function EarthCanvas() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Canvas
        shadows="percentage"
        frameloop="demand"
        camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
      >
        <Suspense fallback={null}>
          <SceneControls
            autoRotate
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Earth />
          <SceneReady onReady={setReady} />
        </Suspense>
      </Canvas>
      {!ready && <SceneLoader />}
    </>
  );
}

export default EarthCanvas;
