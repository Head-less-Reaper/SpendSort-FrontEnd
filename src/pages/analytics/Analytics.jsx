import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import analyticsService from '../../api/analyticsService.js';
import { formatCurrency } from '../../utils/formatters.js';
import dayjs from 'dayjs';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';
import {
  PieChart as PieChartIcon,
  TrendingUp,
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const Analytics = () => {
  const { user } = useAuth();
  const currency = user?.currency || 'USD';

  // Date selection for category breakdown
  const [selectedDate, setSelectedDate] = useState(() => dayjs());
  const month = selectedDate.month() + 1;
  const year = selectedDate.year();

  // Trends duration (6 or 12 months)
  const [trendMonths, setTrendMonths] = useState(6);

  // Data states
  const [categoryData, setCategoryData] = useState({ totalExpenses: 0, categories: [] });
  const [trendsData, setTrendsData] = useState({ trends: [] });
  const [isLoading, setIsLoading] = useState(true);

  // Active hover/selection state for trend chart bar
  const [hoveredTrendIndex, setHoveredTrendIndex] = useState(null);

  const loadAnalytics = useCallback(async () => {
    try {
      setIsLoading(true);
      const [catRes, trendRes] = await Promise.all([
        analyticsService.getCategoryBreakdown({ month, year }),
        analyticsService.getTrends({ months: trendMonths }),
      ]);
      if (catRes) setCategoryData(catRes);
      if (trendRes) setTrendsData(trendRes);
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setIsLoading(false);
    }
  }, [month, year, trendMonths]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  // Month Switchers
  const handlePrevMonth = () => setSelectedDate((prev) => prev.subtract(1, 'month'));
  const handleNextMonth = () => setSelectedDate((prev) => prev.add(1, 'month'));
  const handleCurrentMonth = () => setSelectedDate(dayjs());

  // Calculations for Trend Highlights
  const trends = trendsData.trends || [];
  const totalTrendIncome = trends.reduce((sum, t) => sum + (t.income || 0), 0);
  const totalTrendExpenses = trends.reduce((sum, t) => sum + (t.expenses || 0), 0);
  const totalTrendSavings = totalTrendIncome - totalTrendExpenses;
  const avgMonthlyExpense = trends.length > 0 ? Math.round(totalTrendExpenses / trends.length) : 0;

  // Max value for bar chart scaling
  const maxBarValue = Math.max(
    ...trends.map((t) => Math.max(t.income || 0, t.expenses || 0)),
    500
  );

  // SVG Donut calculation
  const radius = 75;
  const circumference = 2 * Math.PI * radius;
  let accumulatedAngle = 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1280px', margin: '0 auto' }}>
      {/* Page Header */}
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
            <Sparkles size={16} /> Deep Financial Intelligence
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.3rem' }}>
            Analytics & Trends
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Understand where your money goes with category distributions and historical cash flow trends.
          </p>
        </div>

        {/* Trend Range Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-surface-elevated)', padding: '0.3rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-medium)' }}>
          <button
            onClick={() => setTrendMonths(6)}
            className={`btn btn-sm ${trendMonths === 6 ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}
          >
            Last 6 Months
          </button>
          <button
            onClick={() => setTrendMonths(12)}
            className={`btn btn-sm ${trendMonths === 12 ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}
          >
            Last 12 Months
          </button>
        </div>
      </div>

      {/* Highlights Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        <div className="metric-card">
          <div className="metric-card-header">
            <span className="metric-label">{trendMonths}-Month Total Inflow</span>
            <div className="metric-icon-wrap" style={{ background: 'var(--income-subtle)', color: 'var(--income)' }}>
              <ArrowDownLeft size={20} />
            </div>
          </div>
          <div className="metric-value" style={{ color: 'var(--income-text)' }}>
            {isLoading ? '...' : formatCurrency(totalTrendIncome, currency)}
          </div>
          <div className="metric-trend" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            <span>Across past {trendMonths} months</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card-header">
            <span className="metric-label">{trendMonths}-Month Total Spend</span>
            <div className="metric-icon-wrap" style={{ background: 'var(--expense-subtle)', color: 'var(--expense)' }}>
              <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="metric-value" style={{ color: 'var(--expense-text)' }}>
            {isLoading ? '...' : formatCurrency(totalTrendExpenses, currency)}
          </div>
          <div className="metric-trend" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            <span>Avg: {formatCurrency(avgMonthlyExpense, currency)}/mo</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-card-header">
            <span className="metric-label">Net Trend Savings</span>
            <div className="metric-icon-wrap" style={{ background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="metric-value" style={{ color: totalTrendSavings >= 0 ? 'var(--text-primary)' : 'var(--expense-text)' }}>
            {isLoading ? '...' : formatCurrency(totalTrendSavings, currency)}
          </div>
          <div className="metric-trend" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            <span style={{ fontWeight: 600, color: totalTrendSavings >= 0 ? 'var(--income)' : 'var(--expense)' }}>
              {totalTrendIncome > 0 ? `${((totalTrendSavings / totalTrendIncome) * 100).toFixed(1)}% saved overall` : '0%'}
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 1: Cash Flow Trends Chart */}
      <div className="card-glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <BarChart3 size={20} style={{ color: 'var(--primary)' }} />
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Cash Flow Comparison (Income vs. Expenses)</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Monthly comparison showing inflow (teal) vs outflow (orange) across the selected timeframe.
            </p>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--chart-1)' }} />
              <span>Income</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--chart-2)' }} />
              <span>Expenses</span>
            </div>
          </div>
        </div>

        {/* Responsive Bar Chart Canvas */}
        {isLoading ? (
          <div className="skeleton" style={{ height: '240px', borderRadius: 'var(--radius-lg)' }} />
        ) : trends.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
            <BarChart3 size={36} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
            <p>No financial trend records available for this period.</p>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${trends.length}, 1fr)`,
                alignItems: 'end',
                height: '240px',
                gap: '1rem',
                borderBottom: '1px solid var(--border-medium)',
                paddingBottom: '0.5rem',
                paddingTop: '1rem',
              }}
            >
              {trends.map((t, idx) => {
                const incomeHeightPct = maxBarValue > 0 ? (t.income / maxBarValue) * 100 : 0;
                const expenseHeightPct = maxBarValue > 0 ? (t.expenses / maxBarValue) * 100 : 0;
                const isHovered = hoveredTrendIndex === idx;

                return (
                  <div
                    key={`${t.year}-${t.month}`}
                    onMouseEnter={() => setHoveredTrendIndex(idx)}
                    onMouseLeave={() => setHoveredTrendIndex(null)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      height: '100%',
                      justifyContent: 'flex-end',
                      position: 'relative',
                      cursor: 'pointer',
                    }}
                  >
                    {/* Tooltip on hover */}
                    {isHovered && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '-85px',
                          background: 'var(--bg-surface-elevated)',
                          border: '1px solid var(--border-medium)',
                          padding: '0.5rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          boxShadow: 'var(--shadow-lg)',
                          zIndex: 10,
                          fontSize: '0.75rem',
                          whiteSpace: 'nowrap',
                          pointerEvents: 'none',
                        }}
                      >
                        <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{t.label}</div>
                        <div>Income: {formatCurrency(t.income, currency)}</div>
                        <div>Expenses: {formatCurrency(t.expenses, currency)}</div>
                        <div style={{ color: t.netSavings >= 0 ? 'var(--income)' : 'var(--expense)', fontWeight: 600 }}>
                          Net: {formatCurrency(t.netSavings, currency)}
                        </div>
                      </div>
                    )}

                    {/* Bars pair */}
                    <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '100%', width: '100%', maxWidth: '44px' }}>
                      {/* Income Bar */}
                      <div
                        style={{
                          flex: 1,
                          height: `${Math.max(incomeHeightPct, 2)}%`,
                          background: 'var(--chart-1)',
                          borderRadius: '4px 4px 0 0',
                          opacity: hoveredTrendIndex !== null && !isHovered ? 0.45 : 1,
                          transition: 'height 0.3s ease, opacity 0.2s ease',
                        }}
                      />
                      {/* Expense Bar */}
                      <div
                        style={{
                          flex: 1,
                          height: `${Math.max(expenseHeightPct, 2)}%`,
                          background: 'var(--chart-2)',
                          borderRadius: '4px 4px 0 0',
                          opacity: hoveredTrendIndex !== null && !isHovered ? 0.45 : 1,
                          transition: 'height 0.3s ease, opacity 0.2s ease',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom X-Axis Labels */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${trends.length}, 1fr)`,
                textAlign: 'center',
                paddingTop: '0.75rem',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                fontWeight: 600,
              }}
            >
              {trends.map((t) => (
                <div key={`${t.year}-${t.month}`}>
                  <span>{t.label.split(' ')[0]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: Category Breakdown Donut & Distribution */}
      <div className="card-glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <PieChartIcon size={20} style={{ color: 'var(--primary)' }} />
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Category Spending Distribution</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Expense allocation breakdown for {MONTH_NAMES[month - 1]} {year}.
            </p>
          </div>

          {/* Month Selector for Category view */}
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
            <button onClick={handlePrevMonth} className="btn btn-secondary btn-icon btn-sm" title="Previous Month">
              <ChevronLeft size={16} />
            </button>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', minWidth: '120px', textAlign: 'center' }}>
              {MONTH_NAMES[month - 1]} {year}
            </span>
            <button onClick={handleNextMonth} className="btn btn-secondary btn-icon btn-sm" title="Next Month">
              <ChevronRight size={16} />
            </button>
            {!(selectedDate.month() === dayjs().month() && selectedDate.year() === dayjs().year()) && (
              <InteractiveHoverButton text="Current" tone="neutral" size="sm" onClick={handleCurrentMonth} />
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="skeleton" style={{ height: '280px', borderRadius: 'var(--radius-lg)' }} />
        ) : categoryData.categories.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'var(--text-secondary)' }}>
            <Layers size={36} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>No Expenses in {MONTH_NAMES[month - 1]} {year}</h3>
            <p style={{ fontSize: '0.85rem' }}>Log transactions to visualize spending distribution across categories.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            {/* Donut Chart SVG */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'relative', width: '220px', height: '220px' }}>
                <svg width="220" height="220" viewBox="0 0 200 200" style={{ transform: 'rotate(-90deg)' }}>
                  {categoryData.categories.map((cat) => {
                    const strokeDash = (cat.percentage / 100) * circumference;
                    const strokeOffset = -accumulatedAngle;
                    accumulatedAngle += strokeDash;

                    return (
                      <circle
                        key={cat.categoryId || cat.name}
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="transparent"
                        stroke={cat.color || '#e78a53'}
                        strokeWidth="24"
                        strokeDasharray={`${strokeDash} ${circumference - strokeDash}`}
                        strokeDashoffset={strokeOffset}
                        strokeLinecap="butt"
                        style={{ transition: 'stroke-dasharray 0.5s ease' }}
                      />
                    );
                  })}
                </svg>

                {/* Donut Inner Hole Display */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Total Spend
                  </span>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.1rem' }}>
                    {formatCurrency(categoryData.totalExpenses, currency)}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                    {categoryData.categories.length} categories
                  </span>
                </div>
              </div>
            </div>

            {/* Category Breakdown Table / Progress List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {categoryData.categories.map((cat, idx) => (
                <div
                  key={cat.categoryId || cat.name}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-surface-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: 'var(--radius-sm)',
                          background: `${cat.color || '#e78a53'}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1rem',
                        }}
                      >
                        {cat.icon || '🏷️'}
                      </span>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{cat.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                        ({cat.transactionCount} {cat.transactionCount === 1 ? 'tx' : 'txs'})
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>
                        {formatCurrency(cat.totalAmount, currency)}
                      </span>
                      <span
                        className="badge badge-primary"
                        style={{
                          background: `${cat.color || '#e78a53'}20`,
                          color: cat.color || '#e78a53',
                          border: `1px solid ${cat.color || '#e78a53'}40`,
                          minWidth: '50px',
                          textAlign: 'center',
                        }}
                      >
                        {cat.percentage}%
                      </span>
                    </div>
                  </div>

                  {/* Visual Proportion Bar */}
                  <div className="progress-track" style={{ height: '6px' }}>
                    <div
                      className="progress-bar"
                      style={{
                        width: `${cat.percentage}%`,
                        backgroundColor: cat.color || '#e78a53',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;

