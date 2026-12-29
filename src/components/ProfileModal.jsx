import React from 'react';
import { X, Trophy, Trash2 } from 'lucide-react';
import { ALL_ITEMS } from '../data/catalog';
import { getItemThumbnail } from '../utils/thumbnails';

export default function ProfileModal({ open, onClose, scores, onClearScores }) {
  if (!open) return null;

  const entries = Object.entries(scores)
    .map(([id, score]) => ({
      item: ALL_ITEMS.find((i) => i.id === id),
      score,
    }))
    .filter((e) => e.item)
    .sort((a, b) => b.score - a.score);

  const totalScore = entries.reduce((sum, e) => sum + e.score, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-b from-zinc-900 to-black border-4 border-[#d20c0c] shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-black/50 px-5 py-4">
          <div className="flex items-center gap-2 text-[#d20c0c]">
            <Trophy className="h-6 w-6" />
            <h2 className="text-xl font-extrabold text-white">Your Arcade Stars</h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d20c0c] text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <div className="mb-4 rounded-2xl bg-zinc-900 p-4 text-center border border-zinc-800">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Total Points Earned
            </span>
            <p className="text-3xl font-extrabold text-[#d20c0c]">{totalScore}</p>
          </div>

          {entries.length === 0 ? (
            <p className="py-6 text-center text-sm text-purple-200">
              Play any game, puzzle, or quiz to record your first high score!
            </p>
          ) : (
            <ul className="max-h-60 space-y-2 overflow-y-auto pr-1">
              {entries.map(({ item, score }) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-2.5 text-sm font-bold"
                >
                  <span className="flex items-center gap-2.5">
                    <img
                      src={getItemThumbnail(item)}
                      alt={item.title}
                      className="h-8 w-8 rounded-lg object-cover border border-[#F5C518]"
                    />
                    <span>{item.title}</span>
                  </span>
                  <span className="text-[#F5C518]">{score} pts</span>
                </li>
              ))}
            </ul>
          )}

          {entries.length > 0 && (
            <button
              onClick={onClearScores}
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-red-500/20 py-2 text-xs font-bold text-red-200 hover:bg-red-500/35 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset Local High Scores
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
