import Loader from "../Loader";
import { useModelPercent } from "../../hooks/useModel";

// Like SceneLoader, but the percentage follows the downloaded megabytes of one model
function ModelLoader({ model }) {
  return <Loader progress={useModelPercent(model)} />;
}

export default ModelLoader;
