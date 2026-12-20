import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutGrid, List, ArrowUpRight, RotateCcw } from 'lucide-react';
import EventCard from '../components/events/EventCard';
import EventFilters from '../components/events/EventFilters';
import RegistrationModal from '../components/registration/RegistrationModal';
import { MaskReveal, SWISS_EASE } from '../components/motion/MotionPrimitives';
import { eventService } from '../services/eventService';

export const EventsPage = () => {
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'All';

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(urlCategory);
  const [type, setType] = useState('all');
  const [sort, setSort] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');

  // Modal registration state
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const response = await eventService.getAll({
          search,
          category,
          type,
          sort,
        });
        if (response.success) {
          setEvents(response.data);
        }
      } catch (error) {
        console.error('Failed to load events:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchEvents, 220);
    return () => clearTimeout(timer);
  }, [search, category, type, sort]);

  const handleRegister = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setType('all');
    setSort('recent');
  };

  return (
    <div className="bg-swiss-paper text-swiss-ink min-h-[85vh]">
      {/* Poster Header Band */}
      <section className="border-b border-swiss-ink bg-swiss-paper-2">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="swiss-kicker text-swiss-cobalt">
                01 / Festival Programme · 2026
              </span>
              <h1 className="mt-3 font-poster font-black uppercase tracking-[-0.05em] leading-[0.88] text-5xl sm:text-7xl lg:text-[84px] text-swiss-ink">
                <MaskReveal immediate>
                  Events{' '}
                  <span className="font-editorial italic font-normal text-swiss-cobalt lowercase tracking-[-0.01em] text-[1.02em]">
                    index
                  </span>
                </MaskReveal>
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm sm:text-base text-swiss-muted leading-relaxed">
                Hackathons, combat robotics, live bands, runway theatre, workshops, and quizzes. Filter by discipline or switch to the compact timetable index.
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-swiss-ink/20 font-index text-[11px] uppercase tracking-[0.14em]">
                <span className="text-swiss-ink font-bold tabular-nums">
                  {loading ? 'Loading...' : `${events.length} Showing`}
                </span>
                <div className="flex items-center border border-swiss-ink divide-x divide-swiss-ink bg-swiss-paper-light">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Poster grid view"
                    className={`p-2 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-swiss-ink text-swiss-paper'
                        : 'text-swiss-ink hover:bg-swiss-paper-2'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('index')}
                    aria-label="Index table view"
                    className={`p-2 transition-colors ${
                      viewMode === 'index'
                        ? 'bg-swiss-ink text-swiss-paper'
                        : 'text-swiss-ink hover:bg-swiss-paper-2'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-8">
        <EventFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          type={type}
          setType={setType}
          sort={sort}
          setSort={setSort}
        />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, idx) => (
              <div
                key={idx}
                className="border border-swiss-ink/20 bg-swiss-paper-light h-[340px] animate-pulse"
              >
                <div className="w-full aspect-[16/10] bg-swiss-paper-2" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-3/4 bg-swiss-paper-2" />
                  <div className="h-3 w-full bg-swiss-paper-2" />
                  <div className="h-3 w-1/2 bg-swiss-paper-2" />
                </div>
              </div>
            ))}
          </div>
        ) : events.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {events.map((event, idx) => (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.035, 0.28),
                    ease: SWISS_EASE,
                  }}
                >
                  <EventCard event={event} onRegisterClick={handleRegister} />
                </motion.div>
              ))}
            </div>
          ) : (
            /* Swiss Brutalist Timetable Index View */
            <div className="border border-swiss-ink bg-swiss-paper-light overflow-x-auto">
              <div className="min-w-[720px]">
                <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-swiss-ink text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.18em]">
                  <span className="col-span-4">Event</span>
                  <span className="col-span-2">Category</span>
                  <span className="col-span-2">Date</span>
                  <span className="col-span-1">Format</span>
                  <span className="col-span-1 text-right">Fee</span>
                  <span className="col-span-2 text-right">Action</span>
                </div>
                <div className="divide-y divide-swiss-ink/20">
                  {events.map((event, idx) => (
                    <motion.div
                      key={event._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.2) }}
                      className="grid grid-cols-12 gap-4 px-5 py-4 items-center hover:bg-swiss-paper-2 transition-colors group"
                    >
                      <div className="col-span-4 min-w-0">
                        <Link
                          to={`/events/${event.slug}`}
                          className="font-poster font-extrabold text-base uppercase tracking-[-0.02em] text-swiss-ink group-hover:text-swiss-cobalt transition-colors block truncate"
                        >
                          {event.title}
                        </Link>
                        <span className="font-index text-[10px] text-swiss-subtle block truncate mt-0.5">
                          {event.venue}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="inline-block px-2 py-0.5 border border-swiss-ink/30 font-index text-[10px] font-semibold uppercase tracking-[0.12em] text-swiss-ink">
                          {event.category}
                        </span>
                      </div>
                      <div className="col-span-2 font-index text-[11px] text-swiss-muted">
                        {event.date}
                      </div>
                      <div className="col-span-1 font-index text-[11px] text-swiss-ink">
                        {event.isTeam ? `${event.minTeamSize}–${event.maxTeamSize}` : 'Solo'}
                      </div>
                      <div className="col-span-1 text-right font-index text-xs font-bold text-swiss-cobalt tabular-nums">
                        {event.fee === 0 ? 'FREE' : `₹${event.fee}`}
                      </div>
                      <div className="col-span-2 flex items-center justify-end gap-2">
                        <Link
                          to={`/events/${event.slug}`}
                          className="px-2.5 py-1.5 font-index text-[10px] font-bold uppercase tracking-[0.12em] border border-swiss-ink hover:bg-swiss-ink hover:text-swiss-paper transition-colors"
                        >
                          Info
                        </Link>
                        <button
                          onClick={() => handleRegister(event)}
                          disabled={!event.registrationOpen}
                          className={`px-2.5 py-1.5 font-index text-[10px] font-bold uppercase tracking-[0.12em] border border-swiss-ink inline-flex items-center gap-1 transition-colors ${
                            event.registrationOpen
                              ? 'bg-swiss-cobalt text-swiss-paper hover:bg-swiss-ink'
                              : 'bg-swiss-paper-2 text-swiss-subtle cursor-not-allowed'
                          }`}
                        >
                          <span>{event.registrationOpen ? 'Join' : 'Closed'}</span>
                          {event.registrationOpen && <ArrowUpRight className="w-3 h-3" />}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="border border-swiss-ink bg-swiss-paper-light p-12 max-w-lg mx-auto text-center space-y-5 shadow-brutal-ink">
            <p className="font-index text-[11px] uppercase tracking-[0.18em] text-swiss-cobalt font-semibold">
              0 Results
            </p>
            <h3 className="font-poster font-black text-2xl uppercase tracking-[-0.03em] text-swiss-ink">
              No matching competitions
            </h3>
            <p className="text-sm text-swiss-muted">
              Try a broader search term, switch back to All categories, or clear active filters.
            </p>
            <button onClick={resetFilters} className="btn-cobalt">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </section>

      {/* Registration Modal (preserved) */}
      {selectedEvent && (
        <RegistrationModal
          item={selectedEvent}
          itemType="Event"
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedEvent(null);
          }}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
};

export default EventsPage;
