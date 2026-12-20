import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, X } from 'lucide-react';
import { gameService } from '../../services/gameService';
import { useNotification } from '../../context/NotificationContext';

export const AdminGamesPage = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Esports (PC)',
    shortDescription: '',
    description: '',
    posterUrl: '',
    fee: 150,
    isTeam: true,
    playersPerTeam: 5,
    maxSlots: 32,
    date: 'Nov 20 - 21, 2026',
    time: '11:00 AM - 08:00 PM',
    venue: 'Esports Arena Hall',
    platform: 'PC / Dedicated LAN',
    format: 'Double Elimination Tournament Bracket',
    rules: '',
    prizesFirst: '₹25,000 + Trophy',
    prizesSecond: '₹12,000',
    prizesThird: '₹6,000',
    registrationOpen: true,
    isFeatured: true,
  });

  const [formLoading, setFormLoading] = useState(false);
  const { showToast } = useNotification();

  const fetchGames = async () => {
    setLoading(true);
    try {
      const res = await gameService.getAll({ search, category: categoryFilter });
      if (res.success) setGames(res.data);
    } catch (err) {
      showToast('Failed to load games list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, [search, categoryFilter]);

  const handleOpenCreate = () => {
    setEditingGame(null);
    setFormData({
      title: '',
      category: 'Esports (PC)',
      shortDescription: '',
      description: '',
      posterUrl:
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
      fee: 150,
      isTeam: true,
      playersPerTeam: 5,
      maxSlots: 32,
      date: 'Nov 20 - 21, 2026',
      time: '11:00 AM - 08:00 PM',
      venue: 'Esports Arena Hall',
      platform: 'PC / Dedicated LAN',
      format: 'Double Elimination Tournament Bracket',
      rules:
        '1. Strict anti-cheat monitoring\n2. Must report 15 mins prior to match\n3. Tournament marshal decisions are final',
      prizesFirst: '₹25,000 + Trophy',
      prizesSecond: '₹12,000',
      prizesThird: '₹6,000',
      registrationOpen: true,
      isFeatured: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (gm) => {
    setEditingGame(gm);
    setFormData({
      title: gm.title,
      category: gm.category,
      shortDescription: gm.shortDescription,
      description: gm.description,
      posterUrl: gm.posterUrl,
      fee: gm.fee,
      isTeam: gm.isTeam,
      playersPerTeam: gm.playersPerTeam,
      maxSlots: gm.maxSlots,
      date: gm.date,
      time: gm.time,
      venue: gm.venue,
      platform: gm.platform,
      format: gm.format,
      rules: Array.isArray(gm.rules) ? gm.rules.join('\n') : '',
      prizesFirst: gm.prizes?.first || '',
      prizesSecond: gm.prizes?.second || '',
      prizesThird: gm.prizes?.third || '',
      registrationOpen: gm.registrationOpen,
      isFeatured: gm.isFeatured,
    });
    setIsModalOpen(true);
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    const payload = {
      title: formData.title,
      category: formData.category,
      shortDescription: formData.shortDescription,
      description: formData.description,
      posterUrl: formData.posterUrl,
      fee: Number(formData.fee),
      isTeam: formData.isTeam,
      playersPerTeam: Number(formData.playersPerTeam),
      maxSlots: Number(formData.maxSlots),
      date: formData.date,
      time: formData.time,
      venue: formData.venue,
      platform: formData.platform,
      format: formData.format,
      rules: formData.rules.split('\n').filter(Boolean),
      prizes: {
        first: formData.prizesFirst,
        second: formData.prizesSecond,
        third: formData.prizesThird,
      },
      registrationOpen: formData.registrationOpen,
      isFeatured: formData.isFeatured,
    };

    try {
      if (editingGame) {
        await gameService.update(editingGame._id, payload);
        showToast('Tournament updated.', 'success');
      } else {
        await gameService.create(payload);
        showToast('New tournament added.', 'success');
      }
      setIsModalOpen(false);
      fetchGames();
    } catch (err) {
      showToast(err.message || 'Error saving tournament', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Permanently delete tournament "${title}"?`)) {
      try {
        await gameService.delete(id);
        showToast('Tournament deleted.', 'success');
        fetchGames();
      } catch (err) {
        showToast('Failed to delete tournament', 'error');
      }
    }
  };

  const handleToggleRegistration = async (gm) => {
    try {
      await gameService.update(gm._id, { registrationOpen: !gm.registrationOpen });
      showToast(
        `Slot registration ${!gm.registrationOpen ? 'opened' : 'closed'} for ${gm.title}`,
        'info'
      );
      fetchGames();
    } catch (err) {
      showToast('Failed to toggle status', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-swiss-ink">
        <div>
          <span className="swiss-kicker text-swiss-cobalt">03 / Arcade &amp; LAN CRUD</span>
          <h1 className="mt-1.5 font-poster font-black uppercase tracking-[-0.04em] text-3xl sm:text-4xl text-swiss-ink">
            Manage Tournaments
          </h1>
        </div>

        <button onClick={handleOpenCreate} className="btn-ink py-3 px-5 self-start sm:self-auto">
          <Plus className="w-4 h-4 text-swiss-acid" />
          <span>New Game</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 border border-swiss-ink bg-swiss-paper-light divide-y sm:divide-y-0 sm:divide-x divide-swiss-ink">
        <div className="sm:col-span-8 flex items-center">
          <Search className="w-4 h-4 text-swiss-cobalt ml-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tournaments, platforms, or venues..."
            className="w-full px-3 py-3 bg-transparent text-xs font-ui text-swiss-ink placeholder:text-swiss-subtle focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="sm:col-span-4 px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.12em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Categories</option>
          <option value="Esports (PC)">Esports (PC)</option>
          <option value="Mobile Gaming">Mobile Gaming</option>
          <option value="Console Battle">Console Battle</option>
          <option value="Arcade & Carnival">Arcade &amp; Carnival</option>
          <option value="Board & Strategy">Board &amp; Strategy</option>
        </select>
      </div>

      {/* Games Table */}
      <div className="border border-swiss-ink bg-swiss-paper-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[840px]">
            <thead className="bg-swiss-ink text-swiss-acid font-index uppercase text-[10px] tracking-[0.14em]">
              <tr>
                <th className="px-5 py-3.5">Tournament</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Platform</th>
                <th className="px-5 py-3.5">Fee</th>
                <th className="px-5 py-3.5">Roster</th>
                <th className="px-5 py-3.5">Slots</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-swiss-ink/15">
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-5 py-10 text-center font-index text-xs uppercase text-swiss-muted">
                    Loading tournaments...
                  </td>
                </tr>
              ) : games.length > 0 ? (
                games.map((gm) => (
                  <tr key={gm._id} className="hover:bg-swiss-paper-2 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={gm.posterUrl}
                          alt={gm.title}
                          className="w-11 h-11 object-cover border border-swiss-ink shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="font-poster font-bold text-sm uppercase tracking-[-0.01em] text-swiss-ink block truncate">
                            {gm.title}
                          </span>
                          <span className="font-index text-[10px] text-swiss-subtle block truncate">
                            {gm.venue}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="px-2 py-0.5 bg-swiss-ink text-swiss-acid font-index text-[10px] font-bold uppercase tracking-[0.1em]">
                        {gm.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-index text-[11px] text-swiss-muted truncate max-w-[150px]">
                      {gm.platform}
                    </td>
                    <td className="px-5 py-3.5 font-index font-bold text-swiss-ink tabular-nums">
                      ₹{gm.fee}
                    </td>
                    <td className="px-5 py-3.5 font-index text-[11px] text-swiss-muted">
                      {gm.isTeam ? `${gm.playersPerTeam} Players` : 'Solo'}
                    </td>
                    <td className="px-5 py-3.5 font-index font-bold text-swiss-cobalt tabular-nums">
                      {gm.currentSlotsFilled || 0} / {gm.maxSlots}
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => handleToggleRegistration(gm)}
                        className={`px-2.5 py-1 font-index text-[10px] font-bold uppercase tracking-[0.12em] border border-swiss-ink transition-colors ${
                          gm.registrationOpen
                            ? 'bg-swiss-acid text-swiss-ink hover:bg-swiss-ink hover:text-swiss-acid'
                            : 'bg-swiss-paper-2 text-swiss-signal hover:bg-swiss-signal hover:text-swiss-paper'
                        }`}
                      >
                        {gm.registrationOpen ? 'Open' : 'Full'}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(gm)}
                          aria-label={`Edit ${gm.title}`}
                          className="p-2 border border-swiss-ink bg-swiss-paper hover:bg-swiss-cobalt hover:text-swiss-paper hover:border-swiss-cobalt transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(gm._id, gm.title)}
                          aria-label={`Delete ${gm.title}`}
                          className="p-2 border border-swiss-ink bg-swiss-paper text-swiss-signal hover:bg-swiss-signal hover:text-swiss-paper hover:border-swiss-signal transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-5 py-10 text-center text-sm text-swiss-muted">
                    No tournaments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-[70] bg-swiss-ink/80 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col bg-swiss-paper-light border border-swiss-ink shadow-brutal-acid overflow-hidden"
          >
            <div className="shrink-0 px-5 sm:px-6 py-3.5 bg-swiss-ink text-swiss-paper flex items-center justify-between gap-3">
              <h3 className="font-index text-[11px] font-bold uppercase tracking-[0.18em] text-swiss-acid">
                {editingGame ? 'Edit Tournament' : 'Add Tournament Arena'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-swiss-paper/35 text-swiss-paper font-index text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-swiss-signal hover:border-swiss-signal transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            <form
              onSubmit={handleSubmitForm}
              className="p-6 space-y-4 text-xs flex-1 overflow-y-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Game Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  >
                    <option value="Esports (PC)">Esports (PC)</option>
                    <option value="Mobile Gaming">Mobile Gaming</option>
                    <option value="Console Battle">Console Battle</option>
                    <option value="Arcade & Carnival">Arcade &amp; Carnival</option>
                    <option value="Board & Strategy">Board &amp; Strategy</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Platform Specs *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PC / LAN 240Hz"
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Poster Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.posterUrl}
                    onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                  Tournament Format *
                </label>
                <input
                  type="text"
                  required
                  value={formData.format}
                  onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                  className="swiss-input py-2.5 text-xs"
                />
              </div>

              <div>
                <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="swiss-input py-2.5 text-xs"
                />
              </div>

              <div>
                <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                  Detailed Description *
                </label>
                <textarea
                  rows="3"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="swiss-input py-2.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Fee (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.fee}
                    onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                    className="swiss-input py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Roster *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    required
                    value={formData.playersPerTeam}
                    onChange={(e) => setFormData({ ...formData, playersPerTeam: e.target.value })}
                    className="swiss-input py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Max Slots *
                  </label>
                  <input
                    type="number"
                    min="2"
                    required
                    value={formData.maxSlots}
                    onChange={(e) => setFormData({ ...formData, maxSlots: e.target.value })}
                    className="swiss-input py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Venue *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="swiss-input py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                  Rules (One per line)
                </label>
                <textarea
                  rows="3"
                  value={formData.rules}
                  onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
                  className="swiss-input py-2.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase text-swiss-subtle mb-1">
                    Champion Prize
                  </label>
                  <input
                    type="text"
                    value={formData.prizesFirst}
                    onChange={(e) => setFormData({ ...formData, prizesFirst: e.target.value })}
                    className="swiss-input py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase text-swiss-subtle mb-1">
                    Runner Up
                  </label>
                  <input
                    type="text"
                    value={formData.prizesSecond}
                    onChange={(e) => setFormData({ ...formData, prizesSecond: e.target.value })}
                    className="swiss-input py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-semibold uppercase text-swiss-subtle mb-1">
                    3rd Prize
                  </label>
                  <input
                    type="text"
                    value={formData.prizesThird}
                    onChange={(e) => setFormData({ ...formData, prizesThird: e.target.value })}
                    className="swiss-input py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer font-index text-[11px] font-semibold uppercase">
                  <input
                    type="checkbox"
                    checked={formData.isTeam}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        isTeam: e.target.checked,
                        playersPerTeam: e.target.checked ? Math.max(2, Number(formData.playersPerTeam)) : 1,
                      })
                    }
                    className="w-4 h-4 accent-swiss-cobalt"
                  />
                  <span>Team / Squad Bracket</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer font-index text-[11px] font-semibold uppercase">
                  <input
                    type="checkbox"
                    checked={formData.registrationOpen}
                    onChange={(e) =>
                      setFormData({ ...formData, registrationOpen: e.target.checked })
                    }
                    className="w-4 h-4 accent-swiss-cobalt"
                  />
                  <span>Registration Open</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer font-index text-[11px] font-semibold uppercase text-swiss-cobalt">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4 h-4 accent-swiss-cobalt"
                  />
                  <span>Featured on Home</span>
                </label>
              </div>

              <div className="pt-4 border-t border-swiss-ink/20 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-paper-outline py-2.5 px-5"
                >
                  Cancel
                </button>
                <button type="submit" disabled={formLoading} className="btn-ink py-2.5 px-6">
                  {formLoading ? 'Saving...' : editingGame ? 'Update Game' : 'Publish Game'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGamesPage;
