import { useSyncExternalStore } from "react";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

import { getPercent } from "../utils/models";

const percents = new Map(); // model url -> downloaded percent
const listeners = new Set();

function setPercent(url, percent) {
  percents.set(url, percent);
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Loads one of the models from utils/models.js. Works only inside <Canvas>.
// Used instead of drei useGLTF, which does not report how much is downloaded.
export function useModel({ url, size }) {
  return useLoader(
    GLTFLoader,
    url,
    (loader) => loader.setMeshoptDecoder(MeshoptDecoder),
    (e) => setPercent(url, getPercent(e.loaded, size))
  );
}

export function useModelPercent({ url }) {
  return useSyncExternalStore(subscribe, () => percents.get(url) ?? 0);
}
