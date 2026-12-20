import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useNotification } from '../../context/NotificationContext';

export const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const { showToast } = useNotification();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers({ search, role: roleFilter });
      if (res.success) setUsers(res.data);
    } catch (err) {
      showToast('Failed to load user list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchUsers, 220);
    return () => clearTimeout(timer);
  }, [search, roleFilter]);

  const handleToggleBlock = async (user) => {
    if (user.role === 'admin') {
      showToast('Cannot suspend administrator accounts', 'warning');
      return;
    }

    const action = user.isBlocked ? 'reactivate' : 'suspend';
    if (window.confirm(`Are you sure you want to ${action} account for ${user.name}?`)) {
      try {
        await adminService.toggleBlockUser(user._id);
        showToast(
          `User account ${user.isBlocked ? 'reactivated' : 'suspended'}.`,
          'info'
        );
        fetchUsers();
      } catch (err) {
        showToast(err.message || 'Operation failed', 'error');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-swiss-ink">
        <div>
          <span className="swiss-kicker text-swiss-cobalt">06 / Directory</span>
          <h1 className="mt-1.5 font-poster font-black uppercase tracking-[-0.04em] text-3xl sm:text-4xl text-swiss-ink">
            User Accounts
          </h1>
        </div>

        <div className="px-4 py-2 border border-swiss-ink bg-swiss-paper-light font-index text-[11px] uppercase tracking-[0.14em] self-start sm:self-auto">
          Total: <span className="font-bold text-swiss-cobalt tabular-nums">{users.length}</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 border border-swiss-ink bg-swiss-paper-light divide-y sm:divide-y-0 sm:divide-x divide-swiss-ink">
        <div className="sm:col-span-8 flex items-center">
          <Search className="w-4 h-4 text-swiss-cobalt ml-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone, or college..."
            className="w-full px-3 py-3 bg-transparent text-xs font-ui text-swiss-ink placeholder:text-swiss-subtle focus:outline-none"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="sm:col-span-4 px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.12em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Roles</option>
          <option value="user">Delegates</option>
          <option value="admin">Administrators</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="border border-swiss-ink bg-swiss-paper-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[820px]">
            <thead className="bg-swiss-ink text-swiss-paper font-index uppercase text-[10px] tracking-[0.14em]">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">College &amp; USN</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Joined</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-swiss-ink/15">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center font-index text-xs uppercase text-swiss-muted">
                    Loading accounts...
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map((u) => (
                  <tr key={u._id} className="hover:bg-swiss-paper-2 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-swiss-cobalt text-swiss-paper border border-swiss-ink flex items-center justify-center font-poster font-black text-sm uppercase shrink-0">
                          {u.name?.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <span className="font-semibold text-swiss-ink block truncate">
                            {u.name}
                          </span>
                          <span className="font-index text-[10px] text-swiss-subtle block truncate">
                            {u.email}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-index text-[11px] text-swiss-muted">
                      {u.phone}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-swiss-ink block truncate max-w-[200px]">
                        {u.college}
                      </span>
                      {u.usn && (
                        <span className="font-index text-[10px] text-swiss-subtle uppercase">
                          {u.usn}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 font-index text-[10px] font-bold uppercase tracking-[0.12em] ${
                          u.role === 'admin'
                            ? 'bg-swiss-ink text-swiss-acid'
                            : 'border border-swiss-ink/30 text-swiss-ink'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 font-index text-[10px] font-bold uppercase tracking-[0.12em] ${
                          u.isBlocked
                            ? 'bg-swiss-signal text-swiss-paper'
                            : 'bg-swiss-acid text-swiss-ink'
                        }`}
                      >
                        {u.isBlocked ? 'Suspended' : 'Active'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-index text-[10px] text-swiss-muted">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => handleToggleBlock(u)}
                          className={`px-3 py-1.5 border border-swiss-ink font-index text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                            u.isBlocked
                              ? 'bg-swiss-acid text-swiss-ink hover:bg-swiss-ink hover:text-swiss-acid'
                              : 'bg-swiss-paper text-swiss-signal hover:bg-swiss-signal hover:text-swiss-paper'
                          }`}
                        >
                          {u.isBlocked ? 'Reactivate' : 'Suspend'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center text-sm text-swiss-muted">
                    No users found matching query.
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

export default AdminUsersPage;
