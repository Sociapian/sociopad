import Phaser from 'phaser';
import { ensureArcadeTextures } from './textures';
import { sfx } from '../../utils/sound';

export function createSpaceShooterScene(_gameId, { onScoreUpdate, onGameOver }) {
  return class SpaceShooterScene extends Phaser.Scene {
    constructor() {
      super('SpaceShooter');
    }

    create() {
      ensureArcadeTextures(this);
      this.score = 0;
      this.lives = 3;
      this.wave = 1;
      this.spreadTimer = 0;
      this.lastFired = 0;
      this.ended = false;

      // Scrolling starfield
      this.bgStars = [];
      for (let i = 0; i < 65; i++) {
        const s = this.add.circle(
          Phaser.Math.Between(0, 640),
          Phaser.Math.Between(0, 420),
          Phaser.Math.Between(1, 2.5),
          0xffffff,
          Phaser.Math.FloatBetween(0.3, 0.9)
        );
        this.bgStars.push({ obj: s, speed: Phaser.Math.FloatBetween(0.5, 2.2) });
      }

      // Player ship
      this.player = this.physics.add.sprite(320, 370, 'ship');
      this.player.setCollideWorldBounds(true);

      this.bullets = this.physics.add.group();
      this.aliens = this.physics.add.group();
      this.powerups = this.physics.add.group();

      this.particles = this.add.particles(0, 0, 'particle', {
        speed: { min: 40, max: 170 },
        scale: { start: 0.9, end: 0 },
        tint: [0xf5c518, 0x2bb656, 0x38bdf8],
        lifespan: 380,
        emitting: false,
      });

      this.hudText = this.add.text(14, 12, 'Wave 1   Lives: ❤️❤️❤️', {
        fontSize: '15px',
        fontFamily: 'Baloo Chettan 2, sans-serif',
        fontStyle: 'bold',
        color: '#F5C518',
      });

      this.cursors = this.input.keyboard.createCursorKeys();
      this.keys = this.input.keyboard.addKeys('A,D');

      this.input.on('pointermove', (p) => {
        if (!this.ended) {
          this.player.x = Phaser.Math.Clamp(p.x, 24, 616);
        }
      });

      this.spawnWave();

      this.physics.add.overlap(this.bullets, this.aliens, (bullet, alien) => {
        bullet.destroy();
        this.particles.explode(14, alien.x, alien.y);
        alien.destroy();
        sfx.score();
        this.score += 25;
        onScoreUpdate(this.score);

        if (Phaser.Math.Between(1, 100) <= 14) {
          const p = this.powerups.create(alien.x, alien.y, 'powerup');
          p.setVelocityY(110);
        }

        if (this.aliens.countActive(true) === 0) {
          this.wave += 1;
          sfx.win();
          this.spawnWave();
        }
      });

      this.physics.add.overlap(this.player, this.powerups, (_pl, p) => {
        p.destroy();
        this.spreadTimer = 420;
        sfx.win();
      });

      this.physics.add.overlap(this.player, this.aliens, (_pl, alien) => {
        alien.destroy();
        this.cameras.main.shake(180, 0.012);
        this.particles.explode(20, this.player.x, this.player.y);
        sfx.hit();
        this.lives -= 1;
        this.updateHud();
        if (this.lives <= 0) {
          this.finishGame();
        }
      });
    }

    spawnWave() {
      const rows = Math.min(4, 2 + Math.floor(this.wave / 2));
      const cols = 8;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ax = 85 + c * 66;
          const ay = 55 + r * 42;
          const a = this.aliens.create(ax, ay, 'alien');
          a.setVelocityX((55 + this.wave * 12) * (r % 2 === 0 ? 1 : -1));
          a.setVelocityY(10 + this.wave * 3);
          a.setBounce(1, 0);
          a.setCollideWorldBounds(true);
        }
      }
      this.updateHud();
    }

    updateHud() {
      const hearts = '❤️'.repeat(Math.max(0, this.lives));
      const boost = this.spreadTimer > 0 ? '  ⚡SPREAD' : '';
      this.hudText.setText(`Wave ${this.wave}   Lives: ${hearts}${boost}`);
    }

    finishGame() {
      if (this.ended) return;
      this.ended = true;
      this.physics.pause();
      onGameOver(this.score);
    }

    update(time) {
      if (this.ended) return;

      for (const s of this.bgStars) {
        s.obj.y += s.speed;
        if (s.obj.y > 425) {
          s.obj.y = -5;
          s.obj.x = Phaser.Math.Between(0, 640);
        }
      }

      if (this.cursors.left.isDown || this.keys.A.isDown) {
        this.player.x -= 6;
      } else if (this.cursors.right.isDown || this.keys.D.isDown) {
        this.player.x += 6;
      }

      if (this.spreadTimer > 0) {
        this.spreadTimer -= 1;
        if (this.spreadTimer % 30 === 0) this.updateHud();
      }

      if (time > this.lastFired + 210) {
        this.lastFired = time;
        const b = this.bullets.create(this.player.x, this.player.y - 20, 'laser');
        b.setVelocityY(-420);
        if (this.spreadTimer > 0) {
          const bL = this.bullets.create(this.player.x - 10, this.player.y - 16, 'laser');
          bL.setVelocity(-90, -410);
          const bR = this.bullets.create(this.player.x + 10, this.player.y - 16, 'laser');
          bR.setVelocity(90, -410);
        }
      }

      this.bullets.getChildren().slice().forEach((b) => {
        if (b && b.y < -20) b.destroy();
      });

      this.aliens.getChildren().slice().forEach((a) => {
        if (a && a.y > 400) {
          a.destroy();
          this.lives -= 1;
          sfx.hit();
          this.updateHud();
          if (this.lives <= 0) this.finishGame();
        }
      });
    }
  };
}
