import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, LogOut, ShieldCheck } from 'lucide-react';
import AdminSidebar from '../components/admin/AdminSidebar';
import { useAuth } from '../context/AuthContext';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-swiss-paper text-swiss-ink selection:bg-swiss-cobalt selection:text-swiss-paper">
      <AdminSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Swiss Top Control Header */}
        <header className="h-16 bg-swiss-paper-light border-b border-swiss-ink px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden w-10 h-10 border border-swiss-ink flex items-center justify-center text-swiss-ink hover:bg-swiss-ink hover:text-swiss-paper transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-swiss-ink text-swiss-acid font-index text-[10px] font-bold uppercase tracking-[0.16em] truncate">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Admin Console</span>
              <span className="sm:hidden">Admin</span>
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block leading-tight">
              <span className="font-poster font-bold text-xs uppercase text-swiss-ink block">
                {user?.name}
              </span>
              <span className="font-index text-[9px] uppercase tracking-[0.14em] text-swiss-subtle block">
                Lead Administrator
              </span>
            </div>
            <button
              onClick={logout}
              title="Sign Out"
              aria-label="Sign Out"
              className="inline-flex items-center gap-2 px-3 py-2 border border-swiss-ink bg-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] text-swiss-ink hover:bg-swiss-signal hover:text-swiss-paper hover:border-swiss-signal transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
