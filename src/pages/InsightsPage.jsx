import { useApp } from '../context/AppContext';
import { CATEGORIES, monthlyData } from '../data/mockData';
import TopBar from '../components/TopBar';
import {
  TrendingUp, TrendingDown, Flame, BarChart3,
  PiggyBank, DollarSign, ArrowUpRight, ArrowDownRight,
  Receipt, Wallet
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine, Legend
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const income = payload.find(p => p.dataKey === 'income')?.value || 0;
  const expenses = payload.find(p => p.dataKey === 'expenses')?.value || 0;
  const savings = income - expenses;
  return (
    <div style={{
      background: 'var(--bg-card-elevated)',
      border: '1px solid var(--border-primary)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      boxShadow: 'var(--shadow-md)',
      fontSize: 13,
      backdropFilter: 'blur(16px)',
      minWidth: 160,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)', fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</div>
      {payload.map(entry => (
        <div key={entry.name} style={{
          display: 'flex', justifyContent: 'space-between', gap: 16, marginTop: 4,
          color: entry.color, fontFamily: 'var(--font-mono)',
        }}>
          <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontWeight: 500 }}>{entry.name}</span>
          <span style={{ fontWeight: 700 }}>₹{entry.value.toLocaleString('en-IN')}</span>
        </div>
      ))}
      {savings > 0 && (
        <div style={{
          display: 'flex', justifyContent: 'space-between', gap: 16, marginTop: 8,
          paddingTop: 8, borderTop: '1px solid var(--border-primary)',
          color: 'var(--income)', fontFamily: 'var(--font-mono)',
        }}>
          <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontWeight: 500 }}>Saved</span>
          <span style={{ fontWeight: 700 }}>₹{savings.toLocaleString('en-IN')}</span>
        </div>
      )}
    </div>
  );
}

