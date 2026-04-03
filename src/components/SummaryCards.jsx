import { useMemo } from 'react';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

export default function SummaryCards({ transactions }) {
  const { totalIncome, totalExpenses, balance, savingsRate, incomeCount, expenseCount } = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
      savingsRate: income > 0 ? Math.round(((income - expenses) / income) * 100) : 0,
      incomeCount: transactions.filter(t => t.type === 'income').length,
      expenseCount: transactions.filter(t => t.type === 'expense').length,
    };
  }, [transactions]);

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  const cards = [
    {
      label: 'Total Balance',
      value: formatCurrency(balance),
      meta: `${transactions.length} total transactions`,
      icon: Wallet,
      type: 'balance',
      colorClass: '',
    },
    {
      label: 'Total Income',
      value: formatCurrency(totalIncome),
      meta: `${incomeCount} income entries`,
      icon: TrendingUp,
      type: 'income',
      colorClass: 'income-color',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      meta: `${expenseCount} expense entries`,
      icon: TrendingDown,
      type: 'expense',
      colorClass: 'expense-color',
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate}%`,
      meta: savingsRate >= 30 ? 'Great savings habit!' : savingsRate >= 15 ? 'Good progress' : 'Room to improve',
      icon: PiggyBank,
      type: 'savings',
      colorClass: '',
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card, i) => (
        <div key={card.type} className={`summary-card ${card.type} animate-in`}>
          <div className={`summary-icon ${card.type}`}>
            <card.icon />
          </div>
          <div className="summary-info">
            <div className="summary-label">{card.label}</div>
            <div className={`summary-value ${card.colorClass}`}>{card.value}</div>
            <div className="summary-meta">{card.meta}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
