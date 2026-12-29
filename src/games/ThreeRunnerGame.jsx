import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { sfx } from '../utils/sound';

export default function ThreeRunnerGame({ item, onScore }) {
  const mountRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setScore(0);
    setGameOver(false);

    const isBike = item.id === 'bike-escape';
    const W = 640;
    const H = 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isBike ? 0x160738 : 0x07021a);
    scene.fog = new THREE.FogExp2(isBike ? 0x160738 : 0x07021a, 0.032);

    const camera = new THREE.PerspectiveCamera(62, W / H, 0.1, 120);
    camera.position.set(0, 3.2, 7.5);
    camera.lookAt(0, 0.8, -10);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = 'auto';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xf5c518, 1.4);
    dirLight.position.set(5, 10, 6);
    scene.add(dirLight);

    // 3D Neon Grid Floor
    const grid = new THREE.GridHelper(120, 48, 0xf5c518, isBike ? 0x7c3aed : 0x1d4ed8);
    grid.position.z = -30;
    scene.add(grid);

    // Player 3D Craft / Bike
    const playerGroup = new THREE.Group();
    if (isBike) {
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.5, 2.0),
        new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.4, roughness: 0.3 })
      );
      body.position.y = 0.55;
      playerGroup.add(body);

      const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.25, 16);
      wheelGeo.rotateZ(Math.PI / 2);
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
      const fw = new THREE.Mesh(wheelGeo, wheelMat);
      fw.position.set(0, 0.38, -0.75);
      const bw = new THREE.Mesh(wheelGeo, wheelMat);
      bw.position.set(0, 0.38, 0.75);
      playerGroup.add(fw, bw);
    } else {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.55, 1.9, 12),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5, roughness: 0.25 })
      );
      cone.rotation.x = -Math.PI / 2;
      cone.position.y = 0.9;
      playerGroup.add(cone);

      const wing = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.12, 0.65),
        new THREE.MeshStandardMaterial({ color: 0xef4444 })
      );
      wing.position.set(0, 0.8, 0.35);
      playerGroup.add(wing);
    }
    scene.add(playerGroup);

    // Obstacles & Coins pools
    const obstacles = [];
    const coins = [];
    const obsGeo = isBike
      ? new THREE.BoxGeometry(1.4, 1.1, 1.1)
      : new THREE.DodecahedronGeometry(0.85, 0);
    const obsMat = new THREE.MeshStandardMaterial({
      color: isBike ? 0xef4444 : 0x64748b,
      roughness: 0.5,
    });
    const coinGeo = new THREE.OctahedronGeometry(0.55, 0);
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xf5c518,
      emissive: 0xb45309,
      metalness: 0.6,
      roughness: 0.2,
    });

    let targetX = 0;
    let py = 0;
    let vy = 0;
    let currentScore = 0;
    let frame = 0;
    let alive = true;
    let animId = 0;

    const keys = { left: false, right: false };

    const jump = () => {
      if (py <= 0.01 && alive) {
        vy = 0.24;
        sfx.jump();
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault();
        jump();
      }
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
    };
    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetX = THREE.MathUtils.clamp(nx * 5.2, -5.2, 5.2);
    };
    const onPointerDown = () => jump();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const animate = () => {
      if (!alive) return;
      animId = requestAnimationFrame(animate);
      frame++;

      const speed = 0.36 + Math.min(0.32, currentScore * 0.0005);
      grid.position.z += speed;
      if (grid.position.z > -15) grid.position.z = -30;

      if (keys.left) targetX -= 0.18;
      if (keys.right) targetX += 0.18;
      targetX = THREE.MathUtils.clamp(targetX, -5.2, 5.2);

      const prevX = playerGroup.position.x;
      playerGroup.position.x += (targetX - prevX) * 0.18;
      playerGroup.rotation.z = (prevX - playerGroup.position.x) * 0.45;

      // Jump physics
      vy -= 0.012;
      py = Math.max(0, py + vy);
      if (py === 0) vy = 0;
      playerGroup.position.y = py;

      // Spawn obstacles
      if (frame % 26 === 0) {
        const mesh = new THREE.Mesh(obsGeo, obsMat);
        mesh.position.set((Math.random() - 0.5) * 9.5, 0.7, -58);
        scene.add(mesh);
        obstacles.push(mesh);
      }

      // Spawn coins
      if (frame % 20 === 0) {
        const c = new THREE.Mesh(coinGeo, coinMat);
        c.position.set((Math.random() - 0.5) * 9.5, 0.9, -58);
        scene.add(c);
        coins.push(c);
      }

      // Update coins
      for (let i = coins.length - 1; i >= 0; i--) {
        const c = coins[i];
        c.position.z += speed;
        c.rotation.y += 0.06;
        if (
          Math.abs(c.position.z - playerGroup.position.z) < 1.2 &&
          Math.abs(c.position.x - playerGroup.position.x) < 1.1 &&
          py < 1.5
        ) {
          scene.remove(c);
          coins.splice(i, 1);
          currentScore += 25;
          setScore(currentScore);
          sfx.score();
        } else if (c.position.z > 9) {
          scene.remove(c);
          coins.splice(i, 1);
        }
      }

      // Update obstacles
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.position.z += speed;
        if (!isBike) o.rotation.x += 0.04;
        if (
          Math.abs(o.position.z - playerGroup.position.z) < 1.15 &&
          Math.abs(o.position.x - playerGroup.position.x) < 1.05 &&
          py < 1.1
        ) {
          alive = false;
          sfx.hit();
          setGameOver(true);
          onScore(item.id, currentScore);
          break;
        }
        if (o.position.z > 9) {
          scene.remove(o);
          obstacles.splice(i, 1);
          currentScore += 5;
          setScore(currentScore);
        }
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.dispose();
    };
  }, [item.id, runId, onScore]);

  return (
    <div className="flex flex-col items-center p-3 sm:p-4">
      <div className="mb-2.5 flex w-full max-w-[640px] items-center justify-between text-xs sm:text-sm font-extrabold">
        <span className="rounded-full bg-[#F5C518] px-4 py-1 text-[#330072] shadow">
          3D Score: {score}
        </span>
        <span className="text-purple-200">
          Move: Mouse / A-D / Arrows • Jump: Space / Tap
        </span>
      </div>

      <div className="relative w-full max-w-[640px] overflow-hidden rounded-2xl border-4 border-[#F5C518] bg-[#07021a] shadow-2xl">
        <div ref={mountRef} className="w-full" />

        {gameOver && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm p-6 text-center">
            <h3 className="text-3xl font-extrabold text-[#F5C518]">Crash!</h3>
            <p className="mt-1 text-lg font-bold text-white">Final 3D Score: {score}</p>
            <button
              onClick={() => setRunId((r) => r + 1)}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2BB656] px-6 py-2.5 font-extrabold text-white border-2 border-white shadow-lg hover:brightness-110 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
