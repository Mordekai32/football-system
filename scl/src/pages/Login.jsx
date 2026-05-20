import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please fill all fields');
      return;
    }
    setLoading(true);
    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate(`/${result.role}-dashboard`);
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .sf-root {
          min-height: 100vh;
          display: flex;
          font-family: 'Sora', sans-serif;
          background: #fff;
        }

        /* ── Left panel (MEDIUM) ── */
        .sf-left {
          width: 340px;
          flex-shrink: 0;
          background: linear-gradient(160deg, #1d4ed8 0%, #1e40af 50%, #1e3a8a 100%);
          padding: 1.75rem 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        /* Decorative circles (scaled down) */
        .sf-left::before {
          content: '';
          position: absolute;
          width: 280px; height: 280px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.08);
          top: -80px; left: -100px;
          pointer-events: none;
        }
        .sf-left::after {
          content: '';
          position: absolute;
          width: 200px; height: 200px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.06);
          bottom: 40px; right: -60px;
          pointer-events: none;
        }
        .sf-left-dot {
          position: absolute;
          width: 100px; height: 100px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          bottom: -20px; left: 20px;
          pointer-events: none;
        }
        .sf-left-dot2 {
          position: absolute;
          width: 60px; height: 60px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
          top: 120px; right: 20px;
          pointer-events: none;
        }

        /* Logo */
        .sf-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          position: relative;
          z-index: 1;
        }
        .sf-logo-icon {
          width: 34px; height: 34px;
          border-radius: 9px;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .sf-logo-icon svg {
          width: 18px; height: 18px;
          stroke: #fff; fill: none;
          stroke-width: 1.75;
        }
        .sf-logo-name {
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.2px;
        }

        /* Left body */
        .sf-left-body {
          position: relative;
          z-index: 1;
          margin: 1rem 0;
        }
        .sf-left-title {
          font-size: 20px;
          font-weight: 700;
          color: #fff;
          line-height: 1.3;
          letter-spacing: -0.4px;
          margin-bottom: 6px;
        }
        .sf-left-sub {
          font-size: 12px;
          color: rgba(255,255,255,0.5);
          line-height: 1.5;
        }

        /* Stats (compact) */
        .sf-stats {
          display: flex;
          flex-direction: column;
          gap: 8px;
          position: relative;
          z-index: 1;
        }
        .sf-stat {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sf-stat-icon {
          width: 28px; height: 28px;
          border-radius: 7px;
          background: rgba(255,255,255,0.15);
          display: flex; align-items: center; justify-content: center;
        }
        .sf-stat-icon svg {
          width: 14px; height: 14px;
          stroke: #fff;
        }
        .sf-stat-val {
          font-size: 13px;
          font-weight: 600;
          color: #fff;
        }
        .sf-stat-label {
          font-size: 10px;
          color: rgba(255,255,255,0.4);
        }

        /* ── Right panel (medium) ── */
        .sf-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
          background: #fff;
        }
        .sf-form-wrap {
          width: 100%;
          max-width: 320px;
          animation: sfFadeUp 0.4s ease both;
        }
        @keyframes sfFadeUp {
          from { opacity: 0; transform: translateY(15px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .sf-form-title {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.4px;
          margin-bottom: 3px;
        }
        .sf-form-sub {
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 1.5rem;
        }

        /* Fields */
        .sf-field { margin-bottom: 0.9rem; }
        .sf-label {
          font-size: 10px;
          font-weight: 600;
          color: #64748b;
          letter-spacing: 0.4px;
          text-transform: uppercase;
          margin-bottom: 5px;
        }
        .sf-input-wrap { position: relative; }
        .sf-input-icon {
          position: absolute;
          left: 10px; top: 50%;
          transform: translateY(-50%);
          width: 15px; height: 15px;
          stroke: #94a3b8;
        }
        .sf-input {
          width: 100%;
          padding: 9px 12px 9px 34px;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 9px;
          font-size: 12.5px;
          font-family: 'Sora', sans-serif;
          color: #0f172a;
          outline: none;
          transition: 0.2s;
        }
        .sf-input:focus {
          border-color: #2563eb;
          background: #fff;
          box-shadow: 0 0 0 2px rgba(37,99,235,0.1);
        }
        .sf-input:focus + .sf-input-icon { stroke: #2563eb; }

        /* Eye toggle */
        .sf-eye {
          position: absolute;
          right: 10px; top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #94a3b8;
          padding: 2px;
        }
        .sf-eye svg {
          width: 14px; height: 14px;
          stroke: currentColor;
        }

        .sf-forgot {
          font-size: 11px;
          color: #2563eb;
          text-decoration: none;
          margin-top: 4px;
          display: inline-block;
        }

        /* Submit button */
        .sf-btn {
          width: 100%;
          padding: 10px;
          margin-top: 1rem;
          border-radius: 9px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 3px 12px rgba(37,99,235,0.3);
          transition: all 0.2s;
        }
        .sf-btn:active:not(:disabled) { transform: scale(0.98); }
        .sf-spinner {
          width: 13px; height: 13px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: sfSpin 0.7s linear infinite;
          display: inline-block;
          margin-right: 6px;
          vertical-align: -2px;
        }
        @keyframes sfSpin { to { transform: rotate(360deg); } }

        /* Divider & Footer */
        .sf-divider {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 1.2rem 0 0.5rem;
        }
        .sf-divider-line { flex: 1; height: 1px; background: #e2e8f0; }
        .sf-divider-text {
          font-size: 9px;
          color: #cbd5e1;
          font-family: 'JetBrains Mono', monospace;
        }

        /* Developer credit with best color (gold gradient) */
        .sf-developer {
          text-align: center;
          font-size: 10px;
          font-weight: 500;
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          letter-spacing: 0.3px;
          margin-top: 0.25rem;
          transition: opacity 0.2s;
        }
        .sf-developer:hover {
          opacity: 0.85;
        }
        .sf-developer svg {
          display: inline-block;
          width: 11px;
          height: 11px;
          margin-right: 4px;
          vertical-align: -1px;
          fill: #F59E0B;
          stroke: none;
        }

        /* Responsive */
        @media (max-width: 680px) {
          .sf-left { display: none; }
          .sf-right { padding: 1.5rem; }
        }
      `}</style>

      <div className="sf-root">

        {/* ── Left Panel (medium) ── */}
        <div className="sf-left">
          <div className="sf-left-dot" />
          <div className="sf-left-dot2" />

          <div className="sf-logo">
            <div className="sf-logo-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="sf-logo-name">StudentFlow</span>
          </div>

          <div className="sf-left-body">
            <p className="sf-left-title">Everything you need to run your school</p>
            <p className="sf-left-sub">Attendance, grades, students & reports — all in one place.</p>
          </div>

          <div className="sf-stats">
            <div className="sf-stat">
              <div className="sf-stat-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                </svg>
              </div>
              <div>
                <div className="sf-stat-val">12,400+</div>
                <div className="sf-stat-label">Students managed</div>
              </div>
            </div>
            <div className="sf-stat">
              <div className="sf-stat-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 12h6M9 16h4" />
                </svg>
              </div>
              <div>
                <div className="sf-stat-val">98.2%</div>
                <div className="sf-stat-label">Attendance accuracy</div>
              </div>
            </div>
            <div className="sf-stat">
              <div className="sf-stat-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="sf-stat-val">Real-time</div>
                <div className="sf-stat-label">Grade updates</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Panel (medium form) ── */}
        <div className="sf-right">
          <div className="sf-form-wrap">
            <p className="sf-form-title">Sign in</p>
            <p className="sf-form-sub">Enter your credentials to continue</p>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="sf-field">
                <label className="sf-label">Email address</label>
                <div className="sf-input-wrap">
                  <svg className="sf-input-icon" viewBox="0 0 24 24">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <input
                    className="sf-input"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@school.edu"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password with toggle */}
              <div className="sf-field">
                <label className="sf-label">Password</label>
                <div className="sf-input-wrap">
                  <svg className="sf-input-icon" viewBox="0 0 24 24">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <input
                    className="sf-input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                    style={{ paddingRight: '34px' }}
                  />
                  <button
                    type="button"
                    className="sf-eye"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24">
                        <path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24">
                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
                <a href="#" className="sf-forgot">Forgot password?</a>
              </div>

              <button type="submit" className="sf-btn" disabled={loading}>
                {loading ? (
                  <><span className="sf-spinner" />Processing...</>
                ) : (
                  'Sign in →'
                )}
              </button>
            </form>

            <div className="sf-divider">
              <div className="sf-divider-line" />
              <span className="sf-divider-text">© 2026 StudentFlow — All rights reserved</span>
              <div className="sf-divider-line" />
            </div>

            {/* Developer credit with best color */}
            <div className="sf-developer">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              Developed by UKOBUKEYE Mordekai
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default Login;