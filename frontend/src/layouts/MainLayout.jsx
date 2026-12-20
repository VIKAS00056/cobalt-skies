import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { ScrollProgressRule, SWISS_EASE } from '../components/motion/MotionPrimitives';

export const MainLayout = () => {
  const location = useLocation();

  // Scroll to top cleanly when switching routes, or smoothly scroll to hash targets
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);

  return (
    <div className="relative flex flex-col min-h-screen bg-swiss-paper text-swiss-ink selection:bg-swiss-cobalt selection:text-swiss-paper">
      {/* Subtle fixed paper grain overlay */}
      <div aria-hidden="true" className="fixed inset-0 paper-grain pointer-events-none z-[1]" />

      <ScrollProgressRule />
      <Navbar />

      <main className="relative z-[2] flex-grow pt-[68px] md:pt-[74px]">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, ease: SWISS_EASE }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
