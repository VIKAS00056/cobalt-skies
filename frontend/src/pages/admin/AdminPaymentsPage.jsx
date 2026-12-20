import React, { useState, useEffect } from 'react';
import { Search, Download } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useNotification } from '../../context/NotificationContext';

export const AdminPaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [itemType, setItemType] = useState('All');

  const { showToast } = useNotification();

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const res = await adminService.getPayments({ search, status, itemType });
      if (res.success) setPayments(res.data);
    } catch (err) {
      showToast('Failed to load payments ledger', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchPayments, 220);
    return () => clearTimeout(timer);
  }, [search, status, itemType]);

  const handleExportCSV = async () => {
    try {
      await adminService.exportPaymentsCSV();
      showToast('Payments ledger exported as CSV.', 'success');
    } catch (err) {
      showToast('Export failed', 'error');
    }
  };

  const successCount = payments.filter((p) => p.status === 'SUCCESS').length;
  const totalCollected = payments
    .filter((p) => p.status === 'SUCCESS')
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-swiss-ink">
        <div>
          <span className="swiss-kicker text-swiss-cobalt">05 / Financial Audit</span>
          <h1 className="mt-1.5 font-poster font-black uppercase tracking-[-0.04em] text-3xl sm:text-4xl text-swiss-ink">
            Payments Ledger
          </h1>
        </div>

        <button
          onClick={handleExportCSV}
          className="btn-ink py-2.5 px-4 text-[10px] self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-swiss-acid" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Ruled 3-Metric Strip */}
      <div className="border border-swiss-ink bg-swiss-paper-light grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-swiss-ink">
        <div className="p-5">
          <span className="font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-subtle">
            Filtered Records
          </span>
          <p className="mt-1 font-poster font-black text-3xl text-swiss-ink tabular-nums">
            {payments.length}
          </p>
        </div>
        <div className="p-5">
          <span className="font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-subtle">
            Successful Collections
          </span>
          <p className="mt-1 font-poster font-black text-3xl text-swiss-ink tabular-nums">
            {successCount}
          </p>
        </div>
        <div className="p-5 bg-swiss-cobalt text-swiss-paper">
          <span className="font-index text-[10px] font-bold uppercase tracking-[0.16em] text-swiss-acid">
            Filtered Revenue
          </span>
          <p className="mt-1 font-poster font-black text-3xl tabular-nums">₹{totalCollected}</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-swiss-ink bg-swiss-paper-light divide-y sm:divide-y-0 sm:divide-x divide-swiss-ink">
        <div className="flex items-center">
          <Search className="w-4 h-4 text-swiss-cobalt ml-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Payment ID, order ID, item..."
            className="w-full px-3 py-3 bg-transparent text-xs font-ui text-swiss-ink placeholder:text-swiss-subtle focus:outline-none"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="SUCCESS">Success</option>
          <option value="CREATED">Created (Pending)</option>
          <option value="FAILED">Failed</option>
        </select>

        <select
          value={itemType}
          onChange={(e) => setItemType(e.target.value)}
          className="px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.1em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Items</option>
          <option value="Event">Events</option>
          <option value="Game">Arcade Games</option>
        </select>
      </div>

      {/* Ledger Table */}
      <div className="border border-swiss-ink bg-swiss-paper-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[920px]">
            <thead className="bg-swiss-ink text-swiss-paper font-index uppercase text-[10px] tracking-[0.14em]">
              <tr>
                <th className="px-4 py-3.5">Payment ID</th>
                <th className="px-4 py-3.5">Order ID</th>
                <th className="px-4 py-3.5">Razorpay ID</th>
                <th className="px-4 py-3.5">Delegate</th>
                <th className="px-4 py-3.5">Item</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Method</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-swiss-ink/15 font-index text-[11px]">
              {loading ? (
                <tr>
                  <td colSpan="9" className="px-5 py-10 text-center text-xs uppercase text-swiss-muted">
                    Loading payments ledger...
                  </td>
                </tr>
              ) : payments.length > 0 ? (
                payments.map((p) => (
                  <tr key={p._id} className="hover:bg-swiss-paper-2 transition-colors">
                    <td className="px-4 py-3.5 font-bold text-swiss-ink">{p.paymentId}</td>
                    <td className="px-4 py-3.5 text-swiss-muted truncate max-w-[140px]">
                      {p.razorpayOrderId}
                    </td>
                    <td className="px-4 py-3.5 text-swiss-cobalt truncate max-w-[140px]">
                      {p.razorpayPaymentId || 'N/A'}
                    </td>
                    <td className="px-4 py-3.5 font-ui">
                      <span className="font-semibold text-swiss-ink block">
                        {p.user?.name || 'Delegate'}
                      </span>
                      <span className="font-index text-[10px] text-swiss-subtle block truncate">
                        {p.user?.email}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-ui font-medium text-swiss-ink truncate max-w-[160px]">
                      {p.itemTitle}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-swiss-ink tabular-nums">
                      ₹{p.amount}
                    </td>
                    <td className="px-4 py-3.5 uppercase text-swiss-muted">{p.paymentMethod}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                          p.status === 'SUCCESS'
                            ? 'bg-swiss-acid text-swiss-ink'
                            : p.status === 'FAILED'
                            ? 'bg-swiss-signal text-swiss-paper'
                            : 'bg-amber-200 text-swiss-ink'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-swiss-muted">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="px-5 py-10 text-center font-ui text-sm text-swiss-muted">
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPaymentsPage;
