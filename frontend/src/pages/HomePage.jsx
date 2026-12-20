import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Phone, Mail, MapPin, Gamepad2 } from 'lucide-react';
import CountdownTimer from '../components/common/CountdownTimer';
import EventCard from '../components/events/EventCard';
import GameCard from '../components/games/GameCard';
import RegistrationModal from '../components/registration/RegistrationModal';
import {
  MaskReveal,
  RevealBlock,
  DrawRule,
  ParallaxFrame,
  MarqueeStrip,
  SWISS_EASE,
} from '../components/motion/MotionPrimitives';
import { useNotification } from '../context/NotificationContext';
import { eventService } from '../services/eventService';
import { gameService } from '../services/gameService';

const TICKER_ITEMS = [
  'NOV 20–22, 2026',
  'ROYAL CREST CAMPUS',
  '40+ COMPETITIONS',
  '₹5,00,000+ PRIZE POOL',
  '24H HACKATHON',
  'BATTLE OF THE BANDS',
  'VALORANT 240HZ LAN',
  'ROBOWARS ARENA',
  '10,000+ STUDENTS',
];

const SPONSORS = [
  { name: 'NVIDIA', role: 'Compute Partner' },
  { name: 'Razorpay', role: 'Payments' },
  { name: 'Red Bull', role: 'Stage Energy' },
  { name: 'GitHub Education', role: 'Hackathon' },
  { name: 'Alienware', role: 'LAN Hardware' },
  { name: 'Intel', role: 'Title Tech' },
];

const FORMAT_PILLARS = [
  {
    index: '01',
    title: 'Direct Cash Payouts',
    body: 'Every flagship track carries a verified prize pool with trophies and direct UPI/bank settlement after finals.',
  },
  {
    index: '02',
    title: 'Verified Credentials',
    body: 'QR-backed participation and winner certificates issued by the university council for credit and portfolios.',
  },
  {
    index: '03',
    title: 'Jury & Industry Rooms',
    body: 'Demo builds, sets, and decks in front of practicing engineers, musicians, designers, and startup leads.',
  },
];

