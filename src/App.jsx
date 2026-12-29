import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import FloatingDecor from './components/FloatingDecor';
import HeroCarousel from './components/HeroCarousel';
import BentoSection from './components/BentoSection';
import Footer from './components/Footer';
import PlayerModal from './components/PlayerModal';
import ProfileModal from './components/ProfileModal';
import { ALL_ITEMS, GAMES, PUZZLES, QUIZZES, VIDEOS } from './data/catalog';

const STORAGE_KEY = 'socioplaypad_scores_v1';

const GAME_FILTERS = [
  { id: 'all', label: 'All Games' },
  { id: '3d', label: '3D WebGL' },
  { id: 'arcade', label: '2D Arcade' },
  { id: 'logic', label: 'Board & Logic' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [gameFilter, setGameFilter] = useState('all');
  const [activeItem, setActiveItem] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scores, setScores] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    } catch {
      // Ignore storage quota errors
    }
  }, [scores]);

  const handleScore = useCallback((id, newScore) => {
    setScores((prev) => {
      const best = prev[id] ?? 0;
      if (newScore <= best) return prev;
      return { ...prev, [id]: newScore };
    });
  }, []);

  const handleLaunchById = (id) => {
    const found = ALL_ITEMS.find((i) => i.id === id);
    if (found) setActiveItem(found);
  };

  const totalStars = Object.keys(scores).length * 5;
  const filteredGames =
    gameFilter === 'all' ? GAMES : GAMES.filter((g) => g.subCategory === gameFilter);

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingDecor />

      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        totalStars={totalStars}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <main className="relative z-10 flex-1 pb-8">
        {/* Welcome Tagline */}
        <div className="mx-auto mt-3 max-w-4xl px-4 text-center">
          <p className="text-sm sm:text-base font-semibold text-zinc-200">
            Welcome to <span className="font-extrabold text-[#d20c0c]">SocioPlayPad</span>, a
            fun-filled world of browser arcade games, puzzles, stories, and quizzes!
          </p>
        </div>

        {activeTab === 'home' && (
          <HeroCarousel onLaunchById={handleLaunchById} onSelectTab={setActiveTab} />
        )}

        {(activeTab === 'home' || activeTab === 'games') && (
          <BentoSection
            title="Play Games"
            items={filteredGames}
            scores={scores}
            onSelectItem={setActiveItem}
            columnsClass="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
            filterSlot={
              <div className="flex flex-wrap gap-1.5">
                {GAME_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setGameFilter(f.id)}
                    className={`rounded-full px-3 py-1 text-xs font-extrabold transition cursor-pointer ${
                      gameFilter === f.id
                        ? 'bg-[#d20c0c] text-white border border-white'
                        : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-700'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            }
          />
        )}

        {(activeTab === 'home' || activeTab === 'quizzes') && (
          <BentoSection
            title="Answer Quizzes"
            items={QUIZZES}
            scores={scores}
            onSelectItem={setActiveItem}
            columnsClass="grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
          />
        )}

        {(activeTab === 'home' || activeTab === 'puzzles') && (
          <BentoSection
            title="Solve Puzzles"
            items={PUZZLES}
            scores={scores}
            onSelectItem={setActiveItem}
            columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
          />
        )}

        {(activeTab === 'home' || activeTab === 'videos') && (
          <BentoSection
            title="Watch Videos"
            items={VIDEOS}
            scores={scores}
            onSelectItem={setActiveItem}
            columnsClass="grid-cols-1 sm:grid-cols-2"
          />
        )}
      </main>

      <Footer onSelectTab={setActiveTab} />

      <PlayerModal
        item={activeItem}
        bestScore={activeItem ? scores[activeItem.id] : undefined}
        onClose={() => setActiveItem(null)}
        onScore={handleScore}
      />

      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        scores={scores}
        onClearScores={() => setScores({})}
      />
    </div>
  );
}
