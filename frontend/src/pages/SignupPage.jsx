import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import BrandMark from '../components/common/BrandMark';
import { MaskReveal } from '../components/motion/MotionPrimitives';

export const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    usn: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: 'bg-swiss-paper-2' };
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-swiss-signal' };
    if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500' };
    if (score === 3) return { score: 3, label: 'Good', color: 'bg-swiss-cobalt' };
    return { score: 4, label: 'Strong', color: 'bg-emerald-600' };
  };

  const strength = getPasswordStrength(formData.password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match. Please verify.', 'error');
      return;
    }

    if (formData.password.length < 6) {
      showToast('Password must be at least 6 characters long.', 'warning');
      return;
    }

    setLoading(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        college: formData.college,
        usn: formData.usn,
        password: formData.password,
      });

      showToast('Account created. Welcome to Cobalt Skies.', 'success');
      navigate('/dashboard');
    } catch (error) {
      showToast(error.message || 'Registration failed. Email may already be in use.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-swiss-paper text-swiss-ink min-h-[85vh] border-b border-swiss-ink">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-swiss-ink shadow-brutal-ink-lg overflow-hidden">
          {/* Left Ink Panel with Live Delegate Pass Preview */}
          <div className="lg:col-span-5 bg-swiss-ink text-swiss-paper p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-10 border-b lg:border-b-0 lg:border-r border-swiss-ink">
            <Link to="/" className="inline-flex items-center gap-3 self-start">
              <BrandMark size={34} inverted />
              <span className="font-poster font-black text-lg uppercase tracking-[-0.04em]">
                Cobalt Skies
              </span>
            </Link>

            <div>
              <span className="swiss-kicker text-swiss-acid">/ New Delegate</span>
              <h1 className="mt-3 font-poster font-black uppercase tracking-[-0.045em] leading-[0.9] text-4xl sm:text-5xl">
                <MaskReveal immediate>
                  Issue your{' '}
                  <span className="font-editorial italic font-normal text-swiss-acid lowercase tracking-[-0.01em] text-[1.06em]">
                    pass.
                  </span>
                </MaskReveal>
              </h1>
              <p className="mt-4 text-sm text-swiss-paper/70 leading-relaxed max-w-sm">
                One profile covers every stage event, workshop, and LAN bracket—with instant QR receipts.
              </p>
            </div>

            {/* Live Pass Mockup */}
            <div className="border border-swiss-paper/30 bg-swiss-paper text-swiss-ink">
              <div className="bg-swiss-cobalt text-swiss-paper px-4 py-2.5 flex items-center justify-between font-index text-[10px] font-bold uppercase tracking-[0.16em]">
                <span>CS’26 Delegate Card</span>
                <span className="text-swiss-acid">Preview</span>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <span className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle block">
                    Delegate Name
                  </span>
                  <p className="font-poster font-black text-xl uppercase tracking-[-0.02em] truncate">
                    {formData.name || 'Your Name'}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-dashed border-swiss-ink/35">
                  <div className="min-w-0">
                    <span className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle block">
                      Institution
                    </span>
                    <p className="font-index text-xs font-semibold truncate">
                      {formData.college || 'College / Univ.'}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <span className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle block">
                      Student ID
                    </span>
                    <p className="font-index text-xs font-semibold truncate uppercase">
                      {formData.usn || '—'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Paper Registration Form */}
          <div className="lg:col-span-7 bg-swiss-paper-light p-8 sm:p-10 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
              <div className="border-b border-swiss-ink/20 pb-4 mb-2">
                <h2 className="font-poster font-extrabold text-2xl uppercase tracking-[-0.03em] text-swiss-ink">
                  Registration Details
                </h2>
              </div>

              <div>
                <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Aarav Sharma"
                  className="swiss-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@college.edu"
                    className="swiss-input"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="swiss-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                    College / University *
                  </label>
                  <input
                    type="text"
                    required
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="St. Xavier's Institute"
                    className="swiss-input"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                    USN / Student ID
                  </label>
                  <input
                    type="text"
                    name="usn"
                    value={formData.usn}
                    onChange={handleChange}
                    placeholder="Optional"
                    className="swiss-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Min 6 characters"
                      className="swiss-input pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-swiss-subtle hover:text-swiss-ink"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                    Confirm Password *
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repeat password"
                    className="swiss-input"
                  />
                </div>
              </div>

              {formData.password && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between font-index text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-swiss-subtle">Password Strength</span>
                    <span className="font-bold text-swiss-ink">{strength.label}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 h-1.5">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-full transition-colors ${
                          step <= strength.score ? strength.color : 'bg-swiss-paper-2'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-cobalt w-full mt-2 disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-swiss-paper/40 border-t-swiss-paper animate-spin" />
                ) : (
                  <>
                    <span>Create Account &amp; Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-xs text-swiss-muted pt-3 border-t border-swiss-ink/20">
                Already registered?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-swiss-cobalt underline underline-offset-4 hover:text-swiss-ink transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
