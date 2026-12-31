import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { cn } from '../../lib/utils.js';

/* Receipt printer by @emiralbayrak038 (https://21st.dev/@emiralbayrak038/components/receipt-printer),
   ported from TypeScript to JSX and themed with the app's CSS variables.

   - What is printed is up to the page: `children` is the paper, `controls` the keys on the printer.
     The original's order, tax and tip are gone.
   - A new `receiptId` takes the paper back and prints the new receipt once `ready` is true.
   - Spacing uses Tailwind's important form (p-4!) and text sits in <span>/<div> rather than <p>,
     because the global reset and `p` rule in index.css override plain utilities. */

const TEAR = 74; // px of pulling before the paper gives
const HOLD = 0.24; // how much it follows until then
const REST = { y: 30, r: -2.2 };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const TEETH_DOWN = 'conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg)';
const TEETH_UP = 'conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg)';
const UNCUT = `${TEETH_DOWN} 50%/9px 100%`;
const CUT = `${TEETH_UP} top/9px 51% repeat-x,${TEETH_DOWN} bottom/9px 51% repeat-x`;

// The motor: one line, a breath, the next line. Longer breaths where the layout changes.
const LINES = 21;
const feed = (() => {
  const at = [0];
  const times = [0];
  const weight = Array.from({ length: LINES }, (_, i) => 1 + ((i * 7) % 5) * 0.13 + (i === 4 || i === 11 || i === 16 ? 0.9 : 0));
  const sum = weight.reduce((a, b) => a + b, 0);
  let t = 0;
  weight.forEach((w, i) => {
    at.push((i + 1) / LINES, (i + 1) / LINES);
    times.push((t + Math.min(0.62, w * 0.6)) / sum, i === LINES - 1 ? 1 : (t + w) / sum);
    t += w;
  });
  return { at, times };
})();

/** Bars drawn from the text, so every receipt gets its own. Decoration only, not scannable. */
export function Barcode({ value }) {
  const seed = [...value].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
  return (
    <svg viewBox="0 0 220 34" preserveAspectRatio="none" className="mt-4! h-[34px] w-full" aria-hidden>
      {Array.from({ length: 55 }, (_, i) => (
        <rect key={i} x={i * 4} width={[1.3, 2.6, 1.3, 3.2, 0, 2][(i * 13 + seed + ((i * i) % 7)) % 6]} height={34} fill="currentColor" />
      ))}
    </svg>
  );
}

