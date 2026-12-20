import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ticket,
  Gamepad2,
  CreditCard,
  QrCode,
  Calendar,
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { registrationService } from '../services/registrationService';
import { paymentService } from '../services/paymentService';
import ReceiptModal from '../components/common/ReceiptModal';
import { MaskReveal, SWISS_EASE } from '../components/motion/MotionPrimitives';

export const UserDashboardPage = () => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'events'; // 'events' | 'games' | 'payments'

  const [registrations, setRegistrations] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [regsRes, paysRes] = await Promise.all([
          registrationService.getMyRegistrations(),
          paymentService.getMyPayments(),
        ]);

        if (regsRes.success) setRegistrations(regsRes.data);
        if (paysRes.success) setPayments(paysRes.data);
      } catch (error) {
        showToast('Failed to load your registrations', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [showToast]);

  const handleOpenReceipt = (reg) => {
    setSelectedReceipt(reg);
    setIsReceiptOpen(true);
  };

  const eventRegistrations = registrations.filter((r) => r.itemType === 'Event');
  const gameRegistrations = registrations.filter((r) => r.itemType === 'Game');

  const tabs = [
    { id: 'events', label: `Events (${eventRegistrations.length})`, Icon: Ticket },
    { id: 'games', label: `Arcade (${gameRegistrations.length})`, Icon: Gamepad2 },
    { id: 'payments', label: `Payments (${payments.length})`, Icon: CreditCard },
  ];

  return (
    <div className="bg-swiss-paper text-swiss-ink min-h-[85vh] border-b border-swiss-ink">
      {/* Delegate Profile Header Band */}
      <section className="border-b border-swiss-ink bg-swiss-paper-2">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-swiss-cobalt text-swiss-paper border border-swiss-ink shadow-brutal-ink flex items-center justify-center font-poster font-black text-3xl sm:text-4xl uppercase shrink-0">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 bg-swiss-ink text-swiss-acid font-index text-[9px] font-bold uppercase tracking-[0.18em]">
                    {user?.role === 'admin' ? 'Administrator' : 'Delegate'}
                  </span>
                  {user?.usn && (
                    <span className="font-index text-[10px] font-semibold uppercase tracking-[0.14em] text-swiss-muted">
                      ID: {user.usn}
                    </span>
                  )}
                </div>

                <h1 className="font-poster font-black uppercase tracking-[-0.04em] leading-none text-3xl sm:text-5xl text-swiss-ink">
                  <MaskReveal immediate>{user?.name}</MaskReveal>
                </h1>

                <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1 font-index text-[11px] text-swiss-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-swiss-cobalt" />
                    <span>{user?.college}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-swiss-cobalt" />
                    <span>{user?.email}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-swiss-cobalt" />
                    <span>{user?.phone}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/events" className="btn-cobalt py-3 px-5">
                <span>Browse Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/games" className="btn-ink py-3 px-5">
                <Gamepad2 className="w-3.5 h-3.5 text-swiss-acid" />
                <span>Arcade</span>
              </Link>
            </div>
          </div>

          {/* Summary Stats Strip */}
          <div className="mt-10 border border-swiss-ink bg-swiss-paper-light grid grid-cols-3 divide-x divide-swiss-ink">
            <div className="px-4 sm:px-6 py-4">
              <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-subtle block">
                Events
              </span>
              <span className="font-poster font-black text-2xl sm:text-3xl text-swiss-cobalt tabular-nums">
                {eventRegistrations.length}
              </span>
            </div>
            <div className="px-4 sm:px-6 py-4">
              <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-subtle block">
                Arcade Slots
              </span>
              <span className="font-poster font-black text-2xl sm:text-3xl text-swiss-ink tabular-nums">
                {gameRegistrations.length}
              </span>
            </div>
            <div className="px-4 sm:px-6 py-4">
              <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-subtle block">
                Receipts
              </span>
              <span className="font-poster font-black text-2xl sm:text-3xl text-swiss-ink tabular-nums">
                {payments.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs + Records */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-8">
        {/* Sliding Tab Bar */}
        <div className="flex items-center border-b border-swiss-ink overflow-x-auto">
          {tabs.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSearchParams({ tab: id })}
                className={`relative whitespace-nowrap px-5 py-3.5 font-index text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors ${
                  active ? 'text-swiss-cobalt' : 'text-swiss-muted hover:text-swiss-ink'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
                {active && (
                  <motion.span
                    layoutId="dashboard-tab-rule"
                    transition={{ duration: 0.25, ease: SWISS_EASE }}
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-swiss-cobalt"
                  />
                )}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-swiss-ink border-t-swiss-cobalt animate-spin" />
            <span className="font-index text-[10px] uppercase tracking-[0.2em] text-swiss-muted">
              Loading Passes
            </span>
          </div>
        ) : (
          <div>
            {/* TAB: EVENTS */}
            {activeTab === 'events' && (
              eventRegistrations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {eventRegistrations.map((reg) => (
                    <article
                      key={reg._id}
                      className="border border-swiss-ink bg-swiss-paper-light flex flex-col justify-between transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-cobalt"
                    >
                      <div className="p-6 space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-cobalt">
                              {reg.registrationId}
                            </span>
                            <h3 className="mt-1 font-poster font-black text-2xl uppercase tracking-[-0.025em] text-swiss-ink leading-tight">
                              {reg.itemTitle}
                            </h3>
                          </div>
                          <span
                            className={`shrink-0 px-2.5 py-1 font-index text-[10px] font-bold uppercase tracking-[0.14em] ${
                              reg.paymentStatus === 'PAID'
                                ? 'bg-swiss-acid text-swiss-ink'
                                : 'bg-amber-200 text-swiss-ink'
                            }`}
                          >
                            {reg.paymentStatus}
                          </span>
                        </div>

                        <div className="pt-3 border-t border-dashed border-swiss-ink/30 space-y-1.5 font-index text-[11px] text-swiss-muted">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
                            <span>{reg.event?.date || 'Festival Dates'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
                            <span className="truncate">{reg.event?.venue || 'Campus Venue'}</span>
                          </div>
                          {reg.isTeam && (
                            <p className="pt-1 text-swiss-ink font-semibold">
                              Squad: {reg.teamName} (
                              {reg.teamMembers?.length ? reg.teamMembers.length + 1 : 1} members)
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-6 py-4 bg-swiss-paper border-t border-swiss-ink flex items-center justify-between gap-4">
                        <div>
                          <span className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle block">
                            Paid
                          </span>
                          <span className="font-poster font-black text-xl text-swiss-ink tabular-nums">
                            ₹{reg.totalFee}
                          </span>
                        </div>
                        <button
                          onClick={() => handleOpenReceipt(reg)}
                          className="btn-cobalt py-2.5 px-4 text-[10px]"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>Open E-Pass</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="border border-swiss-ink bg-swiss-paper-light p-12 max-w-md mx-auto text-center space-y-4 shadow-brutal-ink">
                  <Ticket className="w-8 h-8 text-swiss-cobalt mx-auto" />
                  <h3 className="font-poster font-black text-xl uppercase tracking-[-0.02em]">
                    No event passes yet
                  </h3>
                  <p className="text-sm text-swiss-muted">
                    Browse the programme and lock your spot in hackathons, stage events, or workshops.
                  </p>
                  <Link to="/events" className="btn-cobalt">
                    Explore Programme
                  </Link>
                </div>
              )
            )}

            {/* TAB: GAMES (Consistent Dark Ink & Acid-Lime identity) */}
            {activeTab === 'games' && (
              gameRegistrations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {gameRegistrations.map((reg) => (
                    <article
                      key={reg._id}
                      className="border border-swiss-ink bg-swiss-ink text-swiss-paper flex flex-col justify-between transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-acid"
                    >
                      <div className="p-6 space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-acid">
                              {reg.registrationId}
                            </span>
                            <h3 className="mt-1 font-poster font-black text-2xl uppercase tracking-[-0.025em] text-swiss-paper leading-tight">
                              {reg.itemTitle}
                            </h3>
                          </div>
                          <span
                            className={`shrink-0 px-2.5 py-1 font-index text-[10px] font-bold uppercase tracking-[0.14em] ${
                              reg.paymentStatus === 'PAID'
                                ? 'bg-swiss-acid text-swiss-ink'
                                : 'bg-amber-400 text-swiss-ink'
                            }`}
                          >
                            {reg.paymentStatus}
                          </span>
                        </div>

                        <div className="pt-3 border-t border-dashed border-swiss-paper/25 space-y-1.5 font-index text-[11px] text-swiss-paper/75">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-swiss-acid shrink-0" />
                            <span>{reg.game?.date || 'Bracket Dates'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-swiss-acid shrink-0" />
                            <span className="truncate">{reg.game?.venue || 'Esports Arena'}</span>
                          </div>
                          {reg.isTeam && (
                            <p className="pt-1 text-swiss-acid font-semibold">
                              Squad: {reg.teamName}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-6 py-4 bg-swiss-ink-soft border-t border-swiss-paper/20 flex items-center justify-between gap-4">
                        <div>
                          <span className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-paper/50 block">
                            Slot Fee
                          </span>
                          <span className="font-poster font-black text-xl text-swiss-paper tabular-nums">
                            ₹{reg.totalFee}
                          </span>
                        </div>
                        <button
                          onClick={() => handleOpenReceipt(reg)}
                          className="btn-acid py-2.5 px-4 text-[10px]"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>Tournament Pass</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="border border-swiss-ink bg-swiss-ink text-swiss-paper p-12 max-w-md mx-auto text-center space-y-4 shadow-brutal-acid">
                  <Gamepad2 className="w-8 h-8 text-swiss-acid mx-auto" />
                  <h3 className="font-poster font-black text-xl uppercase tracking-[-0.02em]">
                    No tournament slots
                  </h3>
                  <p className="text-sm text-swiss-paper/70">
                    Enter Valorant LAN, BGMI Warzone, PS5 EA FC 25, or campus arena battles.
                  </p>
                  <Link to="/games" className="btn-acid">
                    Enter Arcade
                  </Link>
                </div>
              )
            )}

            {/* TAB: PAYMENTS LEDGER */}
            {activeTab === 'payments' && (
              <div className="border border-swiss-ink bg-swiss-paper-light overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[760px]">
                  <thead className="bg-swiss-ink text-swiss-paper font-index uppercase text-[10px] tracking-[0.16em]">
                    <tr>
                      <th className="px-5 py-3.5">Payment ID</th>
                      <th className="px-5 py-3.5">Order ID</th>
                      <th className="px-5 py-3.5">Item</th>
                      <th className="px-5 py-3.5">Amount</th>
                      <th className="px-5 py-3.5">Method</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-swiss-ink/15 font-index">
                    {payments.length > 0 ? (
                      payments.map((p) => (
                        <tr key={p._id} className="hover:bg-swiss-paper-2 transition-colors">
                          <td className="px-5 py-4 font-bold text-swiss-ink">{p.paymentId}</td>
                          <td className="px-5 py-4 text-swiss-muted truncate max-w-[160px]">
                            {p.razorpayOrderId}
                          </td>
                          <td className="px-5 py-4 font-ui font-semibold text-swiss-ink">
                            {p.itemTitle}
                          </td>
                          <td className="px-5 py-4 font-bold text-swiss-cobalt tabular-nums">
                            ₹{p.amount}
                          </td>
                          <td className="px-5 py-4 uppercase text-swiss-ink">{p.paymentMethod}</td>
                          <td className="px-5 py-4">
                            <span
                              className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-[0.12em] ${
                                p.status === 'SUCCESS'
                                  ? 'bg-swiss-acid text-swiss-ink'
                                  : 'bg-swiss-signal text-swiss-paper'
                              }`}
                            >
                              {p.status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-swiss-muted">
                            {new Date(p.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="7"
                          className="px-5 py-12 text-center font-ui text-sm text-swiss-muted"
                        >
                          No transaction records found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Official E-Pass Receipt Modal (preserved) */}
      <ReceiptModal
        registration={selectedReceipt}
        isOpen={isReceiptOpen}
        onClose={() => {
          setIsReceiptOpen(false);
          setSelectedReceipt(null);
        }}
      />
    </div>
  );
};

export default UserDashboardPage;
