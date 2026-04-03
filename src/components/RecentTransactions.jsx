import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { ArrowRight, TrendingDown, TrendingUp, Circle, UtensilsCrossed, Home, ShoppingBag, Car, Zap, Gamepad2, Heart, GraduationCap, Plane, Banknote, Laptop } from 'lucide-react';

const iconMap = {
  UtensilsCrossed, Home, ShoppingBag, Car, Zap, Gamepad2, Heart, GraduationCap, Plane, Banknote, Laptop
};

function getCategoryIcon(iconName) {
  return iconMap[iconName] || Circle;
}

export default function RecentTransactions() {
  const { state, dispatch } = useApp();
  const { transactions } = state;

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  if (recent.length === 0) {
    return (
      <div className="recent-transactions animate-in">
        <div className="recent-header">
          <div className="card-title">Recent Transactions</div>
        </div>
        <div className="empty-state">
          <p>No transactions yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recent-transactions animate-in">
      <div className="recent-header">
        <div className="card-title">Recent Transactions</div>
        <button
          className="view-all-link"
          onClick={() => dispatch({ type: 'SET_PAGE', payload: 'transactions' })}
        >
          View all <ArrowRight size={14} />
        </button>
      </div>

      {recent.map(tx => {
        const cat = CATEGORIES.find(c => c.id === tx.category);
        const IconComp = getCategoryIcon(cat?.icon);

        return (
          <div key={tx.id} className="tx-item">
            <div
              className="tx-icon-wrap"
              style={{ background: `${cat?.color}18`, color: cat?.color }}
            >
              <IconComp size={20} />
            </div>
            <div className="tx-details">
              <div className="tx-name">{tx.description}</div>
              <div className="tx-meta">
                <span>{formatDate(tx.date)}</span>
                <span className="tx-category-tag">{cat?.label || tx.category}</span>
              </div>
            </div>
            <div className={`tx-amount ${tx.type}`}>
              {tx.type === 'income' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
            </div>
          </div>
        );
      })}
    </div>
  );
}
