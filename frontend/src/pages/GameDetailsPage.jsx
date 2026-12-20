import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  Monitor,
  Users,
  Calendar,
  MapPin,
  ArrowLeft,
  ArrowUpRight,
  Share2,
  Phone,
} from 'lucide-react';
import { gameService } from '../services/gameService';
import RegistrationModal from '../components/registration/RegistrationModal';
import { useNotification } from '../context/NotificationContext';
import { MaskReveal, RevealBlock, SWISS_EASE } from '../components/motion/MotionPrimitives';

export const GameDetailsPage = () => {
  const { identifier } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await gameService.getById(identifier);
        if (response.success && response.data) {
          setGame(response.data);
        }
      } catch (error) {
        showToast('Tournament not found or failed to load', 'error');
        navigate('/games');
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [identifier, navigate, showToast]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: game.title,
        text: game.shortDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Tournament link copied to clipboard.', 'success');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-swiss-ink flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-swiss-paper/25 border-t-swiss-acid animate-spin" />
          <span className="font-index text-[10px] uppercase tracking-[0.2em] text-swiss-paper/60">
            Loading Bracket Sheet
          </span>
        </div>
      </div>
    );
  }

  if (!game) return null;

  const maxSlots = Number(game.maxSlots) || 0;
  const filledSlots = Number(game.currentSlotsFilled) || 0;
  const fillPercent = maxSlots > 0 ? Math.min(100, Math.round((filledSlots / maxSlots) * 100)) : 0;

  return (
    <div className="relative bg-swiss-ink text-swiss-paper min-h-[88vh] overflow-x-clip">
      <div aria-hidden="true" className="absolute inset-0 arena-grid pointer-events-none" />

      {/* Top Utility Bar */}
      <div className="relative border-b border-swiss-paper/20 bg-swiss-ink-soft">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex items-center justify-between gap-4">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 font-index text-[11px] font-semibold uppercase tracking-[0.14em] text-swiss-paper/80 hover:text-swiss-acid transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Arcade</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-swiss-paper/30 font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-swiss-acid hover:text-swiss-ink hover:border-swiss-acid transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Arena Split Poster Header */}
      <section className="relative border-b border-swiss-paper/25">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-swiss-acid text-swiss-ink font-index text-[10px] font-bold uppercase tracking-[0.18em]">
                    <Gamepad2 className="w-3 h-3" />
                    <span>{game.category}</span>
                  </span>
                  <span className="px-2.5 py-1 border border-swiss-paper/30 font-index text-[10px] font-bold uppercase tracking-[0.18em] text-swiss-paper">
                    {game.registrationOpen ? 'Slots Open' : 'Full'}
                  </span>
                </div>

                <h1 className="font-poster font-black uppercase tracking-[-0.045em] leading-[0.92] text-4xl sm:text-6xl text-swiss-paper">
                  <MaskReveal immediate>{game.title}</MaskReveal>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-swiss-paper/70 leading-relaxed max-w-2xl">
                  {game.shortDescription}
                </p>
              </div>

              {/* Spec Matrix */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 border border-swiss-paper/25 bg-swiss-ink-soft divide-x divide-y sm:divide-y-0 divide-swiss-paper/20">
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-acid flex items-center gap-1">
                    <Monitor className="w-3 h-3" /> Platform
                  </dt>
                  <dd className="mt-1 font-index font-semibold text-xs text-swiss-paper truncate">
                    {game.platform}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-acid flex items-center gap-1">
                    <Users className="w-3 h-3" /> Roster
                  </dt>
                  <dd className="mt-1 font-index font-semibold text-xs text-swiss-paper">
                    {game.isTeam ? `${game.playersPerTeam} Players` : 'Solo 1v1'}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-acid flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Date
                  </dt>
                  <dd className="mt-1 font-index font-semibold text-xs text-swiss-paper">
                    {game.date}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-acid flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Arena
                  </dt>
                  <dd className="mt-1 font-index font-semibold text-xs text-swiss-paper truncate">
                    {game.venue}
                  </dd>
                </div>
              </dl>
            </div>

            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 0.72, ease: SWISS_EASE }}
              className="lg:col-span-5 border border-swiss-acid bg-black shadow-brutal-acid overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[320px]"
            >
              <img
                src={game.posterUrl}
                alt={game.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Column + Sticky Booking Column */}
      <section className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Brief */}
          <div className="lg:col-span-8 space-y-12">
            <RevealBlock>
              <span className="swiss-kicker text-swiss-acid">01 / Briefing</span>
              <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-swiss-paper pb-4 border-b border-swiss-paper/25">
                Tournament Overview
              </h2>
              <p className="mt-5 text-sm sm:text-base text-swiss-paper/75 leading-relaxed whitespace-pre-line">
                {game.description}
              </p>
            </RevealBlock>

            {game.format && (
              <RevealBlock>
                <span className="swiss-kicker text-swiss-acid">02 / Structure</span>
                <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-swiss-paper pb-4 border-b border-swiss-paper/25">
                  Bracket Format
                </h2>
                <div className="mt-5 border border-swiss-paper/25 bg-swiss-ink-soft p-5 font-index text-xs sm:text-sm text-swiss-acid leading-relaxed">
                  {game.format}
                </div>
              </RevealBlock>
            )}

            <RevealBlock>
              <span className="swiss-kicker text-swiss-acid">03 / Fair Play</span>
              <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-swiss-paper pb-4 border-b border-swiss-paper/25">
                Rules &amp; Equipment
              </h2>
              {game.rules && game.rules.length > 0 ? (
                <ol className="mt-2 divide-y divide-swiss-paper/15 border-b border-swiss-paper/15">
                  {game.rules.map((rule, idx) => (
                    <li key={idx} className="py-4 flex items-start gap-5">
                      <span className="font-index font-bold text-sm text-swiss-acid tabular-nums shrink-0 w-7 pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-base text-swiss-paper/85 leading-relaxed">
                        {rule}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-4 text-sm text-swiss-paper/60">
                  Official tournament marshal rules apply.
                </p>
              )}
            </RevealBlock>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[96px]">
            {/* Slot Booking Card */}
            <div className="border border-swiss-acid bg-swiss-ink-soft p-6 shadow-[6px_6px_0_0_#0B3EFF] space-y-5">
              <div className="flex items-end justify-between border-b border-swiss-paper/20 pb-4">
                <div>
                  <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-paper/55 block">
                    Entry Slot Fee
                  </span>
                  <span className="font-poster font-black text-4xl tracking-[-0.04em] text-swiss-paper tabular-nums">
                    ₹{game.fee}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-1 font-index text-[10px] font-bold uppercase tracking-[0.16em] ${
                    game.registrationOpen
                      ? 'bg-swiss-acid text-swiss-ink'
                      : 'bg-swiss-paper/15 text-swiss-paper/50'
                  }`}
                >
                  {game.registrationOpen ? 'Open' : 'Full'}
                </span>
              </div>

              {maxSlots > 0 && (
                <div>
                  <div className="flex items-center justify-between font-index text-[10px] uppercase tracking-[0.14em] mb-1.5">
                    <span className="text-swiss-paper/60">Slot Capacity</span>
                    <span className="text-swiss-acid font-bold tabular-nums">
                      {filledSlots} / {maxSlots}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-swiss-paper/15 overflow-hidden">
                    <div
                      className="h-full bg-swiss-acid transition-all duration-500"
                      style={{ width: `${fillPercent}%` }}
                    />
                  </div>
                </div>
              )}

              <button
                onClick={() => setIsModalOpen(true)}
                disabled={!game.registrationOpen}
                className={`w-full py-4 px-5 font-index text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors ${
                  game.registrationOpen
                    ? 'bg-swiss-acid text-swiss-ink hover:bg-swiss-cobalt hover:text-swiss-paper'
                    : 'bg-swiss-paper/10 text-swiss-paper/40 cursor-not-allowed'
                }`}
              >
                <span>{game.registrationOpen ? 'Lock Tournament Slot' : 'Slots Filled'}</span>
                {game.registrationOpen && <ArrowUpRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Prizes */}
            <div className="border border-swiss-paper/25 bg-swiss-cobalt text-swiss-paper p-6 space-y-4">
              <p className="font-index text-[10px] font-bold uppercase tracking-[0.18em] text-swiss-acid">
                / Prize Pool
              </p>
              <div className="divide-y divide-swiss-paper/25 border-t border-swiss-paper/25 text-sm">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="font-index text-[11px] uppercase tracking-[0.12em] text-swiss-acid shrink-0">
                    1st
                  </span>
                  <span className="font-semibold text-right">
                    {game.prizes?.first || 'Cash + Trophy'}
                  </span>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="font-index text-[11px] uppercase tracking-[0.12em] text-swiss-paper/75 shrink-0">
                    2nd
                  </span>
                  <span className="font-semibold text-right">
                    {game.prizes?.second || 'Cash + Plaque'}
                  </span>
                </div>
                {game.prizes?.third && (
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <span className="font-index text-[11px] uppercase tracking-[0.12em] text-swiss-paper/60 shrink-0">
                      3rd
                    </span>
                    <span className="font-semibold text-right">{game.prizes.third}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Esports Marshals */}
            {game.coordinators && game.coordinators.length > 0 && (
              <div className="border border-swiss-paper/25 bg-swiss-ink-soft p-6 space-y-3">
                <h4 className="font-index text-[10px] font-bold uppercase tracking-[0.18em] text-swiss-acid">
                  / Esports Marshals
                </h4>
                <div className="divide-y divide-swiss-paper/15">
                  {game.coordinators.map((coord, idx) => (
                    <div
                      key={idx}
                      className="py-3 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-poster font-bold text-sm text-swiss-paper">
                          {coord.name}
                        </p>
                        <p className="font-index text-[10px] uppercase tracking-[0.12em] text-swiss-paper/55">
                          {coord.role}
                        </p>
                      </div>
                      <a
                        href={`tel:${coord.phone}`}
                        className="inline-flex items-center gap-1.5 font-index text-[11px] font-semibold text-swiss-acid hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{coord.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Registration Modal (preserved) */}
      <RegistrationModal
        item={game}
        itemType="Game"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default GameDetailsPage;
