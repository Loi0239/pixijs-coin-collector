import { Graphics } from "pixi.js";

export function isCircleColliding(
  a: Graphics,
  b: Graphics,
  minDistance: number
): boolean {
  const dx = a.x - b.x;
  const dy = a.y - b.y;

  const distance = Math.sqrt(dx * dx + dy * dy);

  return distance < minDistance;
}