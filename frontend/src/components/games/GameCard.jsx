import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Monitor, Users, MapPin } from 'lucide-react';

export const GameCard = ({ game, onRegisterClick }) => {
  const maxSlots = Number(game.maxSlots) || 0;
  const filledSlots = Number(game.currentSlotsFilled) || 0;
  const fillPercent = maxSlots > 0 ? Math.min(100, Math.round((filledSlots / maxSlots) * 100)) : 0;

  return (
    <article className="group border border-swiss-paper/25 bg-swiss-ink-soft text-swiss-paper flex flex-col justify-between transition-all duration-300 hover:border-swiss-acid hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-acid">
      {/* Arena Visual */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black border-b border-swiss-paper/20">
        <img
          src={game.posterUrl}
          alt={game.title}
          className="w-full h-full object-cover grayscale-[35%] contrast-110 transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.05]"
          loading="lazy"
        />
        <span className="absolute top-0 left-0 px-2.5 py-1 bg-swiss-acid text-swiss-ink font-index text-[10px] font-bold uppercase tracking-[0.16em]">
          {game.category}
        </span>
        <span className="absolute bottom-0 right-0 px-3 py-1.5 bg-swiss-ink text-swiss-paper border-t border-l border-swiss-paper/30 font-index text-xs font-bold tabular-nums">
          ₹{game.fee}
        </span>
      </div>

      {/* Tournament Specs */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h3 className="font-poster font-extrabold text-xl uppercase tracking-[-0.025em] leading-[1.08] text-swiss-paper group-hover:text-swiss-acid transition-colors line-clamp-2">
            {game.title}
          </h3>
          <p className="mt-2 text-xs text-swiss-paper/65 line-clamp-2 leading-relaxed">
            {game.shortDescription}
          </p>

          <div className="mt-4 pt-3 border-t border-swiss-paper/15 space-y-1.5 font-index text-[11px] text-swiss-paper/80">
            <div className="flex items-center gap-2">
              <Monitor className="w-3.5 h-3.5 text-swiss-acid shrink-0" />
              <span className="truncate">{game.platform}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-swiss-acid shrink-0" />
              <span>
                {game.isTeam
                  ? `Squad of ${game.playersPerTeam}`
                  : '1v1 Solo Bracket'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-swiss-acid shrink-0" />
              <span className="truncate">{game.venue}</span>
            </div>
          </div>

          {/* Slot Capacity Meter */}
          {maxSlots > 0 && (
            <div className="mt-4 pt-3 border-t border-swiss-paper/15">
              <div className="flex items-center justify-between font-index text-[10px] uppercase tracking-[0.14em] mb-1.5">
                <span className="text-swiss-paper/55">Slots Filled</span>
                <span className="text-swiss-acid font-semibold tabular-nums">
                  {filledSlots} / {maxSlots}
                </span>
              </div>
              <div className="h-1.5 w-full bg-swiss-paper/15 overflow-hidden">
                <div
                  className="h-full bg-swiss-acid transition-all duration-500"
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 border border-swiss-paper/30 divide-x divide-swiss-paper/30">
          <Link
            to={`/games/${game.slug}`}
            className="py-2.5 text-center font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-paper hover:bg-swiss-paper/10 transition-colors"
          >
            Rules
          </Link>
          <button
            onClick={() => onRegisterClick && onRegisterClick(game)}
            disabled={!game.registrationOpen}
            className={`py-2.5 font-index text-[10px] font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-1 transition-colors ${
              game.registrationOpen
                ? 'bg-swiss-acid text-swiss-ink hover:bg-swiss-cobalt hover:text-swiss-paper'
                : 'bg-swiss-paper/10 text-swiss-paper/40 cursor-not-allowed'
            }`}
          >
            <span>{game.registrationOpen ? 'Enter LAN' : 'Full'}</span>
            {game.registrationOpen && <ArrowUpRight className="w-3 h-3" />}
          </button>
        </div>
      </div>
    </article>
  );
};

export default GameCard;
