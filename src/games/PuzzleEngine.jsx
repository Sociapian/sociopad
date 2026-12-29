import React, { useEffect, useState } from 'react';
import { Shuffle, CheckCircle2, Eye } from 'lucide-react';
import { sfx } from '../utils/sound';
import { getItemThumbnail } from '../utils/thumbnails';

const MODES = [
  { id: '2x2', label: '2×2 (3 Tiles)', size: 2 },
  { id: '3x3', label: '3×3 (8 Tiles)', size: 3 },
];

function createSolved(size) {
  const total = size * size;
  return Array.from({ length: total }, (_, i) => (i === total - 1 ? 0 : i + 1));
}

function isSolved(board, size) {
  const total = size * size;
  for (let i = 0; i < total - 1; i++) {
    if (board[i] !== i + 1) return false;
  }
  return board[total - 1] === 0;
}

function createSolvableShuffle(size) {
  const total = size * size;
  const board = createSolved(size);
  let emptyIdx = total - 1;
  const steps = size === 2 ? 18 : 65;

  for (let s = 0; s < steps; s++) {
    const r = Math.floor(emptyIdx / size);
    const c = emptyIdx % size;
    const neighbors = [];
    if (r > 0) neighbors.push(emptyIdx - size);
    if (r < size - 1) neighbors.push(emptyIdx + size);
    if (c > 0) neighbors.push(emptyIdx - 1);
    if (c < size - 1) neighbors.push(emptyIdx + 1);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    [board[emptyIdx], board[pick]] = [board[pick], board[emptyIdx]];
    emptyIdx = pick;
  }

  if (isSolved(board, size)) return createSolvableShuffle(size);
  return board;
}

export default function PuzzleEngine({ item, onScore }) {
  const [mode, setMode] = useState(MODES[0]); // Default: 2x2 (3 image tiles + 1 empty slot)
  const [previewing, setPreviewing] = useState(true);
  const [board, setBoard] = useState(() => createSolvableShuffle(MODES[0].size));
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const imgUrl = getItemThumbnail(item);
  const size = mode.size;

  // Show full picture briefly (~1.3s) before removing 1 tile & shuffling, just like Cadbury PlayPad
  useEffect(() => {
    const t = setTimeout(() => {
      setBoard(createSolvableShuffle(size));
      setPreviewing(false);
    }, 1300);
    return () => clearTimeout(t);
  }, [item.id, size]);

  const restart = (nextSize = size) => {
    setWon(false);
    setMoves(0);
    setPreviewing(true);
    sfx.click();
    setTimeout(() => {
      setBoard(createSolvableShuffle(nextSize));
      setPreviewing(false);
    }, 1200);
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setWon(false);
    setMoves(0);
    setPreviewing(true);
    sfx.click();
  };

  const handleTileClick = (idx) => {
    if (won || previewing) return;
    const emptyIdx = board.indexOf(0);
    const r1 = Math.floor(idx / size);
    const c1 = idx % size;
    const r2 = Math.floor(emptyIdx / size);
    const c2 = emptyIdx % size;

    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    const next = [...board];
    [next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]];
    setBoard(next);
    const nextMoves = moves + 1;
    setMoves(nextMoves);
    sfx.click();

    if (isSolved(next, size)) {
      setWon(true);
      sfx.win();
      const score = Math.max(150, 700 - nextMoves * 20 + size * 100);
      onScore(item.id, score);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 sm:p-6">
      {/* Top Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => switchMode(m)}
            className={`rounded-full px-3.5 py-1 text-xs font-extrabold transition cursor-pointer ${
              mode.id === m.id
                ? 'bg-[#d20c0c] text-white border-2 border-white'
                : 'bg-zinc-900 text-zinc-200 hover:bg-zinc-800 border border-zinc-700'
            }`}
          >
            {m.label}
          </button>
        ))}

        <button
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-[#F5C518] hover:bg-white/25 cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5" />
          {showHint ? 'Hide Hint' : 'Hint ?'}
        </button>

        <button
          onClick={() => restart(size)}
          className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
        >
          <Shuffle className="h-3.5 w-3.5" />
          Shuffle
        </button>
      </div>

      {/* Hint Preview */}
      {showHint && (
        <div className="mb-4 overflow-hidden rounded-2xl border-2 border-[#F5C518] shadow-lg">
          <img src={imgUrl} alt={item.title} className="h-24 w-32 object-cover" />
        </div>
      )}

      {/* Red-trimmed Sliding Image Board */}
      <div
        className={`relative grid overflow-hidden rounded-3xl border-4 border-[#d20c0c] bg-zinc-950 shadow-2xl transition-all ${
          won || previewing ? 'gap-0' : 'gap-1.5 p-2'
        } ${won ? 'animate-bounce' : ''}`}
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          width: 'min(100%, 380px)',
          aspectRatio: '1 / 1',
        }}
      >
        {previewing ? (
          <img
            src={imgUrl}
            alt={item.title}
            className="col-span-full row-span-full h-full w-full object-cover"
          />
        ) : won ? (
          <img
            src={imgUrl}
            alt={item.title}
            className="col-span-full row-span-full h-full w-full object-cover"
          />
        ) : (
          board.map((tileNum, idx) => {
            if (tileNum === 0) {
              return (
                <div
                  key={`empty-${idx}`}
                  className="h-full w-full rounded-xl bg-black/45 border-2 border-dashed border-white/20"
                />
              );
            }

            const origIdx = tileNum - 1;
            const origCol = origIdx % size;
            const origRow = Math.floor(origIdx / size);
            const posX = size > 1 ? (origCol / (size - 1)) * 100 : 0;
            const posY = size > 1 ? (origRow / (size - 1)) * 100 : 0;

            return (
              <button
                key={tileNum}
                onClick={() => handleTileClick(idx)}
                aria-label={`Slide tile ${tileNum}`}
                className="relative h-full w-full overflow-hidden rounded-xl border-2 border-white/40 shadow-md transition-transform hover:scale-[0.98] active:scale-95 cursor-pointer"
                style={{
                  backgroundImage: `url("${imgUrl}")`,
                  backgroundSize: `${size * 100}% ${size * 100}%`,
                  backgroundPosition: `${posX}% ${posY}%`,
                }}
              />
            );
          })
        )}

        {previewing && (
          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
            <span className="rounded-full bg-black/70 px-3.5 py-1 text-xs font-extrabold text-[#F5C518]">
              Memorize Picture...
            </span>
          </div>
        )}
      </div>

      {/* Moves Counter & Win Banner */}
      <div className="mt-4 flex flex-col items-center gap-2">
        <span className="rounded-full bg-zinc-900 px-5 py-1.5 text-sm font-extrabold text-[#d20c0c] border border-zinc-700">
          Moves : {String(moves).padStart(3, '0')}
        </span>

        {won ? (
          <div className="flex items-center gap-2 rounded-full bg-[#d20c0c] px-5 py-2 text-base font-extrabold text-white shadow-lg">
            <CheckCircle2 className="h-5 w-5" />
            <span>Puzzle Solved!</span>
          </div>
        ) : (
          <p className="text-xs text-zinc-400 text-center">
            Tap any tile next to the empty space to slide it into place.
          </p>
        )}
      </div>
    </div>
  );
}
