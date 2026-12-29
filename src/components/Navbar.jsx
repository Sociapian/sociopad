import React, { useState } from 'react';
import {
  Home,
  Gamepad2,
  Puzzle,
  PlayCircle,
  HelpCircle,
  Trophy,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'puzzles', label: 'Puzzles', icon: Puzzle },
  { id: 'videos', label: 'Videos', icon: PlayCircle },
  { id: 'quizzes', label: 'Quizzes', icon: HelpCircle },
];

export default function Navbar({ activeTab, onSelectTab, totalStars, onOpenProfile }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 px-4 py-2.5 backdrop-blur-md bg-black/85 border-b border-zinc-800 shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        {/* Brand Logo */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 rounded-full bg-zinc-900/90 px-3.5 py-1.5 backdrop-blur-md border-2 border-[#d20c0c] hover:bg-zinc-800 transition cursor-pointer"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d20c0c] text-white shadow-md">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="text-left leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-white">
              Socio<span className="text-[#d20c0c]">PlayPad</span>
            </span>
            <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Play • Learn • Explore
            </span>
          </div>
        </button>

        {/* Desktop Centered Pill Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-gradient-to-r from-zinc-900 via-zinc-950 to-black px-2 py-1.5 border-[3px] border-[#d20c0c] shadow-[0_6px_0_rgba(0,0,0,0.65)]"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#d20c0c] text-white shadow-sm'
                    : 'text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Stars / Profile Button + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenProfile}
            className="hidden sm:flex items-center gap-2 rounded-full bg-[#d20c0c] px-4 py-2 text-sm font-extrabold text-white border-2 border-zinc-700 shadow-[0_4px_0_rgba(0,0,0,0.65)] hover:brightness-110 active:translate-y-0.5 transition cursor-pointer"
          >
            <Trophy className="h-4 w-4" />
            <span>{totalStars} Stars</span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full bg-[#d20c0c] text-white border-2 border-zinc-700 shadow-md cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-auto mt-3 max-w-6xl rounded-3xl bg-zinc-950 p-3 border-[3px] border-[#d20c0c] shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => handleNav(id)}
                  className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#d20c0c] text-white'
                      : 'bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              );
            })}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenProfile();
              }}
              className="flex items-center gap-2 rounded-2xl bg-[#d20c0c] px-4 py-2.5 text-sm font-extrabold text-white cursor-pointer"
            >
              <Trophy className="h-4 w-4" />
              <span>{totalStars} Stars</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
