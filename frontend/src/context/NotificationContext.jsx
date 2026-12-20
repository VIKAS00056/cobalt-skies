import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { SWISS_EASE } from '../components/motion/MotionPrimitives';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'info', duration = 4200) => {
      const id = Date.now() + Math.random().toString();
      const newToast = { id, message, type, duration };

      setToasts((prev) => [...prev, newToast]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  return (
    <NotificationContext.Provider value={{ showToast, removeToast }}>
      {children}
      {/* Swiss Neo-Brutalist Toast Stack */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-3 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            const isSuccess = toast.type === 'success';
            const isError = toast.type === 'error';
            const isWarning = toast.type === 'warning';

            const stripeClass = isSuccess
              ? 'bg-swiss-acid'
              : isError
              ? 'bg-swiss-signal'
              : isWarning
              ? 'bg-amber-400'
              : 'bg-swiss-cobalt';

            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 24, x: 0 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.28, ease: SWISS_EASE }}
                className="pointer-events-auto flex items-stretch bg-swiss-ink text-swiss-paper border border-swiss-ink shadow-brutal-cobalt"
              >
                <div className={`w-1.5 shrink-0 ${stripeClass}`} />
                <div className="flex items-start gap-3 p-4 flex-1">
                  <div className="shrink-0 mt-0.5">
                    {isSuccess && <CheckCircle2 className="w-4 h-4 text-swiss-acid" />}
                    {isError && <AlertCircle className="w-4 h-4 text-swiss-signal" />}
                    {isWarning && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                    {!isSuccess && !isError && !isWarning && (
                      <Info className="w-4 h-4 text-swiss-cobalt" />
                    )}
                  </div>
                  <div className="flex-1 text-xs font-ui font-medium leading-relaxed tracking-wide">
                    {toast.message}
                  </div>
                  <button
                    onClick={() => removeToast(toast.id)}
                    aria-label="Dismiss notification"
                    className="shrink-0 text-swiss-paper/60 hover:text-swiss-paper transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
