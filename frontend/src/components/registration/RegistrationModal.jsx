import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  X,
  Plus,
  Trash2,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { paymentService } from '../../services/paymentService';
import { SWISS_EASE } from '../motion/MotionPrimitives';

export const RegistrationModal = ({ item, itemType = 'Event', isOpen, onClose, onSuccess }) => {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [teamName, setTeamName] = useState('');
  const [participantPhone, setParticipantPhone] = useState(user?.phone || '');
  const [participantCollege, setParticipantCollege] = useState(user?.college || '');
  const [participantUsn, setParticipantUsn] = useState(user?.usn || '');
  const [teamMembers, setTeamMembers] = useState([]);

  // 'form' | 'simulated_payment' | 'confirmed'
  const [step, setStep] = useState('form');
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [confirmationData, setConfirmationData] = useState(null);
  const [selectedUpiApp, setSelectedUpiApp] = useState('gpay');

  // Keep user profile pre-fill synchronized when auth finishes loading
  useEffect(() => {
    if (user) {
      setParticipantPhone((prev) => prev || user.phone || '');
      setParticipantCollege((prev) => prev || user.college || '');
      setParticipantUsn((prev) => prev || user.usn || '');
    }
  }, [user]);

  // Reset modal flow whenever reopened for a new item
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setOrderData(null);
      setConfirmationData(null);
    }
  }, [isOpen, item?._id]);

  // Escape key & scroll lock while open
  useEffect(() => {
    if (!isOpen || !item) return;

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
  }, [isOpen, item, onClose]);

  if (!isOpen || !item) return null;

  const isGame = itemType === 'Game';
  const maxMembers = isGame ? item.playersPerTeam : item.maxTeamSize;
  const isTeam = item.isTeam;
  const fee = item.fee;

  const handleAddMember = () => {
    if (teamMembers.length + 1 >= maxMembers) {
      showToast(
        `Maximum team size for this ${itemType.toLowerCase()} is ${maxMembers} members (including lead).`,
        'warning'
      );
      return;
    }
    setTeamMembers([
      ...teamMembers,
      { name: '', email: '', phone: '', college: participantCollege, usn: '' },
    ]);
  };

  const handleRemoveMember = (index) => {
    setTeamMembers(teamMembers.filter((_, idx) => idx !== index));
  };

  const handleMemberChange = (index, field, value) => {
    const updated = [...teamMembers];
    updated[index][field] = value;
    setTeamMembers(updated);
  };

  const triggerSuccessConfetti = () => {
    confetti({
      particleCount: 95,
      spread: 68,
      origin: { y: 0.6 },
      colors: ['#0B3EFF', '#D6FF3F', '#0B0B0E', '#F4F1EA'],
    });
  };

  // Step 1: Create Order on backend
  const handleSubmitRegistration = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      showToast('Please sign in or create an account to register.', 'warning');
      navigate('/login');
      return;
    }

    if (isTeam && !teamName.trim()) {
      showToast('Please provide a team or squad name.', 'warning');
      return;
    }

    for (let i = 0; i < teamMembers.length; i++) {
      if (!teamMembers[i].name || !teamMembers[i].email) {
        showToast(`Please enter name and email for Member #${i + 2}.`, 'warning');
        return;
      }
    }

    setLoading(true);
    try {
      const response = await paymentService.createOrder({
        itemType,
        itemId: item._id,
        teamName,
        teamMembers,
        participantPhone,
        participantCollege,
        participantUsn,
      });

      if (response.success && response.data) {
        setOrderData(response.data);

        if (response.data.isFree) {
          triggerSuccessConfetti();
          setConfirmationData(response.data);
          setStep('confirmed');
          if (onSuccess) onSuccess(response.data);
          return;
        }

        if (window.Razorpay && !response.data.isTestMode && !response.data.key.includes('DEMO')) {
          launchRazorpayCheckout(response.data);
        } else {
          setStep('simulated_payment');
        }
      }
    } catch (error) {
      showToast(error.message || 'Failed to initiate registration', 'error');
    } finally {
      setLoading(false);
    }
  };

  const launchRazorpayCheckout = (data) => {
    const options = {
      key: data.key,
      amount: data.amount,
      currency: 'INR',
      name: 'COBALT SKIES 2026',
      description: `Registration for ${item.title}`,
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=200&q=80',
      order_id: data.orderId,
      handler: async (paymentResponse) => {
        try {
          setLoading(true);
          const verifyRes = await paymentService.verifyPayment({
            razorpay_order_id: paymentResponse.razorpay_order_id,
            razorpay_payment_id: paymentResponse.razorpay_payment_id,
            razorpay_signature: paymentResponse.razorpay_signature,
            registrationId: data.registrationId,
            paymentMethod: 'UPI',
          });

          if (verifyRes.success) {
            triggerSuccessConfetti();
            setConfirmationData(verifyRes.data);
            setStep('confirmed');
            if (onSuccess) onSuccess(verifyRes.data);
          }
        } catch (err) {
          showToast(err.message || 'Payment signature verification failed', 'error');
        } finally {
          setLoading(false);
        }
      },
      prefill: {
        name: user.name,
        email: user.email,
        contact: participantPhone || user.phone,
      },
      notes: {
        registrationId: data.registrationId,
        itemType,
      },
      theme: {
        color: '#0B3EFF',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (failResponse) {
      showToast(`Payment failed: ${failResponse.error.description}`, 'error');
    });
    rzp.open();
  };

  const handleSimulatedPayment = async () => {
    if (!orderData) return;
    setLoading(true);

    try {
      const simulatedPaymentId = `pay_sim_${Date.now().toString().slice(-6)}_${Math.random()
        .toString(36)
        .substring(2, 7)}`;
      const simulatedSignature = `sig_sim_${Date.now()}`;

      const verifyRes = await paymentService.verifyPayment({
        razorpay_order_id: orderData.orderId,
        razorpay_payment_id: simulatedPaymentId,
        razorpay_signature: simulatedSignature,
        registrationId: orderData.registrationId,
        paymentMethod: 'UPI',
      });

      if (verifyRes.success) {
        triggerSuccessConfetti();
        setConfirmationData(verifyRes.data);
        setStep('confirmed');
        if (onSuccess) onSuccess(verifyRes.data);
      }
    } catch (error) {
      showToast(error.message || 'Payment verification failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const stepIndex = step === 'form' ? 1 : step === 'simulated_payment' ? 2 : 3;

  return createPortal(
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        onClick={onClose}
        className="fixed inset-0 z-[80] overflow-y-auto bg-swiss-ink/80 flex items-center justify-center p-3 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.26, ease: SWISS_EASE }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col bg-swiss-paper-light text-swiss-ink border border-swiss-ink shadow-brutal-cobalt-lg overflow-hidden"
        >
          {/* Pinned Top Accent Header Strip */}
          <div
            className={`shrink-0 px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 border-b border-swiss-ink ${
              isGame ? 'bg-swiss-ink text-swiss-paper' : 'bg-swiss-cobalt text-swiss-paper'
            }`}
          >
            <div className="flex items-center gap-3 font-index text-[10px] font-bold uppercase tracking-[0.18em]">
              <span className="text-swiss-acid">
                Step 0{stepIndex} / 03
              </span>
              <span className="opacity-50">|</span>
              <span>{itemType} Registration</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close registration modal"
              className="inline-flex items-center gap-1 px-2.5 py-1 border border-swiss-paper/35 text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-swiss-signal hover:border-swiss-signal transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>

          <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
            {/* STEP 1: Registration Form */}
            {step === 'form' && (
              <div className="space-y-6">
                <div className="border-b border-swiss-ink/20 pb-4">
                  <h2 className="font-poster font-black text-2xl sm:text-3xl uppercase tracking-[-0.03em] text-swiss-ink leading-tight">
                    {item.title}
                  </h2>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-index text-[11px] uppercase tracking-[0.1em] text-swiss-muted">
                    <span className="text-swiss-cobalt font-bold">
                      {fee === 0 ? 'FREE ENTRY' : `₹${fee}`}
                    </span>
                    <span>{item.date}</span>
                    <span className="truncate max-w-[260px]">{item.venue}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmitRegistration} className="space-y-5">
                  {/* Lead Participant */}
                  <div className="border border-swiss-ink bg-swiss-paper p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-swiss-ink/15 pb-2">
                      <span className="font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-ink">
                        Lead Participant
                      </span>
                      <span className="font-index text-[10px] text-swiss-subtle truncate max-w-[200px]">
                        {user?.email || 'Sign in required'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.14em] text-swiss-muted mb-1">
                          WhatsApp Phone *
                        </label>
                        <input
                          type="text"
                          required
                          value={participantPhone}
                          onChange={(e) => setParticipantPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="swiss-input py-2.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-index text-[10px] font-semibold uppercase tracking-[0.14em] text-swiss-muted mb-1">
                          College / Univ. *
                        </label>
                        <input
                          type="text"
                          required
                          value={participantCollege}
                          onChange={(e) => setParticipantCollege(e.target.value)}
                          placeholder="University / College"
                          className="swiss-input py-2.5 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Team Roster */}
                  {isTeam && (
                    <div className="space-y-3">
                      <div>
                        <label className="block font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-ink mb-1.5">
                          Team / Squad Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={teamName}
                          onChange={(e) => setTeamName(e.target.value)}
                          placeholder="e.g. Cobalt Strikers"
                          className="swiss-input"
                        />
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-muted">
                            Roster ({teamMembers.length + 1} / {maxMembers})
                          </span>
                          {teamMembers.length + 1 < maxMembers && (
                            <button
                              type="button"
                              onClick={handleAddMember}
                              className="inline-flex items-center gap-1 font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-cobalt hover:text-swiss-ink transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add Teammate</span>
                            </button>
                          )}
                        </div>

                        {teamMembers.map((member, idx) => (
                          <div
                            key={idx}
                            className="border border-swiss-ink/30 bg-swiss-paper p-3.5 space-y-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-cobalt">
                                Member #{idx + 2}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveMember(idx)}
                                aria-label={`Remove teammate ${idx + 2}`}
                                className="text-swiss-signal hover:opacity-75 transition-opacity"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                required
                                placeholder="Full Name"
                                value={member.name}
                                onChange={(e) => handleMemberChange(idx, 'name', e.target.value)}
                                className="swiss-input py-2 text-xs"
                              />
                              <input
                                type="email"
                                required
                                placeholder="Email Address"
                                value={member.email}
                                onChange={(e) => handleMemberChange(idx, 'email', e.target.value)}
                                className="swiss-input py-2 text-xs"
                              />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                required
                                placeholder="Phone Number"
                                value={member.phone}
                                onChange={(e) => handleMemberChange(idx, 'phone', e.target.value)}
                                className="swiss-input py-2 text-xs"
                              />
                              <input
                                type="text"
                                placeholder="USN / Student ID"
                                value={member.usn}
                                onChange={(e) => handleMemberChange(idx, 'usn', e.target.value)}
                                className="swiss-input py-2 text-xs"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Total & Submit */}
                  <div className="pt-4 border-t border-swiss-ink flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="font-index text-[10px] uppercase tracking-[0.16em] text-swiss-subtle block">
                        Total Fee
                      </span>
                      <span className="font-poster font-black text-3xl tracking-[-0.03em] text-swiss-ink tabular-nums">
                        {fee === 0 ? 'FREE' : `₹${fee}`}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-cobalt py-3.5 px-6 disabled:opacity-50"
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-swiss-paper/40 border-t-swiss-paper animate-spin" />
                      ) : (
                        <>
                          <span>{fee === 0 ? 'Confirm Free Entry' : 'Proceed to UPI'}</span>
                          <ShieldCheck className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* STEP 2: UPI Payment Simulator */}
            {step === 'simulated_payment' && orderData && (
              <div className="space-y-6">
                <div className="text-center space-y-1.5">
                  <span className="inline-block px-2.5 py-1 bg-swiss-ink text-swiss-acid font-index text-[10px] font-bold uppercase tracking-[0.16em]">
                    Razorpay UPI · Test Mode
                  </span>
                  <h3 className="font-poster font-black text-2xl uppercase tracking-[-0.03em] text-swiss-ink pt-1">
                    Scan QR or Pick UPI App
                  </h3>
                  <p className="font-index text-[11px] text-swiss-muted">
                    Order Ref: <span className="text-swiss-ink font-semibold">{orderData.orderId}</span>
                  </p>
                </div>

                {/* Sharp QR Stub */}
                <div className="border-2 border-swiss-ink bg-white p-5 max-w-[260px] mx-auto text-center shadow-brutal-ink">
                  <div className="aspect-square border border-dashed border-swiss-ink/40 flex flex-col items-center justify-center p-3">
                    <QrCode className="w-32 h-32 text-swiss-ink" />
                    <span className="font-index text-[10px] font-bold text-swiss-cobalt mt-1">
                      cobaltskies2026@razorpay
                    </span>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-swiss-ink/15 flex items-center justify-between font-index text-xs">
                    <span className="text-swiss-subtle uppercase">Amount</span>
                    <span className="font-bold text-swiss-ink">₹{item.fee}</span>
                  </div>
                </div>

                {/* UPI App Picker */}
                <div className="space-y-2">
                  <span className="block text-center font-index text-[10px] font-semibold uppercase tracking-[0.16em] text-swiss-subtle">
                    Select Payment App
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 border border-swiss-ink divide-x divide-y sm:divide-y-0 divide-swiss-ink">
                    {[
                      { id: 'gpay', name: 'GPay' },
                      { id: 'phonepe', name: 'PhonePe' },
                      { id: 'paytm', name: 'Paytm' },
                      { id: 'bhim', name: 'BHIM' },
                    ].map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setSelectedUpiApp(app.id)}
                        className={`py-3 px-2 font-index text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                          selectedUpiApp === app.id
                            ? 'bg-swiss-cobalt text-swiss-paper'
                            : 'bg-swiss-paper text-swiss-ink hover:bg-swiss-paper-2'
                        }`}
                      >
                        {app.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="btn-paper-outline col-span-1 py-3.5 px-3"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSimulatedPayment}
                    disabled={loading}
                    className="col-span-2 py-3.5 px-5 bg-swiss-ink text-swiss-acid border border-swiss-ink font-index text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 hover:bg-swiss-cobalt hover:text-swiss-paper transition-colors disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="w-4 h-4 border-2 border-swiss-acid/40 border-t-swiss-acid animate-spin" />
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm ₹{item.fee}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Confirmed E-Pass */}
            {step === 'confirmed' && confirmationData && (
              <div className="space-y-6 text-center py-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-swiss-acid text-swiss-ink font-index text-[10px] font-bold uppercase tracking-[0.18em] border border-swiss-ink">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Registration Confirmed</span>
                </div>

                <div>
                  <h3 className="font-poster font-black text-3xl uppercase tracking-[-0.03em] text-swiss-ink leading-tight">
                    You&apos;re in.
                  </h3>
                  <p className="mt-2 text-sm text-swiss-muted max-w-sm mx-auto">
                    Your entry pass for <strong className="text-swiss-ink">{item.title}</strong> is ready in your delegate dashboard.
                  </p>
                </div>

                <div className="border border-swiss-ink bg-swiss-paper text-left divide-y divide-dashed divide-swiss-ink/35 font-index text-xs">
                  <div className="p-3.5 flex items-center justify-between">
                    <span className="text-swiss-subtle uppercase tracking-[0.12em]">Pass ID</span>
                    <span className="font-bold text-swiss-cobalt">{confirmationData.registrationId}</span>
                  </div>
                  <div className="p-3.5 flex items-center justify-between">
                    <span className="text-swiss-subtle uppercase tracking-[0.12em]">Amount</span>
                    <span className="font-bold text-swiss-ink">
                      {item.fee === 0 ? 'FREE' : `₹${item.fee}`}
                    </span>
                  </div>
                  <div className="p-3.5 flex items-center justify-between">
                    <span className="text-swiss-subtle uppercase tracking-[0.12em]">Status</span>
                    <span className="font-bold text-emerald-700 uppercase">Verified</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate('/dashboard');
                    }}
                    className="btn-cobalt py-3.5"
                  >
                    <span>Open My Passes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={onClose} className="btn-paper-outline py-3.5">
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default RegistrationModal;
