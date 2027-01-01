import { Suspense, useEffect, useReducer, useState } from "react";
import { Canvas, useStore } from "@react-three/fiber";

import { technologies } from "../../allText/technologies";
import BallView from "./BallView";
import SceneLoader from "./SceneLoader";

// Resizing clears the canvas, so draw at once instead of showing it empty for one frame
function RedrawOnResize() {
  const store = useStore();

  useEffect(() => {
    return store.subscribe(({ size, viewport, advance }, previous) => {
      const isResized =
        size.width !== previous.size.width ||
        size.height !== previous.size.height ||
        viewport.dpr !== previous.viewport.dpr;
      if (isResized) advance(performance.now());
    });
  }, [store]);

  return null;
}

// All balls share one canvas (one WebGL context) that lies under a grid of empty tiles.
// The tiles keep the layout, the tooltip and the cursor, and receive the dragging.
function BallsCanvas() {
  const [grid, setGrid] = useState(null);
  const [loaded, addLoaded] = useReducer((names, name) => [...names, name], []);

  return (
    <div className="relative">
      <div className="absolute inset-0">
        {grid && (
          <Canvas frameloop="demand">
            {technologies.map((technology, index) => (
              <Suspense key={technology.name} fallback={null}>
                <BallView
                  name={technology.name}
                  icon={technology.icon}
                  tile={grid.children[index]}
                  onReady={addLoaded}
                />
              </Suspense>
            ))}
            <RedrawOnResize />
          </Canvas>
        )}
      </div>
      <div ref={setGrid} className="relative flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology) => (
          <div
            title={`Uzelac Light ${technology.name}`}
            key={technology.name}
            className="relative w-28 h-28 cursor-pointer"
          >
            {!loaded.includes(technology.name) && <SceneLoader />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BallsCanvas;
