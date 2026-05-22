import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      setSuccess(true);
      setTimeout(() => navigate('/'), 600);
    } catch (err) {
      setError('Invalid credentials. Please check and try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail('admin@football.com');
    setPassword('admin123');
    setError('');
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

        .fc-login-scene {
          min-height: 100vh;
          background: #0B1120;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .fc-pitch-bg {
          position: absolute;
          inset: 0;
          opacity: 0.035;
          pointer-events: none;
        }

        .fc-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .fc-glow-green {
          width: 400px;
          height: 400px;
          background: rgba(34, 197, 94, 0.18);
          top: -100px;
          right: -100px;
        }
        .fc-glow-blue {
          width: 300px;
          height: 300px;
          background: rgba(59, 130, 246, 0.1);
          bottom: -80px;
          left: -80px;
        }

        .fc-card {
          background: rgba(255, 255, 255, 0.055);
          border: 0.5px solid rgba(255, 255, 255, 0.11);
          border-radius: 18px;
          padding: 2.25rem 2rem 1.75rem;
          width: 100%;
          max-width: 390px;
          position: relative;
          z-index: 1;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          animation: fc-slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes fc-slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .fc-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(34, 197, 94, 0.12);
          border: 0.5px solid rgba(34, 197, 94, 0.28);
          border-radius: 20px;
          padding: 4px 12px 4px 8px;
          font-size: 11px;
          font-weight: 500;
          color: #4ade80;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 1.25rem;
        }
        .fc-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          animation: fc-pulse 2s ease-in-out infinite;
        }
        @keyframes fc-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.75); }
        }

        .fc-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 4px;
        }
        .fc-icon-circle {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(34, 197, 94, 0.12);
          border: 0.5px solid rgba(34, 197, 94, 0.28);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .fc-icon-circle svg {
          width: 20px;
          height: 20px;
          stroke: #4ade80;
          fill: none;
          stroke-width: 1.6;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .fc-club-name {
          font-size: 21px;
          font-weight: 600;
          color: #fff;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }
        .fc-club-sub {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.38);
          margin-top: 6px;
          margin-bottom: 1.75rem;
          letter-spacing: -0.01em;
        }

        .fc-divider {
          height: 0.5px;
          background: rgba(255, 255, 255, 0.08);
          margin: 0 -2rem 1.75rem;
        }

        .fc-error {
          display: flex;
          align-items: center;
          gap: 9px;
          background: rgba(220, 38, 38, 0.1);
          border: 0.5px solid rgba(220, 38, 38, 0.28);
          border-radius: 10px;
          padding: 10px 13px;
          font-size: 13px;
          color: #fca5a5;
          margin-bottom: 1.1rem;
          animation: fc-slide-up 0.2s ease both;
        }
        .fc-error svg {
          width: 15px;
          height: 15px;
          stroke: #f87171;
          flex-shrink: 0;
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .fc-field { margin-bottom: 1rem; }
        .fc-field label {
          display: block;
          font-size: 11.5px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.45);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 7px;
        }
        .fc-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .fc-input-icon {
          position: absolute;
          left: 12px;
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        .fc-input-icon svg {
          width: 15px;
          height: 15px;
          stroke: rgba(255, 255, 255, 0.28);
          fill: none;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .fc-input {
          width: 100%;
          padding: 10px 40px 10px 38px;
          background: rgba(255, 255, 255, 0.055);
          border: 0.5px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          color: #fff;
          outline: none;
          transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;
          -webkit-appearance: none;
        }
        .fc-input::placeholder { color: rgba(255, 255, 255, 0.18); }
        .fc-input:hover { border-color: rgba(255, 255, 255, 0.18); }
        .fc-input:focus {
          border-color: rgba(34, 197, 94, 0.45);
          background: rgba(255, 255, 255, 0.075);
          box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
        }
        .fc-eye-btn {
          position: absolute;
          right: 11px;
          background: none;
          border: none;
          padding: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          opacity: 0.4;
          transition: opacity 0.15s;
        }
        .fc-eye-btn:hover { opacity: 0.8; }
        .fc-eye-btn svg {
          width: 15px;
          height: 15px;
          stroke: #fff;
          fill: none;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .fc-row {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          margin-top: -4px;
          margin-bottom: 1.35rem;
        }
        .fc-forgot {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.32);
          text-decoration: none;
          transition: color 0.15s;
        }
        .fc-forgot:hover { color: #4ade80; }

        .fc-btn-submit {
          width: 100%;
          padding: 11px;
          background: #22c55e;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          color: #052e16;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          letter-spacing: -0.01em;
          transition: background 0.15s, transform 0.1s, opacity 0.15s;
          margin-bottom: 1.35rem;
        }
        .fc-btn-submit:hover:not(:disabled) { background: #16a34a; }
        .fc-btn-submit:active:not(:disabled) { transform: scale(0.985); }
        .fc-btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }
        .fc-btn-submit.fc-success { background: #15803d; }
        .fc-btn-submit svg {
          width: 16px;
          height: 16px;
          stroke: #052e16;
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        @keyframes fc-spin { to { transform: rotate(360deg); } }
        .fc-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(5, 46, 22, 0.3);
          border-top-color: #052e16;
          border-radius: 50%;
          animation: fc-spin 0.65s linear infinite;
          flex-shrink: 0;
        }

        .fc-section-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 0.85rem;
        }
        .fc-section-line {
          flex: 1;
          height: 0.5px;
          background: rgba(255, 255, 255, 0.08);
        }
        .fc-section-text {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.22);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .fc-demo-box {
          background: rgba(255, 255, 255, 0.035);
          border: 0.5px solid rgba(255, 255, 255, 0.07);
          border-radius: 10px;
          padding: 10px 13px;
        }
        .fc-demo-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .fc-demo-role {
          font-size: 10.5px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.28);
          letter-spacing: 0.07em;
          text-transform: uppercase;
          min-width: 40px;
        }
        .fc-demo-creds {
          flex: 1;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.38);
          font-family: 'DM Mono', monospace;
        }
        .fc-demo-fill {
          font-size: 11px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          color: #4ade80;
          background: rgba(34, 197, 94, 0.1);
          border: 0.5px solid rgba(34, 197, 94, 0.22);
          border-radius: 5px;
          padding: 4px 10px;
          cursor: pointer;
          transition: background 0.15s;
          white-space: nowrap;
        }
        .fc-demo-fill:hover { background: rgba(34, 197, 94, 0.18); }
        .fc-demo-note {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.2);
          margin-top: 7px;
          line-height: 1.5;
        }
      `}</style>

      <div className="fc-login-scene">
        <div className="fc-glow fc-glow-green" aria-hidden="true" />
        <div className="fc-glow fc-glow-blue" aria-hidden="true" />

        <svg className="fc-pitch-bg" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="80" y="60" width="640" height="480" fill="none" stroke="white" strokeWidth="2" />
          <line x1="400" y1="60" x2="400" y2="540" stroke="white" strokeWidth="1.5" />
          <circle cx="400" cy="300" r="80" fill="none" stroke="white" strokeWidth="1.5" />
          <circle cx="400" cy="300" r="5" fill="white" />
          <rect x="80" y="200" width="130" height="200" fill="none" stroke="white" strokeWidth="1.5" />
          <rect x="590" y="200" width="130" height="200" fill="none" stroke="white" strokeWidth="1.5" />
          <rect x="80" y="240" width="50" height="120" fill="none" stroke="white" strokeWidth="1.5" />
          <rect x="670" y="240" width="50" height="120" fill="none" stroke="white" strokeWidth="1.5" />
          <circle cx="155" cy="300" r="5" fill="white" />
          <circle cx="645" cy="300" r="5" fill="white" />
          <path d="M 80 355 A 75 75 0 0 0 80 245" fill="none" stroke="white" strokeWidth="1.5" />
          <path d="M 720 355 A 75 75 0 0 1 720 245" fill="none" stroke="white" strokeWidth="1.5" />
        </svg>

        <div className="fc-card">
          <div className="fc-badge">
            <span className="fc-badge-dot" />
            Management System
          </div>

          <div className="fc-header">
            <div className="fc-icon-circle">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a10 10 0 0 1 0 20M12 2a10 10 0 0 0 0 20M2 12h20M6.5 4.5l2.5 4M15 4.5l-2.5 4M6.5 19.5L9 15.5M17.5 19.5L15 15.5M9 8.5h6l1.5 4.5-4.5 3-4.5-3L9 8.5z" />
              </svg>
            </div>
            <span className="fc-club-name">Football Club</span>
          </div>
          <p className="fc-club-sub">Sign in to access your dashboard</p>

          <div className="fc-divider" />

          {error && (
            <div className="fc-error" role="alert">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="fc-field">
              <label htmlFor="fc-email">Email address</label>
              <div className="fc-input-wrap">
                <span className="fc-input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <polyline points="2,4 12,13 22,4" />
                  </svg>
                </span>
                <input
                  id="fc-email"
                  type="email"
                  className="fc-input"
                  placeholder="you@football.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="fc-field">
              <label htmlFor="fc-password">Password</label>
              <div className="fc-input-wrap">
                <span className="fc-input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                </span>
                <input
                  id="fc-password"
                  type={showPassword ? 'text' : 'password'}
                  className="fc-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="fc-eye-btn"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="fc-row">
              <a href="#" className="fc-forgot">Forgot password?</a>
            </div>

            <button
              type="submit"
              className={`fc-btn-submit${success ? ' fc-success' : ''}`}
              disabled={loading || success}
            >
              {loading ? (
                <>
                  <span className="fc-spinner" aria-hidden="true" />
                  Signing in…
                </>
              ) : success ? (
                <>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Signed in!
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                  Sign in
                </>
              )}
            </button>
          </form>

          <div className="fc-section-label">
            <div className="fc-section-line" />
            <span className="fc-section-text">Demo accounts</span>
            <div className="fc-section-line" />
          </div>

          <div className="fc-demo-box">
            <div className="fc-demo-row">
              <span className="fc-demo-role">Admin</span>
              <span className="fc-demo-creds">admin@football.com</span>
              <button type="button" className="fc-demo-fill" onClick={fillDemo}>
                Fill
              </button>
            </div>
            <p className="fc-demo-note">
              Coach, player &amp; accountant accounts can be created via the Admin panel.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;