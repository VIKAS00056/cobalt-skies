import React from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { SWISS_EASE } from '../motion/MotionPrimitives';

const GAME_CATEGORIES = [
  'All',
  'Esports (PC)',
  'Mobile Gaming',
  'Console Battle',
  'Arcade & Carnival',
  'Board & Strategy',
];

export const GameFilters = ({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) => {
  return (
    <div className="space-y-5">
      {/* Sharp Arena Control Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 border border-swiss-paper/30 bg-swiss-ink-soft divide-y md:divide-y-0 md:divide-x divide-swiss-paper/25">
        <div className="relative md:col-span-8 flex items-center">
          <Search className="w-4 h-4 text-swiss-acid ml-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tournaments, platforms, or arenas..."
            className="w-full px-3 py-3.5 bg-transparent font-index text-xs text-swiss-paper placeholder:text-swiss-paper/45 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="mr-3 p-1 text-swiss-paper/55 hover:text-swiss-acid transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="md:col-span-4 flex items-center bg-swiss-ink-soft">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort tournaments"
            className="w-full h-full px-4 py-3.5 bg-swiss-ink-soft font-index text-[11px] font-semibold uppercase tracking-[0.12em] text-swiss-paper focus:outline-none cursor-pointer"
          >
            <option value="recent" className="bg-swiss-ink text-swiss-paper">
              Sort: Featured
            </option>
            <option value="fee-low" className="bg-swiss-ink text-swiss-paper">
              Entry Fee: Low → High
            </option>
            <option value="fee-high" className="bg-swiss-ink text-swiss-paper">
              Entry Fee: High → Low
            </option>
            <option value="title" className="bg-swiss-ink text-swiss-paper">
              Title (A → Z)
            </option>
          </select>
        </div>
      </div>

      {/* Category Bracket Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-swiss-paper/20">
        {GAME_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`relative whitespace-nowrap px-3.5 py-2 font-index text-[11px] font-bold uppercase tracking-[0.14em] border transition-colors ${
                active
                  ? 'border-swiss-acid text-swiss-ink'
                  : 'border-swiss-paper/25 bg-swiss-ink text-swiss-paper/75 hover:border-swiss-paper hover:text-swiss-paper'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="game-category-pill"
                  transition={{ duration: 0.25, ease: SWISS_EASE }}
                  className="absolute inset-0 bg-swiss-acid"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default GameFilters;
