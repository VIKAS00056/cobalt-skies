import React, { useState, useEffect } from 'react';
import { Search, Download, Eye, XCircle, X } from 'lucide-react';
import { registrationService } from '../../services/registrationService';
import { adminService } from '../../services/adminService';
import { useNotification } from '../../context/NotificationContext';

export const AdminRegistrationsPage = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [itemType, setItemType] = useState('All');
  const [paymentStatus, setPaymentStatus] = useState('All');
  const [registrationStatus, setRegistrationStatus] = useState('All');

  const [selectedReg, setSelectedReg] = useState(null);
  const { showToast } = useNotification();

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const res = await registrationService.getAll({
        search,
        itemType,
        paymentStatus,
        registrationStatus,
      });
      if (res.success) setRegistrations(res.data);
    } catch (err) {
      showToast('Failed to load registrations', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchRegistrations, 220);
    return () => clearTimeout(timer);
  }, [search, itemType, paymentStatus, registrationStatus]);

  const handleExportCSV = async () => {
    try {
      await adminService.exportRegistrationsCSV();
      showToast('Registrations exported as CSV.', 'success');
    } catch (err) {
      showToast('Failed to export CSV', 'error');
    }
  };

  const handleCancelReg = async (id, regId) => {
    if (window.confirm(`Cancel registration ${regId}?`)) {
      try {
        await registrationService.cancel(id);
        showToast(`Registration ${regId} cancelled`, 'info');
        fetchRegistrations();
        if (selectedReg && selectedReg._id === id) {
          setSelectedReg(null);
        }
      } catch (err) {
        showToast('Failed to cancel registration', 'error');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-swiss-ink">
        <div>
          <span className="swiss-kicker text-swiss-cobalt">04 / Delegate Passes</span>
          <h1 className="mt-1.5 font-poster font-black uppercase tracking-[-0.04em] text-3xl sm:text-4xl text-swiss-ink">
            Registrations
          </h1>
        </div>

        <button
          onClick={handleExportCSV}
          className="btn-paper-outline py-2.5 px-4 text-[10px] self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-swiss-ink bg-swiss-paper-light divide-y sm:divide-y-0 sm:divide-x divide-swiss-ink">
        <div className="flex items-center">
          <Search className="w-4 h-4 text-swiss-cobalt ml-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ID, name, email..."
            className="w-full px-3 py-3 bg-transparent text-xs font-ui text-swiss-ink placeholder:text-swiss-subtle focus:outline-none"
          />
        </div>

        <select
          value={itemType}
          onChange={(e) => setItemType(e.target.value)}
          className="px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Types</option>
          <option value="Event">Events Only</option>
          <option value="Game">Arcade Only</option>
        </select>

        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Payments</option>
          <option value="PAID">Paid</option>
          <option value="PENDING">Pending</option>
          <option value="FAILED">Failed</option>
        </select>

        <select
          value={registrationStatus}
          onChange={(e) => setRegistrationStatus(e.target.value)}
          className="px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="border border-swiss-ink bg-swiss-paper-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[840px]">
            <thead className="bg-swiss-ink text-swiss-paper font-index uppercase text-[10px] tracking-[0.14em]">
              <tr>
                <th className="px-5 py-3.5">Pass ID</th>
                <th className="px-5 py-3.5">Lead Delegate</th>
                <th className="px-5 py-3.5">Competition</th>
                <th className="px-5 py-3.5">Team</th>
                <th className="px-5 py-3.5">Fee</th>
                <th className="px-5 py-3.5">Payment</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-swiss-ink/15">
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-5 py-10 text-center font-index text-xs uppercase text-swiss-muted">
                    Loading registrations...
                  </td>
                </tr>
              ) : registrations.length > 0 ? (
                registrations.map((reg) => (
                  <tr key={reg._id} className="hover:bg-swiss-paper-2 transition-colors">
                    <td className="px-5 py-3.5 font-index font-bold text-swiss-cobalt">
                      {reg.registrationId}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-swiss-ink block">
                        {reg.participantName}
                      </span>
                      <span className="font-index text-[10px] text-swiss-subtle">
                        {reg.participantPhone}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-swiss-ink block">{reg.itemTitle}</span>
                      <span className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-cobalt">
                        {reg.itemType}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-index text-[11px]">
                      {reg.isTeam ? (
                        <span className="font-semibold text-swiss-ink">
                          {reg.teamName} ({reg.teamMembers?.length ? reg.teamMembers.length + 1 : 1})
                        </span>
                      ) : (
                        <span className="text-swiss-subtle">Solo</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 font-index font-bold text-swiss-ink tabular-nums">
                      ₹{reg.totalFee}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 font-index text-[10px] font-bold uppercase tracking-[0.12em] ${
                          reg.paymentStatus === 'PAID'
                            ? 'bg-swiss-acid text-swiss-ink'
                            : 'bg-amber-200 text-swiss-ink'
                        }`}
                      >
                        {reg.paymentStatus}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 font-index text-[10px] font-bold uppercase tracking-[0.12em] border border-swiss-ink/30 ${
                          reg.registrationStatus === 'CONFIRMED'
                            ? 'bg-swiss-paper text-swiss-ink'
                            : 'bg-swiss-signal text-swiss-paper border-swiss-signal'
                        }`}
                      >
                        {reg.registrationStatus}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedReg(reg)}
                          aria-label={`Inspect ${reg.registrationId}`}
                          className="p-2 border border-swiss-ink bg-swiss-paper hover:bg-swiss-cobalt hover:text-swiss-paper hover:border-swiss-cobalt transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {reg.registrationStatus !== 'CANCELLED' && (
                          <button
                            onClick={() => handleCancelReg(reg._id, reg.registrationId)}
                            aria-label={`Cancel ${reg.registrationId}`}
                            className="p-2 border border-swiss-ink bg-swiss-paper text-swiss-signal hover:bg-swiss-signal hover:text-swiss-paper hover:border-swiss-signal transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-5 py-10 text-center text-sm text-swiss-muted">
                    No registrations match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration Details Modal */}
      {selectedReg && (
        <div
          onClick={() => setSelectedReg(null)}
          className="fixed inset-0 z-[70] bg-swiss-ink/80 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col bg-swiss-paper-light border border-swiss-ink shadow-brutal-cobalt-lg overflow-hidden"
          >
            <div className="shrink-0 px-5 sm:px-6 py-3.5 bg-swiss-ink text-swiss-paper flex items-center justify-between gap-3">
              <div>
                <span className="font-index text-[9px] uppercase tracking-[0.18em] text-swiss-acid block">
                  {selectedReg.itemType} Pass Inspection
                </span>
                <h3 className="font-poster font-black text-lg tracking-tight">
                  {selectedReg.registrationId}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReg(null)}
                aria-label="Close details"
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-swiss-paper/35 text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-swiss-signal hover:border-swiss-signal transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs flex-1 overflow-y-auto">
              <div className="border border-swiss-ink bg-swiss-paper p-4 space-y-1.5">
                <p className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-cobalt font-bold">
                  Competition
                </p>
                <h4 className="font-poster font-black text-lg uppercase text-swiss-ink">
                  {selectedReg.itemTitle}
                </h4>
                <div className="flex justify-between pt-2 border-t border-swiss-ink/15 font-index text-[11px]">
                  <span className="font-bold">Fee: ₹{selectedReg.totalFee}</span>
                  <span className="font-bold text-swiss-cobalt">
                    Payment: {selectedReg.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="border border-swiss-ink bg-swiss-paper p-4 space-y-1">
                <p className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle font-bold">
                  Lead Delegate
                </p>
                <p className="font-poster font-bold text-sm text-swiss-ink">
                  {selectedReg.participantName}
                </p>
                <p className="font-index text-[11px] text-swiss-muted">
                  {selectedReg.participantEmail} · {selectedReg.participantPhone}
                </p>
                <p className="font-index text-[11px] text-swiss-muted">
                  {selectedReg.participantCollege} (USN: {selectedReg.participantUsn || 'N/A'})
                </p>
              </div>

              {selectedReg.isTeam && (
                <div className="border border-swiss-ink bg-swiss-paper p-4 space-y-2">
                  <div className="flex justify-between items-center border-b border-swiss-ink/15 pb-2">
                    <p className="font-index text-[9px] uppercase tracking-[0.16em] text-swiss-subtle font-bold">
                      Team Squad
                    </p>
                    <span className="font-poster font-extrabold text-sm uppercase text-swiss-cobalt">
                      {selectedReg.teamName}
                    </span>
                  </div>
                  {selectedReg.teamMembers && selectedReg.teamMembers.length > 0 ? (
                    <div className="divide-y divide-swiss-ink/15">
                      {selectedReg.teamMembers.map((m, idx) => (
                        <div key={idx} className="py-2 first:pt-0 last:pb-0">
                          <p className="font-semibold text-swiss-ink">
                            #{idx + 2} {m.name}
                          </p>
                          <p className="font-index text-[10px] text-swiss-muted">
                            {m.email} · {m.phone}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-swiss-muted">No additional members listed.</p>
                  )}
                </div>
              )}

              {selectedReg.payment && (
                <div className="border border-swiss-ink bg-swiss-ink text-swiss-paper p-4 font-index text-[11px] space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-swiss-paper/60">Payment Ref</span>
                    <span className="font-semibold truncate">{selectedReg.payment.paymentId}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-swiss-paper/60">Order ID</span>
                    <span className="truncate">{selectedReg.payment.razorpayOrderId}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-swiss-paper/60">Razorpay ID</span>
                    <span className="text-swiss-acid truncate">
                      {selectedReg.payment.razorpayPaymentId || 'N/A'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-swiss-paper-2 border-t border-swiss-ink flex justify-end gap-3">
              {selectedReg.registrationStatus !== 'CANCELLED' && (
                <button
                  onClick={() => handleCancelReg(selectedReg._id, selectedReg.registrationId)}
                  className="px-4 py-2.5 bg-swiss-signal text-swiss-paper border border-swiss-ink font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:opacity-90"
                >
                  Cancel Pass
                </button>
              )}
              <button
                onClick={() => setSelectedReg(null)}
                className="btn-paper-outline py-2.5 px-5 text-[10px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRegistrationsPage;
