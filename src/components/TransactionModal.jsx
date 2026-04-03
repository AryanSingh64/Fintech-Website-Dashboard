import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { X } from 'lucide-react';

export default function TransactionModal({ editingTx, onClose }) {
  const { dispatch } = useApp();
  const isEditing = !!editingTx;
  const modalRef = useRef(null);
  const firstInputRef = useRef(null);

  const [form, setForm] = useState({
    description: editingTx?.description || '',
    amount: editingTx?.amount || '',
    category: editingTx?.category || 'food',
    type: editingTx?.type || 'expense',
    date: editingTx?.date || new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  // Focus first input on mount
  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  // Handle escape key
  useEffect(() => {
    function handleEscape(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Prevent body scroll and handle focus trap
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    function handleTabKey(e) {
      if (e.key !== 'Tab' || !modalRef.current) return;

      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener('keydown', handleTabKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleTabKey);
    };
  }, []);

  function validate() {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (!form.date) errs.date = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      amount: Number(form.amount),
    };

    if (isEditing) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: { ...payload, id: editingTx.id } });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload });
    }

    onClose(isEditing ? 'edited' : 'added');
  }

  const expenseCategories = CATEGORIES.filter(c =>
    !['salary', 'freelance', 'investment'].includes(c.id)
  );
  const incomeCategories = CATEGORIES.filter(c =>
    ['salary', 'freelance', 'investment', 'other'].includes(c.id)
  );
  const categoriesForType = form.type === 'income' ? incomeCategories : expenseCategories;

  return (
    <div className="modal-overlay" onClick={() => onClose()} role="presentation">
      <div
        className="modal"
        onClick={e => e.stopPropagation()}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 id="modal-title" className="modal-title">{isEditing ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button className="icon-btn" onClick={() => onClose()} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <div className="type-toggle">
              <button
                type="button"
                className={`type-toggle-btn ${form.type === 'expense' ? 'active expense-type' : ''}`}
                onClick={() => setForm({ ...form, type: 'expense', category: 'food' })}
              >
                Expense
              </button>
              <button
                type="button"
                className={`type-toggle-btn ${form.type === 'income' ? 'active income-type' : ''}`}
                onClick={() => setForm({ ...form, type: 'income', category: 'salary' })}
              >
                Income
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tx-desc">Description</label>
            <input
              id="tx-desc"
              ref={firstInputRef}
              className="form-input"
              type="text"
              placeholder="e.g., Grocery Shopping"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              style={errors.description ? { borderColor: 'var(--expense)' } : {}}
            />
            {errors.description && (
              <span style={{ fontSize: 12, color: 'var(--expense)', marginTop: 4 }}>{errors.description}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="tx-amount">Amount (₹)</label>
              <input
                id="tx-amount"
                className="form-input"
                type="number"
                placeholder="0"
                min="1"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
                style={errors.amount ? { borderColor: 'var(--expense)' } : {}}
              />
              {errors.amount && (
                <span style={{ fontSize: 12, color: 'var(--expense)', marginTop: 4 }}>{errors.amount}</span>
              )}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="tx-date">Date</label>
              <input
                id="tx-date"
                className="form-input"
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                style={errors.date ? { borderColor: 'var(--expense)' } : {}}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tx-category">Category</label>
            <select
              id="tx-category"
              className="form-input"
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
              style={{ cursor: 'pointer' }}
            >
              {categoriesForType.map(c => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={() => onClose()}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
