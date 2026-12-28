// 3D models in public/. `size` is in bytes and is written here because the server does not always
// send it (Vercel leaves it out when it compresses a file). The test compares it with the files.
export const COMPUTER_MODEL = { url: "./desktop_pc/scene.glb", size: 6180392 };
export const PLANET_MODEL = { url: "./planet/scene.glb", size: 781476 };

export function getPercent(downloaded, size) {
  return Math.min((downloaded / size) * 100, 100);
}
