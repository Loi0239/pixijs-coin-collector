import { Graphics } from "pixi.js";
import { COIN_RADIUS, GAME_HEIGHT, GAME_WIDTH } from "./constants";
import type { Position } from "./types";

export function getRandomPosition(margin = 40): Position {
  return {
    x: Math.random() * (GAME_WIDTH - margin * 2) + margin,
    y: Math.random() * (GAME_HEIGHT - margin * 2) + margin,
  };
}

export function createCoin(): Graphics {
  const coin = new Graphics();

  coin.circle(0, 0, COIN_RADIUS);
  coin.fill("#facc15");

  const position = getRandomPosition();
  coin.x = position.x;
  coin.y = position.y;

  return coin;
}

export function respawnCoin(coin: Graphics): void {
  const position = getRandomPosition();
  coin.x = position.x;
  coin.y = position.y;
}