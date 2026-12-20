import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, Printer, QrCode, CheckCircle2, Calendar, Clock, MapPin } from 'lucide-react';
import BrandMark from './BrandMark';
import { SWISS_EASE } from '../motion/MotionPrimitives';

export const ReceiptModal = ({ registration, isOpen, onClose }) => {
  // Close on Escape key & lock background scroll while open
  useEffect(() => {
    if (!isOpen || !registration) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, registration, onClose]);

  if (!isOpen || !registration) return null;

  const isGame = registration.itemType === 'Game';

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Official E-Pass and Receipt"
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-swiss-ink/85 flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:static print:bg-white print:p-0 print:block"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: SWISS_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col bg-swiss-paper-light text-swiss-ink border border-swiss-ink shadow-brutal-cobalt-lg overflow-hidden print:max-h-none print:shadow-none print:border-black print:block"
      >
        {/* Pinned Modal Utility Bar (hidden when printing) */}
        <div className="shrink-0 px-4 sm:px-5 py-3 bg-swiss-ink text-swiss-paper border-b border-swiss-paper/20 flex items-center justify-between gap-3 print:hidden">
          <span className="font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-acid truncate">
            Official E-Pass &amp; Receipt
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-swiss-cobalt text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-swiss-paper hover:text-swiss-ink transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close E-Pass"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-swiss-paper/35 text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-swiss-signal hover:border-swiss-signal hover:text-swiss-paper transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>

        {/* Scrollable Printable Physical Festival Pass */}
        <div id="printable-ticket" className="overflow-y-auto flex-1 print:overflow-visible">
          {/* Header */}
          <div
            className={`px-6 py-5 flex items-start justify-between gap-4 border-b border-swiss-ink ${
              isGame ? 'bg-swiss-ink text-swiss-paper' : 'bg-swiss-cobalt text-swiss-paper'
            }`}
          >
            <div className="flex items-center gap-3">
              <BrandMark size={36} inverted />
              <div className="leading-none">
                <h2 className="font-poster font-black text-xl uppercase tracking-[-0.04em]">
                  Cobalt Skies
                </h2>
                <p className="font-index text-[9px] uppercase tracking-[0.18em] opacity-80 mt-1">
                  Nov 20–22, 2026 · Royal Crest
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="inline-block px-2 py-0.5 bg-swiss-acid text-swiss-ink font-index text-[9px] font-bold uppercase tracking-[0.16em]">
                {registration.paymentStatus === 'PAID' ? 'Verified' : registration.paymentStatus}
              </span>
              <p className="font-index text-[11px] font-bold mt-1.5 tracking-tight">
                {registration.registrationId}
              </p>
            </div>
          </div>

          {/* Main Pass Body */}
          <div className="p-6 space-y-5">
            <div>
              <span className="font-index text-[10px] font-bold uppercase tracking-[0.18em] text-swiss-cobalt">
                / {registration.itemType}
              </span>
              <h3 className="mt-1 font-poster font-black text-2xl uppercase tracking-[-0.03em] leading-tight text-swiss-ink">
                {registration.itemTitle}
              </h3>

              <div className="mt-3 pt-3 border-t border-swiss-ink/20 grid grid-cols-2 gap-2.5 font-index text-[11px] text-swiss-muted">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
                  <span>{registration.event?.date || registration.game?.date || 'Nov 2026'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
                  <span className="truncate">
                    {registration.event?.time || registration.game?.time || 'Scheduled'}
                  </span>
                </div>
                <div className="col-span-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-swiss-cobalt shrink-0" />
                  <span className="truncate">
                    {registration.event?.venue || registration.game?.venue || 'Campus Arena'}
                  </span>
                </div>
              </div>
            </div>

            {/* Participant Details */}
            <dl className="border border-swiss-ink bg-swiss-paper grid grid-cols-2 divide-x divide-y divide-swiss-ink/20 text-xs">
              <div className="p-3">
                <dt className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle">
                  Lead Participant
                </dt>
                <dd className="font-semibold text-swiss-ink mt-0.5 truncate">
                  {registration.participantName}
                </dd>
              </div>
              <div className="p-3">
                <dt className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle">
                  Phone
                </dt>
                <dd className="font-index text-[11px] font-semibold text-swiss-ink mt-0.5">
                  {registration.participantPhone}
                </dd>
              </div>
              <div className="p-3">
                <dt className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle">
                  College
                </dt>
                <dd className="font-semibold text-swiss-ink mt-0.5 truncate">
                  {registration.participantCollege}
                </dd>
              </div>
              <div className="p-3">
                <dt className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle">
                  Student ID / USN
                </dt>
                <dd className="font-index text-[11px] font-semibold text-swiss-ink mt-0.5 uppercase">
                  {registration.participantUsn || 'N/A'}
                </dd>
              </div>

              {registration.isTeam && (
                <div className="col-span-2 p-3">
                  <dt className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-cobalt font-bold">
                    Team / Squad
                  </dt>
                  <dd className="font-poster font-extrabold text-sm uppercase text-swiss-ink mt-0.5">
                    {registration.teamName}
                  </dd>
                  {registration.teamMembers && registration.teamMembers.length > 0 && (
                    <dd className="font-index text-[10px] text-swiss-muted mt-1">
                      Roster: {registration.teamMembers.map((m) => m.name).join(', ')}
                    </dd>
                  )}
                </div>
              )}
            </dl>
          </div>

          {/* Perforated Tear Line */}
          <div className="relative flex items-center print:my-1">
            <span className="w-3.5 h-7 bg-swiss-ink/85 rounded-r-full -ml-px print:hidden" />
            <div className="flex-1 border-t-2 border-dashed border-swiss-ink/45" />
            <span className="w-3.5 h-7 bg-swiss-ink/85 rounded-l-full -mr-px print:hidden" />
          </div>

          {/* Security QR Stub */}
          <div className="p-6 flex items-center justify-between gap-4 bg-white">
            <div className="space-y-1.5 min-w-0">
              <span className="font-index text-[9px] font-bold uppercase tracking-[0.18em] text-swiss-subtle block">
                Gate Verification Stub
              </span>
              <p className="font-poster font-black text-2xl tracking-[-0.03em] text-swiss-ink tabular-nums">
                ₹{registration.totalFee}
              </p>
              <p className="font-index text-[10px] text-swiss-muted truncate">
                Ref: {registration.payment?.razorpayPaymentId || registration.payment?.paymentId || 'UPI_CONFIRMED'}
              </p>
              <span className="inline-flex items-center gap-1 font-index text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Valid with College ID</span>
              </span>
            </div>

            <div className="w-24 h-24 border-2 border-swiss-ink bg-swiss-paper-light flex items-center justify-center shrink-0">
              <QrCode className="w-20 h-20 text-swiss-ink" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

export default ReceiptModal;