export function ReceiptPrinter({ receiptId, ready, label, amount, format, paperLabel, controls, children, className }) {
  const reduce = useReducedMotion();
  const root = useRef(null);
  const seen = useInView(root, { once: true, amount: 0.35 });
  const [phase, setPhase] = useState('idle'); // idle, printing, printed, torn, leaving
  const now = useRef('idle');
  const go = (p) => {
    now.current = p;
    setPhase(p);
  };

  const shown = useMotionValue(amount);
  const amountText = useTransform(shown, (v) => format(v));
  useEffect(() => {
    if (reduce) {
      shown.set(amount);
      return undefined;
    }
    const a = animate(shown, amount, { duration: 0.35, ease: [0.23, 1, 0.32, 1] });
    return () => a.stop();
  }, [amount, shown, reduce]);

  /* ---- Paper ---- */
  const fed = useMotionValue(0); // 0 inside the printer, 1 fully out
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const r = useMotionValue(0);
  const fade = useMotionValue(1);
  const grip = useMotionValue(0); // 1 while the teeth still hold, 0 once the hand has it
  const paper = useTransform(
    [fed, x, y, r],
    ([f, dx, dy, deg]) =>
      `translate(${dx.toFixed(2)}px, calc(${((f - 1) * 100).toFixed(2)}% + ${dy.toFixed(2)}px)) rotate(${deg.toFixed(2)}deg)`
  );
  const drag = useRef(null);

  const takeBack = useCallback(() => {
    drag.current = null;
    [fed, x, y, r, grip].forEach((m) => {
      m.stop();
      m.set(0);
    });
    fade.stop();
    fade.set(1);
    go('idle');
  }, [fed, x, y, r, grip, fade]);

  const print = useCallback(() => {
    if (now.current !== 'idle') return;
    if (reduce) {
      fed.set(1);
      go('printed');
      return;
    }
    go('printing');
    animate(fed, feed.at, { duration: 2.3, times: feed.times, ease: 'linear', onComplete: () => go('printed') });
  }, [fed, reduce]);

  useEffect(() => takeBack(), [receiptId, takeBack]);

  // Prints by itself when it scrolls into view, and again for every new receipt.
  // The short wait lets someone step through several months without printing each one.
  useEffect(() => {
    if (!seen || !ready) return undefined;
    const id = window.setTimeout(print, 350);
    return () => window.clearTimeout(id);
  }, [seen, ready, receiptId, print]);

  const settle = (vx = 0, vy = 0) => {
    const s = reduce ? { duration: 0 } : { type: 'spring', duration: 0.55, bounce: 0.24 };
    animate(y, REST.y, { ...s, velocity: vy });
    animate(x, 0, { ...s, velocity: vx });
    animate(r, REST.r, s);
  };
  const tear = () => {
    go('torn');
    navigator.vibrate?.([8, 14, 12]);
  };
  const next = () => {
    go('leaving');
    const out = { duration: reduce ? 0.12 : 0.24, ease: [0.4, 0, 0.8, 0.6] };
    if (!reduce) animate(y, REST.y + 90, out);
    animate(fade, 0, { ...out, onComplete: takeBack });
  };

  /* ---- Pull ---- */
  const follow = () => {
    const d = drag.current;
    if (!d) return;
    if (!d.free) {
      // The cutter holds the top edge: the paper only gives a little, and leans toward the hand
      y.set(d.dy < 0 ? d.dy * 0.06 : d.dy * HOLD);
      x.set(d.dx * 0.03);
      r.set(clamp(-d.dx * 0.014 * clamp(d.dy / TEAR, 0, 1), -2.4, 2.4));
    } else {
      const g = grip.get();
      y.set(d.by + d.dy - g * d.held);
      x.set(d.bx + d.dx * (1 - g * 0.97));
      r.set(clamp(d.dx * 0.035, -9, 9) * (1 - g) + r.get() * g);
    }
  };
  useMotionValueEvent(grip, 'change', follow);
  const down = (e) => {
    if ((phase !== 'printed' && phase !== 'torn') || drag.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target.closest('a, button')) return; // links on the paper stay clickable
    e.currentTarget.setPointerCapture(e.pointerId);
    [x, y, r].forEach((m) => m.stop());
    grip.stop();
    grip.set(0);
    const free = phase === 'torn';
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, bx: x.get(), by: free ? y.get() : 0, dx: 0, dy: 0, free, held: 0 };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.sx;
    d.dy = e.clientY - d.sy;
    if (!d.free && d.dy > TEAR) {
      d.held = d.dy * (1 - HOLD);
      d.free = true;
      grip.set(1);
      if (reduce) grip.set(0);
      else animate(grip, 0, { type: 'spring', duration: 0.32, bounce: 0.2 });
      tear();
    }
    follow();
  };
  const up = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    grip.stop();
    if (d.free) {
      settle(x.getVelocity(), y.getVelocity());
      return;
    }
    [x, y, r].forEach((m) => animate(m, 0, { type: 'spring', duration: 0.4, bounce: 0.3 }));
  };

  const press = () => {
    if (!ready) return;
    if (phase === 'idle') print();
    else if (phase === 'printed') {
      tear();
      settle(0, 260);
    } else if (phase === 'torn') next();
  };
  const action = { idle: 'Print receipt', printing: 'Printing', printed: 'Tear off', torn: 'New receipt', leaving: 'New receipt' }[phase];
  const status = ready
    ? { idle: 'Ready', printing: 'Printing', printed: 'Pull to tear', torn: 'All yours', leaving: 'Ready' }[phase]
    : 'Loading';
  const busy = !ready || phase === 'printing' || phase === 'leaving';
  const out = phase === 'printed' || phase === 'torn';
  const cut = phase === 'torn' || phase === 'leaving';

  return (
    <div ref={root} className={cn('relative w-full max-w-[340px] pb-10! select-none', className)}>
      {/* ------------------------------ Printer ------------------------------ */}
      <motion.div
        className="relative rounded-[30px] bg-[linear-gradient(180deg,var(--accent),var(--muted)_46%,var(--card))] p-4! pb-9! shadow-[inset_0_1.5px_0_rgba(255,255,255,0.16),inset_0_-3px_6px_rgba(0,0,0,0.5),0_30px_50px_-20px_#000] ring-1 ring-(--border-medium)"
        animate={{ y: phase === 'printing' && !reduce ? [0, 0.7, 0, 0.5, 0] : 0 }}
        transition={phase === 'printing' ? { duration: 0.22, repeat: Infinity, ease: 'linear' } : { duration: 0.1 }}
      >
        <div className="flex min-h-[74px] items-center justify-between gap-3 rounded-[18px] bg-[#0a0a0a] px-4! py-2! shadow-[inset_0_2px_7px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.1)]">
          <div className="min-w-0">
            <div className="truncate text-[12.5px] text-(--text-secondary)">{label}</div>
            <div className="text-[24px] leading-8 font-semibold tracking-[-0.035em] text-(--chart-3) tabular-nums">
              {ready ? <motion.span>{amountText}</motion.span> : '…'}
            </div>
          </div>
          <div role="status" className="flex shrink-0 items-center gap-2 text-[13px] text-(--text-secondary)">
            {status}
            <span
              aria-hidden
              className={cn(
                'size-2 rounded-full transition-[background-color,box-shadow] duration-200',
                busy
                  ? 'animate-pulse bg-(--primary) shadow-[0_0_8px_var(--primary)] motion-reduce:animate-none'
                  : 'bg-(--income-text) shadow-[0_0_8px_var(--income-text)]'
              )}
            />
          </div>
        </div>

        {controls && <div className="mt-3!">{controls}</div>}

        <button
          type="button"
          onClick={press}
          aria-disabled={busy}
          className={cn(
            'relative mt-3! h-[50px] w-full overflow-hidden rounded-[15px] bg-(--primary) text-[15.5px] font-semibold tracking-[-0.015em] text-(--primary-foreground) shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_3px_0_#7c421f,0_10px_16px_-6px_rgba(0,0,0,0.5)] transition-[transform,box-shadow] duration-100 outline-none focus-visible:ring-2 focus-visible:ring-(--foreground) focus-visible:ring-offset-2 focus-visible:ring-offset-(--muted)',
            busy ? 'cursor-default' : 'cursor-pointer active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_1px_0_#7c421f,0_4px_8px_-4px_rgba(0,0,0,0.5)]'
          )}
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={action}
              className={cn('absolute inset-0 grid place-items-center', busy && 'opacity-65!')}
              initial={{ opacity: 0, y: reduce ? 0 : 10, filter: 'blur(3px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: reduce ? 0 : -10, filter: 'blur(3px)' }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              {action}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Slot, with the stub that stays behind after tearing */}
        <div aria-hidden className="absolute inset-x-6 bottom-[13px] h-[11px] rounded-full bg-black shadow-[inset_0_2px_4px_#000,0_1px_0_rgba(255,255,255,0.16)]">
          {cut && <span className="absolute inset-x-[15px] top-[5px] h-[8px] bg-[#e9e3d4]" style={{ mask: UNCUT, WebkitMask: UNCUT }} />}
        </div>
      </motion.div>

      {/* ------------------------------- Paper ------------------------------- */}
      <div className="relative -mt-[19px]! px-[39px]!" style={{ clipPath: 'inset(0 -80px -260px -80px)' }}>
        <motion.div
          role="group"
          aria-label={paperLabel}
          inert={!out}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          style={{ transform: paper, opacity: fade, transformOrigin: '50% 0%' }}
          className={cn(
            'will-change-transform',
            phase === 'idle' && 'invisible',
            out && 'cursor-grab active:cursor-grabbing',
            // Swiping up over the paper still scrolls the page; pulling down tears it off
            phase === 'printed' ? '[touch-action:pan-down]' : 'touch-pan-y'
          )}
        >
          <div className="[filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.3))_drop-shadow(0_16px_16px_rgba(0,0,0,0.35))]">
            {/* Until it is torn there is more paper on the roll */}
            {!cut && <span aria-hidden className="absolute inset-x-0 -top-12 h-[49px] bg-[#f3eee2]" />}
            <div
              className="relative bg-[linear-gradient(180deg,#f3eee2,#fffdf8_40%,#f7f3e8)] px-5! pt-7! pb-8! font-mono text-[12px] leading-[19px] text-[#2a2926]"
              style={{ mask: cut ? CUT : UNCUT, WebkitMask: cut ? CUT : UNCUT }}
            >
              {children}
            </div>
          </div>
        </motion.div>
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-x-[39px] top-0 h-[18px] bg-[linear-gradient(180deg,rgba(40,32,16,0.42),rgba(40,32,16,0))] transition-opacity duration-150',
            (phase === 'idle' || cut) && 'opacity-0'
          )}
        />
      </div>
    </div>
  );
}

export default ReceiptPrinter;
