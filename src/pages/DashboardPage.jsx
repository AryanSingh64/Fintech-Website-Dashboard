import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import SummaryCards from '../components/SummaryCards';
import CashFlowChart from '../components/CashFlowChart';
import SpendingChart from '../components/SpendingChart';
import RecentTransactions from '../components/RecentTransactions';

export default function DashboardPage() {
  const { state } = useApp();
  const { transactions } = state;

  const now = new Date();
  const monthYear = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <>
      <TopBar title="Dashboard" subtitle="Here's your financial overview" />
      <SummaryCards transactions={transactions} />

      <div className="charts-grid">
        <CashFlowChart />
        <SpendingChart transactions={transactions} />
      </div>

      <RecentTransactions />
    </>
  );
}
