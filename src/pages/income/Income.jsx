import { useState, useEffect, useCallback } from 'react';
import incomeService from '../../api/incomeService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatCurrency, formatDate } from '../../utils/formatters.js';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';
import {
  Trash2,
  Edit2,
  ArrowDownLeft,
  Calendar,
  X,
  AlertCircle,
  ArrowLeft,
  Repeat,
} from 'lucide-react';

export const Income = () => {
  const { user } = useAuth();
  const currency = user?.currency || 'USD';

  // Data states
  const [incomes, setIncomes] = useState([]);
  const [pagination, setPagination] = useState({ totalCount: 0, totalPages: 1, currentPage: 1 });
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form fields
  const [source, setSource] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringPeriod, setRecurringPeriod] = useState('monthly');

  const loadIncomes = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await incomeService.getAll({
        page,
        limit: 10,
        sortBy: 'date',
        order: 'desc',
      });
      setIncomes(data.incomes || []);
      setPagination(data.pagination || { totalCount: (data.incomes || []).length, totalPages: 1, currentPage: 1 });
    } catch (err) {
      console.error('Failed to load incomes:', err);
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadIncomes();
  }, [loadIncomes]);

  const openCreateModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setSource('');
    setAmount('');
    setDate(new Date().toISOString().slice(0, 10));
    setNotes('');
    setIsRecurring(false);
    setRecurringPeriod('monthly');
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (inc) => {
    setIsEditing(true);
    setEditingId(inc._id);
    setSource(inc.source || '');
    setAmount(inc.amount || '');
    setDate(inc.date ? new Date(inc.date).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10));
    setNotes(inc.notes || '');
    setIsRecurring(inc.isRecurring || false);
    setRecurringPeriod(inc.recurringPeriod || 'monthly');
    setFormError('');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!source.trim() || !amount) {
      setFormError('Source and amount are required.');
      return;
    }

    const payload = {
      source: source.trim(),
      amount: Number(amount),
      date,
      notes: notes.trim(),
      isRecurring,
      recurringPeriod: isRecurring ? recurringPeriod : undefined,
    };

    setIsSubmitting(true);
    try {
      if (isEditing) {
        await incomeService.update(editingId, payload);
      } else {
        await incomeService.create(payload);
      }
      setIsModalOpen(false);
      await loadIncomes();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save income record.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, sourceText) => {
    if (!window.confirm(`Delete income record "${sourceText}"?`)) return;
    try {
      await incomeService.delete(id);
      setIncomes((prev) => prev.filter((i) => i._id !== id));
      loadIncomes();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete income.');
    }
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '0.25rem' }}>
            Income Streams
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Record salaries, freelance payouts, dividends, and other earnings.
          </p>
        </div>
        <InteractiveHoverButton text="Add Income" tone="income" onClick={openCreateModal} />
      </div>

      {/* Income Table */}
      <div className="table-wrapper">
        <table className="table-modern">
          <thead>
            <tr>
              <th>Date</th>
              <th>Income Source</th>
              <th>Type</th>
              <th>Amount</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              [1, 2, 3, 4, 5].map((i) => (
                <tr key={i}>
                  <td colSpan={5}>
                    <div className="skeleton" style={{ height: '32px' }} />
                  </td>
                </tr>
              ))
            ) : incomes.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '1rem', marginBottom: '0.75rem' }}>
                    No income records logged yet.
                  </div>
                  <InteractiveHoverButton text="Record First Income" tone="income" size="sm" onClick={openCreateModal} />
                </td>
              </tr>
            ) : (
              incomes.map((item) => (
                <tr key={item._id}>
                  <td>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      {formatDate(item.date)}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.source}</div>
                    {item.notes && (
                      <div style={{ fontSize: '0.775rem', color: 'var(--text-tertiary)' }}>{item.notes}</div>
                    )}
                  </td>
                  <td>
                    {item.isRecurring ? (
                      <span className="badge badge-info" style={{ textTransform: 'capitalize' }}>
                        <Repeat size={12} /> {item.recurringPeriod || 'Recurring'}
                      </span>
                    ) : (
                      <span className="badge badge-neutral">One-time</span>
                    )}
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--income-text)', fontSize: '1.05rem' }}>
                      +{formatCurrency(item.amount, currency)}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                      <button
                        onClick={() => openEditModal(item)}
                        className="btn btn-ghost btn-sm btn-icon"
                        title="Edit Income"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id, item.source)}
                        className="btn btn-ghost btn-sm btn-icon"
                        style={{ color: 'var(--expense)' }}
                        title="Delete Income"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
            Showing page <strong>{pagination.currentPage}</strong> of <strong>{pagination.totalPages}</strong> ({pagination.totalCount} total)
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <InteractiveHoverButton
              text="Prev"
              icon={ArrowLeft}
              tone="neutral"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
            />
            <InteractiveHoverButton
              text="Next"
              tone="neutral"
              size="sm"
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              disabled={page >= pagination.totalPages}
            />
          </div>
        </div>
      )}

      {/* Add / Edit Income Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>
                {isEditing ? 'Edit Income' : 'Record New Income'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {formError && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--expense-subtle)',
                      color: 'var(--expense-text)',
                      fontSize: '0.85rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Source */}
                <div className="form-group">
                  <label className="form-label">Income Source *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Monthly Salary, Freelance project, Stock Dividend"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    required
                  />
                </div>

                {/* Amount & Date in 2 columns */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                  <div className="form-group">
                    <label className="form-label">Amount ({currency}) *</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-input"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input
                      type="date"
                      className="form-input"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="form-group">
                  <label className="form-label">Notes (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Client name, bonus details, remarks..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {/* Recurring Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <input
                    type="checkbox"
                    id="recurringIncomeCheckbox"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <label htmlFor="recurringIncomeCheckbox" style={{ fontSize: '0.9rem', cursor: 'pointer', color: 'var(--text-primary)' }}>
                    Recurring Income
                  </label>
                  {isRecurring && (
                    <select
                      className="form-select"
                      value={recurringPeriod}
                      onChange={(e) => setRecurringPeriod(e.target.value)}
                      style={{ width: 'auto', padding: '0.35rem 0.65rem', marginLeft: 'auto' }}
                    >
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <InteractiveHoverButton
                  type="button"
                  tone="neutral"
                  text="Cancel"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting}
                />
                <InteractiveHoverButton
                  type="submit"
                  tone="income"
                  text={isSubmitting ? 'Saving...' : isEditing ? 'Update Income' : 'Add Income'}
                  disabled={isSubmitting}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Income;
