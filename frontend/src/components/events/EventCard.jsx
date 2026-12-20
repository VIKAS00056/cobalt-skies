import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Users } from 'lucide-react';

export const EventCard = ({ event, onRegisterClick, featured = false }) => {
  const isFree = event.fee === 0;

  if (featured) {
    return (
      <article className="group border border-swiss-ink bg-swiss-paper-light grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-cobalt-lg">
        {/* Large Editorial Poster Media */}
        <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-swiss-ink border-b lg:border-b-0 lg:border-r border-swiss-ink">
          <img
            src={event.posterUrl}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
          <div className="absolute top-0 left-0 flex items-center">
            <span className="px-3 py-1.5 bg-swiss-cobalt text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.18em]">
              {event.category}
            </span>
            <span className="px-3 py-1.5 bg-swiss-ink text-swiss-acid font-index text-[10px] font-bold uppercase tracking-[0.18em]">
              Headliner
            </span>
          </div>
          <div className="absolute bottom-0 right-0 px-4 py-2 bg-swiss-paper text-swiss-ink border-t border-l border-swiss-ink font-index text-sm font-bold tracking-tight">
            {isFree ? 'FREE' : `₹${event.fee}`}
          </div>
        </div>

        {/* Editorial Body */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="font-index text-[10px] font-semibold uppercase tracking-[0.18em] text-swiss-cobalt mb-3">
              / Featured Competition
            </p>
            <h3 className="font-poster font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-[-0.03em] leading-[0.98] text-swiss-ink group-hover:text-swiss-cobalt transition-colors">
              {event.title}
            </h3>
            <p className="mt-4 text-sm text-swiss-muted leading-relaxed">
              {event.shortDescription}
            </p>

            <dl className="mt-6 border-t border-swiss-ink/20 divide-y divide-swiss-ink/15 text-xs">
              <div className="py-2.5 flex items-center justify-between gap-3">
                <dt className="font-index uppercase tracking-[0.14em] text-swiss-subtle flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-swiss-cobalt" /> Date
                </dt>
                <dd className="font-semibold text-swiss-ink text-right">{event.date}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-3">
                <dt className="font-index uppercase tracking-[0.14em] text-swiss-subtle flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-swiss-cobalt" /> Venue
                </dt>
                <dd className="font-semibold text-swiss-ink text-right truncate max-w-[210px]">
                  {event.venue}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-3">
                <dt className="font-index uppercase tracking-[0.14em] text-swiss-subtle flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-swiss-cobalt" /> Format
                </dt>
                <dd className="font-semibold text-swiss-ink text-right">
                  {event.isTeam
                    ? `Team (${event.minTeamSize}–${event.maxTeamSize})`
                    : 'Solo Entry'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link
              to={`/events/${event.slug}`}
              className="btn-paper-outline px-4 py-3 text-[11px]"
            >
              Details
            </Link>
            <button
              onClick={() => onRegisterClick && onRegisterClick(event)}
              disabled={!event.registrationOpen}
              className={`px-4 py-3 font-index text-[11px] font-bold uppercase tracking-[0.14em] border border-swiss-ink flex items-center justify-center gap-1.5 transition-colors ${
                event.registrationOpen
                  ? 'bg-swiss-cobalt text-swiss-paper hover:bg-swiss-ink'
                  : 'bg-swiss-paper-2 text-swiss-subtle cursor-not-allowed'
              }`}
            >
              <span>{event.registrationOpen ? 'Register' : 'Closed'}</span>
              {event.registrationOpen && <ArrowUpRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group border border-swiss-ink bg-swiss-paper-light flex flex-col justify-between transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-ink">
      {/* Poster Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-swiss-ink border-b border-swiss-ink">
        <img
          src={event.posterUrl}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          loading="lazy"
        />
        <span className="absolute top-0 left-0 px-2.5 py-1 bg-swiss-ink text-swiss-paper font-index text-[10px] font-semibold uppercase tracking-[0.16em]">
          {event.category}
        </span>
        <span className="absolute bottom-0 right-0 px-3 py-1 bg-swiss-paper-light text-swiss-ink border-t border-l border-swiss-ink font-index text-xs font-bold">
          {isFree ? 'FREE' : `₹${event.fee}`}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h3 className="font-poster font-extrabold text-xl uppercase tracking-[-0.025em] leading-[1.08] text-swiss-ink group-hover:text-swiss-cobalt transition-colors line-clamp-2">
            {event.title}
          </h3>
          <p className="mt-2.5 text-xs text-swiss-muted line-clamp-2 leading-relaxed">
            {event.shortDescription}
          </p>

          <div className="mt-4 pt-3 border-t border-swiss-ink/15 space-y-1.5 font-index text-[11px] text-swiss-ink/85">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
              <span className="truncate">{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
              <span>
                {event.isTeam
                  ? `Team ${event.minTeamSize}–${event.maxTeamSize}`
                  : 'Solo'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 border border-swiss-ink divide-x divide-swiss-ink">
          <Link
            to={`/events/${event.slug}`}
            className="py-2.5 text-center font-index text-[10px] font-bold uppercase tracking-[0.15em] text-swiss-ink hover:bg-swiss-paper-2 transition-colors"
          >
            Details
          </Link>
          <button
            onClick={() => onRegisterClick && onRegisterClick(event)}
            disabled={!event.registrationOpen}
            className={`py-2.5 font-index text-[10px] font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-1 transition-colors ${
              event.registrationOpen
                ? 'bg-swiss-cobalt text-swiss-paper hover:bg-swiss-ink'
                : 'bg-swiss-paper-2 text-swiss-subtle cursor-not-allowed'
            }`}
          >
            <span>{event.registrationOpen ? 'Register' : 'Closed'}</span>
            {event.registrationOpen && <ArrowUpRight className="w-3 h-3" />}
          </button>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
