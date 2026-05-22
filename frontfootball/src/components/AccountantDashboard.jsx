import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import FinanceManagement from './FinanceManagement';
import ReportsView from './ReportsView';

/* ── Inline SVG icons ── */
function BallIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a10 10 0 0 1 0 20M12 2a10 10 0 0 0 0 20M2 12h20M6.5 4.5l2.5 4M15 4.5l-2.5 4M6.5 19.5L9 15.5M17.5 19.5L15 15.5M9 8.5h6l1.5 4.5-4.5 3-4.5-3L9 8.5z"/>
    </svg>
  );
}
function CoinIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v2m0 8v2M9.5 9.5C9.5 8.1 10.6 7 12 7s2.5 1.1 2.5 2.5c0 2-2.5 2.5-2.5 4.5 0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5"/>
    </svg>
  );
}
function FileIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <line x1="10" y1="9" x2="8" y2="9"/>
    </svg>
  );
}
function LogoutIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  );
}
function LockIcon({ size = 13, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2"/>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
    </svg>
  );
}

const MENU = [
  { id: 'finance', label: 'Financial Transactions', Icon: CoinIcon,  accent: '#22C55E', Component: FinanceManagement },
  { id: 'reports', label: 'Financial Reports',      Icon: FileIcon,   accent: '#3B82F6', Component: ReportsView },
];

const AccountantDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('finance');

  const active = MENU.find(m => m.id === activeTab);
  const ActiveComponent = active?.Component;

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'A';

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=DM+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        .ad-root {
          display: flex;
          height: 100vh;
          background: #080E1A;
          color: #E8EDF5;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        /* ── SIDEBAR ── */
        .ad-sidebar {
          width: 256px;
          background: #0C1526;
          border-right: 0.5px solid rgba(255,255,255,0.07);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        /* Logo */
        .ad-logo {
          padding: 20px 18px 16px;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
          display: flex; align-items: center; gap: 10px;
        }
        .ad-logo-icon {
          width: 32px; height: 32px; border-radius: 8px;
          background: linear-gradient(135deg,#3B82F6,#22C55E);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ad-logo-name { font-size: 14.5px; font-weight: 700; color: #E8EDF5; letter-spacing: -0.02em; }
        .ad-logo-sub  { font-size: 10.5px; color: rgba(255,255,255,0.28); letter-spacing: 0.05em; text-transform: uppercase; margin-top: 1px; }

        /* Nav */
        .ad-nav { flex: 1; padding: 14px 10px; display: flex; flex-direction: column; gap: 3px; }
        .ad-nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 13.5px; font-weight: 500;
          color: rgba(255,255,255,0.35);
          cursor: pointer; border: none; background: none;
          font-family: 'DM Sans', sans-serif;
          width: 100%; text-align: left;
          transition: background 0.15s, color 0.15s;
          position: relative;
        }
        .ad-nav-item:hover { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.65); }
        .ad-nav-item.active { color: #E8EDF5; background: rgba(255,255,255,0.06); }
        .ad-nav-icon-wrap {
          width: 28px; height: 28px; border-radius: 7px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: background 0.15s;
        }
        .ad-nav-dot {
          margin-left: auto;
          width: 5px; height: 5px; border-radius: 50%;
          animation: ad-pulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes ad-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.7)} }
        .ad-nav-bar {
          position: absolute; left: 0; top: 50%;
          transform: translateY(-50%);
          width: 3px; height: 18px; border-radius: 0 3px 3px 0;
          opacity: 0; transition: opacity 0.15s;
        }
        .ad-nav-item.active .ad-nav-bar { opacity: 1; }

        /* Profile */
        .ad-profile {
          border-top: 0.5px solid rgba(255,255,255,0.06);
          padding: 14px 10px 10px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .ad-profile-row { display: flex; align-items: center; gap: 10px; padding: 0 4px; }
        .ad-avatar {
          width: 34px; height: 34px; border-radius: 50%;
          background: linear-gradient(135deg,#3B82F6,#22C55E);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700; color: #fff; flex-shrink: 0;
        }
        .ad-profile-name { font-size: 13px; font-weight: 600; color: #E8EDF5; }
        .ad-profile-role {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: 10.5px; color: #22C55E;
          background: rgba(34,197,94,0.1);
          border: 0.5px solid rgba(34,197,94,0.22);
          border-radius: 20px; padding: 2px 8px; font-weight: 500;
        }
        .ad-role-dot { width: 5px; height: 5px; border-radius: 50%; background: #22c55e; animation: ad-pulse 2s ease-in-out infinite; }

        .ad-logout {
          display: flex; align-items: center; justify-content: center; gap: 7px;
          padding: 9px;
          background: rgba(239,68,68,0.08);
          border: 0.5px solid rgba(239,68,68,0.18);
          border-radius: 9px;
          font-size: 13px; font-weight: 500; color: #f87171;
          cursor: pointer; transition: background 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .ad-logout:hover { background: rgba(239,68,68,0.15); }

        /* ── MAIN ── */
        .ad-main { flex: 1; overflow-y: auto; padding: 28px; }
        .ad-inner { max-width: 960px; margin: 0 auto; }

        /* Page header */
        .ad-page-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          margin-bottom: 20px;
          animation: ad-fadein 0.35s ease both;
        }
        @keyframes ad-fadein { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .ad-page-title { font-size: 24px; font-weight: 700; color: #E8EDF5; letter-spacing: -0.025em; }
        .ad-page-sub   { font-size: 13px; color: rgba(255,255,255,0.3); margin-top: 4px; }
        .ad-ledger-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(34,197,94,0.08);
          border: 0.5px solid rgba(34,197,94,0.2);
          border-radius: 20px; padding: 6px 13px;
          font-size: 12px; color: #4ade80; font-weight: 500;
        }
        .ad-ledger-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; animation: ad-pulse 2s ease-in-out infinite; }

        /* Content card */
        .ad-card {
          background: #0C1526;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 16px; overflow: hidden;
          animation: ad-fadein 0.4s ease 0.06s both;
        }
        .ad-card-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 22px;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
        }
        .ad-card-title {
          display: flex; align-items: center; gap: 9px;
          font-size: 14.5px; font-weight: 600; color: #E8EDF5;
        }
        .ad-card-icon {
          width: 30px; height: 30px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
        }
        .ad-audit-tag {
          display: inline-flex; align-items: center; gap: 5px;
          background: rgba(255,255,255,0.04);
          border: 0.5px solid rgba(255,255,255,0.08);
          border-radius: 20px; padding: 4px 11px;
          font-size: 11.5px; color: rgba(255,255,255,0.3); font-weight: 500;
        }
        .ad-card-body { padding: 22px; color: #E8EDF5; }

        /* ===== MODERN INPUT & TEXT STYLES ===== */
        /* Scope wrapper for all input fields inside the main content area */
        .accountant-input-scope input,
        .accountant-input-scope textarea,
        .accountant-input-scope select {
          background-color: #F9FAFB !important;
          border: 1px solid #D1D5DB !important;
          color: #111827 !important;
          border-radius: 0.5rem !important;
          padding: 0.5rem 0.75rem !important;
          transition: all 0.2s ease !important;
          font-size: 0.875rem !important;
          width: 100% !important;
        }

        .accountant-input-scope input:focus,
        .accountant-input-scope textarea:focus,
        .accountant-input-scope select:focus {
          border-color: #3B82F6 !important;
          outline: none !important;
          box-shadow: 0 0 0 3px #93C5FD !important;
        }

        .accountant-input-scope input::placeholder,
        .accountant-input-scope textarea::placeholder {
          color: #9CA3AF !important;
        }

        /* Text & Labels */
        .accountant-input-scope {
          color: #111827; /* default text for forms */
        }

        .accountant-input-scope label,
        .accountant-input-scope .label,
        .accountant-input-scope .form-label {
          color: #1F2937 !important;
          font-weight: 500;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
          display: inline-block;
        }

        .accountant-input-scope .secondary-text,
        .accountant-input-scope .helper-text,
        .accountant-input-scope .form-text,
        .accountant-input-scope small,
        .accountant-input-scope .text-muted {
          color: #374151 !important;
          font-size: 0.75rem;
        }

        /* Table and general text inside forms */
        .accountant-input-scope p,
        .accountant-input-scope span:not(.badge):not(.icon),
        .accountant-input-scope td,
        .accountant-input-scope th {
          color: #111827;
        }

        /* Checkboxes & radios */
        .accountant-input-scope input[type="checkbox"],
        .accountant-input-scope input[type="radio"] {
          width: auto !important;
          accent-color: #3B82F6;
          box-shadow: none;
        }
      `}</style>

      <div className="ad-root">
        {/* ── SIDEBAR ── */}
        <aside className="ad-sidebar">
          {/* Logo */}
          <div className="ad-logo">
            <div className="ad-logo-icon">
              <BallIcon size={16} color="#fff" />
            </div>
            <div>
              <div className="ad-logo-name">Football Club</div>
              <div className="ad-logo-sub">Accountant Portal</div>
            </div>
          </div>

          {/* Nav */}
          <nav className="ad-nav">
            {MENU.map(({ id, label, Icon, accent }) => (
              <button
                key={id}
                className={`ad-nav-item${activeTab === id ? ' active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <span
                  className="ad-nav-bar"
                  style={{ background: accent }}
                />
                <div
                  className="ad-nav-icon-wrap"
                  style={activeTab === id ? { background: `${accent}1A` } : {}}
                >
                  <Icon size={14} color={activeTab === id ? accent : 'rgba(255,255,255,0.3)'} />
                </div>
                {label}
                {activeTab === id && (
                  <span className="ad-nav-dot" style={{ background: accent }} />
                )}
              </button>
            ))}
          </nav>

          {/* Profile + logout */}
          <div className="ad-profile">
            <div className="ad-profile-row">
              <div className="ad-avatar">{initials}</div>
              <div>
                <div className="ad-profile-name">{user?.name || 'Accountant'}</div>
                <div className="ad-profile-role">
                  <span className="ad-role-dot" />
                  Accountant
                </div>
              </div>
            </div>
            <button className="ad-logout" onClick={logout}>
              <LogoutIcon size={14} color="#f87171" />
              Sign out
            </button>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <main className="ad-main">
          {/* Wrap content with input style scope */}
          <div className="accountant-input-scope">
            <div className="ad-inner">
              {/* Page header */}
              <div className="ad-page-header">
                <div>
                  <div className="ad-page-title">Finance Dashboard</div>
                  <div className="ad-page-sub">Manage transactions and generate reports</div>
                </div>
                <div className="ad-ledger-badge">
                  <span className="ad-ledger-dot" />
                  Ledger Active
                </div>
              </div>

              {/* Content card */}
              <div className="ad-card">
                <div className="ad-card-header">
                  <div className="ad-card-title">
                    <div
                      className="ad-card-icon"
                      style={{ background: `${active?.accent}1A` }}
                    >
                      {active && <active.Icon size={15} color={active.accent} />}
                    </div>
                    {active?.label}
                  </div>
                  <div className="ad-audit-tag">
                    <LockIcon size={11} color="rgba(255,255,255,0.3)" />
                    Secure Audit Trail
                  </div>
                </div>
                <div className="ad-card-body">
                  {ActiveComponent && <ActiveComponent />}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AccountantDashboard;