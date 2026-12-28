import { useProgress } from "@react-three/drei";

import Loader from "../Loader";

// Rendered next to <Canvas>, not inside it
function SceneLoader() {
  const progress = useProgress((state) => state.progress);

  return <Loader progress={progress} />;
}

export default SceneLoader;
