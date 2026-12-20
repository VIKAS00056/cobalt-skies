import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { authService } from '../services/authService';
import BrandMark from '../components/common/BrandMark';
import { MaskReveal, SWISS_EASE } from '../components/motion/MotionPrimitives';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const { login } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please fill in both email and password.', 'warning');
      return;
    }

    setLoading(true);
    try {
      const userData = await login(email, password);
      showToast(`Welcome back, ${userData.name}.`, 'success');
      navigate(userData.role === 'admin' ? '/admin' : from, { replace: true });
    } catch (error) {
      showToast(error.message || 'Invalid email or password', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      showToast('Please enter your registered email address.', 'warning');
      return;
    }
    setForgotLoading(true);
    try {
      const res = await authService.forgotPassword(forgotEmail);
      showToast(res.message || 'Reset instructions sent.', 'info');
      setForgotModalOpen(false);
    } catch (err) {
      showToast(err.message || 'Error processing request', 'error');
    } finally {
      setForgotLoading(false);
    }
  };

  const handleQuickFill = (type) => {
    if (type === 'admin') {
      setEmail('admin@cobaltskies.com');
      setPassword('AdminPassword@2026');
    } else {
      setEmail('aarav@example.com');
      setPassword('Password@123');
    }
  };

  return (
    <div className="bg-swiss-paper text-swiss-ink min-h-[85vh] border-b border-swiss-ink">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-swiss-ink shadow-brutal-ink-lg overflow-hidden">
          {/* Left Cobalt Poster Column */}
          <div className="lg:col-span-5 bg-swiss-cobalt text-swiss-paper p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-12 border-b lg:border-b-0 lg:border-r border-swiss-ink">
            <Link to="/" className="inline-flex items-center gap-3 self-start">
              <BrandMark size={34} inverted />
              <span className="font-poster font-black text-lg uppercase tracking-[-0.04em]">
                Cobalt Skies
              </span>
            </Link>

            <div>
              <span className="swiss-kicker text-swiss-acid">/ Delegate Sign In</span>
              <h1 className="mt-3 font-poster font-black uppercase tracking-[-0.045em] leading-[0.9] text-4xl sm:text-5xl lg:text-6xl">
                <MaskReveal immediate>
                  Welcome{' '}
                  <span className="font-editorial italic font-normal lowercase tracking-[-0.01em] text-[1.05em]">
                    back.
                  </span>
                </MaskReveal>
              </h1>
              <p className="mt-5 text-sm text-swiss-paper/85 leading-relaxed max-w-sm">
                Access your registered events, LAN tournament passes, team rosters, and payment receipts in one place.
              </p>
            </div>

            <div className="pt-6 border-t border-swiss-paper/25 flex items-center justify-between font-index text-[10px] uppercase tracking-[0.18em] text-swiss-paper/75">
              <span>Nov 20–22, 2026</span>
              <span>Royal Crest Campus</span>
            </div>
          </div>

          {/* Right Paper Form Column */}
          <div className="lg:col-span-7 bg-swiss-paper-light p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="space-y-5 max-w-lg w-full mx-auto">
              <div className="border-b border-swiss-ink/20 pb-4 mb-2">
                <h2 className="font-poster font-extrabold text-2xl uppercase tracking-[-0.03em] text-swiss-ink">
                  Account Credentials
                </h2>
              </div>

              <div>
                <label
                  htmlFor="login-email"
                  className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-2"
                >
                  College Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="swiss-input"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="login-password"
                    className="font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(true)}
                    className="font-index text-[10px] font-semibold uppercase tracking-[0.12em] text-swiss-cobalt hover:underline"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="swiss-input pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-swiss-subtle hover:text-swiss-ink transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-swiss-cobalt border border-swiss-ink rounded-none"
                />
                <span className="font-index text-[11px] uppercase tracking-[0.12em] text-swiss-muted">
                  Remember this browser
                </span>
              </label>

              <button type="submit" disabled={loading} className="btn-cobalt w-full disabled:opacity-50">
                {loading ? (
                  <span className="w-4 h-4 border-2 border-swiss-paper/40 border-t-swiss-paper animate-spin" />
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Demo Quick-Fill Credentials */}
              <div className="pt-5 border-t border-swiss-ink/20 space-y-3">
                <p className="font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-subtle">
                  Demo Quick-Fill
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuickFill('student')}
                    className="py-2.5 px-3 border border-swiss-ink bg-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-ink hover:bg-swiss-ink hover:text-swiss-paper transition-colors"
                  >
                    Student Account
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFill('admin')}
                    className="py-2.5 px-3 border border-swiss-ink bg-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-cobalt hover:bg-swiss-cobalt hover:text-swiss-paper transition-colors"
                  >
                    Admin Account
                  </button>
                </div>
              </div>

              <p className="text-xs text-swiss-muted pt-2">
                New to Cobalt Skies?{' '}
                <Link
                  to="/signup"
                  className="font-semibold text-swiss-cobalt underline underline-offset-4 hover:text-swiss-ink transition-colors"
                >
                  Create a delegate account
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen &&
        createPortal(
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setForgotModalOpen(false)}
              className="fixed inset-0 z-[80] bg-swiss-ink/80 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.22, ease: SWISS_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-swiss-paper-light border border-swiss-ink shadow-brutal-cobalt-lg p-7 space-y-5"
              >
              <div className="flex items-start justify-between border-b border-swiss-ink/20 pb-3">
                <div>
                  <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-cobalt font-semibold">
                    Account Recovery
                  </span>
                  <h3 className="font-poster font-black text-xl uppercase tracking-[-0.02em] text-swiss-ink mt-0.5">
                    Reset Password
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  aria-label="Close modal"
                  className="p-1 text-swiss-muted hover:text-swiss-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-swiss-muted leading-relaxed">
                Enter your registered email and we will send password reset instructions.
              </p>

              <form onSubmit={handleForgotPassword} className="space-y-4">
                <input
                  type="email"
                  required
                  placeholder="student@university.edu"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="swiss-input"
                />
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(false)}
                    className="btn-paper-outline py-3"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="btn-cobalt py-3 disabled:opacity-50"
                  >
                    {forgotLoading ? 'Sending...' : 'Send Link'}
                  </button>
                </div>
              </form>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default LoginPage;
