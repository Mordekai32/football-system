import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../api';
import AttendanceManagement from './AttendanceManagement';
import TrainingManagement from './TrainingManagement';

/* ── Inline SVG icons (unchanged) ── */
function BallIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a10 10 0 0 1 0 20M12 2a10 10 0 0 0 0 20M2 12h20M6.5 4.5l2.5 4M15 4.5l-2.5 4M6.5 19.5L9 15.5M17.5 19.5L15 15.5M9 8.5h6l1.5 4.5-4.5 3-4.5-3L9 8.5z"/>
    </svg>
  );
}
function ClipboardIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
      <rect x="8" y="2" width="8" height="4" rx="1"/>
    </svg>
  );
}
function CalendarIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}
function UsersIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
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
function ShieldIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );
}

const TABS = [
  { id: 'attendance', label: 'Record Attendance', Icon: ClipboardIcon, accent: '#22C55E' },
  { id: 'trainings',  label: 'Training Schedules', Icon: CalendarIcon, accent: '#3B82F6' },
];

const CoachDashboard = () => {
  const { user, logout } = useAuth();
  const [players, setPlayers] = useState([]);
  const [activeTab, setActiveTab] = useState('attendance');

  useEffect(() => { fetchPlayers(); }, []);

  const fetchPlayers = async () => {
    try {
      const res = await api.get('/players');
      setPlayers(res.data);
    } catch (_) {}
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'C';

  const activeAccent = TABS.find(t => t.id === activeTab)?.accent ?? '#22C55E';

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=DM+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        .cd-root {
          min-height: 100vh;
          background: #080E1A;
          color: #E8EDF5;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── TOPBAR ── */
        .cd-topbar {
          background: #0C1526;
          border-bottom: 0.5px solid rgba(255,255,255,0.07);
          position: sticky; top: 0; z-index: 40;
          height: 58px;
          display: flex; align-items: center;
        }
        .cd-topbar-inner {
          max-width: 1100px; margin: 0 auto;
          width: 100%; padding: 0 28px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px;
        }
        .cd-topbar-logo {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none;
        }
        .cd-logo-icon {
          width: 30px; height: 30px; border-radius: 7px;
          background: linear-gradient(135deg,#3B82F6,#22C55E);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .cd-logo-name {
          font-size: 14.5px; font-weight: 700; color: #E8EDF5;
          letter-spacing: -0.02em;
        }
        .cd-logo-role {
          font-size: 10.5px; color: rgba(255,255,255,0.3);
          letter-spacing: 0.05em; text-transform: uppercase;
        }

        /* topbar right */
        .cd-topbar-right { display: flex; align-items: center; gap: 12px; }
        .cd-user-chip {
          display: flex; align-items: center; gap: 9px;
          background: rgba(255,255,255,0.04);
          border: 0.5px solid rgba(255,255,255,0.08);
          border-radius: 20px; padding: 5px 12px 5px 6px;
        }
        .cd-user-avatar {
          width: 26px; height: 26px; border-radius: 50%;
          background: linear-gradient(135deg,#3B82F6,#22C55E);
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: 700; color: #fff; flex-shrink: 0;
        }
        .cd-user-name { font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.7); }
        .cd-user-badge {
          display: inline-flex; align-items: center; gap: 4px;
          background: rgba(34,197,94,0.1);
          border: 0.5px solid rgba(34,197,94,0.22);
          border-radius: 20px; padding: 2px 8px;
          font-size: 10.5px; color: #4ade80; font-weight: 500; letter-spacing: 0.04em;
        }
        .cd-role-dot { width: 5px; height: 5px; border-radius: 50%; background: #22c55e; animation: cd-pulse 2s ease-in-out infinite; }
        @keyframes cd-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.7)} }

        .cd-logout-btn {
          display: flex; align-items: center; gap: 7px;
          padding: 7px 13px;
          background: rgba(239,68,68,0.08);
          border: 0.5px solid rgba(239,68,68,0.18);
          border-radius: 8px;
          font-size: 13px; font-weight: 500; color: #f87171;
          cursor: pointer; transition: background 0.15s;
          font-family: 'DM Sans', sans-serif; white-space: nowrap;
        }
        .cd-logout-btn:hover { background: rgba(239,68,68,0.15); }

        /* ── BODY ── */
        .cd-body { max-width: 1100px; margin: 0 auto; padding: 28px 28px 56px; }

        /* Page header */
        .cd-page-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          margin-bottom: 22px;
          animation: cd-fadein 0.35s ease both;
        }
        @keyframes cd-fadein { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .cd-page-title { font-size: 24px; font-weight: 700; color: #E8EDF5; letter-spacing: -0.025em; line-height: 1.2; }
        .cd-page-sub { font-size: 13px; color: rgba(255,255,255,0.3); margin-top: 4px; }
        .cd-player-badge {
          display: flex; align-items: center; gap: 6px;
          background: rgba(255,255,255,0.04);
          border: 0.5px solid rgba(255,255,255,0.08);
          border-radius: 20px; padding: 6px 13px;
          font-size: 12px; color: rgba(255,255,255,0.4);
        }

        /* ── TAB CARD ── */
        .cd-card {
          background: #0C1526;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 16px; overflow: hidden;
          animation: cd-fadein 0.4s ease 0.05s both;
        }

        /* Tab strip */
        .cd-tabs {
          display: flex;
          border-bottom: 0.5px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.02);
          padding: 0 6px;
        }
        .cd-tab {
          display: flex; align-items: center; gap: 8px;
          padding: 14px 18px;
          font-size: 13.5px; font-weight: 500;
          color: rgba(255,255,255,0.35);
          border: none; background: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          transition: color 0.15s;
          white-space: nowrap;
        }
        .cd-tab:hover { color: rgba(255,255,255,0.65); }
        .cd-tab.active { color: #E8EDF5; }
        .cd-tab-bar {
          position: absolute; bottom: 0; left: 18px; right: 18px;
          height: 2px; border-radius: 2px 2px 0 0;
          opacity: 0; transition: opacity 0.15s;
        }
        .cd-tab.active .cd-tab-bar { opacity: 1; }
        .cd-tab-icon-wrap {
          width: 26px; height: 26px; border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s;
        }

        /* Tab content */
        .cd-tab-content { padding: 24px; }

        /* ===== MODERN INPUT & TEXT STYLES ===== */
        /* Scope wrapper for all input fields inside the coach forms */
        .coach-input-scope input,
        .coach-input-scope textarea,
        .coach-input-scope select {
          background-color: #F9FAFB !important;
          border: 1px solid #D1D5DB !important;
          color: #111827 !important;
          border-radius: 0.5rem !important;
          padding: 0.5rem 0.75rem !important;
          transition: all 0.2s ease !important;
          font-size: 0.875rem !important;
          width: 100% !important;
        }

        .coach-input-scope input:focus,
        .coach-input-scope textarea:focus,
        .coach-input-scope select:focus {
          border-color: #3B82F6 !important;
          outline: none !important;
          box-shadow: 0 0 0 3px #93C5FD !important;
        }

        .coach-input-scope input::placeholder,
        .coach-input-scope textarea::placeholder {
          color: #9CA3AF !important;
        }

        /* Text & Labels */
        .coach-input-scope {
          color: #111827; /* default text for forms */
        }

        .coach-input-scope label,
        .coach-input-scope .label,
        .coach-input-scope .form-label {
          color: #1F2937 !important;
          font-weight: 500;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
          display: inline-block;
        }

        .coach-input-scope .secondary-text,
        .coach-input-scope .helper-text,
        .coach-input-scope .form-text,
        .coach-input-scope small,
        .coach-input-scope .text-muted {
          color: #374151 !important;
          font-size: 0.75rem;
        }

        /* Table and general text inside forms */
        .coach-input-scope p,
        .coach-input-scope span:not(.badge):not(.icon),
        .coach-input-scope td,
        .coach-input-scope th {
          color: #111827;
        }

        /* Checkboxes & radios */
        .coach-input-scope input[type="checkbox"],
        .coach-input-scope input[type="radio"] {
          width: auto !important;
          accent-color: #3B82F6;
          box-shadow: none;
        }
      `}</style>

      <div className="cd-root">
        {/* ── TOPBAR ── */}
        <nav className="cd-topbar">
          <div className="cd-topbar-inner">
            {/* Logo */}
            <div className="cd-topbar-logo">
              <div className="cd-logo-icon">
                <BallIcon size={16} color="#fff" />
              </div>
              <div>
                <div className="cd-logo-name">Football Club</div>
                <div className="cd-logo-role">Coach Panel</div>
              </div>
            </div>

            {/* Right side */}
            <div className="cd-topbar-right">
              <div className="cd-user-chip">
                <div className="cd-user-avatar">{initials}</div>
                <span className="cd-user-name">{user?.name}</span>
                <span className="cd-user-badge">
                  <span className="cd-role-dot" />
                  Coach
                </span>
              </div>
              <button className="cd-logout-btn" onClick={logout}>
                <LogoutIcon size={14} color="#f87171" />
                Sign out
              </button>
            </div>
          </div>
        </nav>

        {/* ── BODY ── */}
        <div className="cd-body">
          {/* Page header */}
          <div className="cd-page-header">
            <div>
              <div className="cd-page-title">Coach Dashboard</div>
              <div className="cd-page-sub">Manage attendance and training schedules</div>
            </div>
            <div className="cd-player-badge">
              <UsersIcon size={13} color="rgba(255,255,255,0.4)" />
              {players.length} player{players.length !== 1 ? 's' : ''} registered
            </div>
          </div>

          {/* Tab card with input scope wrapper */}
          <div className="cd-card">
            <div className="cd-tabs">
              {TABS.map(({ id, label, Icon, accent }) => (
                <button
                  key={id}
                  className={`cd-tab${activeTab === id ? ' active' : ''}`}
                  onClick={() => setActiveTab(id)}
                >
                  <div
                    className="cd-tab-icon-wrap"
                    style={activeTab === id ? { background: `${accent}18` } : {}}
                  >
                    <Icon size={14} color={activeTab === id ? accent : 'rgba(255,255,255,0.3)'} />
                  </div>
                  {label}
                  <span className="cd-tab-bar" style={{ background: accent }} />
                </button>
              ))}
            </div>

            {/* Wrap the dynamic content with the input style scope */}
            <div className="cd-tab-content coach-input-scope">
              {activeTab === 'attendance' && <AttendanceManagement players={players} />}
              {activeTab === 'trainings'  && <TrainingManagement />}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CoachDashboard;