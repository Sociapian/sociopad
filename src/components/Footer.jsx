import React from 'react';
import { Sparkles } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onSelectTab }) {
  return (
    <footer className="mt-16 border-t-4 border-[#d20c0c] bg-gradient-to-b from-zinc-900 to-black text-zinc-300">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d20c0c] text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-xl font-extrabold text-white">
              Socio<span className="text-[#d20c0c]">PlayPad</span>
            </span>
          </div>
          <p className="mt-2 text-sm text-zinc-400">
            Play • Learn • Explore — 100% free browser-based arcade games, puzzles,
            interactive stories, and quizzes.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#d20c0c]">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm font-semibold">
            {['games', 'puzzles', 'videos', 'quizzes'].map((tab) => (
              <li key={tab}>
                <button
                  onClick={() => {
                    onSelectTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="capitalize hover:text-[#d20c0c] transition cursor-pointer"
                >
                  {tab}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#d20c0c]">
            Free & Open Stack
          </h3>
          <p className="mt-3 text-sm text-zinc-400">
            Built with React, Tailwind CSS, HTML5 Canvas &amp; localStorage high scores.
            Zero paywalls, zero subscriptions.
          </p>
        </div>
      </div>

      {/* Sticky-style Red Bottom Bar */}
      <div className="bg-[#d20c0c] px-4 py-2.5 text-center text-xs sm:text-sm font-extrabold text-white">
        © SocioPlayPad {CURRENT_YEAR} — All Browser Arcade Games Free to Play
      </div>
    </footer>
  );
}
