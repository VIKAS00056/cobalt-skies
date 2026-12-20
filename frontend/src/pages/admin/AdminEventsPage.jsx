import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, X } from 'lucide-react';
import { eventService } from '../../services/eventService';
import { useNotification } from '../../context/NotificationContext';

export const AdminEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Technical',
    shortDescription: '',
    description: '',
    posterUrl: '',
    fee: 100,
    isTeam: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    date: 'Nov 21, 2026',
    time: '10:00 AM - 04:00 PM',
    venue: 'Campus Tech Block',
    rules: '',
    eligibility: 'Open to all undergraduate and postgraduate college students.',
    prizesFirst: '₹20,000 + Trophy',
    prizesSecond: '₹10,000 + Certificate',
    prizesThird: '₹5,000',
    registrationOpen: true,
    isFeatured: false,
  });

  const [formLoading, setFormLoading] = useState(false);
  const { showToast } = useNotification();

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await eventService.getAll({ search, category: categoryFilter });
      if (res.success) setEvents(res.data);
    } catch (err) {
      showToast('Failed to load events list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [search, categoryFilter]);

  const handleOpenCreate = () => {
    setEditingEvent(null);
    setFormData({
      title: '',
      category: 'Technical',
      shortDescription: '',
      description: '',
      posterUrl:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      fee: 100,
      isTeam: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      date: 'Nov 21, 2026',
      time: '10:00 AM - 04:00 PM',
      venue: 'Auditorium 1',
      rules: '1. Valid ID required\n2. Maintain decorum\n3. Decisions of judges are final',
      eligibility: 'Open to all registered university students.',
      prizesFirst: '₹20,000 + Trophy',
      prizesSecond: '₹10,000 + Certificate',
      prizesThird: '₹5,000',
      registrationOpen: true,
      isFeatured: false,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (evt) => {
    setEditingEvent(evt);
    setFormData({
      title: evt.title,
      category: evt.category,
      shortDescription: evt.shortDescription,
      description: evt.description,
      posterUrl: evt.posterUrl,
      fee: evt.fee,
      isTeam: evt.isTeam,
      minTeamSize: evt.minTeamSize,
      maxTeamSize: evt.maxTeamSize,
      date: evt.date,
      time: evt.time,
      venue: evt.venue,
      rules: Array.isArray(evt.rules) ? evt.rules.join('\n') : '',
      eligibility: evt.eligibility || '',
      prizesFirst: evt.prizes?.first || '',
      prizesSecond: evt.prizes?.second || '',
      prizesThird: evt.prizes?.third || '',
      registrationOpen: evt.registrationOpen,
      isFeatured: evt.isFeatured,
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
      minTeamSize: formData.isTeam ? Number(formData.minTeamSize) : 1,
      maxTeamSize: formData.isTeam ? Number(formData.maxTeamSize) : 1,
      date: formData.date,
      time: formData.time,
      venue: formData.venue,
      rules: formData.rules.split('\n').filter(Boolean),
      eligibility: formData.eligibility,
      prizes: {
        first: formData.prizesFirst,
        second: formData.prizesSecond,
        third: formData.prizesThird,
      },
      registrationOpen: formData.registrationOpen,
      isFeatured: formData.isFeatured,
    };

    try {
      if (editingEvent) {
        await eventService.update(editingEvent._id, payload);
        showToast('Event updated.', 'success');
      } else {
        await eventService.create(payload);
        showToast('New event created.', 'success');
      }
      setIsModalOpen(false);
      fetchEvents();
    } catch (err) {
      showToast(err.message || 'Error saving event', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Permanently delete event "${title}"?`)) {
      try {
        await eventService.delete(id);
        showToast('Event deleted.', 'success');
        fetchEvents();
      } catch (err) {
        showToast('Failed to delete event', 'error');
      }
    }
  };

  const handleToggleRegistration = async (evt) => {
    try {
      await eventService.update(evt._id, { registrationOpen: !evt.registrationOpen });
      showToast(
        `Registration ${!evt.registrationOpen ? 'opened' : 'closed'} for ${evt.title}`,
        'info'
      );
      fetchEvents();
    } catch (err) {
      showToast('Failed to toggle status', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-swiss-ink">
        <div>
          <span className="swiss-kicker text-swiss-cobalt">02 / Programme CRUD</span>
          <h1 className="mt-1.5 font-poster font-black uppercase tracking-[-0.04em] text-3xl sm:text-4xl text-swiss-ink">
            Manage Events
          </h1>
        </div>

        <button onClick={handleOpenCreate} className="btn-cobalt py-3 px-5 self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          <span>New Event</span>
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
            placeholder="Search events by title or venue..."
            className="w-full px-3 py-3 bg-transparent text-xs font-ui text-swiss-ink placeholder:text-swiss-subtle focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="sm:col-span-4 px-4 py-3 bg-transparent font-index text-[11px] font-semibold uppercase tracking-[0.12em] text-swiss-ink focus:outline-none"
        >
          <option value="All">All Categories</option>
          <option value="Technical">Technical</option>
          <option value="Cultural">Cultural</option>
          <option value="Literary">Literary</option>
          <option value="Fine Arts">Fine Arts</option>
          <option value="Management">Management</option>
          <option value="Music & Dance">Music &amp; Dance</option>
          <option value="Workshop">Workshop</option>
        </select>
      </div>

      {/* Events Ledger Table */}
      <div className="border border-swiss-ink bg-swiss-paper-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[780px]">
            <thead className="bg-swiss-ink text-swiss-paper font-index uppercase text-[10px] tracking-[0.14em]">
              <tr>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Fee</th>
                <th className="px-5 py-3.5">Format</th>
                <th className="px-5 py-3.5">Entries</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-swiss-ink/15">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-5 py-10 text-center font-index text-xs uppercase text-swiss-muted">
                    Loading events...
                  </td>
                </tr>
              ) : events.length > 0 ? (
                events.map((evt) => (
                  <tr key={evt._id} className="hover:bg-swiss-paper-2 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={evt.posterUrl}
                          alt={evt.title}
                          className="w-11 h-11 object-cover border border-swiss-ink shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="font-poster font-bold text-sm uppercase tracking-[-0.01em] text-swiss-ink block truncate">
                            {evt.title}
                          </span>
                          <span className="font-index text-[10px] text-swiss-subtle block truncate">
                            {evt.venue}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="px-2 py-0.5 border border-swiss-ink/30 font-index text-[10px] font-semibold uppercase tracking-[0.12em]">
                        {evt.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-index font-bold text-swiss-ink tabular-nums">
                      {evt.fee === 0 ? 'FREE' : `₹${evt.fee}`}
                    </td>
                    <td className="px-5 py-3.5 font-index text-[11px] text-swiss-muted">
                      {evt.isTeam ? `Team (${evt.minTeamSize}–${evt.maxTeamSize})` : 'Solo'}
                    </td>
                    <td className="px-5 py-3.5 font-index font-bold text-swiss-cobalt tabular-nums">
                      {evt.currentRegistrations || 0}
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => handleToggleRegistration(evt)}
                        className={`px-2.5 py-1 font-index text-[10px] font-bold uppercase tracking-[0.12em] border border-swiss-ink transition-colors ${
                          evt.registrationOpen
                            ? 'bg-swiss-acid text-swiss-ink hover:bg-swiss-ink hover:text-swiss-acid'
                            : 'bg-swiss-paper-2 text-swiss-signal hover:bg-swiss-signal hover:text-swiss-paper'
                        }`}
                      >
                        {evt.registrationOpen ? 'Open' : 'Closed'}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(evt)}
                          aria-label={`Edit ${evt.title}`}
                          className="p-2 border border-swiss-ink bg-swiss-paper hover:bg-swiss-cobalt hover:text-swiss-paper hover:border-swiss-cobalt transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(evt._id, evt.title)}
                          aria-label={`Delete ${evt.title}`}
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
                  <td colSpan="7" className="px-5 py-10 text-center text-sm text-swiss-muted">
                    No events found.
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
            className="relative w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col bg-swiss-paper-light border border-swiss-ink shadow-brutal-cobalt-lg overflow-hidden"
          >
            <div className="shrink-0 px-5 sm:px-6 py-3.5 bg-swiss-ink text-swiss-paper flex items-center justify-between gap-3">
              <h3 className="font-index text-[11px] font-bold uppercase tracking-[0.18em] text-swiss-acid">
                {editingEvent ? 'Edit Fest Event' : 'Create New Fest Event'}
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
                    Event Title *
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
                    <option value="Technical">Technical</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Literary">Literary</option>
                    <option value="Fine Arts">Fine Arts</option>
                    <option value="Management">Management</option>
                    <option value="Music & Dance">Music &amp; Dance</option>
                    <option value="Workshop">Workshop</option>
                  </select>
                </div>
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Entry Fee (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.fee}
                    onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Time *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div>
                  <label className="block font-index text-[10px] font-bold uppercase tracking-[0.14em] mb-1">
                    Venue *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="swiss-input py-2.5 text-xs"
                  />
                </div>
                <div className="flex items-center gap-4 pb-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer font-index text-[11px] font-semibold uppercase">
                    <input
                      type="checkbox"
                      checked={formData.isTeam}
                      onChange={(e) => setFormData({ ...formData, isTeam: e.target.checked })}
                      className="w-4 h-4 accent-swiss-cobalt"
                    />
                    <span>Team Event</span>
                  </label>
                  {formData.isTeam && (
                    <div className="inline-flex items-center gap-2">
                      <input
                        type="number"
                        min="2"
                        max="20"
                        value={formData.maxTeamSize}
                        onChange={(e) => setFormData({ ...formData, maxTeamSize: e.target.value })}
                        className="w-16 border border-swiss-ink bg-white px-2 py-1 text-center font-index text-xs"
                      />
                      <span className="font-index text-[10px] uppercase text-swiss-muted">Max</span>
                    </div>
                  )}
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
                    1st Prize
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
                    2nd Prize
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
                <button type="submit" disabled={formLoading} className="btn-cobalt py-2.5 px-6">
                  {formLoading ? 'Saving...' : editingEvent ? 'Update Event' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEventsPage;
