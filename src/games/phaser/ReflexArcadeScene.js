import Phaser from 'phaser';
import { ensureArcadeTextures } from './textures';
import { sfx } from '../../utils/sound';

export function createTapBallScene(_gameId, { onScoreUpdate, onGameOver }) {
  return class TapBallScene extends Phaser.Scene {
    constructor() {
      super('TapBall');
    }

    create() {
      ensureArcadeTextures(this);
      this.cameras.main.setBackgroundColor(0x162447);
      this.score = 0;
      this.combo = 1;
      this.ended = false;

      // Ground line
      this.add.rectangle(320, 412, 640, 16, 0x2bb656);

      this.ball = this.physics.add.sprite(320, 130, 'ball');
      this.ball.setGravityY(680);
      this.ball.setBounce(0.75, 0);
      this.ball.setCollideWorldBounds(true);
      this.ball.body.onWorldBounds = true;
      this.ball.setVelocity(Phaser.Math.Between(-140, 140), 0);
      this.ball.setInteractive({ useHandCursor: true });

      this.particles = this.add.particles(0, 0, 'particle', {
        speed: { min: 40, max: 160 },
        scale: { start: 0.8, end: 0 },
        tint: [0xf5c518, 0x38bdf8],
        lifespan: 300,
        emitting: false,
      });

      this.comboText = this.add.text(14, 12, 'Combo: x1', {
        fontSize: '16px',
        fontFamily: 'Baloo Chettan 2, sans-serif',
        fontStyle: 'bold',
        color: '#F5C518',
      });

      this.ball.on('pointerdown', (pointer) => {
        if (this.ended) return;
        const dx = this.ball.x - pointer.x;
        this.ball.setVelocity(dx * 5.5, -430);
        this.ball.setAngularVelocity(dx * 4);
        this.score += 10 * this.combo;
        this.combo = Math.min(5, this.combo + 1);
        this.comboText.setText(`Combo: x${this.combo}`);
        onScoreUpdate(this.score);
        sfx.score();
        this.particles.explode(10, this.ball.x, this.ball.y);
      });
    }

    update() {
      if (this.ended) return;
      if (this.ball.y >= 394) {
        this.ended = true;
        this.physics.pause();
        sfx.hit();
        onGameOver(this.score);
      }
    }
  };
}

export function createThiefPoliceScene(_gameId, { onScoreUpdate, onGameOver }) {
  return class ThiefPoliceScene extends Phaser.Scene {
    constructor() {
      super('ThiefPolice');
    }

    create() {
      ensureArcadeTextures(this);
      this.cameras.main.setBackgroundColor(0x0f172a);
      this.score = 0;
      this.lives = 3;
      this.ended = false;

      this.hud = this.add.text(14, 12, 'Lives: 🚓🚓🚓', {
        fontSize: '16px',
        fontFamily: 'Baloo Chettan 2, sans-serif',
        fontStyle: 'bold',
        color: '#F5C518',
      });

      this.particles = this.add.particles(0, 0, 'particle', {
        speed: { min: 50, max: 160 },
        scale: { start: 0.9, end: 0 },
        tint: [0x38bdf8, 0xf5c518],
        lifespan: 320,
        emitting: false,
      });

      this.spawnTarget();
    }

    spawnTarget() {
      if (this.ended) return;
      const x = Phaser.Math.Between(65, 575);
      const y = Phaser.Math.Between(70, 360);

      const target = this.add
        .text(x, y, '🦹', { fontSize: '46px' })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

      const ttl = Math.max(700, 1650 - this.score * 2);
      const timer = this.time.delayedCall(ttl, () => {
        if (!target.active || this.ended) return;
        target.destroy();
        this.lives -= 1;
        sfx.hit();
        this.cameras.main.shake(120, 0.008);
        this.hud.setText(`Lives: ${'🚓'.repeat(Math.max(0, this.lives))}`);
        if (this.lives <= 0) {
          this.ended = true;
          onGameOver(this.score);
        } else {
          this.spawnTarget();
        }
      });

      target.on('pointerdown', () => {
        if (this.ended) return;
        timer.remove(false);
        this.particles.explode(14, target.x, target.y);
        target.destroy();
        this.score += 20;
        onScoreUpdate(this.score);
        sfx.score();
        this.spawnTarget();
      });
    }
  };
}

