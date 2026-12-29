import Phaser from 'phaser';
import { ensureArcadeTextures } from './textures';
import { sfx } from '../../utils/sound';

export function createBearJumpScene(_gameId, { onScoreUpdate, onGameOver }) {
  return class BearJumpScene extends Phaser.Scene {
    constructor() {
      super('BearJump');
    }

    create() {
      ensureArcadeTextures(this);
      this.cameras.main.setBackgroundColor(0x0f172a);
      this.score = 0;
      this.ended = false;
      this.maxY = 300;

      this.platforms = this.physics.add.staticGroup();
      // Base platform
      this.platforms.create(320, 395, 'platform').setScale(2, 1).refreshBody();

      for (let i = 1; i <= 7; i++) {
        this.platforms.create(
          Phaser.Math.Between(70, 570),
          395 - i * 58,
          'platform'
        );
      }

      this.stars = this.physics.add.group();
      this.stars.create(320, 220, 'star');

      this.player = this.physics.add.sprite(320, 340, 'bear');
      this.player.setGravityY(900);
      this.player.setBounce(0);

      this.particles = this.add.particles(0, 0, 'particle', {
        speed: { min: 40, max: 130 },
        scale: { start: 0.7, end: 0 },
        tint: [0x2bb656, 0xf5c518],
        lifespan: 280,
        emitting: false,
      });

      this.cursors = this.input.keyboard.createCursorKeys();
      this.keys = this.input.keyboard.addKeys('A,D');

      this.input.on('pointermove', (p) => {
        if (!this.ended && p.isDown) {
          this.player.x = Phaser.Math.Clamp(p.x, 20, 620);
        }
      });

      this.physics.add.collider(
        this.player,
        this.platforms,
        (pl, plat) => {
          if (pl.body.velocity.y >= 0 && pl.y < plat.y) {
            pl.setVelocityY(-490);
            sfx.jump();
            this.particles.explode(6, pl.x, plat.y - 8);
          }
        },
        (pl) => pl.body.velocity.y >= 0
      );

      this.physics.add.overlap(this.player, this.stars, (_pl, s) => {
        s.destroy();
        this.score += 30;
        onScoreUpdate(this.score);
        sfx.score();
        this.particles.explode(10, this.player.x, this.player.y);
      });
    }

    update() {
      if (this.ended) return;

      if (this.cursors.left.isDown || this.keys.A.isDown) {
        this.player.setVelocityX(-260);
      } else if (this.cursors.right.isDown || this.keys.D.isDown) {
        this.player.setVelocityX(260);
      } else {
        this.player.setVelocityX(0);
      }

      // Wrap horizontally
      if (this.player.x < -15) this.player.x = 655;
      if (this.player.x > 655) this.player.x = -15;

      // Scroll camera up as bear climbs
      if (this.player.y < this.maxY) {
        const diff = this.maxY - this.player.y;
        this.maxY = this.player.y;
        this.cameras.main.scrollY = this.maxY - 220;
        this.score += Math.floor(diff * 0.25);
        onScoreUpdate(this.score);
      }

      // Recycle platforms below camera
      const bottomEdge = this.cameras.main.scrollY + 440;
      let highestY = this.maxY;
      this.platforms.children.each((p) => {
        if (p.y < highestY) highestY = p.y;
      });

      this.platforms.children.each((p) => {
        if (p.y > bottomEdge) {
          p.y = highestY - Phaser.Math.Between(52, 72);
          p.x = Phaser.Math.Between(65, 575);
          p.refreshBody();
          highestY = p.y;

          if (Phaser.Math.Between(1, 3) === 1) {
            this.stars.create(p.x, p.y - 28, 'star');
          }
        }
      });

      if (this.player.y > bottomEdge + 25) {
        this.ended = true;
        this.physics.pause();
        sfx.hit();
        onGameOver(this.score);
      }
    }
  };
}

export function createHogCatcherScene(_gameId, { onScoreUpdate, onGameOver }) {
  return class HogCatcherScene extends Phaser.Scene {
    constructor() {
      super('HogCatcher');
    }

    create() {
      ensureArcadeTextures(this);
      this.cameras.main.setBackgroundColor(0x1b063d);
      this.score = 0;
      this.lives = 3;
      this.ended = false;

      this.add.rectangle(320, 398, 640, 44, 0x15803d);

      this.player = this.physics.add.sprite(320, 366, 'hog');
      this.player.setCollideWorldBounds(true);

      this.items = this.physics.add.group();
      this.particles = this.add.particles(0, 0, 'particle', {
        speed: { min: 40, max: 140 },
        scale: { start: 0.8, end: 0 },
        tint: [0xf5c518, 0xef4444],
        lifespan: 300,
        emitting: false,
      });

      this.hud = this.add.text(14, 12, 'Lives: ❤️❤️❤️', {
        fontSize: '15px',
        fontFamily: 'Baloo Chettan 2, sans-serif',
        fontStyle: 'bold',
        color: '#F5C518',
      });

      this.cursors = this.input.keyboard.createCursorKeys();
      this.keys = this.input.keyboard.addKeys('A,D');

      this.input.on('pointermove', (p) => {
        if (!this.ended) this.player.x = Phaser.Math.Clamp(p.x, 24, 616);
      });

      this.time.addEvent({
        delay: 620,
        loop: true,
        callback: () => {
          if (this.ended) return;
          const isHazard = Phaser.Math.Between(1, 100) <= 30;
          const x = Phaser.Math.Between(30, 610);
          const obj = this.items.create(x, -20, isHazard ? 'asteroid' : 'star');
          obj.setData('hazard', isHazard);
          obj.setVelocityY(190 + Math.min(200, this.score * 0.4));
          if (isHazard) obj.setAngularVelocity(140);
        },
      });

      this.physics.add.overlap(this.player, this.items, (_pl, obj) => {
        const isHazard = obj.getData('hazard');
        obj.destroy();
        if (isHazard) {
          this.lives -= 1;
          this.cameras.main.shake(150, 0.01);
          this.particles.explode(16, this.player.x, this.player.y);
          sfx.hit();
          this.hud.setText(`Lives: ${'❤️'.repeat(Math.max(0, this.lives))}`);
          if (this.lives <= 0) {
            this.ended = true;
            this.physics.pause();
            onGameOver(this.score);
          }
        } else {
          this.score += 15;
          onScoreUpdate(this.score);
          this.particles.explode(10, this.player.x, this.player.y);
          sfx.score();
        }
      });
    }

    update() {
      if (this.ended) return;
      if (this.cursors.left.isDown || this.keys.A.isDown) {
        this.player.x -= 6.5;
      } else if (this.cursors.right.isDown || this.keys.D.isDown) {
        this.player.x += 6.5;
      }

      this.items.getChildren().slice().forEach((obj) => {
        if (obj && obj.y > 440) obj.destroy();
      });
    }
  };
}
