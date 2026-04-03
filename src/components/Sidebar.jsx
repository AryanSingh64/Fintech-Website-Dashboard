import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Lightbulb, 
  Settings,
  Power,
  Sun,
  Moon,
  Download
} from 'lucide-react';

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const { activePage, theme } = state;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  const pageTitles = {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    insights: 'Insights',
  };

  return (
    <>
      {/* ─── Desktop Floating Sidebar ─── */}
      <aside className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 4L28 26H4L16 4Z" fill={theme === 'dark' ? '#FFFFFF' : '#111111'} />
              <circle cx="16" cy="19" r="3.5" fill={theme === 'dark' ? '#111111' : '#FFFFFF'} />
            </svg>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: item.id })}
              aria-label={`Navigate to ${item.label}`}
              title={item.label}
            >
              <item.icon size={18} />
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center', padding: '0 10px' }}>
          <button className="sidebar-link" title="Settings" aria-label="Settings">
            <Settings size={18} />
          </button>
          <button
            className="sidebar-link"
            title="Toggle theme"
            aria-label="Toggle theme"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </aside>



      {/* ─── Mobile Floating Bottom Pill Nav ─── */}
      <nav className="mobile-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`mobile-nav-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_PAGE', payload: item.id })}
            aria-label={item.label}
            title={item.label}
          >
            <item.icon size={20} />
          </button>
        ))}
      </nav>
    </>
  );
}
