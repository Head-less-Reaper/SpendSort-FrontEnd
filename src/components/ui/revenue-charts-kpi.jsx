import { useId } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cn } from '@/lib/utils';

/* Charts & KPI cards by @uvain (https://21st.dev/@uvain/components/revenue-charts-kpi),
   ported from TypeScript to JSX and themed with the app's CSS variables.

   - Series colours come from --chart-1 … --chart-5, from the theme in index.css.
   - Spacing uses Tailwind's important form (p-5!) and text sits in <span>/<div> rather than
     <p>, because the global reset and `p` rule in index.css override plain utilities. */

const SQUIRCLE = '[corner-shape:squircle]';
const AXIS = { fill: 'var(--text-secondary)', fontSize: 11 };
const MUTED = 'text-(--text-secondary)';

const color = (s, i) => `var(--chart-${s.slot ?? (i % 5) + 1})`;
const defaultFormat = (v) => v.toLocaleString();

export function ChartCard({ title, subtitle, actions, className, children }) {
  return (
    <figure
      className={cn(
        'grid min-w-0 content-start gap-4 rounded-xl bg-(--bg-surface-card) p-5! ring-1 ring-(--border-subtle)',
        SQUIRCLE,
        className
      )}
    >
      <figcaption className="flex items-start justify-between gap-3">
        <div className="grid gap-0.5">
          <span className="text-[14px] font-semibold tracking-[-0.01em]">{title}</span>
          {subtitle && <span className={cn('text-[12px]', MUTED)}>{subtitle}</span>}
        </div>
        {actions}
      </figcaption>
      {children}
    </figure>
  );
}

function Swatch({ background }) {
  return <span className="h-2 w-2 shrink-0 rounded-[3px]" style={{ background }} />;
}

function Legend({ series }) {
  if (series.length < 2) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5" aria-hidden>
      {series.map((s, i) => (
        <li key={s.key} className={cn('flex items-center gap-1.5 text-[12px]', MUTED)}>
          <Swatch background={color(s, i)} />
          {s.label}
        </li>
      ))}
    </ul>
  );
}

