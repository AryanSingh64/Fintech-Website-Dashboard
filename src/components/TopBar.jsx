import { useApp } from '../context/AppContext';
import { Download, Moon, Sun, FileJson, FileSpreadsheet, Calendar, ChevronDown, Eye, Shield, ArrowRight, Menu, X as CloseIcon } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function TopBar({ title, subtitle }) {
  const { state, dispatch } = useApp();
  const { role, theme } = state;
  const [exportOpen, setExportOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const exportRef = useRef(null);
  const roleRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (exportRef.current && !exportRef.current.contains(e.target)) setExportOpen(false);
      if (roleRef.current && !roleRef.current.contains(e.target)) setRoleOpen(false);
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target) && !e.target.closest('.mobile-hamburger')) setMobileMenuOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function exportData(format) {
    const { transactions } = state;
    let content, filename, type;
    if (format === 'json') {
      content = JSON.stringify(transactions, null, 2);
      filename = 'fintrack_transactions.json';
      type = 'application/json';
    } else {
      const headers = 'Date,Description,Category,Type,Amount\n';
      const rows = transactions.map(t =>
        `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`
      ).join('\n');
      content = headers + rows;
      filename = 'fintrack_transactions.csv';
      type = 'text/csv';
    }
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setExportOpen(false);
  }

  const now = new Date();
  const dayNum = now.getDate();
  const dayName = now.toLocaleDateString('en-IN', { weekday: 'short' }).toUpperCase();
  const monthName = now.toLocaleDateString('en-IN', { month: 'long' }).toUpperCase();

  return (
    <>
      <div className="top-bar-container">
        {/* Left: Logo & Title */}
        <div className="top-bar-left">
          <div className="top-bar-logo"></div>
          <h1 className="top-bar-title">{title.toUpperCase()}</h1>
        </div>

        {/* Center: Date & Action Pill (Hidden on mobile) */}
        <div className="top-bar-center mobile-hidden">
          <div className="center-pill">
            <div className="center-pill-date-circle">
              {dayNum}
            </div>
            <div className="center-pill-divider"></div>
            <div className="center-pill-date-text">
              {dayName},<br />
              {monthName}
            </div>
            <div className="center-pill-divider"></div>
            <button className="center-pill-primary-btn">
              <span className="center-pill-btn-text">{subtitle || 'Show overview'}</span> <ArrowRight size={14} style={{ flexShrink: 0 }} />
            </button>
            <button className="center-pill-icon-btn" aria-label="Calendar">
              <Calendar size={16} />
            </button>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="top-bar-right">
          
          {/* Export Dropdown (Hidden on mobile) */}
          <div className="export-menu mobile-hidden" ref={exportRef}>
            <button
              className="top-action-btn"
              onClick={() => setExportOpen(!exportOpen)}
              aria-label="Export data"
            >
              <Download size={18} />
            </button>
            {exportOpen && (
              <div className="export-dropdown">
                <button className="export-option" onClick={() => exportData('csv')}>
                  <FileSpreadsheet /> Export CSV
                </button>
                <button className="export-option" onClick={() => exportData('json')}>
                  <FileJson /> Export JSON
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle (Always visible) */}
          <button
            className="top-action-btn"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          {/* Hamburger (Mobile only) */}
          <button 
            className="top-action-btn mobile-hamburger" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <CloseIcon size={18} /> : <Menu size={18} />}
          </button>

          {/* User Pill (Hidden on mobile) */}
          <div className="top-user-menu mobile-hidden" ref={roleRef}>
            <button 
              className="top-user-pill"
              onClick={() => setRoleOpen(!roleOpen)}
            >
              <div className="top-user-dot" style={{
                background: role === 'admin' ? '#FF4D4D' : '#94A3B8'
              }}></div>
              <div className="top-user-details">
                <span className="top-user-name">ARYAN SINGH</span>
                <span className="top-user-id">
                  {role === 'admin' ? 'ADMIN ROLE' : 'VIEWER ROLE'}
                </span>
              </div>
            </button>
            {roleOpen && (
              <div className="user-role-dropdown" style={{ top: '100%', right: 0, position: 'absolute', marginTop: '8px' }}>
                <button
                  className={`user-role-option ${role === 'admin' ? 'active' : ''}`}
                  onClick={() => { dispatch({ type: 'SET_ROLE', payload: 'admin' }); setRoleOpen(false); }}
                >
                  <Shield size={15} />
                  <div>
                    <div style={{ fontWeight: 600 }}>Admin</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>Full access</div>
                  </div>
                </button>
                <button
                  className={`user-role-option ${role === 'viewer' ? 'active' : ''}`}
                  onClick={() => { dispatch({ type: 'SET_ROLE', payload: 'viewer' }); setRoleOpen(false); }}
                >
                  <Eye size={15} />
                  <div>
                    <div style={{ fontWeight: 600 }}>Viewer</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>Read only</div>
                  </div>
                </button>
              </div>
            )}
          </div>
          
          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
             <div className="mobile-dropdown-menu" ref={mobileMenuRef}>
                 <div className="mobile-menu-item" onClick={() => exportData('csv')}>
                    <FileSpreadsheet size={16} /> Export CSV
                 </div>
                 <div className="mobile-menu-item" onClick={() => exportData('json')}>
                    <FileJson size={16} /> Export JSON
                 </div>
                 <div className="mobile-menu-divider"></div>
                 <div className="mobile-menu-title">ROLE</div>
                 <div 
                   className={`mobile-menu-item ${role === 'admin' ? 'active' : ''}`}
                   onClick={() => { dispatch({ type: 'SET_ROLE', payload: 'admin' }); setMobileMenuOpen(false); }}
                 >
                    <Shield size={16} /> Admin Menu (Full Access)
                 </div>
                 <div 
                   className={`mobile-menu-item ${role === 'viewer' ? 'active' : ''}`}
                   onClick={() => { dispatch({ type: 'SET_ROLE', payload: 'viewer' }); setMobileMenuOpen(false); }}
                 >
                    <Eye size={16} /> Viewer Menu (Read Only)
                 </div>
             </div>
          )}

        </div>
      </div>
    </>
  );
}
