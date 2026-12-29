import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { RotateCcw } from 'lucide-react';

export default function PhaserHost({ item, createScene, onScore }) {
  const containerRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    setScore(0);
    setGameOver(false);

    const scene = createScene(item.id, {
      onScoreUpdate: (val) => setScore(val),
      onGameOver: (finalScore) => {
        setScore(finalScore);
        setGameOver(true);
        onScore(item.id, finalScore);
      },
    });

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      width: 640,
      height: 420,
      parent: el,
      backgroundColor: '#12032b',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      physics: {
        default: 'arcade',
        arcade: {
          debug: false,
        },
      },
      scene,
    });

    return () => {
      game.destroy(true);
    };
  }, [item.id, createScene, onScore, runId]);

  return (
    <div className="flex flex-col items-center p-3 sm:p-4">
      <div className="mb-2.5 flex w-full max-w-[640px] items-center justify-between text-xs sm:text-sm font-extrabold">
        <span className="rounded-full bg-[#F5C518] px-4 py-1 text-[#330072] shadow">
          Score: {score}
        </span>
        <span className="text-purple-200">{item.controls}</span>
      </div>

      <div className="relative w-full max-w-[640px] aspect-[640/420] overflow-hidden rounded-2xl border-4 border-[#F5C518] bg-[#12032b] shadow-2xl">
        <div ref={containerRef} className="h-full w-full" />

        {gameOver && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm p-6 text-center">
            <h3 className="text-3xl font-extrabold text-[#F5C518] drop-shadow">
              Game Over!
            </h3>
            <p className="mt-1 text-lg font-bold text-white">Final Score: {score}</p>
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
