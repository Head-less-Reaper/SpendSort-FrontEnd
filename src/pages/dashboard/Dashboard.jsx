import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { Link } from 'react-router-dom';
import analyticsService from '../../api/analyticsService.js';
import budgetService from '../../api/budgetService.js';
import expenseService from '../../api/expenseService.js';
import { formatCurrency, formatCompactCurrency, formatDate } from '../../utils/formatters.js';
import { AreaTrend, BarCompare, ChartCard, DonutBreakdown, KpiCard } from '../../components/ui/revenue-charts-kpi.jsx';
import dayjs from 'dayjs';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';

// Change from one month to the next, or undefined when there is nothing to compare with.
const changeFrom = (current, previous) => (previous > 0 ? current / previous - 1 : undefined);

// Five slices at most: the biggest categories, with the rest added up as "Everything else".
// Same-named categories are merged, because the API can return several copies of a default one.
const toSlices = (categories) => {
  const totals = new Map();
  categories.forEach((c) => totals.set(c.name, (totals.get(c.name) || 0) + c.totalAmount));
  const sorted = [...totals].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
  if (sorted.length <= 5) return sorted;
  const rest = sorted.slice(4).reduce((sum, c) => sum + c.value, 0);
  return [...sorted.slice(0, 4), { label: 'Everything else', value: rest }];
};

const EmptyChart = ({ text, to, action }) => (
  <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-secondary)' }}>
    <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{text}</p>
    <InteractiveHoverButton as={Link} to={to} text={action} size="sm" />
  </div>
);

