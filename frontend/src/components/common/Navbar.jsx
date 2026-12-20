import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import BrandMark from './BrandMark';
import { SWISS_EASE } from '../motion/MotionPrimitives';
import {
  Menu,
  X,
  LayoutDashboard,
  ShieldAlert,
  LogOut,
  Ticket,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';

export const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  }, [location.pathname, location.hash]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Programme', short: '01', path: '/events' },
    { name: 'Arcade', short: '02', path: '/games' },
    { name: 'About', short: '03', path: '/#about' },
    { name: 'Desk', short: '04', path: '/#contact' },
  ];

  const isRouteActive = (path) => {
    if (path.startsWith('/#')) return false;
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b border-swiss-ink ${
          isScrolled ? 'bg-swiss-paper-light' : 'bg-swiss-paper'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] md:h-[74px] flex items-center justify-between gap-4">
          {/* Brand Mark + Wordmark */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <BrandMark size={34} className="transition-transform duration-200 group-hover:scale-95" />
            <div className="leading-none">
              <span className="block font-poster font-black text-lg sm:text-xl tracking-[-0.04em] text-swiss-ink uppercase">
                Cobalt <span className="text-swiss-cobalt">Skies</span>
              </span>
              <span className="block font-index text-[10px] tracking-[0.2em] text-swiss-muted uppercase mt-0.5">
                Ed. 2026 · Nov 20–22
              </span>
            </div>
          </Link>

          {/* Desktop Index Navigation */}
          <nav className="hidden md:flex items-center h-full border-l border-r border-swiss-ink/15">
            {navLinks.map((link) => {
              const isHash = link.path.startsWith('/#');
              const active = isRouteActive(link.path);

              const inner = (
                <span className="relative flex items-center gap-2 px-5 lg:px-6 h-full font-index text-[11px] font-semibold uppercase tracking-[0.14em]">
                  <span className={active ? 'text-swiss-cobalt' : 'text-swiss-subtle'}>
                    {link.short}
                  </span>
                  <span className="text-swiss-ink group-hover:text-swiss-cobalt transition-colors">
                    {link.name}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ duration: 0.28, ease: SWISS_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-swiss-cobalt"
                    />
                  )}
                </span>
              );

              return isHash ? (
                <Link
                  key={link.name}
                  to={link.path}
                  className="group relative h-full flex items-center border-r last:border-r-0 border-swiss-ink/15 hover:bg-swiss-paper-2 transition-colors"
                >
                  {inner}
                </Link>
              ) : (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className="group relative h-full flex items-center border-r last:border-r-0 border-swiss-ink/15 hover:bg-swiss-paper-2 transition-colors"
                >
                  {inner}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2.5 px-3.5 py-2 border border-swiss-ink bg-swiss-paper-light hover:bg-swiss-ink hover:text-swiss-paper transition-colors group"
                >
                  <span className="w-6 h-6 bg-swiss-cobalt text-swiss-paper font-index text-xs font-bold flex items-center justify-center uppercase">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                  <span className="font-index text-[11px] font-semibold uppercase tracking-[0.1em] max-w-[120px] truncate">
                    {user?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      profileDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {profileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18, ease: SWISS_EASE }}
                      className="absolute right-0 mt-2 w-60 bg-swiss-paper-light border border-swiss-ink shadow-brutal-ink z-50"
                    >
                      <div className="p-3.5 border-b border-swiss-ink">
                        <p className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-subtle">
                          {user?.role === 'admin' ? 'Administrator' : 'Delegate Pass'}
                        </p>
                        <p className="text-sm font-semibold text-swiss-ink truncate mt-0.5">
                          {user?.email}
                        </p>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-2.5 px-3.5 py-2.5 font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-ink hover:bg-swiss-cobalt hover:text-swiss-paper transition-colors"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5" />
                          <span>My Dashboard</span>
                        </Link>
                        <Link
                          to="/dashboard?tab=events"
                          className="flex items-center gap-2.5 px-3.5 py-2.5 font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-ink hover:bg-swiss-cobalt hover:text-swiss-paper transition-colors"
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          <span>My Passes</span>
                        </Link>
                        {isAdmin && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2.5 px-3.5 py-2.5 font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-cobalt hover:bg-swiss-ink hover:text-swiss-acid transition-colors"
                          >
                            <ShieldAlert className="w-3.5 h-3.5" />
                            <span>Admin Console</span>
                          </Link>
                        )}
                      </div>

                      <div className="border-t border-swiss-ink">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-signal hover:bg-swiss-signal hover:text-swiss-paper transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2.5 font-index text-[11px] font-semibold uppercase tracking-[0.14em] text-swiss-ink hover:text-swiss-cobalt transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-swiss-ink text-swiss-paper font-index text-[11px] font-semibold uppercase tracking-[0.14em] border border-swiss-ink hover:bg-swiss-cobalt hover:border-swiss-cobalt transition-colors"
                >
                  <span>Get Pass</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-11 h-11 flex items-center justify-center border border-swiss-ink bg-swiss-paper-light text-swiss-ink active:bg-swiss-ink active:text-swiss-paper transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Swiss Poster Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.26, ease: SWISS_EASE }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-30 md:hidden bg-swiss-paper border-t border-swiss-ink flex flex-col justify-between overflow-y-auto"
          >
            <div className="divide-y divide-swiss-ink border-b border-swiss-ink">
              {navLinks.map((link, idx) => {
                const isHash = link.path.startsWith('/#');
                const active = isRouteActive(link.path);
                const rowContent = (
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.045, duration: 0.28, ease: SWISS_EASE }}
                    className={`flex items-baseline justify-between px-6 py-6 ${
                      active ? 'bg-swiss-cobalt text-swiss-paper' : 'text-swiss-ink'
                    }`}
                  >
                    <span className="font-poster font-black text-4xl uppercase tracking-[-0.03em]">
                      {link.name}
                    </span>
                    <span
                      className={`font-index text-xs tracking-[0.18em] ${
                        active ? 'text-swiss-paper/80' : 'text-swiss-subtle'
                      }`}
                    >
                      /{link.short}
                    </span>
                  </motion.div>
                );

                return isHash ? (
                  <Link key={link.name} to={link.path} onClick={() => setMobileMenuOpen(false)}>
                    {rowContent}
                  </Link>
                ) : (
                  <NavLink key={link.name} to={link.path}>
                    {rowContent}
                  </NavLink>
                );
              })}
            </div>

            <div className="p-6 space-y-4 bg-swiss-paper-2">
              {isAuthenticated ? (
                <div className="space-y-3">
                  <div className="pb-3 border-b border-swiss-ink/20">
                    <p className="font-index text-[10px] uppercase tracking-[0.18em] text-swiss-subtle">
                      Signed in as
                    </p>
                    <p className="font-poster font-bold text-lg text-swiss-ink mt-0.5">
                      {user?.name}
                    </p>
                    <p className="font-index text-xs text-swiss-muted">{user?.email}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <Link to="/dashboard" className="btn-ink w-full">
                      <LayoutDashboard className="w-4 h-4" />
                      <span>My Dashboard</span>
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" className="btn-cobalt w-full">
                        <ShieldAlert className="w-4 h-4" />
                        <span>Admin Console</span>
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="btn-paper-outline w-full text-swiss-signal border-swiss-signal hover:bg-swiss-signal hover:text-swiss-paper"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link to="/login" className="btn-paper-outline w-full">
                    Log In
                  </Link>
                  <Link to="/signup" className="btn-cobalt w-full">
                    Get Pass
                  </Link>
                </div>
              )}

              <p className="font-index text-[10px] uppercase tracking-[0.18em] text-swiss-subtle pt-2">
                Royal Crest Campus · Nov 20–22, 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
