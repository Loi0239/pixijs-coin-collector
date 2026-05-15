import { Application } from "pixi.js";
import { GAME_HEIGHT, GAME_WIDTH } from "./constants";
import { createKeyboardInput } from "./input";
import { createPlayer, updatePlayer } from "./player";
import "./style.css";

const app = new Application();

await app.init({
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  background: "#1e1e2f",
});

document.body.appendChild(app.canvas);

const keys = createKeyboardInput();

const player = createPlayer();
app.stage.addChild(player);

app.ticker.add(() => {
  updatePlayer(player, keys);
});