'use client';

import { useState } from 'react';
import { CaseProvider, useSelectedCase } from './case-context';
import { Sidebar, type PageId } from './Sidebar';
import { TopBar } from './TopBar';
import { ActiveCaseBanner } from './active-case-banner';
import { DashboardPage } from './pages/dashboard-page';
import { CaseArchivePage } from './pages/case-archive-page';
import { CaseFilePage } from './pages/case-file-page';
import { SuspectsPage } from './pages/suspects-page';
import { EvidencePage } from './pages/evidence-page';
import { TimelinePage } from './pages/timeline-page';
import { ConnectionsPage } from './pages/connections-page';
import { VerdictPage } from './pages/verdict-page';
import { ReportsPage } from './pages/reports-page';
import { SettingsPage } from './pages/settings-page';
import { useCaseDetail } from '@/lib/cases/client';

function Shell() {
  const [page, setPage] = useState<PageId>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { selectedCaseId, selectCase } = useSelectedCase();
  const { data: activeCase } = useCaseDetail(selectedCaseId);

  const openCase = (id: string) => {
    selectCase(id);
    setSearch('');
    setPage('casefile');
  };

  const needsCase = !selectedCaseId && !['dashboard', 'cases', 'settings'].includes(page);
  const current: PageId = needsCase ? 'cases' : page;

  return (
    <div className="min-h-screen bg-ink-950">
      <Sidebar
        page={current}
        onNavigate={setPage}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        activeCaseLabel={activeCase ? `${activeCase.id.toUpperCase()} · ${activeCase.title}` : null}
      />
      <div className="lg:pl-64">
        <TopBar
          caseId={selectedCaseId}
          onNavigate={setPage}
          onOpenMobileNav={() => setMobileOpen(true)}
          onSearch={setSearch}
        />
        <main className="grid-texture min-h-[calc(100vh-4rem)] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6">
            {selectedCaseId && !['dashboard', 'cases', 'settings'].includes(current) && (
              <ActiveCaseBanner caseId={selectedCaseId} onSwitch={() => setPage('cases')} />
            )}
            <div key={`${current}-${selectedCaseId}`} className="animate-fade-up">
              {current === 'dashboard' && <DashboardPage onOpenCase={openCase} onNavigate={setPage} />}
              {current === 'cases' && <CaseArchivePage onOpenCase={openCase} initialQuery={search} />}
              {selectedCaseId && current === 'casefile' && <CaseFilePage caseId={selectedCaseId} onNavigate={setPage} />}
              {selectedCaseId && current === 'suspects' && <SuspectsPage caseId={selectedCaseId} initialQuery={search} />}
              {selectedCaseId && current === 'evidence' && <EvidencePage caseId={selectedCaseId} />}
              {selectedCaseId && current === 'timeline' && <TimelinePage caseId={selectedCaseId} />}
              {selectedCaseId && current === 'connections' && <ConnectionsPage caseId={selectedCaseId} />}
              {selectedCaseId && current === 'verdict' && <VerdictPage caseId={selectedCaseId} onNavigate={setPage} />}
              {selectedCaseId && current === 'reports' && <ReportsPage caseId={selectedCaseId} />}
              {current === 'settings' && <SettingsPage />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export function InvestigationApp() {
  return (
    <CaseProvider>
      <Shell />
    </CaseProvider>
  );
}
