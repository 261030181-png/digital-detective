'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { X } from 'lucide-react';

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    pending: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    cold: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    closed: 'text-mist-500 border-mist-600/40 bg-mist-600/10',
    verified: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    disputed: 'text-blood-400 border-blood-500/30 bg-blood-500/10',
    critical: 'text-blood-400 border-blood-500/40 bg-blood-500/10 shadow-glow-sm',
    high: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
    medium: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    low: 'text-mist-500 border-mist-600/40 bg-mist-600/10',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${styles[status] ?? styles.low}`}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">{eyebrow}</p>
        <h2 className="mt-1 font-display text-xl font-medium uppercase tracking-[0.14em] text-mist-300">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function ProgressRing({ value, size = 56 }: { value: number; size?: number }) {
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#2c313b" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={value >= 75 ? '#d92f2f' : value >= 45 ? '#e08a2e' : '#3f9e6e'}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute font-mono text-xs font-medium text-mist-300">{value}%</span>
    </div>
  );
}

export function ProgressBar({ value }: { value: number }) {
  const color = value >= 75 ? 'bg-blood-500' : value >= 45 ? 'bg-amber-500' : 'bg-emerald-500';
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-ink-600">
      <div
        className={`h-full rounded-full ${color} transition-all duration-700 ease-out`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function SuspicionMeter({ score }: { score: number }) {
  const color = score >= 80 ? '#e84c4c' : score >= 55 ? '#e08a2e' : '#3f9e6e';
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className="text-mist-600">Suspicion</span>
        <span style={{ color }} className="text-sm font-semibold">
          {score}
          <span className="text-mist-600">/100</span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-600">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${score}%`, backgroundColor: color, boxShadow: `0 0 10px -2px ${color}` }}
        />
      </div>
    </div>
  );
}

export function Panel({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-white/[0.06] bg-ink-850/80 shadow-panel transition-colors duration-300 hover:border-white/[0.12] ${className}`}
    >
      {children}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  children,
  title,
  eyebrow,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
  eyebrow?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className="glass-panel relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-lg p-6 shadow-glow animate-fade-up">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm border border-white/10 p-1.5 text-mist-500 transition-colors hover:border-blood-500/50 hover:text-blood-400"
          aria-label="Close panel"
        >
          <X size={14} />
        </button>
        {eyebrow && (
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood-500">{eyebrow}</p>
        )}
        <h3 className="mt-1 mb-4 pr-8 font-display text-lg font-medium uppercase tracking-[0.12em] text-mist-300">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-ink-600 py-14 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mist-600">{label}</p>
    </div>
  );
}