export const HomePage = () => {
  const { showToast } = useNotification();
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [featuredGames, setFeaturedGames] = useState([]);
  const [loading, setLoading] = useState(true);

  // Registration modal state
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState('Event');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [eventsRes, gamesRes] = await Promise.all([
          eventService.getAll({ featured: true }),
          gameService.getAll({ featured: true }),
        ]);

        if (eventsRes.success) {
          setFeaturedEvents(eventsRes.data.slice(0, 4));
        }
        if (gamesRes.success) {
          setFeaturedGames(gamesRes.data.slice(0, 3));
        }
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleOpenRegistration = (item, type = 'Event') => {
    setSelectedItem(item);
    setSelectedType(type);
    setIsModalOpen(true);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      showToast('Please fill in your name, email, and message before sending.', 'warning');
      return;
    }
    showToast(
      `Thanks, ${contactForm.name.trim()}. Our student desk has logged your inquiry.`,
      'success'
    );
    setContactForm({ name: '', email: '', message: '' });
  };

  const leadEvent = featuredEvents[0];
  const secondaryEvents = featuredEvents.slice(1, 4);

  return (
    <div className="bg-swiss-paper text-swiss-ink overflow-x-clip">
      {/* =================================================================
          00 / HERO — SWISS NEO-BRUTALIST POSTER (No curtain, immediate hit)
      ================================================================= */}
      <section className="relative border-b border-swiss-ink">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Top Metadata Index Strip */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: SWISS_EASE }}
            className="flex flex-wrap items-center justify-between gap-3 py-4 border-b border-swiss-ink/20 font-index text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em]"
          >
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-swiss-cobalt" />
              <span className="text-swiss-ink">National Techno-Cultural & LAN Festival</span>
            </div>
            <div className="flex items-center gap-5 text-swiss-muted">
              <span>Nov 20–22, 2026</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">Royal Crest Campus</span>
              <span className="text-swiss-cobalt font-bold">₹5L+ Pool</span>
            </div>
          </motion.div>

          {/* Monumental Poster Masthead + Editorial Stage Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 pt-8 sm:pt-10 lg:pt-12 pb-10 lg:pb-14">
            {/* Left Type Column */}
            <div className="lg:col-span-7 lg:pr-10 flex flex-col justify-between gap-8">
              <div>
                <h1 className="font-poster font-black uppercase tracking-[-0.055em] leading-[0.86] text-[15vw] sm:text-[11vw] lg:text-[112px] xl:text-[128px] text-swiss-ink">
                  <MaskReveal immediate delay={0.05}>
                    Cobalt
                  </MaskReveal>
                  <MaskReveal immediate delay={0.14} className="text-swiss-cobalt">
                    Skies
                    <span className="font-editorial italic font-normal text-swiss-ink tracking-[-0.01em] text-[0.58em] ml-3 sm:ml-4 align-baseline">
                      ’26
                    </span>
                  </MaskReveal>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.28, ease: SWISS_EASE }}
                  className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg text-swiss-muted leading-relaxed font-ui"
                >
                  Three days of build sprints, combat robotics, live bands, runway theatre, and high-refresh LAN tournaments—produced entirely by students for over 10,000 delegates across India.
                </motion.p>
              </div>

              {/* Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.36, ease: SWISS_EASE }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <Link to="/events" className="btn-cobalt">
                  <span>Browse Programme</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/games" className="btn-ink">
                  <Gamepad2 className="w-4 h-4 text-swiss-acid" />
                  <span>Enter Arcade</span>
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-1 px-4 py-4 font-index text-[11px] font-semibold uppercase tracking-[0.14em] text-swiss-ink hover:text-swiss-cobalt underline underline-offset-4 transition-colors"
                >
                  <span>Create Account</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </div>

            {/* Right Photographic Poster Column */}
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 0.85, delay: 0.16, ease: SWISS_EASE }}
              className="lg:col-span-5 flex flex-col border border-swiss-ink bg-swiss-ink shadow-brutal-cobalt-lg"
            >
              <ParallaxFrame offset={24} className="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[340px]">
                <img
                  src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85"
                  alt="Cobalt Skies main open-air festival stage at night"
                  className="w-full h-full object-cover"
                />
              </ParallaxFrame>
              <div className="bg-swiss-ink text-swiss-paper px-4 py-3 flex items-center justify-between gap-4 border-t border-swiss-paper/15 font-index text-[10px] uppercase tracking-[0.16em]">
                <span className="text-swiss-acid">Fig. 01 — Main Amphitheatre</span>
                <span className="text-swiss-paper/65">5,000+ Cap</span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Integrated Countdown Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.44, ease: SWISS_EASE }}
            className="pb-10 lg:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
          >
            <div className="lg:col-span-8">
              <CountdownTimer targetDate="2026-11-20T10:00:00" />
            </div>
            <div className="lg:col-span-4 flex items-center lg:justify-end gap-3 font-index text-[11px] uppercase tracking-[0.14em] text-swiss-muted">
              <MapPin className="w-4 h-4 text-swiss-cobalt shrink-0" />
              <span>University Blvd · Tech City 560100</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FULL-BLEED COBALT MARQUEE */}
      <MarqueeStrip items={TICKER_ITEMS} />

      {/* =================================================================
          01 / ABOUT — ASYMMETRIC SWISS EDITORIAL SPREAD
      ================================================================= */}
      <section id="about" className="border-b border-swiss-ink bg-swiss-paper">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Section Index */}
            <div className="lg:col-span-2">
              <span className="swiss-kicker text-swiss-cobalt">01 / Overview</span>
              <DrawRule className="bg-swiss-cobalt mt-3 max-w-[72px]" />
            </div>

            {/* Copy */}
            <RevealBlock className="lg:col-span-5 space-y-6">
              <h2 className="font-poster font-black uppercase tracking-[-0.04em] leading-[0.95] text-4xl sm:text-5xl text-swiss-ink">
                Built loud.{' '}
                <span className="font-editorial italic font-normal text-swiss-cobalt lowercase tracking-[-0.01em] text-[1.1em]">
                  run sharp.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-swiss-muted leading-relaxed">
                For nine editions, Cobalt Skies has brought engineering crews, indie bands, designers, and competitive gamers onto the same campus for 72 uninterrupted hours. No filler panels—just packed arenas, fair brackets, and stage production that hits hard after sundown.
              </p>

              <p className="text-sm sm:text-base text-swiss-muted leading-relaxed">
                Every registration runs online with instant digital passes, QR verification at the gate, and transparent prize disbursements handled straight through the student council desk.
              </p>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-index text-xs font-bold uppercase tracking-[0.14em] text-swiss-ink border-b-2 border-swiss-cobalt pb-1 hover:text-swiss-cobalt transition-colors"
                >
                  <span>Outstation & Accommodation Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </RevealBlock>

            {/* Staggered Photo Frame */}
            <RevealBlock delay={0.12} className="lg:col-span-5">
              <div className="border border-swiss-ink bg-swiss-paper-light">
                <ParallaxFrame offset={20} className="aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85"
                    alt="Live concert lights and crowd at Cobalt Skies"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </ParallaxFrame>
                <div className="p-4 border-t border-swiss-ink flex items-center justify-between gap-4">
                  <div>
                    <p className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-cobalt font-semibold">
                      Pro-Nites · Main Ground
                    </p>
                    <p className="font-poster font-bold text-sm uppercase tracking-tight text-swiss-ink mt-0.5">
                      Live Bands, DJs & Closing Headliner
                    </p>
                  </div>
                  <span className="font-index text-[11px] font-bold text-swiss-subtle">
                    02/03
                  </span>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Sharp Ruled 4-Column Statistics Ledger */}
          <RevealBlock delay={0.15} className="mt-14 sm:mt-16 border-y border-swiss-ink grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-swiss-ink">
            {[
              { value: '40+', label: 'Stage & Tech Events' },
              { value: '15+', label: 'LAN & Arcade Brackets' },
              { value: '₹5L+', label: 'Verified Prize Pool' },
              { value: '10K+', label: 'Expected Footfall' },
            ].map((stat) => (
              <div key={stat.label} className="px-5 sm:px-7 py-6 sm:py-8">
                <p className="font-poster font-black text-4xl sm:text-5xl tracking-[-0.04em] text-swiss-cobalt leading-none">
                  {stat.value}
                </p>
                <p className="mt-2 font-index text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-swiss-ink">
                  {stat.label}
                </p>
              </div>
            ))}
          </RevealBlock>
        </div>
      </section>

      {/* =================================================================
          02 / FEATURED EVENTS — EDITORIAL POSTER PROGRAMME
      ================================================================= */}
      <section className="border-b border-swiss-ink bg-swiss-paper-2">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-swiss-ink">
            <div>
              <span className="swiss-kicker text-swiss-cobalt">02 / Programme</span>
              <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.04em] leading-[0.95] text-4xl sm:text-6xl text-swiss-ink">
                <MaskReveal>Featured Events</MaskReveal>
              </h2>
            </div>

            <Link
              to="/events"
              className="btn-paper-outline self-start md:self-auto py-3 px-5"
            >
              <span>Full Schedule</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Spotlight + Asymmetric Grid */}
          {loading ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-80 border border-swiss-ink/30 bg-swiss-paper animate-pulse"
                />
              ))}
            </div>
          ) : featuredEvents.length > 0 ? (
            <div className="mt-10 space-y-6">
              {leadEvent && (
                <RevealBlock>
                  <EventCard
                    event={leadEvent}
                    featured
                    onRegisterClick={(evt) => handleOpenRegistration(evt, 'Event')}
                  />
                </RevealBlock>
              )}

              {secondaryEvents.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {secondaryEvents.map((event, idx) => (
                    <RevealBlock key={event._id} delay={idx * 0.07}>
                      <EventCard
                        event={event}
                        onRegisterClick={(evt) => handleOpenRegistration(evt, 'Event')}
                      />
                    </RevealBlock>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-10 border border-swiss-ink bg-swiss-paper-light p-10 text-center">
              <p className="font-index text-xs uppercase tracking-[0.16em] text-swiss-muted">
                Programme entries are loading from the festival server.
              </p>
              <Link to="/events" className="btn-cobalt mt-5">
                Open Events Directory
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          03 / ARCADE & LAN — CARBON INK TAKEOVER (Distinct Personality)
      ================================================================= */}
      <section className="relative bg-swiss-ink text-swiss-paper border-b border-swiss-ink overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 arena-grid pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-swiss-paper/25 items-end">
            <div className="lg:col-span-8">
              <span className="swiss-kicker text-swiss-acid">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>03 / Cobalt Arcade & LAN</span>
              </span>
              <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.04em] leading-[0.94] text-4xl sm:text-6xl text-swiss-paper">
                <MaskReveal>
                  Brackets &{' '}
                  <span className="text-swiss-acid">Arenas</span>
                </MaskReveal>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-4">
              <p className="text-sm text-swiss-paper/70 max-w-xs lg:text-right leading-relaxed">
                Dedicated 240Hz PC bays, PS5 dual-OLED lounges, and mobile squad halls. Zero lag, live casters.
              </p>
              <Link to="/games" className="btn-acid self-start lg:self-end">
                <span>All Tournaments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Games Grid */}
          {loading ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-80 border border-swiss-paper/20 bg-swiss-ink-soft animate-pulse"
                />
              ))}
            </div>
          ) : featuredGames.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredGames.map((game, idx) => (
                <RevealBlock key={game._id} delay={idx * 0.08}>
                  <GameCard
                    game={game}
                    onRegisterClick={(gm) => handleOpenRegistration(gm, 'Game')}
                  />
                </RevealBlock>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-swiss-paper/25 p-10 text-center">
              <p className="font-index text-xs uppercase tracking-[0.16em] text-swiss-paper/65">
                Tournament brackets are available in the Arcade directory.
              </p>
              <Link to="/games" className="btn-acid mt-5">
                Enter Arcade
              </Link>
            </div>
          )}

          {/* Arena Spec Strip */}
          <div className="mt-12 pt-6 border-t border-swiss-paper/20 grid grid-cols-2 sm:grid-cols-4 gap-4 font-index text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-swiss-paper/65">
            <div>
              <span className="block text-swiss-acid font-bold">240 Hz</span>
              <span>PC Tournament Stations</span>
            </div>
            <div>
              <span className="block text-swiss-acid font-bold">PS5 · OLED</span>
              <span>Console Duel Lounges</span>
            </div>
            <div>
              <span className="block text-swiss-acid font-bold">LAN Hosted</span>
              <span>Low-Latency Local Server</span>
            </div>
            <div>
              <span className="block text-swiss-acid font-bold">Live Stream</span>
              <span>Caster Desk Coverage</span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          04 / FORMAT & REWARDS — CLEAN SWISS RULED INDEX
      ================================================================= */}
      <section className="border-b border-swiss-ink bg-swiss-paper">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="mb-10">
            <span className="swiss-kicker text-swiss-cobalt">04 / Format & Credentials</span>
            <h2 className="mt-2 font-poster font-black uppercase tracking-[-0.04em] text-3xl sm:text-5xl text-swiss-ink">
              Why Teams Travel Here
            </h2>
          </div>

          <div className="border-y border-swiss-ink grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-swiss-ink">
            {FORMAT_PILLARS.map((pillar, idx) => (
              <RevealBlock key={pillar.index} delay={idx * 0.08} className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0">
                <span className="font-poster font-black text-5xl text-swiss-cobalt/90 leading-none block">
                  {pillar.index}
                </span>
                <h3 className="mt-5 font-poster font-extrabold text-xl uppercase tracking-[-0.02em] text-swiss-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-swiss-muted leading-relaxed max-w-xs">
                  {pillar.body}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          05 / PARTNERS — ARCHITECTURAL TYPOGRAPHIC LEDGER
      ================================================================= */}
      <section className="border-b border-swiss-ink bg-swiss-paper-2">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <span className="swiss-kicker text-swiss-cobalt">05 / Partners</span>
            <span className="font-index text-[11px] uppercase tracking-[0.14em] text-swiss-muted">
              Backing the 2026 Edition
            </span>
          </div>

          <div className="border border-swiss-ink bg-swiss-paper-light grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-swiss-ink">
            {SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="px-4 py-7 flex flex-col items-center justify-center text-center group hover:bg-swiss-cobalt transition-colors"
              >
                <span className="font-poster font-black text-base uppercase tracking-[-0.02em] text-swiss-ink group-hover:text-swiss-paper transition-colors">
                  {sponsor.name}
                </span>
                <span className="mt-1 font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle group-hover:text-swiss-paper/80 transition-colors">
                  {sponsor.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          06 / CONTACT & HELPLINE DESK
      ================================================================= */}
      <section id="contact" className="bg-swiss-paper">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <RevealBlock className="border border-swiss-ink grid grid-cols-1 lg:grid-cols-12 shadow-brutal-ink-lg">
            {/* Left Cobalt Info Panel */}
            <div className="lg:col-span-5 bg-swiss-cobalt text-swiss-paper p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-10 border-b lg:border-b-0 lg:border-r border-swiss-ink">
              <div>
                <span className="swiss-kicker text-swiss-acid">06 / Help Desk</span>
                <h2 className="mt-3 font-poster font-black uppercase tracking-[-0.04em] leading-[0.95] text-3xl sm:text-4xl">
                  Questions on rules, stays or passes?
                </h2>
                <p className="mt-4 text-sm text-swiss-paper/85 leading-relaxed">
                  Our student convenors handle team roster edits, outstation hostel bookings, and payment confirmations directly.
                </p>
              </div>

              <div className="space-y-4 font-index text-xs tracking-[0.06em] border-t border-swiss-paper/25 pt-6">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-swiss-acid shrink-0" />
                  <span>General Desk — +91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-swiss-acid shrink-0" />
                  <span>Esports Desk — +91 98765 43211</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-swiss-acid shrink-0" />
                  <span>support@cobaltskies.com</span>
                </div>
              </div>
            </div>

            {/* Right Paper Form */}
            <form
              onSubmit={handleContactSubmit}
              className="lg:col-span-7 bg-swiss-paper-light p-7 sm:p-10 lg:p-12 space-y-5"
            >
              <div className="flex items-baseline justify-between border-b border-swiss-ink/20 pb-3">
                <h3 className="font-poster font-extrabold text-xl uppercase tracking-[-0.02em] text-swiss-ink">
                  Send a Note
                </h3>
                <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-subtle">
                  Avg reply &lt; 4h
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="desk-name"
                    className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="desk-name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Aarav Sharma"
                    className="swiss-input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="desk-email"
                    className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-2"
                  >
                    College Email
                  </label>
                  <input
                    id="desk-email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@college.edu"
                    className="swiss-input"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="desk-message"
                  className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-2"
                >
                  Inquiry
                </label>
                <textarea
                  id="desk-message"
                  rows="4"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Accommodation request, event rules, or registration help..."
                  className="swiss-input resize-none"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="font-index text-[10px] uppercase tracking-[0.14em] text-swiss-subtle">
                  Logged directly to Student Council
                </span>
                <button type="submit" className="btn-ink">
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </RevealBlock>
        </div>
      </section>

      {/* Universal Registration Modal (preserved 100%) */}
      {selectedItem && (
        <RegistrationModal
          item={selectedItem}
          itemType={selectedType}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedItem(null);
          }}
          onSuccess={() => {
            // refresh data if needed
          }}
        />
      )}
    </div>
  );
};

export default HomePage;
