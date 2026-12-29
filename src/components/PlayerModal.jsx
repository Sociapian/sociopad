import React, { useRef, useState } from 'react';
import { X, Volume2, VolumeX, Star, Maximize2 } from 'lucide-react';
import { sfx } from '../utils/sound';
import PuzzleEngine from '../games/PuzzleEngine';
import QuizEngine from '../games/QuizEngine';
import VideoStoryPlayer from '../games/VideoStoryPlayer';
import LudoGame from '../games/LudoGame';
import PhaserHost from '../games/phaser/PhaserHost';
import { getPhaserSceneCreator } from '../games/phaser/sceneRouter';
import ThreeRunnerGame from '../games/ThreeRunnerGame';
import { getItemThumbnail } from '../utils/thumbnails';

export default function PlayerModal({ item, bestScore, onClose, onScore }) {
  const [muted, setMuted] = useState(sfx.muted);
  const iframeRef = useRef(null);

  if (!item) return null;

  const toggleMute = () => {
    sfx.muted = !muted;
    setMuted(sfx.muted);
  };

  const requestFullscreen = () => {
    const el = iframeRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-zinc-900 via-zinc-950 to-black border-4 border-[#d20c0c] shadow-2xl max-h-[94vh]">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-zinc-800 bg-black/50 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <img
              src={getItemThumbnail(item)}
              alt={item.title}
              className="h-10 w-10 shrink-0 rounded-xl object-cover border-2 border-[#d20c0c]"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold leading-tight text-white">
                  {item.title}
                </h2>
                {item.badge && (
                  <span className="rounded-full bg-[#d20c0c] px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-400">{item.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {bestScore !== undefined && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1 text-xs font-extrabold text-[#d20c0c] border border-zinc-700">
                <Star className="h-3.5 w-3.5 fill-[#d20c0c]" />
                Best: {bestScore}
              </span>
            )}
            {item.embedUrl && (
              <button
                onClick={requestFullscreen}
                aria-label="Fullscreen"
                title="Fullscreen"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-white hover:bg-zinc-700 cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={toggleMute}
              aria-label={muted ? 'Unmute sound' : 'Mute sound'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-white hover:bg-zinc-700 cursor-pointer"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              onClick={onClose}
              aria-label="Close player"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d20c0c] text-white hover:brightness-110 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto">
          {item.embedUrl && (
            <div className="p-3 sm:p-4">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-zinc-400">
                <span>Click inside the game to focus keyboard controls</span>
                <span>{item.controls}</span>
              </div>
              <iframe
                ref={iframeRef}
                src={item.embedUrl}
                title={item.title}
                allow="autoplay; fullscreen; gamepad"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                className="h-[460px] sm:h-[540px] w-full rounded-2xl border-4 border-[#d20c0c] bg-black shadow-2xl"
              />
            </div>
          )}

          {!item.embedUrl && item.type === 'puzzle' && (
            <PuzzleEngine key={item.id} item={item} onScore={onScore} />
          )}
          {!item.embedUrl && item.type === 'quiz' && (
            <QuizEngine key={item.id} item={item} onScore={onScore} />
          )}
          {!item.embedUrl && item.type === 'video' && (
            <VideoStoryPlayer key={item.id} item={item} onScore={onScore} />
          )}
          {!item.embedUrl && item.type === 'game' && item.id === 'playpad-ludo' && (
            <LudoGame key={item.id} item={item} onScore={onScore} />
          )}
          {!item.embedUrl && item.type === 'game' && item.engine === 'three3d' && (
            <ThreeRunnerGame key={item.id} item={item} onScore={onScore} />
          )}
          {!item.embedUrl &&
            item.type === 'game' &&
            item.id !== 'playpad-ludo' &&
            item.engine !== 'three3d' && (
              <PhaserHost
                key={item.id}
                item={item}
                createScene={getPhaserSceneCreator(item.id)}
                onScore={onScore}
              />
            )}
        </div>
      </div>
    </div>
  );
}
