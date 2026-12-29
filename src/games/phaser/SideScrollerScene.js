import Phaser from 'phaser';
import { ensureArcadeTextures } from './textures';
import { sfx } from '../../utils/sound';

export function createSideScrollerScene(gameId, { onScoreUpdate, onGameOver }) {
  return class SideScrollerScene extends Phaser.Scene {
    constructor() {
      super('SideScroller');
    }

    create() {
      ensureArcadeTextures(this);
      this.score = 0;
      this.ended = false;
      this.isBike = gameId === 'bike-escape';
      this.isSub = gameId === 'submarine-adventure';
      this.shield = false;

      // Theme background
      const bgColor = this.isSub ? 0x082f49 : this.isBike ? 0x1e1b4b : 0x12032b;
      this.cameras.main.setBackgroundColor(bgColor);

      // Parallax dots/bubbles
      this.bgDots = [];
      for (let i = 0; i < 45; i++) {
        const dot = this.add.circle(
          Phaser.Math.Between(0, 640),
          Phaser.Math.Between(0, 400),
          Phaser.Math.Between(2, this.isSub ? 5 : 2.5),
          this.isSub ? 0x38bdf8 : 0xffffff,
          Phaser.Math.FloatBetween(0.2, 0.7)
        );
        this.bgDots.push({ obj: dot, speed: Phaser.Math.FloatBetween(1, 3.5) });
      }

      if (this.isBike) {
        this.add.rectangle(320, 390, 640, 60, 0x334155);
        this.add.rectangle(320, 362, 640, 4, 0xf5c518);
      }

      const spriteKey = this.isBike ? 'bike' : this.isSub ? 'sub' : 'rocket';
      this.player = this.physics.add.sprite(100, this.isBike ? 340 : 200, spriteKey);
      this.player.setGravityY(this.isBike ? 1150 : 520);
      this.player.setCollideWorldBounds(true);

      this.obstacles = this.physics.add.group();
      this.stars = this.physics.add.group();

      this.particles = this.add.particles(0, 0, 'particle', {
        speed: { min: 30, max: 140 },
        scale: { start: 0.8, end: 0 },
        tint: [0xf5c518, 0x38bdf8, 0xffffff],
        lifespan: 320,
        emitting: false,
      });

      this.shieldRing = this.add.circle(100, 200, 28, 0x38bdf8, 0.22);
      this.shieldRing.setStrokeStyle(2, 0x38bdf8);
      this.shieldRing.setVisible(false);

      this.cursors = this.input.keyboard.createCursorKeys();
      this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

      const boost = () => {
        if (this.ended) return;
        if (this.isBike) {
          if (this.player.y >= 338) {
            this.player.setVelocityY(-500);
            sfx.jump();
          }
        } else {
          this.player.setVelocityY(-240);
          sfx.jump();
          this.particles.explode(4, this.player.x - 20, this.player.y);
        }
      };

      this.input.on('pointerdown', boost);
      this.spaceKey.on('down', boost);
      this.cursors.up.on('down', boost);

      // Spawners
      this.time.addEvent({
        delay: 1250,
        loop: true,
        callback: () => {
          if (this.ended) return;
          const speed = -240 - Math.min(220, this.score * 0.6);
          const y = this.isBike ? 344 : Phaser.Math.Between(45, 370);
          const obs = this.obstacles.create(670, y, 'asteroid');
          obs.setVelocityX(speed);
          obs.setAngularVelocity(120);
        },
      });

      this.time.addEvent({
        delay: 950,
        loop: true,
        callback: () => {
          if (this.ended) return;
          const y = this.isBike
            ? Phaser.Math.Between(210, 335)
            : Phaser.Math.Between(45, 370);
          const isPower = Phaser.Math.Between(1, 10) === 1;
          const s = this.stars.create(670, y, isPower ? 'powerup' : 'star');
          s.setData('power', isPower);
          s.setVelocityX(-230);
        },
      });

      this.physics.add.overlap(this.player, this.stars, (_pl, s) => {
        const isPower = s.getData('power');
        s.destroy();
        if (isPower) {
          this.shield = true;
          this.shieldRing.setVisible(true);
          sfx.win();
        } else {
          this.score += 20;
          onScoreUpdate(this.score);
          sfx.score();
        }
        this.particles.explode(10, this.player.x, this.player.y);
      });

      this.physics.add.overlap(this.player, this.obstacles, (_pl, obs) => {
        obs.destroy();
        if (this.shield) {
          this.shield = false;
          this.shieldRing.setVisible(false);
          this.cameras.main.shake(120, 0.008);
          sfx.hit();
          return;
        }
        this.ended = true;
        this.physics.pause();
        this.cameras.main.shake(200, 0.015);
        this.particles.explode(22, this.player.x, this.player.y);
        sfx.hit();
        onGameOver(this.score);
      });
    }

    update() {
      if (this.ended) return;

      if (this.isBike && this.player.y > 342) {
        this.player.y = 342;
        this.player.setVelocityY(0);
      }

      this.shieldRing.setPosition(this.player.x, this.player.y);

      for (const d of this.bgDots) {
        d.obj.x -= d.speed;
        if (d.obj.x < -10) {
          d.obj.x = 650;
          d.obj.y = Phaser.Math.Between(0, 400);
        }
      }

      this.obstacles.getChildren().slice().forEach((o) => {
        if (o && o.x < -40) {
          o.destroy();
          this.score += 5;
          onScoreUpdate(this.score);
        }
      });

      this.stars.getChildren().slice().forEach((s) => {
        if (s && s.x < -40) s.destroy();
      });
    }
  };
}