export default function InsightsPage() {
  const { state } = useApp();
  const { transactions } = state;

  const expenses = transactions.filter(t => t.type === 'expense');
  const incomes = transactions.filter(t => t.type === 'income');
  const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
  const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);

  // Highest spending category
  const catTotals = {};
  expenses.forEach(t => {
    catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
  });
  const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCats[0];
  const topCatInfo = topCategory ? CATEGORIES.find(c => c.id === topCategory[0]) : null;
  const topCatPercent = topCategory ? Math.round((topCategory[1] / totalExpenses) * 100) : 0;

  // Monthly comparison
  const latest = monthlyData[monthlyData.length - 1];
  const prev = monthlyData[monthlyData.length - 2];
  const monthDiff = latest && prev ? latest.expenses - prev.expenses : 0;
  const monthDiffPercent = prev ? Math.round((Math.abs(monthDiff) / prev.expenses) * 100) : 0;

  // Average transaction
  const avgExpense = expenses.length > 0 ? Math.round(totalExpenses / expenses.length) : 0;

  // Top 3 biggest expenses
  const top3 = [...expenses].sort((a, b) => b.amount - a.amount).slice(0, 5);

  // Savings rate
  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
    : 0;

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    });
  }

  return (
    <>
      <TopBar title="Insights" subtitle="Understand your spending patterns" />

      <div className="insights-grid">
        {/* Highest Spending Category */}
        <div className="insight-card animate-in">
          <div className="insight-icon" style={{
            background: topCatInfo ? `${topCatInfo.color}18` : 'var(--accent-primary-soft)',
            color: topCatInfo?.color || 'var(--accent-primary)',
          }}>
            <Flame />
          </div>
          <div className="card-title">Top Spending Category</div>
          <div className="insight-highlight" style={{ color: topCatInfo?.color }}>
            {topCatInfo?.label || 'N/A'}
          </div>
          <div className="insight-description">
            {topCategory
              ? `You spent ${formatCurrency(topCategory[1])} on ${topCatInfo?.label} — that's ${topCatPercent}% of your total expenses.`
              : 'No expense data available.'}
          </div>
        </div>

        {/* Monthly Comparison */}
        <div className="insight-card animate-in">
          <div className="insight-icon" style={{
            background: monthDiff > 0 ? 'var(--expense-soft)' : 'var(--income-soft)',
            color: monthDiff > 0 ? 'var(--expense)' : 'var(--income)',
          }}>
            {monthDiff > 0 ? <ArrowUpRight /> : <ArrowDownRight />}
          </div>
          <div className="card-title">Monthly Comparison</div>
          <div className="insight-highlight" style={{
            color: monthDiff > 0 ? 'var(--expense)' : 'var(--income)',
          }}>
            {monthDiff > 0 ? '+' : '-'}{monthDiffPercent}%
          </div>
          <div className="insight-description">
            {latest && prev
              ? `You spent ${formatCurrency(Math.abs(monthDiff))} ${monthDiff > 0 ? 'more' : 'less'} in ${latest.month} compared to ${prev.month}.`
              : 'Not enough data for comparison.'}
          </div>
        </div>

        {/* Savings Rate */}
        <div className="insight-card animate-in">
          <div className="insight-icon" style={{
            background: 'var(--accent-secondary-soft)',
            color: 'var(--accent-secondary)',
          }}>
            <PiggyBank />
          </div>
          <div className="card-title">Savings Rate</div>
          <div className="insight-highlight" style={{
            color: savingsRate >= 30 ? 'var(--income)' : savingsRate >= 15 ? 'var(--accent-primary)' : 'var(--expense)',
          }}>
            {savingsRate}%
          </div>
          <div className="insight-description">
            {savingsRate >= 30
              ? 'Excellent! You\'re saving a healthy portion of your income.'
              : savingsRate >= 15
                ? 'Good progress! Try to push towards 30% savings.'
                : 'Your savings rate is low. Consider cutting expenses.'}
          </div>
        </div>

        {/* Average Transaction */}
        <div className="insight-card animate-in">
          <div className="insight-icon" style={{
            background: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}>
            <DollarSign />
          </div>
          <div className="card-title">Average Expense</div>
          <div className="insight-highlight">
            {formatCurrency(avgExpense)}
          </div>
          <div className="insight-description">
            Your average expense transaction value across {expenses.length} entries.
          </div>
        </div>

        {/* Income vs Expense — redesigned as a ratio card */}
        <div className="insight-card animate-in">
          <div className="insight-icon" style={{
            background: 'var(--income-soft)',
            color: 'var(--income)',
          }}>
            <Wallet />
          </div>
          <div className="card-title">Income vs Expenses</div>

          {/* Stacked ratio bar */}
          <div style={{ marginTop: 14 }}>
            <div style={{
              height: 10,
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-secondary)',
              overflow: 'hidden',
              display: 'flex',
              gap: 2,
            }}>
              <div style={{
                width: `${Math.round((totalExpenses / totalIncome) * 100)}%`,
                background: 'var(--expense)',
                borderRadius: 'var(--radius-full) 0 0 var(--radius-full)',
                transition: 'width 600ms ease',
              }} />
              <div style={{
                flex: 1,
                background: 'var(--income)',
                borderRadius: '0 var(--radius-full) var(--radius-full) 0',
                transition: 'width 600ms ease',
              }} />
            </div>
            {/* Labels below the bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, gap: 8 }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--expense)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>Spent</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{formatCurrency(totalExpenses)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{Math.round((totalExpenses / totalIncome) * 100)}% of income</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--accent-secondary)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>Saved</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{formatCurrency(totalIncome - totalExpenses)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{savingsRate}% rate</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--income)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>Earned</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{formatCurrency(totalIncome)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{incomes.length} entries</div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Expenses */}
        <div className="insight-card animate-in">
          <div className="insight-icon" style={{
            background: 'var(--expense-soft)',
            color: 'var(--expense)',
          }}>
            <Receipt />
          </div>
          <div className="card-title">Biggest Expenses</div>
          <div style={{ marginTop: 12 }}>
            {top3.map((tx, i) => {
              const cat = CATEGORIES.find(c => c.id === tx.category);
              return (
                <div key={tx.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '6px 0',
                  borderBottom: i < top3.length - 1 ? '1px solid var(--border-primary)' : 'none',
                  fontSize: 13,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--text-muted)',
                      width: 16,
                    }}>
                      {i + 1}.
                    </span>
                    <span style={{ fontWeight: 500 }}>{tx.description}</span>
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    color: 'var(--expense)',
                    fontSize: 13,
                  }}>
                    {formatCurrency(tx.amount)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Monthly Expenses Bar Chart */}
      <div className="chart-container animate-in">
        <div className="card-header">
          <div>
            <div className="card-title">Monthly Cash Flow</div>
            <div className="card-subtitle">Income vs expenses — last 6 months</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }} barGap={4} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-primary)" opacity={0.5} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'var(--text-muted)', fontWeight: 500 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
              tickFormatter={v => `₹${(v/1000).toFixed(0)}k`}
              dx={-4}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: 'var(--bg-secondary)', opacity: 0.5, radius: 8 }}
            />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 16, fontWeight: 500 }}
              iconType="circle"
              iconSize={8}
            />
            <Bar
              dataKey="income"
              name="Income"
              fill="var(--income)"
              radius={[6, 6, 2, 2]}
              maxBarSize={36}
              fillOpacity={0.9}
            />
            <Bar
              dataKey="expenses"
              name="Expenses"
              fill="var(--expense)"
              radius={[6, 6, 2, 2]}
              maxBarSize={36}
              fillOpacity={0.75}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
