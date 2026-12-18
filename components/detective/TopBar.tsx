'use client';

import { useEffect, useRef, useState } from 'react';
import { Bell, Menu, Search, UserCircle } from 'lucide-react';
import { investigator } from '@/lib/investigator';
import { useTimeline } from '@/lib/cases/client';
import type { PageId } from './Sidebar';

const KIND_DOT: Record<string, string> = {
  incident: 'bg-blood-500 shadow-glow-sm',
  breakthrough: 'bg-blood-400',
  evidence: 'bg-sky-500',
  interrogation: 'bg-amber-500',
  status: 'bg-emerald-500',
};

export function TopBar({
  caseId,
  onNavigate,
  onOpenMobileNav,
  onSearch,
}: {
  caseId: string | null;
  onNavigate: (p: PageId) => void;
  onOpenMobileNav: () => void;
  onSearch: (q: string) => void;
}) {
  const [now, setNow] = useState<Date | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [search, setSearch] = useState('');
  const notifRef = useRef<HTMLDivElement>(null);
  const { data: timeline } = useTimeline(caseId);
  const feed = (timeline ?? []).slice(-4).reverse();

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const dateStr = now?.toLocaleDateString('en-US', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  const timeStr = now?.toLocaleTimeString('en-GB', { hour12: false });

  const submitSearch = () => {
    onSearch(search.trim());
    onNavigate(caseId ? 'suspects' : 'cases');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/[0.06] bg-ink-900/90 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onOpenMobileNav}
        className="rounded-sm border border-white/10 p-2 text-mist-500 transition-colors hover:text-mist-300 lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={16} />
      </button>

      <div className="relative max-w-md flex-1">
        <label htmlFor="global-search" className="sr-only">
          Search
        </label>
        <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist-600" />
        <input
          id="global-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return;
            submitSearch();
          }}
          placeholder={caseId ? 'Search suspects in this case...' : 'Search the case archive...'}
          className="w-full rounded-sm border border-white/[0.08] bg-ink-850 py-2 pl-9 pr-16 text-[13px] text-mist-300 placeholder:text-mist-600 outline-none transition-all duration-200 focus:border-blood-600/50 focus:shadow-glow-sm"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-mist-600">
          ENTER
        </span>
      </div>

      <div className="hidden items-center gap-2 rounded-sm border border-white/[0.08] bg-ink-850 px-3 py-1.5 md:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-blood-500 animate-pulse-slow" />
        <span className="font-mono text-[11px] tracking-wider text-mist-400">{dateStr ?? '—'}</span>
        <span className="font-mono text-[11px] font-semibold tracking-wider text-blood-400">{timeStr ?? '--:--:--'}</span>
      </div>

      <div ref={notifRef} className="relative">
        <button
          onClick={() => setNotifOpen((o) => !o)}
          className="relative rounded-sm border border-white/[0.08] bg-ink-850 p-2 text-mist-500 transition-all duration-200 hover:border-blood-600/40 hover:text-mist-300"
          aria-label="Case activity feed"
          aria-expanded={notifOpen}
        >
          <Bell size={16} />
          {feed.length > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blood-600 font-mono text-[9px] font-semibold text-mist-300 shadow-glow-sm">
              {feed.length}
            </span>
          )}
        </button>
        {notifOpen && (
          <div className="glass-panel absolute right-0 top-12 w-80 rounded-lg p-2 shadow-glow animate-fade-up">
            <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-mist-600">
              {caseId ? 'Latest case activity' : 'Priority feed'}
            </p>
            {feed.length === 0 && (
              <p className="px-3 pb-3 text-xs leading-relaxed text-mist-600">Select a case to receive its activity feed.</p>
            )}
            {feed.map((n) => (
              <button
                key={n.id}
                onClick={() => {
                  onNavigate('timeline');
                  setNotifOpen(false);
                }}
                className="block w-full rounded-sm px-3 py-2.5 text-left transition-colors duration-150 hover:bg-white/[0.04]"
              >
                <span className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${KIND_DOT[n.kind] ?? 'bg-mist-600'}`} />
                  <span className="text-[13px] font-medium text-mist-300">{n.title}</span>
                </span>
                <span className="mt-0.5 block line-clamp-2 pl-3.5 text-xs leading-relaxed text-mist-600">{n.description}</span>
                <span className="mt-1 block pl-3.5 font-mono text-[9px] uppercase tracking-widest text-mist-700">
                  {n.date} · {n.time}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => onNavigate('settings')}
        className="flex items-center gap-3 rounded-sm border border-white/[0.08] bg-ink-850 py-1.5 pl-1.5 pr-3 transition-all duration-200 hover:border-blood-600/40"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-blood-600/15 font-display text-xs font-semibold tracking-widest text-blood-400">
          {investigator.initials}
        </span>
        <span className="hidden text-left leading-tight sm:block">
          <span className="block text-[12px] font-medium text-mist-300">{investigator.name}</span>
          <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-mist-600">{investigator.rank}</span>
        </span>
        <UserCircle size={16} className="hidden text-mist-600 sm:block" />
      </button>
    </header>
  );
}
