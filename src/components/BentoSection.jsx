import React from 'react';
import { Play, Star, Clock, Puzzle } from 'lucide-react';
import { getItemThumbnail } from '../utils/thumbnails';

export default function BentoSection({
  title,
  items,
  scores,
  onSelectItem,
  columnsClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5',
  filterSlot = null,
}) {
  return (
    <section className="mx-auto mt-10 max-w-6xl px-4">
      {/* White Pill Section Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d20c0c] text-white shadow-md">
            <Star className="h-5 w-5 fill-white" />
          </span>
          <div className="pill-header inline-flex items-center gap-2 rounded-full px-6 py-2">
            <h2 className="text-lg sm:text-xl font-extrabold tracking-wide uppercase">
              {title}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {filterSlot}
          <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-bold text-zinc-200 border border-zinc-700">
            {items.length} Available
          </span>
        </div>
      </div>

      {/* Bento Grid */}
      <div className={`grid ${columnsClass} gap-4 auto-rows-[160px] sm:auto-rows-[175px]`}>
        {items.map((item) => {
          const best = scores[item.id];
          const isLarge = item.span?.includes('col-span-2');
          const thumb = getItemThumbnail(item);

          return (
            <button
              key={item.id}
              onClick={() => onSelectItem(item)}
              className={`playpad-card group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${item.bg} p-3.5 text-left cursor-pointer ${
                item.span || 'col-span-1 row-span-1'
              }`}
            >
              {/* Actual Illustrated Thumbnail Image */}
              <img
                src={thumb}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {item.type === 'puzzle' && (
                <div
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
                    backgroundSize: '33.33% 33.33%',
                  }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />

              {/* Top Row: Badge / Best Score */}
              <div className="relative z-10 flex items-start justify-between gap-2">
                {item.type === 'puzzle' ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#d20c0c] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white shadow">
                    <Puzzle className="h-3 w-3" />
                    Puzzle
                  </span>
                ) : item.badge ? (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase shadow ${
                      item.badge.includes('3D')
                        ? 'bg-[#d20c0c] text-white'
                        : 'bg-black/75 text-zinc-100 border border-zinc-600'
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : item.duration ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    <Clock className="h-3 w-3" />
                    {item.duration}
                  </span>
                ) : (
                  <span />
                )}

                {best !== undefined && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 text-[11px] font-extrabold text-[#d20c0c] border border-zinc-700">
                    <Star className="h-3 w-3 fill-[#d20c0c]" />
                    {best}
                  </span>
                )}
              </div>

              {/* Bottom Title + Play Pill */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={`font-extrabold leading-tight text-white drop-shadow ${
                    isLarge ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
                  }`}
                >
                  {item.title}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d20c0c] text-white shadow-md group-hover:scale-110 transition">
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
