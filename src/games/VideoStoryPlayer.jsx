import React, { useEffect, useState } from 'react';
import { Play, Pause, ChevronRight, Sparkles } from 'lucide-react';
import { sfx } from '../utils/sound';
import { getItemThumbnail } from '../utils/thumbnails';

export default function VideoStoryPlayer({ item, onScore }) {
  const chapters = item.chapters || [];
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setChapterIdx((prev) => {
        const next = (prev + 1) % chapters.length;
        if (next === 0) onScore(item.id, 100);
        return next;
      });
    }, 5500);
    return () => clearInterval(timer);
  }, [playing, chapters.length, item.id, onScore]);

  const current = chapters[chapterIdx] || { title: item.title, fact: item.description };

  return (
    <div className="mx-auto w-full max-w-xl p-4 sm:p-6">
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${item.bg} p-6 sm:p-8 text-center border-4 border-[#F5C518] shadow-2xl min-h-[270px]`}
      >
        <img
          src={getItemThumbnail(item)}
          alt={item.title}
          className="h-36 w-52 rounded-2xl object-cover border-4 border-[#F5C518] shadow-xl animate-float-slow"
        />
        <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-black/35 px-3 py-1 text-xs font-bold text-[#F5C518]">
          <Sparkles className="h-3.5 w-3.5" />
          {current.title}
        </span>
        <p className="mt-3 max-w-md text-base sm:text-lg font-bold text-white drop-shadow">
          {current.fact}
        </p>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          onClick={() => {
            setPlaying((p) => !p);
            sfx.click();
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#F5C518] px-5 py-2 text-sm font-extrabold text-[#330072] cursor-pointer"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? 'Pause Story' : 'Play Story'}
        </button>

        <div className="flex items-center gap-1.5">
          {chapters.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setChapterIdx(i);
                sfx.click();
              }}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                i === chapterIdx ? 'w-7 bg-[#2BB656]' : 'w-2.5 bg-white/35'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => {
            setChapterIdx((prev) => (prev + 1) % chapters.length);
            sfx.click();
          }}
          className="inline-flex items-center gap-1 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white hover:bg-white/25 cursor-pointer"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
