import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Shared Swiss easing curve — crisp deceleration, zero rubbery bounce.
 */
export const SWISS_EASE = [0.22, 1, 0.36, 1];

/**
 * Thin cobalt reading/scroll progress rule anchored to the very top of the viewport.
 */
export const ScrollProgressRule = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-swiss-cobalt z-50 pointer-events-none"
    />
  );
};

/**
 * Editorial masked line reveal — typography slides sharply up out of a clipped baseline.
 * Use `immediate` for above-the-fold hero elements; otherwise reveals once on scroll.
 */
export const MaskReveal = ({
  children,
  delay = 0,
  duration = 0.72,
  className = '',
  immediate = false,
}) => {
  return (
    <span className={`block overflow-hidden ${className}`}>
      {immediate ? (
        <motion.span
          className="block"
          initial={{ y: '108%', opacity: 0.001 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration, delay, ease: SWISS_EASE }}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block"
          initial={{ y: '108%', opacity: 0.001 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration, delay, ease: SWISS_EASE }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
};

/**
 * Clean block reveal for scroll choreography (selective use, crisp vertical settle).
 */
export const RevealBlock = ({
  children,
  delay = 0,
  y = 22,
  duration = 0.62,
  className = '',
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: SWISS_EASE }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Horizontal hairline rule that draws itself from left to right on scroll.
 */
export const DrawRule = ({ className = 'bg-swiss-ink', delay = 0 }) => {
  return (
    <motion.div
      aria-hidden="true"
      className={`h-[1px] w-full origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.75, delay, ease: SWISS_EASE }}
    />
  );
};

/**
 * Subtle scroll-linked parallax frame for high-resolution editorial photography.
 */
export const ParallaxFrame = ({
  children,
  className = '',
  offset = 36,
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-[calc(100%+72px)] -mt-[36px]">
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Infinite Swiss typographic marquee strip (pauses smoothly on hover).
 */
export const MarqueeStrip = ({
  items = [],
  className = 'bg-swiss-cobalt text-swiss-paper border-y border-swiss-ink',
  separator = '◆',
}) => {
  const content = (
    <div className="flex items-center shrink-0">
      {items.map((item, idx) => (
        <span
          key={idx}
          className="inline-flex items-center gap-6 px-6 font-index text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap"
        >
          <span>{item}</span>
          <span className="opacity-60 text-[10px]" aria-hidden="true">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee-track overflow-hidden select-none py-3.5 ${className}`}>
      <div className="flex w-max animate-marquee">
        {content}
        {content}
        {content}
        {content}
      </div>
    </div>
  );
};
