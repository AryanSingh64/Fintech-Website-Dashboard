import { useState } from 'react';
import { useApp, useFilteredTransactions } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import TopBar from '../components/TopBar';
import TransactionModal from '../components/TransactionModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import Toast from '../components/Toast';
import {
  Search, X, Plus, Pencil, Trash2, Inbox,
  TrendingUp, TrendingDown, Circle, UtensilsCrossed, Home,
  ShoppingBag, Car, Zap, Gamepad2, Heart, GraduationCap,
  Plane, Banknote, Laptop
} from 'lucide-react';

const iconMap = {
  UtensilsCrossed, Home, ShoppingBag, Car, Zap, Gamepad2,
  Heart, GraduationCap, Plane, Banknote, Laptop,
};

function getCategoryIcon(iconName) {
  return iconMap[iconName] || Circle;
}

export default function TransactionsPage() {
  const { state, dispatch } = useApp();
  const { role, searchQuery, filters, sortBy } = state;
  const filtered = useFilteredTransactions();

  const [showModal, setShowModal] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deletingTx, setDeletingTx] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 10;

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  function addToast(message, type = 'success') {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  }

  function handleModalClose(action) {
    setShowModal(false);
    setEditingTx(null);
    if (action === 'added') addToast('Transaction added successfully!');
    if (action === 'edited') addToast('Transaction updated successfully!');
  }

  function handleDelete() {
    dispatch({ type: 'DELETE_TRANSACTION', payload: deletingTx.id });
    setDeletingTx(null);
    addToast('Transaction deleted', 'error');
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  const hasActiveFilters = searchQuery || filters.type !== 'all' || filters.category !== 'all';

  return (
    <>
      <TopBar title="Transactions" subtitle="Manage your financial records" />

      {/* Toolbar */}
      <div className="tx-toolbar">
        {/* Row 1: Search + Add */}
        <div className="tx-toolbar-top">
          <div className="search-box" style={{ flex: 1 }}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
            />
          </div>

          {role === 'admin' && (
            <button className="add-tx-btn" onClick={() => setShowModal(true)}>
              <Plus size={16} /> <span className="add-tx-label">Add</span>
            </button>
          )}
        </div>

        {/* Row 2: Filter pills */}
        <div className="tx-toolbar-filters">
          <select
            className="filter-select"
            value={filters.type}
            onChange={e => dispatch({ type: 'SET_FILTER', payload: { type: e.target.value } })}
            aria-label="Filter by type"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            className="filter-select"
            value={filters.category}
            onChange={e => dispatch({ type: 'SET_FILTER', payload: { category: e.target.value } })}
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sortBy}
            onChange={e => dispatch({ type: 'SET_SORT', payload: e.target.value })}
            aria-label="Sort transactions"
          >
            <option value="date-desc">Newest</option>
            <option value="date-asc">Oldest</option>
            <option value="amount-desc">Highest</option>
            <option value="amount-asc">Lowest</option>
          </select>

          {hasActiveFilters && (
            <button
              className="clear-filters-btn"
              onClick={() => dispatch({ type: 'CLEAR_FILTERS' })}
            >
              <X size={12} /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Results info */}
      <div style={{
        fontSize: 13,
        color: 'var(--text-muted)',
        marginBottom: 'var(--space-4)',
      }}>
        Showing {paginated.length} of {filtered.length} transactions
        {hasActiveFilters ? ' (filtered)' : ''}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="tx-table-wrap">
          <div className="empty-state">
            <Inbox />
            <h3>No transactions found</h3>
            <p>
              {hasActiveFilters
                ? 'Try adjusting your search or filters'
                : 'Add your first transaction to get started'}
            </p>
            {role === 'admin' && !hasActiveFilters && (
              <button
                className="add-tx-btn"
                style={{ marginTop: 16 }}
                onClick={() => setShowModal(true)}
              >
                <Plus size={16} /> Add Transaction
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="tx-table-wrap">
          <table className="tx-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Date</th>
                <th>Category</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                {role === 'admin' && <th style={{ textAlign: 'right' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paginated.map(tx => {
                const cat = CATEGORIES.find(c => c.id === tx.category);
                const IconComp = getCategoryIcon(cat?.icon);

                return (
                  <tr key={tx.id}>
                    <td data-label="Description">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div
                          className="tx-icon-wrap"
                          style={{
                            background: `${cat?.color}18`,
                            color: cat?.color,
                            width: 36,
                            height: 36,
                          }}
                        >
                          <IconComp size={16} />
                        </div>
                        <span className="tx-table-desc">{tx.description}</span>
                      </div>
                    </td>
                    <td className="tx-table-date" data-label="Date">{formatDate(tx.date)}</td>
                    <td data-label="Category">
                      <span
                        className="tx-category-tag"
                        style={{ background: `${cat?.color}18`, color: cat?.color }}
                      >
                        {cat?.label || tx.category}
                      </span>
                    </td>
                    <td data-label="Type">
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 13,
                        fontWeight: 500,
                        color: tx.type === 'income' ? 'var(--income)' : 'var(--expense)',
                      }}>
                        {tx.type === 'income' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {tx.type === 'income' ? 'Income' : 'Expense'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }} data-label="Amount">
                      <span className={`tx-table-amount ${tx.type}`}>
                        {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                      </span>
                    </td>
                    {role === 'admin' && (
                      <td style={{ textAlign: 'right' }} data-label="Actions">
                        <div className="tx-table-actions" style={{ justifyContent: 'flex-end' }}>
                          <button
                            className="tx-action-btn"
                            onClick={() => { setEditingTx(tx); setShowModal(true); }}
                            aria-label="Edit transaction"
                          >
                            <Pencil />
                          </button>
                          <button
                            className="tx-action-btn delete"
                            onClick={() => setDeletingTx(tx)}
                            aria-label="Delete transaction"
                          >
                            <Trash2 />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 8,
          marginTop: 20,
        }}>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-primary)',
                background: currentPage === i + 1 ? 'var(--accent-primary)' : 'var(--bg-card)',
                color: currentPage === i + 1 ? 'white' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* Modals */}
      {showModal && (
        <TransactionModal
          editingTx={editingTx}
          onClose={handleModalClose}
        />
      )}

      {deletingTx && (
        <DeleteConfirmModal
          transaction={deletingTx}
          onConfirm={handleDelete}
          onCancel={() => setDeletingTx(null)}
        />
      )}

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(t => (
          <Toast
            key={t.id}
            message={t.message}
            type={t.type}
            onDismiss={() => setToasts(prev => prev.filter(x => x.id !== t.id))}
          />
        ))}
      </div>
    </>
  );
}
