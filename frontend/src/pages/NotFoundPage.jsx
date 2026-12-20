import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MaskReveal } from '../components/motion/MotionPrimitives';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[78vh] bg-swiss-paper text-swiss-ink flex items-center justify-center px-4 py-16 border-b border-swiss-ink">
      <div className="max-w-2xl w-full border border-swiss-ink bg-swiss-paper-light p-8 sm:p-14 shadow-brutal-cobalt-lg space-y-6">
        <span className="swiss-kicker text-swiss-cobalt">/ Error 404 — Unlisted Stage</span>

        <h1 className="font-poster font-black uppercase tracking-[-0.06em] leading-[0.84] text-[100px] sm:text-[148px] text-swiss-ink">
          <MaskReveal immediate>
            4<span className="text-swiss-cobalt">0</span>4
          </MaskReveal>
        </h1>

        <p className="text-sm sm:text-base text-swiss-muted max-w-md leading-relaxed">
          This route does not exist on the Cobalt Skies 2026 schedule. It may have moved or the URL has a typo.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <Link to="/" className="btn-cobalt">
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link to="/events" className="btn-paper-outline">
            <span>Browse Events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
