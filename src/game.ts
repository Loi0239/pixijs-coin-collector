import { Application,Container, Graphics, Text } from "pixi.js";
import {
  COIN_RADIUS,
  GAME_DURATION,
  GAME_HEIGHT,
  GAME_WIDTH,
  PLAYER_RADIUS,
} from "./constants";
import { createCoin, respawnCoin } from "./coin";
import { isCircleColliding } from "./collision";
import { createKeyboardInput } from "./input";
import { createPlayer, resetPlayer, updatePlayer } from "./player";
import type { Keys } from "./types";

export class Game {
  private app: Application;
  private keys: Keys;

  private player: Graphics;
  private coin: Graphics;

  private scoreText: Text;
  private timerText: Text;
  private gameOverText: Text;

  private score = 0;
  private timeLeft = GAME_DURATION;
  private elapsedTime = 0;
  private isGameOver = false;

  constructor(app: Application) {
    this.app = app;
    this.keys = createKeyboardInput();

    this.player = createPlayer();
    this.coin = createCoin();

    this.scoreText = new Text({
      text: "Score: 0",
      style: {
        fill: "#ffffff",
        fontSize: 24,
      },
    });

    this.timerText = new Text({
      text: `Time: ${GAME_DURATION}`,
      style: {
        fill: "#ffffff",
        fontSize: 24,
      },
    });

    this.gameOverText = new Text({
      text: "",
      style: {
        fill: "#ffffff",
        fontSize: 36,
        align: "center",
      },
    });

    this.setupUI();
    this.setupRestartInput();
  }

  public start(): void {
    const background = this.createBackground();

    this.app.stage.addChild(background);
    this.app.stage.addChild(this.coin);
    this.app.stage.addChild(this.player);
    this.app.stage.addChild(this.scoreText);
    this.app.stage.addChild(this.timerText);
    this.app.stage.addChild(this.gameOverText);

    this.app.ticker.add((ticker) => {
      this.update(ticker.deltaMS);
    });
  }

  private setupUI(): void {
    this.scoreText.x = 20;
    this.scoreText.y = 20;

    this.timerText.x = GAME_WIDTH - 130;
    this.timerText.y = 20;

    this.gameOverText.anchor.set(0.5);
    this.gameOverText.x = GAME_WIDTH / 2;
    this.gameOverText.y = GAME_HEIGHT / 2;
  }

  private setupRestartInput(): void {
    window.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "r" && this.isGameOver) {
        this.restart();
      }
    });
  }

  private update(deltaMS: number): void {
    if (this.isGameOver) {
      return;
    }

    updatePlayer(this.player, this.keys);
    this.updateCoinAnimation();
    this.checkCoinCollision();
    this.updateTimer(deltaMS);
  }

  private updateCoinAnimation(): void {
    this.coin.rotation += 0.05;

    const scale = 1 + Math.sin(Date.now() * 0.005) * 0.1;
    this.coin.scale.set(scale);
  }

  private checkCoinCollision(): void {
    const collisionDistance = PLAYER_RADIUS + COIN_RADIUS;

    if (isCircleColliding(this.player, this.coin, collisionDistance)) {
      this.score += 1;
      this.scoreText.text = `Score: ${this.score}`;
      respawnCoin(this.coin);
    }
  }

  private updateTimer(deltaMS: number): void {
    this.elapsedTime += deltaMS / 1000;

    if (this.elapsedTime >= 1) {
      this.timeLeft -= 1;
      this.elapsedTime = 0;

      this.timerText.text = `Time: ${this.timeLeft}`;

      if (this.timeLeft <= 0) {
        this.endGame();
      }
    }
  }

  private endGame(): void {
    this.isGameOver = true;
    this.gameOverText.text = `Game Over\nFinal Score: ${this.score}\nPress R to Restart`;
  }

  private restart(): void {
    this.score = 0;
    this.timeLeft = GAME_DURATION;
    this.elapsedTime = 0;
    this.isGameOver = false;

    this.scoreText.text = "Score: 0";
    this.timerText.text = `Time: ${GAME_DURATION}`;
    this.gameOverText.text = "";

    resetPlayer(this.player);
    respawnCoin(this.coin);
  }

  private createBackground(): Container {
    const background = new Container();

    const grid = new Graphics();

    grid.rect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    grid.fill("#1e1e2f");

    for (let x = 0; x <= GAME_WIDTH; x += 40) {
        grid.moveTo(x, 0);
        grid.lineTo(x, GAME_HEIGHT);
    }

    for (let y = 0; y <= GAME_HEIGHT; y += 40) {
        grid.moveTo(0, y);
        grid.lineTo(GAME_WIDTH, y);
    }

    grid.stroke({
        width: 1,
        color: "#2d2d44",
        alpha: 0.5,
    });

    background.addChild(grid);

    return background;
  }
}