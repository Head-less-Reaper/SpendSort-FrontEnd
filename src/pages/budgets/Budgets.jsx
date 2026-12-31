import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import budgetService from '../../api/budgetService.js';
import categoryService from '../../api/categoryService.js';
import { formatCurrency } from '../../utils/formatters.js';
import dayjs from 'dayjs';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';
import {
  Target,
  Trash2,
  Edit3,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  X,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const Budgets = () => {
  const { user } = useAuth();
  const currency = user?.currency || 'USD';

  // Date selection state (defaults to current month & year)
  const [selectedDate, setSelectedDate] = useState(() => dayjs());
  const month = selectedDate.month() + 1;
  const year = selectedDate.year();

  // Budgets & Categories state
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(''); // '' means Overall Budget
  const [limitAmount, setLimitAmount] = useState('');
  const [alertThreshold, setAlertThreshold] = useState(80);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [budgetsData, categoriesData] = await Promise.all([
        budgetService.getAll({ month, year }),
        categoryService.getAll(),
      ]);
      setBudgets(budgetsData);
      setCategories(categoriesData);
    } catch (err) {
      console.error('Failed to load budgets data:', err);
    } finally {
      setIsLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Navigate months
  const handlePrevMonth = () => setSelectedDate((prev) => prev.subtract(1, 'month'));
  const handleNextMonth = () => setSelectedDate((prev) => prev.add(1, 'month'));
  const handleCurrentMonth = () => setSelectedDate(dayjs());

  // Segregate Overall vs Category budgets
  const overallBudget = budgets.find((b) => !b.category);
  const categoryBudgets = budgets.filter((b) => b.category);

  // Modal Handlers
  const handleOpenCreateModal = () => {
    setEditingBudget(null);
    setSelectedCategory('');
    setLimitAmount('');
    setAlertThreshold(80);
    setFormError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (budget) => {
    setEditingBudget(budget);
    // Match by name: the budget may point to another copy of a default category
    setSelectedCategory(categories.find((c) => c.name === budget.category?.name)?._id || budget.category?._id || '');
    setLimitAmount(budget.limit);
    setAlertThreshold(budget.alertThreshold || 80);
    setFormError('');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const limitNum = parseFloat(limitAmount);
    if (isNaN(limitNum) || limitNum <= 0) {
      setFormError('Please enter a valid budget limit amount greater than 0.');
      return;
    }

    const thresholdNum = parseInt(alertThreshold, 10);
    if (isNaN(thresholdNum) || thresholdNum < 1 || thresholdNum > 100) {
      setFormError('Alert threshold must be between 1% and 100%.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    try {
      if (editingBudget) {
        await budgetService.update(editingBudget._id, {
          limit: limitNum,
          alertThreshold: thresholdNum,
        });
      } else {
        await budgetService.create({
          category: selectedCategory || null,
          limit: limitNum,
          month,
          year,
          alertThreshold: thresholdNum,
        });
      }

      setIsModalOpen(false);
      await loadData();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save budget.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete the budget for ${title}?`)) return;
    try {
      await budgetService.delete(id);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete budget.');
    }
  };

  const renderStatusBadge = (usage) => {
    if (!usage) return null;
    if (usage.alert === 'exceeded') {
      return (
        <span className="badge badge-expense" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          <AlertCircle size={13} /> Exceeded ({usage.usagePercentage}%)
        </span>
      );
    }
    if (usage.alert === 'near_limit') {
      return (
        <span className="badge badge-warning" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          <AlertTriangle size={13} /> Near Limit ({usage.usagePercentage}%)
        </span>
      );
    }
    return (
      <span className="badge badge-income" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
        <CheckCircle2 size={13} /> On Track ({usage.usagePercentage}%)
      </span>
    );
  };

  const getProgressBarClass = (usage) => {
    if (!usage) return 'progress-bar-primary';
    if (usage.alert === 'exceeded') return 'progress-bar-danger';
    if (usage.alert === 'near_limit') return 'progress-bar-warning';
    return 'progress-bar-income';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1280px', margin: '0 auto' }}>
      {/* Header and Controls */}
      <div
        className="card-glass"
        style={{
          padding: '1.75rem 2rem',
          borderRadius: 'var(--radius-xl)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem',
        }}
      >
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
            <Target size={16} /> Budget Intelligence & Spending Limits
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.3rem' }}>
            Monthly Budgets
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Set category and overall limits, monitor burn rates, and receive early warning alerts before overspending.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {/* Month Switcher */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'var(--bg-surface-elevated)',
              padding: '0.35rem 0.5rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-medium)',
              gap: '0.4rem',
            }}
          >
            <button
              onClick={handlePrevMonth}
              className="btn btn-secondary btn-icon btn-sm"
              title="Previous Month"
            >
              <ChevronLeft size={16} />
            </button>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', minWidth: '130px', textAlign: 'center' }}>
              {MONTH_NAMES[month - 1]} {year}
            </span>
            <button
              onClick={handleNextMonth}
              className="btn btn-secondary btn-icon btn-sm"
              title="Next Month"
            >
              <ChevronRight size={16} />
            </button>
            {!(selectedDate.month() === dayjs().month() && selectedDate.year() === dayjs().year()) && (
              <InteractiveHoverButton
                text="Current"
                tone="neutral"
                size="sm"
                onClick={handleCurrentMonth}
                style={{ marginLeft: '0.3rem' }}
              />
            )}
          </div>

          <InteractiveHoverButton text="Set New Budget" onClick={handleOpenCreateModal} />
        </div>
      </div>

      {isLoading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {[1, 2, 3].map((n) => (
            <div key={n} className="card-glass skeleton" style={{ height: '180px', borderRadius: 'var(--radius-lg)' }} />
          ))}
        </div>
      ) : (
        <>
          {/* Overall Monthly Budget Card */}
          {overallBudget ? (
            <div
              className="card-glass"
              style={{
                padding: '2rem',
                borderRadius: 'var(--radius-xl)',
                border: overallBudget.usage?.alert === 'exceeded'
                  ? '1px solid var(--expense)'
                  : overallBudget.usage?.alert === 'near_limit'
                  ? '1px solid var(--warning)'
                  : '1px solid var(--border-medium)',
                background: 'linear-gradient(135deg, var(--primary-subtle) 0%, var(--card) 100%)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--primary-subtle)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Layers size={24} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Overall Monthly Budget</h2>
                      {renderStatusBadge(overallBudget.usage)}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Alert triggers at {overallBudget.alertThreshold || 80}% of total limit
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleOpenEditModal(overallBudget)}
                    className="btn btn-secondary btn-icon btn-sm"
                    title="Edit Overall Budget"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(overallBudget._id, 'Overall Monthly Budget')}
                    className="btn btn-secondary btn-icon btn-sm"
                    title="Delete Overall Budget"
                    style={{ color: 'var(--expense)' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Progress Bar & Amount Numbers */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '1.65rem', fontWeight: 800 }}>
                    {formatCurrency(overallBudget.usage?.totalSpent || 0, currency)}
                    <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)', marginLeft: '0.35rem' }}>
                      of {formatCurrency(overallBudget.limit, currency)} limit
                    </span>
                  </span>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', color: overallBudget.usage?.alert === 'exceeded' ? 'var(--expense)' : 'var(--text-primary)' }}>
                    {overallBudget.usage?.usagePercentage || 0}% spent
                  </span>
                </div>

                <div className="progress-track" style={{ height: '12px' }}>
                  <div
                    className={`progress-bar ${getProgressBarClass(overallBudget.usage)}`}
                    style={{
                      width: `${Math.min(100, Math.max(0, overallBudget.usage?.usagePercentage || 0))}%`,
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <span>
                    {overallBudget.usage?.isExceeded
                      ? `Over budget by ${formatCurrency((overallBudget.usage?.totalSpent || 0) - overallBudget.limit, currency)}`
                      : `Remaining: ${formatCurrency(overallBudget.usage?.remaining || 0, currency)}`}
                  </span>
                  <span>{MONTH_NAMES[month - 1]} {year}</span>
                </div>
              </div>
            </div>
          ) : (
            <div
              className="card-glass"
              style={{
                padding: '1.75rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px dashed var(--border-medium)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-surface-elevated)',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Layers size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>No Overall Budget Configured</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Set a total spending cap for {MONTH_NAMES[month - 1]} to monitor all expenditures collectively.
                  </p>
                </div>
              </div>
              <InteractiveHoverButton text="Set Overall Budget" size="sm" onClick={handleOpenCreateModal} />
            </div>
          )}

          {/* Category Budgets Grid */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Category Budgets</h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {categoryBudgets.length} {categoryBudgets.length === 1 ? 'category' : 'categories'} budgeted
              </span>
            </div>

            {categoryBudgets.length === 0 ? (
              <div
                className="card-glass"
                style={{
                  padding: '3rem 2rem',
                  textAlign: 'center',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--primary-subtle)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                  }}
                >
                  <Target size={28} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>No Category Budgets for this Month</h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '440px', margin: '0 auto 1.5rem', fontSize: '0.9rem' }}>
                  Assign monthly limits to food, travel, shopping, or utilities to receive real-time warnings before overspending.
                </p>
                <InteractiveHoverButton
                  text="Add Category Budget"
                  onClick={() => {
                    handleOpenCreateModal();
                    setSelectedCategory(categories[0]?._id || '');
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '1.25rem',
                }}
              >
                {categoryBudgets.map((b) => {
                  const catName = b.category?.name || 'Category';
                  const catIcon = b.category?.icon || '🏷️';
                  const catColor = b.category?.color || '#e78a53';
                  const spent = b.usage?.totalSpent || 0;
                  const limit = b.limit;
                  const percentage = b.usage?.usagePercentage || 0;

                  return (
                    <div
                      key={b._id}
                      className="card-glass"
                      style={{
                        padding: '1.5rem',
                        borderRadius: 'var(--radius-lg)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                        border: b.usage?.alert === 'exceeded'
                          ? '1px solid var(--expense)'
                          : b.usage?.alert === 'near_limit'
                          ? '1px solid var(--warning)'
                          : '1px solid var(--border-medium)',
                      }}
                    >
                      {/* Card Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span
                            style={{
                              width: '38px',
                              height: '38px',
                              borderRadius: 'var(--radius-md)',
                              background: `${catColor}20`,
                              border: `1px solid ${catColor}50`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '1.2rem',
                            }}
                          >
                            {catIcon}
                          </span>
                          <div>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>
                              {catName}
                            </h3>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                              Alert at {b.alertThreshold || 80}%
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <button
                            onClick={() => handleOpenEditModal(b)}
                            className="btn btn-secondary btn-icon btn-sm"
                            title="Edit Budget"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(b._id, catName)}
                            className="btn btn-secondary btn-icon btn-sm"
                            title="Delete Budget"
                            style={{ color: 'var(--expense)' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Spend / Limit Row */}
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
                          <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                            {formatCurrency(spent, currency)}
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, marginLeft: '0.25rem' }}>
                              / {formatCurrency(limit, currency)}
                            </span>
                          </span>
                          {renderStatusBadge(b.usage)}
                        </div>

                        {/* Progress Bar */}
                        <div className="progress-track" style={{ height: '8px' }}>
                          <div
                            className={`progress-bar ${getProgressBarClass(b.usage)}`}
                            style={{
                              width: `${Math.min(100, Math.max(0, percentage))}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Remaining / Over Limit Footer */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
                        <span>
                          {b.usage?.isExceeded
                            ? `Exceeded by ${formatCurrency(spent - limit, currency)}`
                            : `Remaining: ${formatCurrency(b.usage?.remaining || 0, currency)}`}
                        </span>
                        <span style={{ fontWeight: 600, color: b.usage?.isExceeded ? 'var(--expense)' : 'var(--text-primary)' }}>
                          {percentage}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* Set / Edit Budget Modal */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: '460px' }}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingBudget ? 'Edit Budget Limit' : 'Set Monthly Budget'}
              </h2>
              <button
                type="button"
                className="btn btn-secondary btn-icon btn-sm"
                onClick={() => setIsModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {formError && (
                <div
                  className="badge badge-expense"
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.85rem',
                  }}
                >
                  <AlertCircle size={16} />
                  <span>{formError}</span>
                </div>
              )}

              {/* Month/Year Context */}
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={15} /> Setting budget for <strong>{MONTH_NAMES[month - 1]} {year}</strong>
              </div>

              {/* Category Dropdown (Disabled during Edit) */}
              <div className="input-group">
                <label className="input-label">Target Category</label>
                <select
                  className="input-field"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  disabled={!!editingBudget}
                >
                  <option value="">🎯 Overall Monthly Budget (All Expenses)</option>
                  <optgroup label="Categories">
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.icon} {c.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
                {editingBudget && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '0.25rem' }}>
                    Category cannot be changed after creation.
                  </span>
                )}
              </div>

              {/* Limit Amount */}
              <div className="input-group">
                <label className="input-label">Monthly Spending Limit ({currency})</label>
                <input
                  type="number"
                  step="any"
                  min="1"
                  required
                  className="input-field"
                  placeholder="e.g. 1500"
                  value={limitAmount}
                  onChange={(e) => setLimitAmount(e.target.value)}
                />
              </div>

              {/* Alert Threshold Slider / Input */}
              <div className="input-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <label className="input-label" style={{ margin: 0 }}>Warning Alert Threshold</label>
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--warning)' }}>
                    {alertThreshold}%
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  step="5"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--warning)', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '0.25rem' }}>
                  Triggers amber status when spending reaches {alertThreshold}% of limit.
                </span>
              </div>

              {/* Modal Actions */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <InteractiveHoverButton
                  type="button"
                  tone="neutral"
                  text="Cancel"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting}
                />
                <InteractiveHoverButton
                  type="submit"
                  text={isSubmitting ? 'Saving...' : editingBudget ? 'Update Budget' : 'Save Budget'}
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

export default Budgets;

