import React from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { SWISS_EASE } from '../motion/MotionPrimitives';

const CATEGORIES = [
  'All',
  'Technical',
  'Cultural',
  'Literary',
  'Fine Arts',
  'Management',
  'Music & Dance',
  'Workshop',
];

const TYPES = [
  { key: 'all', label: 'All' },
  { key: 'solo', label: 'Solo' },
  { key: 'team', label: 'Team' },
];

export const EventFilters = ({
  search,
  setSearch,
  category,
  setCategory,
  type,
  setType,
  sort,
  setSort,
}) => {
  return (
    <div className="space-y-5">
      {/* Top Control Bar — sharp ruled Swiss toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-12 border border-swiss-ink bg-swiss-paper-light divide-y md:divide-y-0 md:divide-x divide-swiss-ink">
        {/* Search */}
        <div className="relative md:col-span-6 flex items-center">
          <Search className="w-4 h-4 text-swiss-cobalt ml-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events, venues, or tracks..."
            className="w-full px-3 py-3.5 bg-transparent text-sm font-ui text-swiss-ink placeholder:text-swiss-subtle focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="mr-3 p-1 text-swiss-subtle hover:text-swiss-ink transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Solo / Team Segmented Control */}
        <div className="md:col-span-3 flex items-stretch divide-x divide-swiss-ink/20">
          {TYPES.map((item) => {
            const active = type === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setType(item.key)}
                className={`relative flex-1 py-3.5 font-index text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                  active ? 'text-swiss-paper' : 'text-swiss-ink hover:bg-swiss-paper-2'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="event-type-pill"
                    transition={{ duration: 0.24, ease: SWISS_EASE }}
                    className="absolute inset-0 bg-swiss-ink"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sort */}
        <div className="md:col-span-3 flex items-center bg-swiss-paper-light">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort events"
            className="w-full h-full px-4 py-3.5 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.12em] text-swiss-ink focus:outline-none cursor-pointer"
          >
            <option value="recent">Sort: Newest</option>
            <option value="fee-low">Fee: Low → High</option>
            <option value="fee-high">Fee: High → Low</option>
            <option value="popular">Most Popular</option>
            <option value="title">Title (A → Z)</option>
          </select>
        </div>
      </div>

      {/* Category Index Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-swiss-ink/20">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`relative whitespace-nowrap px-3.5 py-2 font-index text-[11px] font-semibold uppercase tracking-[0.14em] border transition-colors ${
                active
                  ? 'border-swiss-cobalt text-swiss-paper'
                  : 'border-swiss-ink/25 bg-swiss-paper-light text-swiss-ink hover:border-swiss-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="event-category-pill"
                  transition={{ duration: 0.25, ease: SWISS_EASE }}
                  className="absolute inset-0 bg-swiss-cobalt"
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

export default EventFilters;
