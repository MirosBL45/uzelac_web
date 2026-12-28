import { useSyncExternalStore } from "react";

// Phones and tablets: no hover and an imprecise pointer
const mediaQuery = window.matchMedia("(hover: none) and (pointer: coarse)");

function subscribe(onChange) {
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function useIsTouchDevice() {
  return useSyncExternalStore(subscribe, () => mediaQuery.matches);
}

export default useIsTouchDevice;
