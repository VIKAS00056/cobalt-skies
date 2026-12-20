import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  Gamepad2,
  Ticket,
  CreditCard,
  Users,
  ArrowLeft,
  X,
} from 'lucide-react';
import BrandMark from '../common/BrandMark';

const NAV_LINKS = [
  { code: '01', name: 'Overview', path: '/admin', icon: LayoutDashboard },
  { code: '02', name: 'Events', path: '/admin/events', icon: CalendarDays },
  { code: '03', name: 'Games & LAN', path: '/admin/games', icon: Gamepad2 },
  { code: '04', name: 'Registrations', path: '/admin/registrations', icon: Ticket },
  { code: '05', name: 'Payments', path: '/admin/payments', icon: CreditCard },
  { code: '06', name: 'Accounts', path: '/admin/users', icon: Users },
];

export const AdminSidebar = ({ mobileOpen = false, onClose }) => {
  const sidebarBody = (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand Header */}
        <div className="px-5 h-16 flex items-center justify-between border-b border-swiss-paper/15">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
            <BrandMark size={28} inverted />
            <div className="leading-none">
              <span className="font-poster font-black text-sm uppercase tracking-[-0.03em] text-swiss-paper block">
                Cobalt Skies
              </span>
              <span className="font-index text-[9px] font-bold uppercase tracking-[0.18em] text-swiss-acid block mt-0.5">
                Admin Desk
              </span>
            </div>
          </Link>
          {mobileOpen && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="lg:hidden p-1 text-swiss-paper/70 hover:text-swiss-acid"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Indexed Navigation */}
        <nav className="py-3 divide-y divide-swiss-paper/10">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/admin'}
                onClick={onClose}
                className={({ isActive }) =>
                  `relative flex items-center justify-between px-5 py-3.5 font-index text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'bg-swiss-cobalt text-swiss-paper'
                      : 'text-swiss-paper/70 hover:text-swiss-paper hover:bg-swiss-paper/5'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 ${isActive ? 'text-swiss-acid' : 'text-swiss-paper/50'}`}
                      />
                      <span>{link.name}</span>
                    </span>
                    <span
                      className={`text-[10px] ${
                        isActive ? 'text-swiss-acid' : 'text-swiss-paper/35'
                      }`}
                    >
                      {link.code}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Exit to Public Site */}
      <div className="p-4 border-t border-swiss-paper/15">
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center justify-center gap-2 w-full py-3 px-4 border border-swiss-paper/25 font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-paper/80 hover:bg-swiss-acid hover:text-swiss-ink hover:border-swiss-acid transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Public Site</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-swiss-ink text-swiss-paper border-r border-swiss-ink sticky top-0 h-screen">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-swiss-ink/70" onClick={onClose} />
          <aside className="relative z-10 w-64 max-w-[82vw] bg-swiss-ink text-swiss-paper h-full border-r border-swiss-paper/20">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
