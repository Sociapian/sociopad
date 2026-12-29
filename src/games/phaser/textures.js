// Generates crisp 2D vector sprites/textures into Phaser's TextureManager
export function ensureArcadeTextures(scene) {
  const tex = scene.textures;

  if (!tex.exists('particle')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xffffff, 1);
    g.fillCircle(6, 6, 6);
    g.generateTexture('particle', 12, 12);
    g.destroy();
  }

  if (!tex.exists('star')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xf5c518, 1);
    g.fillCircle(12, 12, 10);
    g.fillStyle(0xfffbeb, 1);
    g.fillCircle(9, 9, 4);
    g.generateTexture('star', 24, 24);
    g.destroy();
  }

  if (!tex.exists('ship')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x38bdf8, 1);
    g.fillTriangle(20, 2, 4, 34, 36, 34);
    g.fillStyle(0xf5c518, 1);
    g.fillTriangle(20, 10, 13, 30, 27, 30);
    g.fillStyle(0xef4444, 1);
    g.fillRect(6, 30, 6, 6);
    g.fillRect(28, 30, 6, 6);
    g.generateTexture('ship', 40, 38);
    g.destroy();
  }

  if (!tex.exists('rocket')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xf8fafc, 1);
    g.fillRoundedRect(8, 8, 28, 16, 8);
    g.fillStyle(0xef4444, 1);
    g.fillTriangle(34, 8, 46, 16, 34, 24);
    g.fillTriangle(8, 8, 2, 2, 14, 10);
    g.fillTriangle(8, 24, 2, 30, 14, 22);
    g.fillStyle(0x38bdf8, 1);
    g.fillCircle(25, 16, 4);
    g.generateTexture('rocket', 48, 32);
    g.destroy();
  }

  if (!tex.exists('sub')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xfacc15, 1);
    g.fillRoundedRect(6, 10, 34, 18, 9);
    g.fillStyle(0xca8a04, 1);
    g.fillRect(18, 2, 10, 10);
    g.fillStyle(0x38bdf8, 1);
    g.fillCircle(28, 19, 5);
    g.fillStyle(0xef4444, 1);
    g.fillRect(1, 14, 5, 10);
    g.generateTexture('sub', 44, 32);
    g.destroy();
  }

  if (!tex.exists('bike')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x1e293b, 1);
    g.fillCircle(10, 26, 8);
    g.fillCircle(36, 26, 8);
    g.fillStyle(0x94a3b8, 1);
    g.fillCircle(10, 26, 4);
    g.fillCircle(36, 26, 4);
    g.fillStyle(0xf97316, 1);
    g.fillRoundedRect(10, 12, 26, 10, 4);
    g.fillStyle(0xfacc15, 1);
    g.fillCircle(22, 8, 6);
    g.generateTexture('bike', 46, 36);
    g.destroy();
  }

  if (!tex.exists('alien')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x2bb656, 1);
    g.fillRoundedRect(4, 6, 28, 18, 6);
    g.fillStyle(0x166534, 1);
    g.fillRect(8, 22, 6, 6);
    g.fillRect(22, 22, 6, 6);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(12, 14, 3.5);
    g.fillCircle(24, 14, 3.5);
    g.fillStyle(0x000000, 1);
    g.fillCircle(12, 14, 1.5);
    g.fillCircle(24, 14, 1.5);
    g.generateTexture('alien', 36, 30);
    g.destroy();
  }

  if (!tex.exists('asteroid')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x64748b, 1);
    g.fillCircle(18, 18, 16);
    g.fillStyle(0x475569, 1);
    g.fillCircle(12, 13, 5);
    g.fillCircle(24, 21, 4);
    g.fillCircle(21, 10, 3);
    g.generateTexture('asteroid', 36, 36);
    g.destroy();
  }

  if (!tex.exists('laser')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xf5c518, 1);
    g.fillRoundedRect(0, 0, 6, 16, 3);
    g.generateTexture('laser', 6, 16);
    g.destroy();
  }

  if (!tex.exists('powerup')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x38bdf8, 1);
    g.fillCircle(13, 13, 12);
    g.lineStyle(2, 0xffffff, 1);
    g.strokeCircle(13, 13, 11);
    g.generateTexture('powerup', 26, 26);
    g.destroy();
  }

  if (!tex.exists('platform')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x2bb656, 1);
    g.fillRoundedRect(0, 0, 92, 16, 8);
    g.fillStyle(0x86efac, 1);
    g.fillRoundedRect(6, 2, 80, 4, 2);
    g.generateTexture('platform', 92, 16);
    g.destroy();
  }

  if (!tex.exists('bear')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xb45309, 1);
    g.fillCircle(8, 8, 6);
    g.fillCircle(28, 8, 6);
    g.fillCircle(18, 18, 14);
    g.fillStyle(0xfde68a, 1);
    g.fillCircle(18, 22, 6);
    g.fillStyle(0x000000, 1);
    g.fillCircle(13, 15, 2.5);
    g.fillCircle(23, 15, 2.5);
    g.fillCircle(18, 20, 2.5);
    g.generateTexture('bear', 36, 34);
    g.destroy();
  }

  if (!tex.exists('hog')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x92400e, 1);
    g.fillCircle(20, 18, 15);
    g.fillStyle(0xfef3c7, 1);
    g.fillCircle(24, 20, 10);
    g.fillStyle(0x000000, 1);
    g.fillCircle(27, 17, 2.2);
    g.fillCircle(33, 21, 2.5);
    g.generateTexture('hog', 40, 36);
    g.destroy();
  }

  if (!tex.exists('ball')) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xffffff, 1);
    g.fillCircle(22, 22, 20);
    g.lineStyle(3, 0x1e293b, 1);
    g.strokeCircle(22, 22, 20);
    g.fillStyle(0x1e293b, 1);
    g.fillCircle(22, 22, 6);
    g.fillCircle(11, 14, 4);
    g.fillCircle(33, 14, 4);
    g.fillCircle(13, 31, 4);
    g.fillCircle(31, 31, 4);
    g.generateTexture('ball', 44, 44);
    g.destroy();
  }
}
