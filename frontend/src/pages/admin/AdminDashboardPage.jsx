import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, Plus, ArrowRight, Ticket, CreditCard } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useNotification } from '../../context/NotificationContext';

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useNotification();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminService.getStats();
        if (response.success) {
          setStats(response.data);
        }
      } catch (error) {
        showToast('Failed to load dashboard metrics', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [showToast]);

  const handleExportRegs = async () => {
    try {
      await adminService.exportRegistrationsCSV();
      showToast('Registrations CSV exported.', 'success');
    } catch (err) {
      showToast('Export failed', 'error');
    }
  };

  const handleExportPayments = async () => {
    try {
      await adminService.exportPaymentsCSV();
      showToast('Payments CSV exported.', 'success');
    } catch (err) {
      showToast('Export failed', 'error');
    }
  };

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-swiss-ink border-t-swiss-cobalt animate-spin" />
        <p className="font-index text-[10px] uppercase tracking-[0.2em] text-swiss-muted">
          Aggregating festival metrics...
        </p>
      </div>
    );
  }

  if (!stats) return null;

  const kpis = [
    { label: 'Delegates', value: stats.totalUsers, note: 'Registered accounts' },
    { label: 'Events', value: stats.totalEvents, note: 'Published tracks' },
    { label: 'Games', value: stats.totalGames, note: 'Arcade brackets' },
    {
      label: 'Passes',
      value: stats.totalRegistrations,
      note: `${stats.eventRegsCount} Evt / ${stats.gameRegsCount} LAN`,
    },
    {
      label: 'Paid Txns',
      value: stats.successfulPaymentsCount,
      note: `${stats.pendingPaymentsCount} pending`,
    },
    {
      label: 'Revenue',
      value: `₹${stats.totalRevenue}`,
      note: 'Verified UPI & gateway',
      highlight: true,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Masthead */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-swiss-ink">
        <div>
          <span className="swiss-kicker text-swiss-cobalt">01 / Command Overview</span>
          <h1 className="mt-1.5 font-poster font-black uppercase tracking-[-0.04em] text-3xl sm:text-4xl text-swiss-ink">
            Festival Control Room
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button onClick={handleExportRegs} className="btn-paper-outline py-2.5 px-4 text-[10px]">
            <Download className="w-3.5 h-3.5" />
            <span>Registrations CSV</span>
          </button>
          <button onClick={handleExportPayments} className="btn-ink py-2.5 px-4 text-[10px]">
            <Download className="w-3.5 h-3.5 text-swiss-acid" />
            <span>Payments CSV</span>
          </button>
        </div>
      </div>

      {/* Ruled 6-KPI Ledger */}
      <div className="border border-swiss-ink bg-swiss-paper-light grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-swiss-ink">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`p-5 flex flex-col justify-between gap-3 ${
              kpi.highlight ? 'bg-swiss-cobalt text-swiss-paper' : ''
            }`}
          >
            <span
              className={`font-index text-[10px] font-bold uppercase tracking-[0.16em] ${
                kpi.highlight ? 'text-swiss-acid' : 'text-swiss-subtle'
              }`}
            >
              {kpi.label}
            </span>
            <p className="font-poster font-black text-3xl tracking-[-0.04em] leading-none tabular-nums">
              {kpi.value}
            </p>
            <p
              className={`font-index text-[10px] ${
                kpi.highlight ? 'text-swiss-paper/80' : 'text-swiss-muted'
              }`}
            >
              {kpi.note}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue Generators + Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 border border-swiss-ink bg-swiss-paper-light">
          <div className="px-5 py-3.5 bg-swiss-ink text-swiss-paper flex items-center justify-between">
            <h2 className="font-index text-[11px] font-bold uppercase tracking-[0.16em]">
              Top Revenue Competitions
            </h2>
            <span className="font-index text-[10px] text-swiss-acid uppercase tracking-[0.14em]">
              By Verified Collections
            </span>
          </div>

          <div className="divide-y divide-swiss-ink/15">
            {stats.topRevenueItems && stats.topRevenueItems.length > 0 ? (
              stats.topRevenueItems.map((item, idx) => (
                <div
                  key={idx}
                  className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-swiss-paper-2 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-index text-[10px] font-bold text-swiss-cobalt">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="px-1.5 py-0.5 border border-swiss-ink/30 font-index text-[9px] font-bold uppercase tracking-[0.14em] text-swiss-ink">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="font-poster font-bold text-sm uppercase tracking-[-0.01em] text-swiss-ink truncate">
                      {item.title}
                    </h3>
                    <p className="font-index text-[10px] text-swiss-muted mt-0.5">
                      {item.ticketsSold} paid entries
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-poster font-black text-xl text-swiss-cobalt tabular-nums">
                      ₹{item.revenue}
                    </span>
                    <span className="block font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle">
                      Collected
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="p-8 text-center text-sm text-swiss-muted">
                No revenue records yet.
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 border border-swiss-ink bg-swiss-paper-light flex flex-col">
          <div className="px-5 py-3.5 bg-swiss-paper-2 border-b border-swiss-ink">
            <h2 className="font-index text-[11px] font-bold uppercase tracking-[0.16em] text-swiss-ink">
              Quick Actions
            </h2>
          </div>

          <div className="divide-y divide-swiss-ink/20 flex-1">
            {[
              { label: 'Create Fest Event', to: '/admin/events', Icon: Plus },
              { label: 'Add Arcade Game', to: '/admin/games', Icon: Plus },
              { label: 'Review Registrations', to: '/admin/registrations', Icon: Ticket },
              { label: 'Audit Payments Ledger', to: '/admin/payments', Icon: CreditCard },
            ].map(({ label, to, Icon }) => (
              <Link
                key={label}
                to={to}
                className="flex items-center justify-between px-5 py-4 text-sm font-poster font-bold uppercase tracking-[-0.01em] text-swiss-ink hover:bg-swiss-cobalt hover:text-swiss-paper transition-colors group"
              >
                <span>{label}</span>
                <Icon className="w-4 h-4 text-swiss-cobalt group-hover:text-swiss-acid transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Live Registrations Feed */}
      <div className="border border-swiss-ink bg-swiss-paper-light overflow-hidden">
        <div className="px-5 py-3.5 bg-swiss-paper-2 border-b border-swiss-ink flex items-center justify-between">
          <h2 className="font-index text-[11px] font-bold uppercase tracking-[0.16em] text-swiss-ink">
            Recent Registrations
          </h2>
          <Link
            to="/admin/registrations"
            className="inline-flex items-center gap-1 font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-cobalt hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[760px]">
            <thead className="bg-swiss-ink text-swiss-paper font-index uppercase text-[10px] tracking-[0.14em]">
              <tr>
                <th className="px-5 py-3">Reg ID</th>
                <th className="px-5 py-3">Delegate</th>
                <th className="px-5 py-3">Competition</th>
                <th className="px-5 py-3">Fee</th>
                <th className="px-5 py-3">Payment</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-swiss-ink/15">
              {stats.recentRegistrations && stats.recentRegistrations.length > 0 ? (
                stats.recentRegistrations.map((reg) => (
                  <tr key={reg._id} className="hover:bg-swiss-paper-2 transition-colors">
                    <td className="px-5 py-3.5 font-index font-bold text-swiss-cobalt">
                      {reg.registrationId}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-swiss-ink block">
                        {reg.participantName}
                      </span>
                      <span className="font-index text-[10px] text-swiss-subtle">
                        {reg.participantCollege}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-swiss-ink">{reg.itemTitle}</td>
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
                    <td className="px-5 py-3.5 font-index text-[10px] uppercase font-semibold text-swiss-muted">
                      {reg.registrationStatus}
                    </td>
                    <td className="px-5 py-3.5 font-index text-[11px] text-swiss-muted">
                      {new Date(reg.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center text-sm text-swiss-muted">
                    No registrations found.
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

export default AdminDashboardPage;
