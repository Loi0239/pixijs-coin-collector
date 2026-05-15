import type { Keys } from "./types";

export function createKeyboardInput(): Keys {
  const keys: Keys = {};

  window.addEventListener("keydown", (event: KeyboardEvent) => {
    keys[event.key.toLowerCase()] = true;
  });

  window.addEventListener("keyup", (event: KeyboardEvent) => {
    keys[event.key.toLowerCase()] = false;
  });

  return keys;
}