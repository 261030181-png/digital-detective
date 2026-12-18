'use client';

import {
  LayoutDashboard,
  FolderSearch,
  FileText,
  Users,
  ShieldCheck,
  History,
  Share2,
  Gavel,
  FileBarChart,
  Settings,
  Crosshair,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type PageId =
  | 'dashboard'
  | 'cases'
  | 'casefile'
  | 'suspects'
  | 'evidence'
  | 'timeline'
  | 'connections'
  | 'verdict'
  | 'reports'
  | 'settings';

export const NAV_ITEMS: { id: PageId; label: string; icon: LucideIcon; requiresCase?: boolean }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'cases', label: 'Case Archive', icon: FolderSearch },
  { id: 'casefile', label: 'Case File', icon: FileText, requiresCase: true },
  { id: 'suspects', label: 'Suspects', icon: Users, requiresCase: true },
  { id: 'evidence', label: 'Evidence Vault', icon: ShieldCheck, requiresCase: true },
  { id: 'timeline', label: 'Investigation Timeline', icon: History, requiresCase: true },
  { id: 'connections', label: 'Connections Map', icon: Share2, requiresCase: true },
  { id: 'verdict', label: 'Submit Verdict', icon: Gavel, requiresCase: true },
  { id: 'reports', label: 'Reports', icon: FileBarChart, requiresCase: true },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({
  page,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  activeCaseLabel,
}: {
  page: PageId;
  onNavigate: (p: PageId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  activeCaseLabel: string | null;
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink-950/70 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/[0.06] bg-ink-900 transition-transform duration-300 ease-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-white/[0.06] px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-blood-600/50 bg-blood-600/10 shadow-glow-sm">
            <Crosshair size={18} className="text-blood-500 animate-flicker" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-mist-300">
              Digital<span className="text-blood-500">·</span>Detective
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-mist-600">Intelligence System v4.2</p>
          </div>
        </div>

        <nav aria-label="Primary" className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-5">
          {NAV_ITEMS.map(({ id, label, icon: Icon, requiresCase }) => {
            const isActive = page === id;
            const locked = requiresCase && !activeCaseLabel;
            return (
              <button
                key={id}
                disabled={locked}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  onNavigate(id);
                  onCloseMobile();
                }}
                className={`group relative flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left text-[13px] font-medium tracking-wide transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-35 ${
                  isActive ? 'bg-blood-600/10 text-mist-300' : 'text-mist-600 hover:bg-white/[0.04] hover:text-mist-400'
                }`}
              >
                <span
                  className={`absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-blood-500 transition-all duration-200 ${
                    isActive ? 'opacity-100 shadow-glow-sm' : 'opacity-0'
                  }`}
                />
                <Icon
                  size={16}
                  className={`transition-colors duration-200 ${isActive ? 'text-blood-500' : 'text-mist-600 group-hover:text-mist-500'}`}
                />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/[0.06] p-4">
          <div className="rounded-sm border border-blood-700/40 bg-blood-800/10 p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-blood-500">Active investigation</p>
            <p className="mt-1 truncate font-mono text-[11px] tracking-wider text-mist-500">
              {activeCaseLabel ?? 'NO CASE SELECTED'}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
