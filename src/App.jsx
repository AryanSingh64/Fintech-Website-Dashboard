import { AppProvider, useApp } from './context/AppContext';
import { lazy, Suspense } from 'react';
import Sidebar from './components/Sidebar';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const TransactionsPage = lazy(() => import('./pages/TransactionsPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));

import MosaicTransition from './components/MosaicTransition';
import BackgroundBlobs from './components/BackgroundBlobs';

function AppContent() {
  const { state } = useApp();
  const { activePage } = state;

  return (
    <div className="app-layout">
      <BackgroundBlobs />
      <MosaicTransition />
      <Sidebar />
      <main className="main-content">
        <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-muted)' }}>Loading...</div>}>
          {activePage === 'dashboard' && <DashboardPage />}
          {activePage === 'transactions' && <TransactionsPage />}
          {activePage === 'insights' && <InsightsPage />}
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
