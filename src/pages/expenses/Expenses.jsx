import { useState, useEffect, useCallback } from 'react';
import expenseService from '../../api/expenseService.js';
import categoryService from '../../api/categoryService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatCurrency, formatDate } from '../../utils/formatters.js';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';
import {
  Search,
  Filter,
  Trash2,
  Edit2,
  Calendar,
  CreditCard,
  X,
  AlertCircle,
  ArrowLeft,
  Tag,
} from 'lucide-react';

export const Expenses = () => {
  const { user } = useAuth();
  const currency = user?.currency || 'USD';

  // Data states
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ totalCount: 0, totalPages: 1, currentPage: 1 });
  const [isLoading, setIsLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [page, setPage] = useState(1);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form inputs
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [method, setMethod] = useState('card');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringPeriod, setRecurringPeriod] = useState('monthly');

  // Load Categories once
  useEffect(() => {
    categoryService.getAll().then((data) => {
      setCategories(data);
      if (data.length > 0 && !categoryId) {
        setCategoryId(data[0]._id);
      }
    });
  }, []);

  // Fetch expenses with filters
  const loadExpenses = useCallback(async () => {
    try {
      setIsLoading(true);
      const params = {
        page,
        limit: 10,
        sortBy: 'date',
        order: 'desc',
      };
      if (selectedCategory) params.category = selectedCategory;
      if (paymentMethod) params.paymentMethod = paymentMethod;

      const data = await expenseService.getAll(params);
      let list = data.expenses || [];
      if (search.trim()) {
        const query = search.toLowerCase();
        list = list.filter(
          (e) =>
            e.title?.toLowerCase().includes(query) ||
            e.notes?.toLowerCase().includes(query)
        );
      }
      setExpenses(list);
      setPagination(data.pagination || { totalCount: list.length, totalPages: 1, currentPage: 1 });
    } catch (err) {
      console.error('Failed to load expenses:', err);
    } finally {
      setIsLoading(false);
    }
  }, [page, selectedCategory, paymentMethod, search]);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  // Handle Export CSV
  const handleExportCSV = async () => {
    try {
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (paymentMethod) params.paymentMethod = paymentMethod;
      await expenseService.exportCSV(params);
    } catch (err) {
      alert('Failed to export expenses to CSV.');
    }
  };

  // Open Create Modal
  const openCreateModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setTitle('');
    setAmount('');
    setDate(new Date().toISOString().slice(0, 10));
    setMethod('card');
    setNotes('');
    setTags('');
    setIsRecurring(false);
    setRecurringPeriod('monthly');
    setFormError('');
    if (categories.length > 0) setCategoryId(categories[0]._id);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (exp) => {
    setIsEditing(true);
    setEditingId(exp._id);
    setTitle(exp.title || '');
    setAmount(exp.amount || '');
    // Match by name: the expense may point to another copy of a default category
    setCategoryId(categories.find((c) => c.name === exp.category?.name)?._id || exp.category?._id || '');
    setDate(exp.date ? new Date(exp.date).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10));
    setMethod(exp.paymentMethod || 'card');
    setNotes(exp.notes || '');
    setTags(Array.isArray(exp.tags) ? exp.tags.join(', ') : exp.tags || '');
    setIsRecurring(exp.isRecurring || false);
    setRecurringPeriod(exp.recurringPeriod || 'monthly');
    setFormError('');
    setIsModalOpen(true);
  };

  // Submit Form (Create / Edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!title.trim() || !amount || !categoryId) {
      setFormError('Title, amount, and category are required.');
      return;
    }

    const payload = {
      title: title.trim(),
      amount: Number(amount),
      category: categoryId,
      date,
      paymentMethod: method,
      notes: notes.trim(),
      tags: tags
        ? tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      isRecurring,
      recurringPeriod: isRecurring ? recurringPeriod : undefined,
    };

    setIsSubmitting(true);
    try {
      if (isEditing) {
        await expenseService.update(editingId, payload);
      } else {
        await expenseService.create(payload);
      }
      setIsModalOpen(false);
      await loadExpenses();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save expense.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Expense
  const handleDelete = async (id, titleText) => {
    if (!window.confirm(`Delete expense "${titleText}"?`)) return;
    try {
      await expenseService.delete(id);
      setExpenses((prev) => prev.filter((item) => item._id !== id));
      loadExpenses();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete expense.');
    }
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '0.25rem' }}>
            Expenses
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Track, filter, and analyze all your spending transactions.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <InteractiveHoverButton text="Export CSV" tone="neutral" onClick={handleExportCSV} />
          <InteractiveHoverButton text="Add Expense" tone="expense" onClick={openCreateModal} />
        </div>
      </div>

      {/* Filter Toolbar */}
      <div
        className="card-glass"
        style={{
          padding: '1.15rem 1.5rem',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', flex: 1, minWidth: '280px' }}>
          {/* Search Box */}
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Search expenses by title or note..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '2.4rem' }}
            />
            <Search
              size={17}
              style={{
                position: 'absolute',
                left: '0.85rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)',
              }}
            />
          </div>

          {/* Category Dropdown */}
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setPage(1);
            }}
            style={{ width: 'auto', minWidth: '160px' }}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.icon} {c.name}
              </option>
            ))}
          </select>

          {/* Payment Method Dropdown */}
          <select
            className="form-select"
            value={paymentMethod}
            onChange={(e) => {
              setPaymentMethod(e.target.value);
              setPage(1);
            }}
            style={{ width: 'auto', minWidth: '150px' }}
          >
            <option value="">All Methods</option>
            <option value="card">Card</option>
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Clear Filters */}
        {(selectedCategory || paymentMethod || search) && (
          <InteractiveHoverButton
            text="Clear filters"
            tone="neutral"
            size="sm"
            onClick={() => {
              setSelectedCategory('');
              setPaymentMethod('');
              setSearch('');
              setPage(1);
            }}
          />
        )}
      </div>

      {/* Expense Table */}
      <div className="table-wrapper">
        <table className="table-modern">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Title</th>
              <th>Payment Method</th>
              <th>Amount</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              [1, 2, 3, 4, 5].map((i) => (
                <tr key={i}>
                  <td colSpan={6}>
                    <div className="skeleton" style={{ height: '32px' }} />
                  </td>
                </tr>
              ))
            ) : expenses.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '1rem', marginBottom: '0.75rem' }}>
                    No expenses found matching the selected criteria.
                  </div>
                  <InteractiveHoverButton text="Record First Expense" tone="expense" size="sm" onClick={openCreateModal} />
                </td>
              </tr>
            ) : (
              expenses.map((item) => {
                const cat = item.category || {};
                return (
                  <tr key={item._id}>
                    <td>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        {formatDate(item.date)}
                      </span>
                    </td>
                    <td>
                      <span
                        className="badge"
                        style={{
                          backgroundColor: cat.color ? `${cat.color}20` : 'var(--bg-surface-elevated)',
                          color: cat.color || 'var(--text-primary)',
                          border: `1px solid ${cat.color || 'var(--border-subtle)'}50`,
                        }}
                      >
                        {cat.icon || '🏷️'} {cat.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.title}</div>
                      {item.notes && (
                        <div style={{ fontSize: '0.775rem', color: 'var(--text-tertiary)' }}>{item.notes}</div>
                      )}
                    </td>
                    <td>
                      <span className="badge badge-neutral" style={{ textTransform: 'capitalize' }}>
                        {item.paymentMethod || 'card'}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--expense-text)', fontSize: '1rem' }}>
                        -{formatCurrency(item.amount, currency)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                        <button
                          onClick={() => openEditModal(item)}
                          className="btn btn-ghost btn-sm btn-icon"
                          title="Edit Expense"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id, item.title)}
                          className="btn btn-ghost btn-sm btn-icon"
                          style={{ color: 'var(--expense)' }}
                          title="Delete Expense"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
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

      {/* Create / Edit Expense Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>
                {isEditing ? 'Edit Expense' : 'Record New Expense'}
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

                {/* Title */}
                <div className="form-group">
                  <label className="form-label">Expense Title *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Grocery shopping, Uber ride, Internet bill"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                {/* Amount & Category in 2 columns */}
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
                    <label className="form-label">Category *</label>
                    <select
                      className="form-select"
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      required
                    >
                      {categories.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.icon} {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Payment Method */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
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

                  <div className="form-group">
                    <label className="form-label">Payment Method</label>
                    <select
                      className="form-select"
                      value={method}
                      onChange={(e) => setMethod(e.target.value)}
                    >
                      <option value="card">Card</option>
                      <option value="cash">Cash</option>
                      <option value="upi">UPI</option>
                      <option value="bank_transfer">Bank Transfer</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div className="form-group">
                  <label className="form-label">Notes (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Extra details, receipt reference, location..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {/* Tags */}
                <div className="form-group">
                  <label className="form-label">Tags (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="food, dinner, personal (comma separated)"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                  />
                </div>

                {/* Recurring Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <input
                    type="checkbox"
                    id="recurringCheckbox"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <label htmlFor="recurringCheckbox" style={{ fontSize: '0.9rem', cursor: 'pointer', color: 'var(--text-primary)' }}>
                    Recurring Expense
                  </label>
                  {isRecurring && (
                    <select
                      className="form-select"
                      value={recurringPeriod}
                      onChange={(e) => setRecurringPeriod(e.target.value)}
                      style={{ width: 'auto', padding: '0.35rem 0.65rem', marginLeft: 'auto' }}
                    >
                      <option value="daily">Daily</option>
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
                  tone="expense"
                  text={isSubmitting ? 'Saving...' : isEditing ? 'Update Expense' : 'Add Expense'}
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

export default Expenses;
