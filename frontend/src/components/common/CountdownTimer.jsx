import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SWISS_EASE } from '../motion/MotionPrimitives';

const computeTimeLeft = (targetDate) => {
  const difference = +new Date(targetDate) - +new Date();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    expired: false,
  };
};

const FlipCell = ({ value, label }) => {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="px-3 sm:px-5 py-3.5 sm:py-4 flex flex-col justify-between">
      <span className="font-index text-[10px] font-semibold uppercase tracking-[0.18em] text-swiss-subtle">
        {label}
      </span>
      <div className="relative h-9 sm:h-11 overflow-hidden mt-1">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.32, ease: SWISS_EASE }}
            className="block font-poster font-black text-3xl sm:text-4xl tracking-[-0.04em] leading-none text-swiss-ink tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};

export const CountdownTimer = ({ targetDate = '2026-11-20T10:00:00', compact = false }) => {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetDate));
    const interval = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (timeLeft.expired) {
    return (
      <div className="w-full border border-swiss-ink bg-swiss-paper-light flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2.5 h-2.5 bg-swiss-cobalt shrink-0" />
          <span className="font-index text-[11px] font-semibold uppercase tracking-[0.16em] text-swiss-ink">
            2026 Edition · Nov 20–22 · Royal Crest Campus
          </span>
        </div>
        <span className="font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-cobalt">
          Archive & Demo Registration Open
        </span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds },
  ];

  return (
    <div
      className={`w-full border border-swiss-ink bg-swiss-paper-light grid grid-cols-4 divide-x divide-swiss-ink ${
        compact ? '' : 'max-w-2xl'
      }`}
    >
      {units.map((unit) => (
        <FlipCell key={unit.label} value={unit.value} label={unit.label} />
      ))}
    </div>
  );
};

export default CountdownTimer;
