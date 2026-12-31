import { useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import analyticsService from '../../api/analyticsService.js';
import expenseService from '../../api/expenseService.js';
import { formatCurrency } from '../../utils/formatters.js';
import { Barcode, ReceiptPrinter } from '../../components/ui/receipt-printer.jsx';

const Rule = () => <div className="my-3! border-t border-dashed border-[#2a2926]/35" />;

const Line = ({ label, value, className = '' }) => (
  <div className={`flex justify-between gap-3 ${className}`}>
    <span className="truncate">{label}</span>
    <span className="shrink-0 tabular-nums">{value}</span>
  </div>
);

const stepKey =
  'grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-[12px] bg-(--accent) text-(--text-primary) shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2.5px_0_#000] outline-none enabled:active:translate-y-[2px] focus-visible:ring-2 focus-visible:ring-(--primary) disabled:cursor-default disabled:opacity-40';

export const MonthlyReceipt = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const money = (v) => formatCurrency(v, user?.currency || 'USD');

  const thisMonth = dayjs().format('YYYY-MM');
  const [selected, setSelected] = useState(thisMonth); // 'YYYY-MM'
  const [receipt, setReceipt] = useState(null);
  const [failedMonth, setFailedMonth] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [history, setHistory] = useState(null);
  const [historyFailed, setHistoryFailed] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const printerRef = useRef(null);

  const month = dayjs(`${selected}-01`);
  const name = month.format('MMMM');
  const ready = receipt?.id === selected;

  useEffect(() => {
    let isCurrent = true;
    analyticsService
      .getTrends({ months: 12 })
      .then((data) => isCurrent && setHistory((data?.trends || []).toReversed()))
      .catch(() => isCurrent && setHistoryFailed(true));
    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    let isCurrent = true;
    const [year, monthNumber] = selected.split('-').map(Number);
    const params = { month: monthNumber, year };
    Promise.all([analyticsService.getSummary(params), analyticsService.getCategoryBreakdown(params)])
      .then(([summary, breakdown]) => {
        if (!isCurrent) return;
        setFailedMonth(null);
        setReceipt({ id: selected, ...summary, categories: breakdown.categories, printedAt: dayjs().format('D MMM YYYY, HH:mm') });
      })
      .catch(() => isCurrent && setFailedMonth(selected));
    return () => {
      isCurrent = false;
    };
  }, [selected, attempt]);

  const pickFromList = (id) => {
    setSelected(id);
    // On phones the list is below the printer, so bring the printer back into view
    if (printerRef.current.getBoundingClientRect().top < 0) {
      printerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const downloadCSV = async () => {
    setIsDownloading(true);
    try {
      // Entries are stored at midnight UTC, so the month's limits are in UTC too
      await expenseService.exportCSV(
        { startDate: `${selected}-01`, endDate: `${month.endOf('month').format('YYYY-MM-DD')}T23:59:59.999Z` },
        `spendsort_expenses_${selected}.csv`
      );
    } catch {
      showToast(`The ${name} CSV could not be downloaded. Try again.`, 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  const count = ready ? receipt.categories.reduce((sum, c) => sum + c.transactionCount, 0) : 0;

  return (
    <div className="mx-auto! grid w-full max-w-[1000px] gap-6">
      <div>
        <h1 style={{ fontSize: '1.35rem' }}>Monthly receipt</h1>
        <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
          Pick a month to print its overview. The receipt has a link to that month's CSV file.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
        <div ref={printerRef} className="mx-auto! w-full max-w-[340px] scroll-mt-24 lg:order-2">
          <ReceiptPrinter
            receiptId={selected}
            ready={ready}
            label={`Spent in ${month.format('MMM YYYY')}`}
            amount={ready ? receipt.totalExpenses : 0}
            format={money}
            paperLabel={`Receipt for ${month.format('MMMM YYYY')}`}
            controls={
              <div className="flex items-center gap-2">
                <button type="button" className={stepKey} aria-label="Previous month" onClick={() => setSelected(month.subtract(1, 'month').format('YYYY-MM'))}>
                  <ChevronLeft size={18} />
                </button>
                <span aria-live="polite" className="flex-1 text-center text-[14px] font-semibold">
                  {month.format('MMMM YYYY')}
                </span>
                <button type="button" className={stepKey} aria-label="Next month" disabled={selected >= thisMonth} onClick={() => setSelected(month.add(1, 'month').format('YYYY-MM'))}>
                  <ChevronRight size={18} />
                </button>
              </div>
            }
          >
            {ready && (
              <>
                <div className="text-center font-sans text-[19px] leading-6 font-bold tracking-[-0.03em]">SpendSort</div>
                <div className="mt-0.5! text-center">Monthly overview</div>
                <Rule />
                <Line label={month.format('MMMM YYYY')} value={`${count} ${count === 1 ? 'expense' : 'expenses'}`} />
                <div>Printed {receipt.printedAt}</div>
                <Rule />
                {receipt.categories.map((c) => (
                  <Line key={c.name} label={`${c.transactionCount} ${c.name}`} value={money(c.totalAmount)} />
                ))}
                {count === 0 && <div className="text-center">No expenses this month</div>}
                <Rule />
                <Line label="Income" value={money(receipt.totalIncome)} />
                <Line label="Net savings" value={money(receipt.netSavings)} />
                <Line label="Spent" value={money(receipt.totalExpenses)} className="mt-1.5! text-[16px] leading-6 font-bold tracking-[-0.03em]" />
                <Barcode value={selected} />
                {count > 0 && (
                  <button
                    type="button"
                    onClick={downloadCSV}
                    disabled={isDownloading}
                    className="mx-auto! mt-3! flex cursor-pointer items-center gap-1.5 rounded-sm py-1! font-semibold text-[#9a4a18] underline underline-offset-4 outline-none hover:text-[#6f3410] focus-visible:ring-2 focus-visible:ring-[#9a4a18] disabled:cursor-default disabled:opacity-60"
                  >
                    <Download size={13} aria-hidden />
                    {isDownloading ? 'Downloading…' : `${name} expenses (CSV)`}
                  </button>
                )}
              </>
            )}
          </ReceiptPrinter>
        </div>

        <div className="grid gap-3">
          {failedMonth === selected && (
            <div role="alert" className="card" style={{ padding: '1rem 1.25rem', color: 'var(--expense-text)', fontSize: '0.9rem' }}>
              {month.format('MMMM YYYY')} could not be loaded.{' '}
              <button type="button" className="cursor-pointer underline" onClick={() => setAttempt((n) => n + 1)}>
                Try again
              </button>
            </div>
          )}

          <section aria-label="Last 12 months" className="rounded-xl bg-(--bg-surface-card) p-3! ring-1 ring-(--border-subtle)">
            <div className="flex justify-between px-3! pt-2! pb-3!">
              <span className="text-[14px] font-semibold">Last 12 months</span>
              <span className="text-[12px] text-(--text-secondary)">Spent</span>
            </div>
            {historyFailed && <div className="px-3! pb-3! text-[13px] text-(--text-secondary)">The list could not be loaded. You can still change the month on the printer.</div>}
            {!history && !historyFailed && <div className="skeleton" style={{ height: '320px' }} />}
            <ul className="grid gap-1">
              {history?.map((t) => {
                const id = `${t.year}-${String(t.month).padStart(2, '0')}`;
                const active = id === selected;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => pickFromList(id)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-[10px] px-3! py-2! text-left outline-none focus-visible:ring-2 focus-visible:ring-(--primary) ${
                        active ? 'bg-(--primary-subtle) ring-1 ring-(--primary)' : 'hover:bg-(--bg-surface-hover)'
                      }`}
                    >
                      <span className="grid min-w-0">
                        <span className="text-[13.5px] font-medium">{dayjs(`${id}-01`).format('MMMM YYYY')}</span>
                        <span className="text-[12px] text-(--text-secondary) tabular-nums">
                          <span className="whitespace-nowrap">Income {money(t.income)}</span> ·{' '}
                          <span className="whitespace-nowrap">Net {money(t.netSavings)}</span>
                        </span>
                      </span>
                      <span className="shrink-0 text-[14px] font-semibold tabular-nums">{money(t.expenses)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MonthlyReceipt;
