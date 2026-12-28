import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Decal, Float, OrbitControls, Preload, useTexture } from "@react-three/drei";

import SceneLoader from "./SceneLoader";
import SceneReady from "./SceneReady";

function Ball(props) {
  const [decal] = useTexture([props.imgUrl]);

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          // color="#915eff"
          color="#fff8e6"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal position={[0, 0, 1]} map={decal} rotation={[2 * Math.PI, 0, 6.25]} flatShading />
      </mesh>
    </Float>
  );
}

function BallCanvas({ icon }) {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Canvas className="cursor-pointer" frameloop="demand">
        <Suspense fallback={null}>
          <OrbitControls enableZoom={false} />
          <Ball imgUrl={icon} />
          <SceneReady onReady={setReady} />
        </Suspense>
        <Preload all />
      </Canvas>
      {!ready && <SceneLoader />}
    </>
  );
}

export default BallCanvas;
