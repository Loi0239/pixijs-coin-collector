import { Graphics } from "pixi.js";
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  PLAYER_RADIUS,
  PLAYER_SPEED,
} from "./constants";
import type { Keys } from "./types";

export function createPlayer(): Graphics {
  const player = new Graphics();

  player.circle(0, 0, PLAYER_RADIUS);
  player.fill("#4ade80");

  player.x = GAME_WIDTH / 2;
  player.y = GAME_HEIGHT / 2;

  return player;
}

export function updatePlayer(player: Graphics, keys: Keys): void {
  let speed = PLAYER_SPEED;

  if (keys["arrowup"] || keys["w"]) {
    player.y -= speed;
  }

  if (keys["arrowdown"] || keys["s"]) {
    player.y += speed;
  }

  if (keys["arrowleft"] || keys["a"]) {
    player.x -= speed;
  }

  if (keys["arrowright"] || keys["d"]) {
    player.x += speed;
  }

  player.x = Math.max(PLAYER_RADIUS, Math.min(GAME_WIDTH - PLAYER_RADIUS, player.x));
  player.y = Math.max(PLAYER_RADIUS, Math.min(GAME_HEIGHT - PLAYER_RADIUS, player.y));
}

export function resetPlayer(player: Graphics): void {
  player.x = GAME_WIDTH / 2;
  player.y = GAME_HEIGHT / 2;
}