export const Dashboard = () => {
  const { user } = useAuth();
  const currency = user?.currency || 'USD';
  const money = (v) => formatCurrency(v, currency);
  const axisMoney = (v) => formatCompactCurrency(v, currency);

  const now = dayjs();
  const currentMonth = now.month() + 1;
  const currentYear = now.year();
  const currentMonthName = now.format('MMMM');
  const lastMonthName = now.subtract(1, 'month').format('MMMM');

  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [range, setRange] = useState(6);
  const [trends, setTrends] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [recentExpenses, setRecentExpenses] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const loadDashboardData = async () => {
      try {
        setIsLoading(true);
        setLoadFailed(false);
        // Always fetch 12 months, so the 6/12 month switch needs no extra request
        const [trendsData, categoryData, budgetsData, expensesData] = await Promise.all([
          analyticsService.getTrends({ months: 12 }),
          analyticsService.getCategoryBreakdown({ month: currentMonth, year: currentYear }),
          budgetService.getAll({ month: currentMonth, year: currentYear }),
          expenseService.getAll({ limit: 5, sortBy: 'date', order: 'desc' }),
        ]);

        if (isMounted) {
          setTrends(trendsData?.trends || []);
          setCategories(categoryData?.categories || []);
          setBudgets(budgetsData || []);
          setRecentExpenses(expensesData?.expenses || []);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
        if (isMounted) setLoadFailed(true);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadDashboardData();

    return () => {
      isMounted = false;
    };
  }, [currentMonth, currentYear]);

  const months = trends.slice(-range).map((t) => ({
    ...t,
    month: dayjs(new Date(t.year, t.month - 1, 1)).format(range === 12 ? 'MMM YY' : 'MMM'),
  }));
  const empty = { income: 0, expenses: 0, netSavings: 0 };
  const current = months.at(-1) || empty;
  const previous = months.at(-2) || empty;
  const hasCashFlow = months.some((m) => m.income > 0 || m.expenses > 0);
  const slices = toSlices(categories);

  const overallBudget = budgets.find((b) => !b.category);
  const categoryBudgets = budgets.filter((b) => b.category);
  const exceededCount = budgets.filter((b) => b.usage?.isExceeded).length;
  const budgetBars = (categoryBudgets.length ? categoryBudgets : budgets)
    .map((b) => ({ name: b.category?.name || 'Overall', limit: b.limit, spent: b.usage?.totalSpent || 0 }))
    .sort((a, b) => b.limit - a.limit)
    .slice(0, 6);

  let budgetValue = 'Not set';
  let budgetNote = `No budget for ${currentMonthName}`;
  if (overallBudget) {
    const left = overallBudget.limit - overallBudget.usage.totalSpent;
    budgetValue = `${overallBudget.usage.usagePercentage}%`;
    budgetNote = left >= 0 ? `${money(left)} left` : `${money(-left)} over`;
    if (overallBudget.usage.isNearLimit) budgetNote += ', close to your limit';
  } else if (budgets.length) {
    budgetValue = `${budgets.length - exceededCount} of ${budgets.length}`;
    budgetNote = 'budgets within limit';
  }

  const versus = (previousAmount) =>
    previousAmount > 0 ? `vs all of ${lastMonthName}` : `Nothing in ${lastMonthName} to compare`;

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '1280px', margin: '0 auto' }}
    >
      {/* Heading, quick actions and range switch */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.35rem' }}>Welcome back, {user?.fullName || user?.username}</h1>
          <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {months.length > 0 && `${months[0].month} – ${months.at(-1).month} · `}Your income, spending and budgets
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <InteractiveHoverButton as={Link} to="/app/expenses" text="Add expense" tone="expense" size="sm" />
          <InteractiveHoverButton as={Link} to="/app/income" text="Add income" tone="income" size="sm" />
          <InteractiveHoverButton as={Link} to="/app/budgets" text="Set budget" size="sm" />
          <div role="group" aria-label="Chart range" className="inline-flex rounded-[10px] bg-(--bg-surface-elevated) p-0.5!">
            {[6, 12].map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={range === r}
                onClick={() => setRange(r)}
                className={`h-8 cursor-pointer rounded-[8px] px-3! text-[12.5px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-(--primary) ${
                  range === r ? 'bg-(--bg-surface-hover) shadow-sm' : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                {r} months
              </button>
            ))}
          </div>
        </div>
      </div>

      {loadFailed && (
        <div role="alert" className="card" style={{ padding: '1rem 1.25rem', color: 'var(--expense-text)', fontSize: '0.9rem' }}>
          Your dashboard could not be loaded. Refresh the page to try again.
        </div>
      )}

      {isLoading ? (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <div className="skeleton" style={{ height: '110px' }} />
          <div className="skeleton" style={{ height: '320px' }} />
          <div className="skeleton" style={{ height: '240px' }} />
        </div>
      ) : (
        !loadFailed && (
          <>
            {/* KPI cards: this month against the last one */}
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <KpiCard
                label={`Spent in ${currentMonthName}`}
                value={money(current.expenses)}
                delta={changeFrom(current.expenses, previous.expenses)}
                good="down"
                note={versus(previous.expenses)}
                trend={months.map((m) => m.expenses)}
                slot={2}
              />
              <KpiCard
                label={`Income in ${currentMonthName}`}
                value={money(current.income)}
                delta={changeFrom(current.income, previous.income)}
                note={versus(previous.income)}
                trend={months.map((m) => m.income)}
                slot={1}
              />
              <KpiCard
                label="Net savings"
                value={money(current.netSavings)}
                note={
                  current.income > 0
                    ? `${Math.round((current.netSavings / current.income) * 100)}% of this month's income`
                    : 'No income added this month'
                }
                trend={months.map((m) => m.netSavings)}
              />
              <KpiCard label={overallBudget ? 'Monthly budget used' : 'Budgets'} value={budgetValue} note={budgetNote} />
            </div>

            <div className="grid gap-3 lg:grid-cols-2">
              <ChartCard title="Income and expenses" subtitle="Per month">
                {hasCashFlow ? (
                  <AreaTrend
                    data={months}
                    xKey="month"
                    format={money}
                    axisFormat={axisMoney}
                    description={`Income and expenses per month, ${months[0].month} to ${months.at(-1).month}`}
                    series={[
                      { key: 'income', label: 'Income' },
                      { key: 'expenses', label: 'Expenses' },
                    ]}
                  />
                ) : (
                  <EmptyChart text="Add income or an expense to see your trend." to="/app/income" action="Add income" />
                )}
              </ChartCard>

              <ChartCard
                title="Budgets"
                subtitle={`Spent against limit in ${currentMonthName}${categoryBudgets.length > 6 ? ', 6 largest' : ''}`}
              >
                {budgetBars.length > 0 ? (
                  <BarCompare
                    data={budgetBars}
                    xKey="name"
                    format={money}
                    axisFormat={axisMoney}
                    description={`Spent against limit for each budget in ${currentMonthName}`}
                    series={[
                      { key: 'spent', label: 'Spent', slot: 2 },
                      { key: 'limit', label: 'Limit', slot: 4 },
                    ]}
                  />
                ) : (
                  <EmptyChart text={`No budgets set for ${currentMonthName}.`} to="/app/budgets" action="Set budget" />
                )}
              </ChartCard>

              <ChartCard title={`Where ${currentMonthName}'s money went`} subtitle="Expenses by category">
                {slices.length > 0 ? (
                  <DonutBreakdown data={slices} format={money} centerLabel="Spent" description={`${currentMonthName} expenses by category`} />
                ) : (
                  <EmptyChart text={`No expenses in ${currentMonthName} yet.`} to="/app/expenses" action="Add expense" />
                )}
              </ChartCard>

              <ChartCard
                title="Recent expenses"
                actions={
                  <Link to="/app/expenses" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    View all
                  </Link>
                }
              >
                {recentExpenses.length === 0 ? (
                  <EmptyChart text="No expenses recorded yet." to="/app/expenses" action="Add expense" />
                ) : (
                  <ul className="grid gap-3">
                    {recentExpenses.map((exp) => (
                      <li key={exp._id} className="flex items-center justify-between gap-4 text-[13px]">
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="grid size-8 shrink-0 place-content-center rounded-[8px] bg-(--bg-surface-hover) text-[15px]">
                            {exp.category?.icon || '💳'}
                          </span>
                          <span className="grid min-w-0">
                            <span className="truncate font-medium">{exp.title}</span>
                            <span className="text-[12px] text-(--text-secondary)">
                              {formatDate(exp.date, 'D MMM')} · {exp.category?.name || 'Uncategorized'}
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 font-medium tabular-nums">{money(exp.amount)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </ChartCard>
            </div>
          </>
        )
      )}
    </div>
  );
};

export default Dashboard;
