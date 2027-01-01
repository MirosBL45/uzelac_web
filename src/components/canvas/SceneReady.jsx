import { useEffect } from "react";

// Placed inside the <Suspense> of a scene: the effect runs only when everything in it is loaded
function SceneReady({ onReady }) {
  useEffect(() => {
    onReady(true);
  }, [onReady]);

  return null;
}

export default SceneReady;
