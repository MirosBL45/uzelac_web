import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";

import ModelLoader from "./ModelLoader";
import SceneControls from "./SceneControls";
import SceneReady from "./SceneReady";
import { useModel } from "../../hooks/useModel";
import { COMPUTER_MODEL } from "../../utils/models";

function Computers({ isMobile }) {
  const computer = useModel(COMPUTER_MODEL);

  return (
    <mesh>
      <hemisphereLight intensity={0.45} groundColor="black" />
      {/* <pointLight intensity={0} /> */}
      <pointLight intensity={20} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.3 : 0.75}
        position={isMobile ? [0, -1.5, -0.5] : [0, -3, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
}

function ComputersCanvas() {
  // check size of screen and then use it for 3D model
  // Set the initial value of the `isMobile` state variable
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 500px)").matches);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    // Add a listener for changes to the screen size
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    // Define a callback function to handle changes to the media query
    const handleMediaQueryChange = (e) => setIsMobile(e.matches);
    // Add the callback function as a listener for changes to the media query
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    // Remove the listener when the component is unmounted
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {windowWidth > 650 && (
        <>
          <Canvas
            className="cursor-pointer"
            frameloop="demand"
            shadows="percentage"
            camera={{ position: [20, 3, 5], fov: 25 }}
            title="Uzelac Light"
          >
            <Suspense fallback={null}>
              <SceneControls
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
              />
              <Computers isMobile={isMobile} />
              <SceneReady onReady={setReady} />
            </Suspense>
            <Preload all />
          </Canvas>
          {!ready && <ModelLoader model={COMPUTER_MODEL} />}
        </>
      )}
    </>
  );
}

export default ComputersCanvas;
