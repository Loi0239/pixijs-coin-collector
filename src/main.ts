import { Application } from "pixi.js";
import { GAME_HEIGHT, GAME_WIDTH } from "./constants";
import { createKeyboardInput } from "./input";
import { createPlayer, updatePlayer } from "./player";
import "./style.css";
import { Game } from "./game";

const app = new Application();

await app.init({
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  background: "#1e1e2f",
  antialias: true,
});

document.body.appendChild(app.canvas);

const game = new Game(app);
game.start();