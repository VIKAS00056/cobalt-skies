import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gamepad2, RotateCcw } from 'lucide-react';
import GameCard from '../components/games/GameCard';
import GameFilters from '../components/games/GameFilters';
import RegistrationModal from '../components/registration/RegistrationModal';
import { MaskReveal, MarqueeStrip, SWISS_EASE } from '../components/motion/MotionPrimitives';
import { gameService } from '../services/gameService';

const ARENA_TICKER = [
  '240HZ ALIENWARE PC BAYS',
  'DEDICATED LOCAL LAN',
  'PS5 DUAL-OLED LOUNGE',
  'BGMI 64-SQUAD WARZONE',
  'LIVE CASTER DESK',
  'DOUBLE ELIMINATION BRACKETS',
];

export const GamesPage = () => {
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'All';

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(urlCategory);
  const [sort, setSort] = useState('recent');

  const [selectedGame, setSelectedGame] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);
      try {
        const response = await gameService.getAll({
          search,
          category,
          sort,
        });
        if (response.success) {
          setGames(response.data);
        }
      } catch (error) {
        console.error('Failed to load games:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchGames, 220);
    return () => clearTimeout(timer);
  }, [search, category, sort]);

  const handleRegister = (game) => {
    setSelectedGame(game);
    setIsModalOpen(true);
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setSort('recent');
  };

  return (
    <div className="relative bg-swiss-ink text-swiss-paper min-h-[88vh] overflow-x-clip">
      <div aria-hidden="true" className="absolute inset-0 arena-grid pointer-events-none" />

      {/* Arena Poster Header */}
      <section className="relative border-b border-swiss-paper/25">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="swiss-kicker text-swiss-acid">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>02 / Cobalt Arcade & LAN Arena</span>
              </span>
              <h1 className="mt-3 font-poster font-black uppercase tracking-[-0.05em] leading-[0.88] text-5xl sm:text-7xl lg:text-[84px] text-swiss-paper">
                <MaskReveal immediate>
                  Arcade{' '}
                  <span className="text-swiss-acid">&amp; LAN</span>
                </MaskReveal>
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm sm:text-base text-swiss-paper/70 leading-relaxed">
                PC tactical shooters, mobile squad battle royales, PS5 console duels, and physical arena games. Check live slot fill meters before locking your team roster.
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-swiss-paper/20 font-index text-[11px] uppercase tracking-[0.14em]">
                <span className="text-swiss-acid font-bold tabular-nums">
                  {loading ? 'Scanning...' : `${games.length} Active Brackets`}
                </span>
                <span className="text-swiss-paper/55">Tech Block + Hall B</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip
        items={ARENA_TICKER}
        className="bg-swiss-acid text-swiss-ink border-b border-swiss-ink"
        separator="■"
      />

      {/* Filters & Tournament Grid */}
      <section className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-8">
        <GameFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
        />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="border border-swiss-paper/20 bg-swiss-ink-soft h-[360px] animate-pulse"
              >
                <div className="w-full aspect-[16/10] bg-black/60" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-3/4 bg-swiss-paper/10" />
                  <div className="h-3 w-full bg-swiss-paper/10" />
                  <div className="h-3 w-1/2 bg-swiss-paper/10" />
                </div>
              </div>
            ))}
          </div>
        ) : games.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {games.map((game, idx) => (
              <motion.div
                key={game._id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.04, 0.28),
                  ease: SWISS_EASE,
                }}
              >
                <GameCard game={game} onRegisterClick={handleRegister} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="border border-swiss-paper/30 bg-swiss-ink-soft p-12 max-w-lg mx-auto text-center space-y-5 shadow-brutal-acid">
            <p className="font-index text-[11px] uppercase tracking-[0.18em] text-swiss-acid font-semibold">
              0 Brackets
            </p>
            <h3 className="font-poster font-black text-2xl uppercase tracking-[-0.03em] text-swiss-paper">
              No matching tournaments
            </h3>
            <p className="text-sm text-swiss-paper/65">
              Adjust your search keywords or switch back to All arena categories.
            </p>
            <button onClick={resetFilters} className="btn-acid">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </section>

      {/* Registration Modal (preserved) */}
      {selectedGame && (
        <RegistrationModal
          item={selectedGame}
          itemType="Game"
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedGame(null);
          }}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
};

export default GamesPage;
