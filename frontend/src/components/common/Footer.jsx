import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import BrandMark from './BrandMark';

export const Footer = () => {
  return (
    <footer className="relative z-[2] bg-swiss-ink text-swiss-paper border-t border-swiss-ink overflow-hidden">
      {/* Top Ruled Columns */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <BrandMark size={38} inverted />
              <div className="leading-none">
                <span className="block font-poster font-black text-xl tracking-[-0.04em] uppercase">
                  Cobalt Skies
                </span>
                <span className="block font-index text-[10px] tracking-[0.2em] text-swiss-paper/60 uppercase mt-1">
                  National Festival · 2026
                </span>
              </div>
            </Link>

            <p className="text-sm text-swiss-paper/70 max-w-xs leading-relaxed">
              Three days of student-run engineering, live music, stage design, and LAN tournaments at Royal Crest Campus.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {[
                { href: 'https://instagram.com', label: 'Instagram', Icon: Instagram },
                { href: 'https://youtube.com', label: 'YouTube', Icon: Youtube },
                { href: 'https://twitter.com', label: 'Twitter', Icon: Twitter },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 border border-swiss-paper/25 flex items-center justify-center text-swiss-paper/80 hover:bg-swiss-cobalt hover:border-swiss-cobalt hover:text-swiss-paper transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Index */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-index text-[11px] font-semibold uppercase tracking-[0.18em] text-swiss-acid">
              / Index
            </h4>
            <ul className="space-y-2.5 text-sm text-swiss-paper/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'Events Programme', to: '/events' },
                { label: 'Arcade & LAN', to: '/games' },
                { label: 'My Passes', to: '/dashboard' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 hover:text-swiss-acid transition-colors"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tracks */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-index text-[11px] font-semibold uppercase tracking-[0.18em] text-swiss-acid">
              / Tracks
            </h4>
            <ul className="space-y-2.5 text-sm text-swiss-paper/80">
              <li>
                <Link to="/events?category=Technical" className="hover:text-swiss-acid transition-colors">
                  Technical & Robotics
                </Link>
              </li>
              <li>
                <Link to="/events?category=Music+%26+Dance" className="hover:text-swiss-acid transition-colors">
                  Battle of the Bands
                </Link>
              </li>
              <li>
                <Link to="/events?category=Cultural" className="hover:text-swiss-acid transition-colors">
                  Fashion & Stage
                </Link>
              </li>
              <li>
                <Link to="/games?category=Esports+(PC)" className="hover:text-swiss-acid transition-colors">
                  Valorant 240Hz LAN
                </Link>
              </li>
              <li>
                <Link to="/games?category=Mobile+Gaming" className="hover:text-swiss-acid transition-colors">
                  BGMI Squad Arena
                </Link>
              </li>
            </ul>
          </div>

          {/* Secretariat */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-index text-[11px] font-semibold uppercase tracking-[0.18em] text-swiss-acid">
              / Secretariat
            </h4>
            <div className="space-y-3 text-sm text-swiss-paper/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-swiss-cobalt mt-0.5 shrink-0" />
                <span>Royal Crest Campus, University Blvd, Tech City 560100</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-swiss-cobalt shrink-0" />
                <a href="mailto:support@cobaltskies.com" className="hover:text-swiss-paper transition-colors">
                  support@cobaltskies.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-swiss-cobalt shrink-0" />
                <span>+91 98765 43210 / 11</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monumental Architectural Poster Sign-Off */}
      <div className="border-t border-swiss-paper/15 bg-swiss-cobalt text-swiss-paper">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 md:py-8 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="font-poster font-black uppercase tracking-[-0.05em] leading-[0.84] text-[14vw] sm:text-[9.5vw] lg:text-[118px] select-none">
              Cobalt Skies
            </p>
            <div className="sm:text-right shrink-0 pb-1">
              <p className="font-index text-[11px] uppercase tracking-[0.2em] text-swiss-paper/80">
                Nov 20 — 22, 2026
              </p>
              <Link
                to="/events"
                className="inline-flex items-center gap-1 mt-1 font-index text-xs font-bold uppercase tracking-[0.14em] text-swiss-acid hover:underline underline-offset-4"
              >
                <span>Register Now</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="bg-swiss-ink border-t border-swiss-paper/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-index text-[10px] uppercase tracking-[0.16em] text-swiss-paper/55">
          <span>© 2026 Cobalt Skies · Student Festival Council</span>
          <div className="flex items-center gap-6">
            <Link to="/admin" className="hover:text-swiss-paper transition-colors">
              Admin Console
            </Link>
            <span>Edition 09</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