export function createSnakeScene(_gameId, { onScoreUpdate, onGameOver }) {
  return class SnakeScene extends Phaser.Scene {
    constructor() {
      super('Snake');
    }

    create() {
      ensureArcadeTextures(this);
      this.cameras.main.setBackgroundColor(0x1b063d);
      this.cell = 20;
      this.cols = 32;
      this.rows = 21;
      this.score = 0;
      this.ended = false;
      this.dir = { x: 1, y: 0 };
      this.nextDir = { x: 1, y: 0 };
      this.lastStep = 0;

      // Subtle grid
      const g = this.add.graphics();
      g.lineStyle(1, 0x2e1065, 0.5);
      for (let x = 0; x <= 640; x += this.cell) g.lineBetween(x, 0, x, 420);
      for (let y = 0; y <= 420; y += this.cell) g.lineBetween(0, y, 640, y);

      this.snake = [
        { x: 8, y: 10 },
        { x: 7, y: 10 },
        { x: 6, y: 10 },
      ];
      this.food = { x: 18, y: 10 };

      this.drawLayer = this.add.graphics();
      this.particles = this.add.particles(0, 0, 'particle', {
        speed: { min: 40, max: 130 },
        scale: { start: 0.7, end: 0 },
        tint: [0xf5c518, 0x2bb656, 0xef4444],
        lifespan: 280,
        emitting: false,
      });

      this.cursors = this.input.keyboard.createCursorKeys();
      this.keys = this.input.keyboard.addKeys('W,A,S,D');

      this.drawBoard();
    }

    drawBoard() {
      const g = this.drawLayer;
      g.clear();
      const c = this.cell;

      // Food
      g.fillStyle(0xf5c518, 1);
      g.fillCircle(this.food.x * c + c / 2, this.food.y * c + c / 2, c * 0.38);

      // Snake
      this.snake.forEach((seg, i) => {
        g.fillStyle(i === 0 ? 0x38bdf8 : 0x2bb656, 1);
        g.fillRoundedRect(seg.x * c + 2, seg.y * c + 2, c - 4, c - 4, 5);
      });
    }

    update(time) {
      if (this.ended) return;

      if ((this.cursors.up.isDown || this.keys.W.isDown) && this.dir.y !== 1)
        this.nextDir = { x: 0, y: -1 };
      else if ((this.cursors.down.isDown || this.keys.S.isDown) && this.dir.y !== -1)
        this.nextDir = { x: 0, y: 1 };
      else if ((this.cursors.left.isDown || this.keys.A.isDown) && this.dir.x !== 1)
        this.nextDir = { x: -1, y: 0 };
      else if ((this.cursors.right.isDown || this.keys.D.isDown) && this.dir.x !== -1)
        this.nextDir = { x: 1, y: 0 };

      if (time - this.lastStep < 110) return;
      this.lastStep = time;
      this.dir = this.nextDir;

      const head = {
        x: this.snake[0].x + this.dir.x,
        y: this.snake[0].y + this.dir.y,
      };

      if (
        head.x < 0 ||
        head.x >= this.cols ||
        head.y < 0 ||
        head.y >= this.rows ||
        this.snake.some((s) => s.x === head.x && s.y === head.y)
      ) {
        this.ended = true;
        sfx.hit();
        this.particles.explode(18, this.snake[0].x * this.cell, this.snake[0].y * this.cell);
        onGameOver(this.score);
        return;
      }

      this.snake.unshift(head);
      if (head.x === this.food.x && head.y === this.food.y) {
        this.score += 15;
        onScoreUpdate(this.score);
        sfx.score();
        this.particles.explode(10, head.x * this.cell + 10, head.y * this.cell + 10);
        this.food = {
          x: Phaser.Math.Between(0, this.cols - 1),
          y: Phaser.Math.Between(0, this.rows - 1),
        };
      } else {
        this.snake.pop();
      }

      this.drawBoard();
    }
  };
}
