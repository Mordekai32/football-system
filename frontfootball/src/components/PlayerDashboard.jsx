import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../api';
import { format } from 'date-fns';

const NAV_ITEMS = [
  { icon: HomeIcon, label: 'Overview', active: true },
  { icon: CalendarIcon, label: 'Calendar', active: false },
  { icon: ChartIcon, label: 'Statistics', active: false },
];

/* ── Inline SVG icons (no dependency) ── */
function HomeIcon({ size = 16, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/><polyline points="9 21 9 12 15 12 15 21"/>
    </svg>
  );
}
function CalendarIcon({ size = 16, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}
function ChartIcon({ size = 16, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  );
}
function LogoutIcon({ size = 16, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  );
}
function BallIcon({ size = 16, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20M12 2a10 10 0 0 0 0 20M2 12h20M6.5 4.5l2.5 4M15 4.5l-2.5 4M6.5 19.5L9 15.5M17.5 19.5L15 15.5M9 8.5h6l1.5 4.5-4.5 3-4.5-3L9 8.5z"/>
    </svg>
  );
}
function ClipboardIcon({ size = 16, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>
    </svg>
  );
}
function CheckIcon({ size = 14, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function XIcon({ size = 14, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );
}
function TrophyIcon({ size = 14, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M6 9H4a2 2 0 0 1-2-2V5h4M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 9a6 6 0 0 0 12 0V3H6v6z"/><line x1="12" y1="15" x2="12" y2="19"/><line x1="8" y1="21" x2="16" y2="21"/>
    </svg>
  );
}

const PlayerDashboard = () => {
  const { user, logout } = useAuth();
  const [matches, setMatches] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [activeNav, setActiveNav] = useState('Overview');

  useEffect(() => {
    fetchMatches();
    fetchAttendances();
  }, []);

  const fetchMatches = async () => {
    try {
      const res = await api.get('/matches');
      setMatches(res.data);
    } catch (_) {}
  };

  const fetchAttendances = async () => {
    try {
      const res = await api.get('/attendance');
      setAttendances(res.data);
    } catch (_) {}
  };

  const presentCount = attendances.filter(a => a.status?.toLowerCase() === 'present').length;
  const attendanceRate = attendances.length ? Math.round((presentCount / attendances.length) * 100) : 0;

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'P';

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=DM+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        .pd-root {
          display: flex;
          min-height: 100vh;
          background: #080E1A;
          color: #E8EDF5;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── SIDEBAR ── */
        .pd-sidebar {
          width: 260px;
          background: #0C1526;
          border-right: 0.5px solid rgba(255,255,255,0.07);
          display: flex;
          flex-direction: column;
          position: fixed;
          inset-y: 0;
          left: 0;
          z-index: 30;
        }

        .pd-sidebar-logo {
          padding: 22px 20px 18px;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .pd-logo-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, #3B82F6 0%, #22C55E 100%);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .pd-logo-text { font-size: 15px; font-weight: 700; color: #fff; letter-spacing: -0.02em; }
        .pd-logo-sub { font-size: 11px; color: rgba(255,255,255,0.3); margin-top: 1px; letter-spacing: 0.04em; text-transform: uppercase; }

        /* Profile */
        .pd-profile {
          padding: 20px;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 8px;
        }
        .pd-avatar {
          width: 60px; height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3B82F6, #22C55E);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; font-weight: 700; color: #fff;
          box-shadow: 0 0 0 3px rgba(34,197,94,0.15);
          flex-shrink: 0;
        }
        .pd-profile-name { font-size: 14px; font-weight: 600; color: #E8EDF5; }
        .pd-profile-role {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 11px; color: #22C55E;
          background: rgba(34,197,94,0.1);
          border: 0.5px solid rgba(34,197,94,0.25);
          border-radius: 20px; padding: 2px 10px;
          font-weight: 500; letter-spacing: 0.04em;
        }
        .pd-role-dot { width: 5px; height: 5px; border-radius: 50%; background: #22C55E; animation: pd-pulse 2s ease-in-out infinite; }
        @keyframes pd-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.7)} }

        /* Nav */
        .pd-nav { flex: 1; padding: 14px 12px; display: flex; flex-direction: column; gap: 3px; }
        .pd-nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 12px;
          border-radius: 8px;
          font-size: 13.5px; font-weight: 500;
          color: rgba(255,255,255,0.38);
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          border: none; background: none; width: 100%; text-align: left;
        }
        .pd-nav-item:hover { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.7); }
        .pd-nav-item.active { background: rgba(59,130,246,0.12); color: #fff; }
        .pd-nav-item.active .pd-nav-indicator { opacity: 1; }
        .pd-nav-indicator {
          width: 3px; height: 3px; border-radius: 50%; background: #3B82F6;
          margin-left: auto; opacity: 0; transition: opacity 0.15s;
        }

        /* Logout */
        .pd-logout {
          margin: 12px; padding: 10px 14px;
          background: rgba(239,68,68,0.08);
          border: 0.5px solid rgba(239,68,68,0.18);
          border-radius: 10px;
          font-size: 13px; font-weight: 500; color: #f87171;
          display: flex; align-items: center; gap: 8px;
          cursor: pointer; transition: background 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .pd-logout:hover { background: rgba(239,68,68,0.15); }

        /* ── MAIN ── */
        .pd-main {
          flex: 1;
          margin-left: 260px;
          padding: 32px 32px 48px;
          overflow-y: auto;
        }
        .pd-inner { max-width: 900px; margin: 0 auto; }

        /* Header */
        .pd-header {
          display: flex; justify-content: space-between; align-items: flex-start;
          margin-bottom: 28px;
          animation: pd-fadein 0.35s ease both;
        }
        @keyframes pd-fadein { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .pd-header-title { font-size: 26px; font-weight: 700; color: #E8EDF5; letter-spacing: -0.02em; line-height: 1.2; }
        .pd-header-sub { font-size: 13px; color: rgba(255,255,255,0.32); margin-top: 4px; }
        .pd-season-badge {
          display: flex; align-items: center; gap: 6px;
          background: rgba(255,255,255,0.05);
          border: 0.5px solid rgba(255,255,255,0.09);
          border-radius: 20px; padding: 6px 14px;
          font-size: 12px; color: rgba(255,255,255,0.45);
          white-space: nowrap;
        }
        .pd-season-dot { width: 6px; height: 6px; border-radius: 50%; background: #22C55E; }

        /* Stat cards */
        .pd-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 24px; animation: pd-fadein 0.4s ease 0.05s both; }
        .pd-stat {
          background: #0C1526;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 14px; padding: 18px 20px;
          display: flex; flex-direction: column; gap: 6px;
          transition: border-color 0.15s;
        }
        .pd-stat:hover { border-color: rgba(255,255,255,0.13); }
        .pd-stat-label { font-size: 11px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.07em; font-weight: 500; }
        .pd-stat-value { font-size: 28px; font-weight: 700; color: #E8EDF5; letter-spacing: -0.03em; line-height: 1; }
        .pd-stat-sub { font-size: 12px; color: rgba(255,255,255,0.28); }
        .pd-stat-bar { height: 3px; background: rgba(255,255,255,0.07); border-radius: 2px; overflow: hidden; margin-top: 4px; }
        .pd-stat-bar-fill { height: 100%; border-radius: 2px; transition: width 0.6s ease; }

        /* Table card */
        .pd-card {
          background: #0C1526;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 16px; overflow: hidden;
          margin-bottom: 18px;
          animation: pd-fadein 0.4s ease 0.1s both;
          transition: border-color 0.2s;
        }
        .pd-card:hover { border-color: rgba(255,255,255,0.11); }
        .pd-card-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 22px;
          border-bottom: 0.5px solid rgba(255,255,255,0.06);
        }
        .pd-card-title {
          display: flex; align-items: center; gap: 9px;
          font-size: 15px; font-weight: 600; color: #E8EDF5;
        }
        .pd-card-icon {
          width: 30px; height: 30px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .pd-card-badge {
          font-size: 11px; font-weight: 500;
          background: rgba(255,255,255,0.05);
          border: 0.5px solid rgba(255,255,255,0.08);
          border-radius: 20px; padding: 3px 11px;
          color: rgba(255,255,255,0.35);
          font-family: 'DM Mono', monospace;
        }

        /* Table */
        .pd-table { width: 100%; border-collapse: collapse; }
        .pd-table thead tr {
          background: rgba(255,255,255,0.025);
        }
        .pd-table th {
          padding: 11px 22px; text-align: left;
          font-size: 11px; font-weight: 500;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.07em; text-transform: uppercase;
          white-space: nowrap;
        }
        .pd-table td {
          padding: 13px 22px;
          font-size: 13.5px; color: rgba(255,255,255,0.75);
          border-top: 0.5px solid rgba(255,255,255,0.05);
          vertical-align: middle;
        }
        .pd-table tbody tr { transition: background 0.12s; }
        .pd-table tbody tr:hover { background: rgba(255,255,255,0.025); }
        .pd-table-empty {
          padding: 36px; text-align: center;
          font-size: 13px; color: rgba(255,255,255,0.2);
        }

        /* Chips */
        .pd-chip {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 4px 10px; border-radius: 6px;
          font-size: 12px; font-weight: 500;
        }
        .pd-chip-green { background: rgba(34,197,94,0.1); color: #4ade80; border: 0.5px solid rgba(34,197,94,0.2); }
        .pd-chip-red   { background: rgba(239,68,68,0.1);  color: #f87171; border: 0.5px solid rgba(239,68,68,0.2); }
        .pd-chip-blue  { background: rgba(59,130,246,0.1); color: #60a5fa; border: 0.5px solid rgba(59,130,246,0.2); }
        .pd-chip-muted { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.28); border: 0.5px solid rgba(255,255,255,0.08); }

        .pd-mono { font-family: 'DM Mono', monospace; font-size: 12.5px; }
        .pd-opponent { font-weight: 600; color: #E8EDF5; }

        /* ===== MODERN INPUT & TEXT STYLES ===== */
        /* Scope wrapper for any future input fields inside the player dashboard */
        .player-input-scope input,
        .player-input-scope textarea,
        .player-input-scope select {
          background-color: #F9FAFB !important;
          border: 1px solid #D1D5DB !important;
          color: #111827 !important;
          border-radius: 0.5rem !important;
          padding: 0.5rem 0.75rem !important;
          transition: all 0.2s ease !important;
          font-size: 0.875rem !important;
          width: 100% !important;
        }

        .player-input-scope input:focus,
        .player-input-scope textarea:focus,
        .player-input-scope select:focus {
          border-color: #3B82F6 !important;
          outline: none !important;
          box-shadow: 0 0 0 3px #93C5FD !important;
        }

        .player-input-scope input::placeholder,
        .player-input-scope textarea::placeholder {
          color: #9CA3AF !important;
        }

        .player-input-scope label,
        .player-input-scope .label,
        .player-input-scope .form-label {
          color: #1F2937 !important;
          font-weight: 500;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
          display: inline-block;
        }

        .player-input-scope .secondary-text,
        .player-input-scope .helper-text,
        .player-input-scope .form-text,
        .player-input-scope small,
        .player-input-scope .text-muted {
          color: #374151 !important;
          font-size: 0.75rem;
        }

        .player-input-scope input[type="checkbox"],
        .player-input-scope input[type="radio"] {
          width: auto !important;
          accent-color: #3B82F6;
          box-shadow: none;
        }
      `}</style>

      <div className="pd-root">
        {/* ── SIDEBAR ── */}
        <aside className="pd-sidebar">
          {/* Logo */}
          <div className="pd-sidebar-logo">
            <div className="pd-logo-icon">
              <BallIcon size={18} color="#fff" />
            </div>
            <div>
              <div className="pd-logo-text">Football Club</div>
              <div className="pd-logo-sub">Player Hub</div>
            </div>
          </div>

          {/* Profile */}
          <div className="pd-profile">
            <div className="pd-avatar">{initials}</div>
            <div className="pd-profile-name">{user?.name || 'Player'}</div>
            <div className="pd-profile-role">
              <span className="pd-role-dot" />
              Player
            </div>
          </div>

          {/* Nav */}
          <nav className="pd-nav">
            {[
              { label: 'Overview', Icon: HomeIcon },
              { label: 'Calendar', Icon: CalendarIcon },
              { label: 'Statistics', Icon: ChartIcon },
            ].map(({ label, Icon }) => (
              <button
                key={label}
                className={`pd-nav-item${activeNav === label ? ' active' : ''}`}
                onClick={() => setActiveNav(label)}
              >
                <Icon size={15} />
                {label}
                <span className="pd-nav-indicator" />
              </button>
            ))}
          </nav>

          {/* Logout */}
          <button className="pd-logout" onClick={logout}>
            <LogoutIcon size={15} />
            Sign out
          </button>
        </aside>

        {/* ── MAIN ── */}
        <main className="pd-main">
          <div className="pd-inner player-input-scope">
            {/* Header */}
            <div className="pd-header">
              <div>
                <div className="pd-header-title">
                  Welcome back, {user?.name?.split(' ')[0] || 'Player'}
                </div>
                <div className="pd-header-sub">Track your matches and attendance</div>
              </div>
              <div className="pd-season-badge">
                <span className="pd-season-dot" />
                Season 2025
              </div>
            </div>

            {/* Stat cards */}
            <div className="pd-stats">
              <div className="pd-stat">
                <span className="pd-stat-label">Total Matches</span>
                <span className="pd-stat-value">{matches.length}</span>
                <span className="pd-stat-sub">this season</span>
              </div>
              <div className="pd-stat">
                <span className="pd-stat-label">Attendance Rate</span>
                <span className="pd-stat-value" style={{ color: attendanceRate >= 80 ? '#4ade80' : attendanceRate >= 50 ? '#fbbf24' : '#f87171' }}>
                  {attendanceRate}%
                </span>
                <div className="pd-stat-bar">
                  <div
                    className="pd-stat-bar-fill"
                    style={{
                      width: `${attendanceRate}%`,
                      background: attendanceRate >= 80 ? '#22c55e' : attendanceRate >= 50 ? '#f59e0b' : '#ef4444',
                    }}
                  />
                </div>
              </div>
              <div className="pd-stat">
                <span className="pd-stat-label">Sessions Present</span>
                <span className="pd-stat-value" style={{ color: '#60a5fa' }}>{presentCount}</span>
                <span className="pd-stat-sub">of {attendances.length} recorded</span>
              </div>
            </div>

            {/* Matches table */}
            <div className="pd-card">
              <div className="pd-card-header">
                <div className="pd-card-title">
                  <div className="pd-card-icon" style={{ background: 'rgba(59,130,246,0.12)', color: '#60a5fa' }}>
                    <BallIcon size={15} color="#60a5fa" />
                  </div>
                  Upcoming & Past Matches
                </div>
                <span className="pd-card-badge">{matches.length} matches</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="pd-table">
                  <thead>
                    <tr>
                      <th>Opponent</th>
                      <th>Date</th>
                      <th>Stadium</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matches.length === 0 ? (
                      <tr><td colSpan={4} className="pd-table-empty">No matches scheduled yet.</td></tr>
                    ) : matches.map((m) => (
                      <tr key={m._id}>
                        <td className="pd-opponent">{m.opponent}</td>
                        <td className="pd-mono">{format(new Date(m.matchDate), 'PPP p')}</td>
                        <td>{m.stadium}</td>
                        <td>
                          {m.result ? (
                            <span className="pd-chip pd-chip-green">
                              <TrophyIcon size={12} color="#4ade80" />
                              {m.result}
                            </span>
                          ) : (
                            <span className="pd-chip pd-chip-muted">Pending</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Attendance table */}
            <div className="pd-card">
              <div className="pd-card-header">
                <div className="pd-card-title">
                  <div className="pd-card-icon" style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80' }}>
                    <ClipboardIcon size={15} color="#4ade80" />
                  </div>
                  My Attendance & Performance
                </div>
                <span className="pd-card-badge">{attendances.length} records</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="pd-table">
                  <thead>
                    <tr>
                      <th>Training Date</th>
                      <th>Status</th>
                      <th>Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendances.length === 0 ? (
                      <tr><td colSpan={3} className="pd-table-empty">No attendance records found.</td></tr>
                    ) : attendances.map((a) => {
                      const isPresent = a.status?.toLowerCase() === 'present';
                      return (
                        <tr key={a._id}>
                          <td className="pd-mono">{new Date(a.trainingDate).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</td>
                          <td>
                            <span className={`pd-chip ${isPresent ? 'pd-chip-green' : 'pd-chip-red'}`}>
                              {isPresent ? <CheckIcon size={11} color="#4ade80" /> : <XIcon size={11} color="#f87171" />}
                              {a.status}
                            </span>
                          </td>
                          <td>
                            {a.performance ? (
                              <span className="pd-chip pd-chip-blue">{a.performance}</span>
                            ) : (
                              <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 13 }}>—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default PlayerDashboard;