import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowLeft,
  ArrowUpRight,
  Share2,
  Phone,
} from 'lucide-react';
import { eventService } from '../services/eventService';
import RegistrationModal from '../components/registration/RegistrationModal';
import { useNotification } from '../context/NotificationContext';
import { MaskReveal, RevealBlock, SWISS_EASE } from '../components/motion/MotionPrimitives';

export const EventDetailsPage = () => {
  const { identifier } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await eventService.getById(identifier);
        if (response.success && response.data) {
          setEvent(response.data);
        }
      } catch (error) {
        showToast('Event not found or failed to load', 'error');
        navigate('/events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [identifier, navigate, showToast]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.shortDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Event link copied to clipboard.', 'success');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-swiss-paper flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-swiss-ink border-t-swiss-cobalt animate-spin" />
          <span className="font-index text-[10px] uppercase tracking-[0.2em] text-swiss-muted">
            Loading Competition Sheet
          </span>
        </div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="bg-swiss-paper text-swiss-ink min-h-[85vh]">
      {/* Top Utility Bar */}
      <div className="border-b border-swiss-ink bg-swiss-paper-light">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex items-center justify-between gap-4">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 font-index text-[11px] font-semibold uppercase tracking-[0.14em] text-swiss-ink hover:text-swiss-cobalt transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Programme</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-swiss-ink font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-swiss-ink hover:text-swiss-paper transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Editorial Split Poster Header */}
      <section className="border-b border-swiss-ink bg-swiss-paper-2">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className="px-2.5 py-1 bg-swiss-cobalt text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.18em]">
                    {event.category}
                  </span>
                  <span className="px-2.5 py-1 border border-swiss-ink bg-swiss-paper-light font-index text-[10px] font-bold uppercase tracking-[0.18em] text-swiss-ink">
                    {event.registrationOpen ? 'Registration Open' : 'Closed'}
                  </span>
                </div>

                <h1 className="font-poster font-black uppercase tracking-[-0.045em] leading-[0.92] text-4xl sm:text-6xl text-swiss-ink">
                  <MaskReveal immediate>{event.title}</MaskReveal>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-swiss-muted leading-relaxed max-w-2xl">
                  {event.shortDescription}
                </p>
              </div>

              {/* Ruled Key Facts */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 border border-swiss-ink bg-swiss-paper-light divide-x divide-y sm:divide-y-0 divide-swiss-ink">
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-swiss-cobalt" /> Date
                  </dt>
                  <dd className="mt-1 font-poster font-bold text-xs sm:text-sm text-swiss-ink">
                    {event.date}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle flex items-center gap-1">
                    <Clock className="w-3 h-3 text-swiss-cobalt" /> Time
                  </dt>
                  <dd className="mt-1 font-poster font-bold text-xs sm:text-sm text-swiss-ink">
                    {event.time}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle flex items-center gap-1">
                    <Users className="w-3 h-3 text-swiss-cobalt" /> Format
                  </dt>
                  <dd className="mt-1 font-poster font-bold text-xs sm:text-sm text-swiss-ink">
                    {event.isTeam
                      ? `${event.minTeamSize}–${event.maxTeamSize} Members`
                      : 'Solo Entry'}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-swiss-cobalt" /> Venue
                  </dt>
                  <dd className="mt-1 font-poster font-bold text-xs sm:text-sm text-swiss-ink truncate">
                    {event.venue}
                  </dd>
                </div>
              </dl>
            </div>

            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 0.72, ease: SWISS_EASE }}
              className="lg:col-span-5 border border-swiss-ink bg-swiss-ink shadow-brutal-cobalt-lg overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[320px]"
            >
              <img
                src={event.posterUrl}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Details + Sticky Registration Column */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 space-y-12">
            <RevealBlock>
              <span className="swiss-kicker text-swiss-cobalt">01 / Brief</span>
              <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-swiss-ink pb-4 border-b border-swiss-ink">
                Overview
              </h2>
              <p className="mt-5 text-sm sm:text-base text-swiss-muted leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </RevealBlock>

            <RevealBlock>
              <span className="swiss-kicker text-swiss-cobalt">02 / Regulations</span>
              <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-swiss-ink pb-4 border-b border-swiss-ink">
                Rules & Format
              </h2>
              {event.rules && event.rules.length > 0 ? (
                <ol className="mt-2 divide-y divide-swiss-ink/20 border-b border-swiss-ink/20">
                  {event.rules.map((rule, idx) => (
                    <li key={idx} className="py-4 flex items-start gap-5">
                      <span className="font-poster font-black text-lg text-swiss-cobalt tabular-nums shrink-0 w-7">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-base text-swiss-ink/90 leading-relaxed">
                        {rule}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-4 text-sm text-swiss-muted">
                  Standard Cobalt Skies festival guidelines apply.
                </p>
              )}
            </RevealBlock>

            {event.eligibility && (
              <RevealBlock>
                <span className="swiss-kicker text-swiss-cobalt">03 / Eligibility</span>
                <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-swiss-ink pb-4 border-b border-swiss-ink">
                  Who Can Compete
                </h2>
                <p className="mt-4 text-sm sm:text-base text-swiss-muted leading-relaxed">
                  {event.eligibility}
                </p>
              </RevealBlock>
            )}
          </div>

          {/* Right Sticky Action & Prize Column */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[96px]">
            {/* Register Block */}
            <div className="border border-swiss-ink bg-swiss-paper-light p-6 shadow-brutal-ink space-y-5">
              <div className="flex items-end justify-between border-b border-swiss-ink/20 pb-4">
                <div>
                  <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-subtle block">
                    Entry Fee
                  </span>
                  <span className="font-poster font-black text-4xl tracking-[-0.04em] text-swiss-ink tabular-nums">
                    {event.fee === 0 ? 'FREE' : `₹${event.fee}`}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-1 font-index text-[10px] font-bold uppercase tracking-[0.16em] ${
                    event.registrationOpen
                      ? 'bg-swiss-acid text-swiss-ink'
                      : 'bg-swiss-paper-2 text-swiss-subtle border border-swiss-ink/30'
                  }`}
                >
                  {event.registrationOpen ? 'Open' : 'Closed'}
                </span>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                disabled={!event.registrationOpen}
                className={`w-full py-4 px-5 font-index text-xs font-bold uppercase tracking-[0.14em] border border-swiss-ink flex items-center justify-center gap-2 transition-all ${
                  event.registrationOpen
                    ? 'bg-swiss-cobalt text-swiss-paper hover:bg-swiss-ink'
                    : 'bg-swiss-paper-2 text-swiss-subtle cursor-not-allowed'
                }`}
              >
                <span>
                  {event.registrationOpen ? 'Register For Event' : 'Registrations Closed'}
                </span>
                {event.registrationOpen && <ArrowUpRight className="w-4 h-4" />}
              </button>

              <p className="font-index text-[10px] uppercase tracking-[0.12em] text-swiss-subtle">
                Instant QR pass generated after UPI confirmation.
              </p>
            </div>

            {/* Prize Ledger */}
            <div className="border border-swiss-ink bg-swiss-ink text-swiss-paper p-6 space-y-4">
              <p className="font-index text-[10px] font-bold uppercase tracking-[0.18em] text-swiss-acid">
                / Prize Pool & Honors
              </p>
              <div className="divide-y divide-swiss-paper/20 border-t border-swiss-paper/20 text-sm">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="font-index text-[11px] uppercase tracking-[0.12em] text-swiss-acid shrink-0">
                    1st
                  </span>
                  <span className="font-semibold text-right">
                    {event.prizes?.first || 'Cash + Trophy'}
                  </span>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="font-index text-[11px] uppercase tracking-[0.12em] text-swiss-paper/70 shrink-0">
                    2nd
                  </span>
                  <span className="font-semibold text-right">
                    {event.prizes?.second || 'Cash + Shield'}
                  </span>
                </div>
                {event.prizes?.third && (
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <span className="font-index text-[11px] uppercase tracking-[0.12em] text-swiss-paper/55 shrink-0">
                      3rd
                    </span>
                    <span className="font-semibold text-right">{event.prizes.third}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Student Coordinators */}
            {event.coordinators && event.coordinators.length > 0 && (
              <div className="border border-swiss-ink bg-swiss-paper-light p-6 space-y-3">
                <h4 className="font-index text-[10px] font-bold uppercase tracking-[0.18em] text-swiss-cobalt">
                  / Student Coordinators
                </h4>
                <div className="divide-y divide-swiss-ink/15">
                  {event.coordinators.map((coord, idx) => (
                    <div
                      key={idx}
                      className="py-3 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-poster font-bold text-sm text-swiss-ink">
                          {coord.name}
                        </p>
                        <p className="font-index text-[10px] uppercase tracking-[0.12em] text-swiss-subtle">
                          {coord.role}
                        </p>
                      </div>
                      <a
                        href={`tel:${coord.phone}`}
                        className="inline-flex items-center gap-1.5 font-index text-[11px] font-semibold text-swiss-cobalt hover:underline"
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
        item={event}
        itemType="Event"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default EventDetailsPage;