function ChartTooltip({ active, payload, label, series, format }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="min-w-[140px] rounded-[10px] bg-(--bg-surface-elevated) px-3! py-2! text-[12px] shadow-lg ring-1 ring-(--border-medium)">
      {label !== undefined && <div className="mb-1.5! font-medium">{label}</div>}
      <ul className="grid gap-1">
        {payload.map((p) => {
          const i = series.findIndex((s) => s.key === p.dataKey);
          return (
            <li key={p.name} className="flex items-center justify-between gap-4">
              <span className={cn('flex items-center gap-1.5', MUTED)}>
                <Swatch background={i >= 0 ? color(series[i], i) : p.payload.fill} />
                {p.name}
              </span>
              <span className="font-medium tabular-nums">{format(Number(p.value))}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Screen-reader copy of the chart's data. */
function DataTable({ caption, data, xKey, series, format }) {
  return (
    <div className="sr-only">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{xKey}</th>
            {series.map((s) => (
              <th key={s.key} scope="col">{s.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row[xKey]}>
              <th scope="row">{row[xKey]}</th>
              {series.map((s) => (
                <td key={s.key}>{format(Number(row[s.key]))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AreaTrend({ data, xKey, series, format = defaultFormat, axisFormat = format, height = 220, description }) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-3">
      <Legend series={series} />
      <div role="img" aria-label={description} style={{ height }}>
        <div aria-hidden className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: 0 }}>
              <defs>
                {series.map((s, i) => (
                  <linearGradient key={s.key} id={`${id}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color(s, i)} stopOpacity={0.14} />
                    <stop offset="100%" stopColor={color(s, i)} stopOpacity={0.02} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
              <XAxis dataKey={xKey} tickLine={false} axisLine={false} tick={AXIS} tickMargin={8} minTickGap={24} />
              <YAxis tickLine={false} axisLine={false} tick={AXIS} tickFormatter={axisFormat} width={52} />
              <Tooltip
                cursor={{ stroke: 'var(--text-secondary)', strokeWidth: 1 }}
                content={<ChartTooltip series={series} format={format} />}
              />
              {series.map((s, i) => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={color(s, i)}
                  strokeWidth={2}
                  fill={`url(#${id}-${s.key})`}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--bg-surface-card)', fill: color(s, i) }}
                  isAnimationActive={false}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <DataTable caption={description} data={data} xKey={xKey} series={series} format={format} />
    </div>
  );
}

export function BarCompare({ data, xKey, series, format = defaultFormat, axisFormat = format, height = 220, description }) {
  return (
    <div className="grid min-w-0 gap-3">
      <Legend series={series} />
      <div role="img" aria-label={description} style={{ height }}>
        <div aria-hidden className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: 0 }} barGap={2} barCategoryGap="28%">
              <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
              <XAxis dataKey={xKey} tickLine={false} axisLine={false} tick={AXIS} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tick={AXIS} tickFormatter={axisFormat} width={52} />
              <Tooltip
                cursor={{ fill: 'var(--bg-surface-hover)', opacity: 0.6 }}
                content={<ChartTooltip series={series} format={format} />}
              />
              {series.map((s, i) => (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.label}
                  fill={color(s, i)}
                  maxBarSize={24}
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={false}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <DataTable caption={description} data={data} xKey={xKey} series={series} format={format} />
    </div>
  );
}

/** `data` is a list of { label, value }, at most five so that no colour repeats. */
export function DonutBreakdown({ data, format = defaultFormat, centerLabel = 'Total', description, size = 176 }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const slices = data.map((d, i) => ({ ...d, fill: color(d, i) }));
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div role="img" aria-label={description} className="relative shrink-0" style={{ width: size, height: size }}>
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <span className={cn('text-[11px]', MUTED)}>{centerLabel}</span>
          <span className="text-[15px] font-semibold tabular-nums">{format(total)}</span>
        </div>
        <div aria-hidden className="relative h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={slices}
                dataKey="value"
                nameKey="label"
                innerRadius="72%"
                outerRadius="100%"
                stroke="var(--bg-surface-card)"
                strokeWidth={2}
                startAngle={90}
                endAngle={-270}
                rootTabIndex={-1}
                isAnimationActive={false}
              >
                {slices.map((d) => (
                  <Cell key={d.label} fill={d.fill} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip series={[]} format={format} />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <ul className="grid max-w-[420px] min-w-[220px] flex-1 gap-2">
        {slices.map((d) => (
          <li key={d.label} className="flex items-center justify-between gap-4 text-[12.5px]">
            <span className={cn('flex items-center gap-2', MUTED)}>
              <Swatch background={d.fill} />
              {d.label}
            </span>
            <span className="tabular-nums">
              <span className="font-medium">{format(d.value)}</span>
              <span className={cn('ml-2!', MUTED)}>{total ? Math.round((d.value / total) * 100) : 0}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Sparkline({ data, slot }) {
  return (
    <div aria-hidden className="h-7 w-16 shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data.map((v) => ({ v }))} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
          <Line
            type="monotone"
            dataKey="v"
            stroke={`var(--chart-${slot})`}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
            strokeLinecap="round"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * delta: change vs the previous period as a fraction (0.124 = +12.4%).
 * good:  whether "up" (income) or "down" (spending) is the good direction.
 * slot:  which chart colour the trend line uses.
 * note:  text after the delta, or on its own when there is no delta.
 */
export function KpiCard({ label, value, delta, good = 'up', note, trend, slot = 4 }) {
  const up = delta >= 0;
  const Arrow = up ? ArrowUpRight : ArrowDownRight;
  return (
    <div className={cn('grid min-w-0 gap-2 rounded-xl bg-(--bg-surface-card) p-4! ring-1 ring-(--border-subtle)', SQUIRCLE)}>
      <span className={cn('text-[12px] font-medium', MUTED)}>{label}</span>
      <div className="flex items-end justify-between gap-3">
        <span className="text-[22px] leading-none font-semibold tracking-[-0.02em] tabular-nums">{value}</span>
        {trend && <Sparkline data={trend} slot={slot} />}
      </div>
      <div className="flex items-center gap-1 text-[12px]">
        {delta !== undefined && (
          <span
            className="inline-flex items-center gap-0.5 font-medium tabular-nums"
            style={{ color: up === (good === 'up') ? 'var(--income-text)' : 'var(--expense-text)' }}
          >
            <Arrow className="size-3.5" aria-hidden />
            <span className="sr-only">{up ? 'Up' : 'Down'} </span>
            {Math.abs(delta * 100).toFixed(1)}%
          </span>
        )}
        <span className={MUTED}>{note}</span>
      </div>
    </div>
  );
}
