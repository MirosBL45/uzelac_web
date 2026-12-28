import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";

import ModelLoader from "./ModelLoader";
import SceneControls from "./SceneControls";
import SceneReady from "./SceneReady";
import { useModel } from "../../hooks/useModel";
import { PLANET_MODEL } from "../../utils/models";

function Earth() {
  const earth = useModel(PLANET_MODEL);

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
      {!ready && <ModelLoader model={PLANET_MODEL} />}
    </>
  );
}

export default EarthCanvas;
