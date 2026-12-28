import { lazy } from "react";

// If a 3D chunk fails to download, only that scene stays empty and the rest of the page works
const lazyScene = (load) => lazy(() => load().catch(() => ({ default: () => null })));

const EarthCanvas = lazyScene(() => import("./Earth"));
const BallsCanvas = lazyScene(() => import("./BallsCanvas"));
const ComputersCanvas = lazyScene(() => import("./Computers"));
const StarsCanvas = lazyScene(() => import("./Stars"));

export { EarthCanvas, BallsCanvas, ComputersCanvas, StarsCanvas };
