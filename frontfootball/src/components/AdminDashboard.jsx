import React, { useState, createContext, useContext } from 'react';
import { useAuth } from '../contexts/AuthContext';
import PlayersManagement from './PlayersManagement';
import CoachesManagement from './CoachesManagement';
import MatchesManagement from './MatchesManagement';
import ReportsView from './ReportsView';
import UserManagement from './UserManagement';

// ---------- Currency Context ----------
const CurrencyContext = createContext();

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within CurrencyProvider');
  return context;
};

const CurrencyProvider = ({ children }) => {
  const currencySymbol = 'Rwf';
  const formatCurrency = (amount) => `${currencySymbol} ${amount.toLocaleString()}`;
  return (
    <CurrencyContext.Provider value={{ currencySymbol, formatCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};
// -------------------------------------

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('users');

  const menuItems = [
    { id: 'users', label: 'Manage Users', component: UserManagement, icon: '👥' },
    { id: 'players', label: 'Players', component: PlayersManagement, icon: '⚽' },
    { id: 'coaches', label: 'Coaches', component: CoachesManagement, icon: '📋' },
    { id: 'matches', label: 'Matches', component: MatchesManagement, icon: '🏆' },
    { id: 'reports', label: 'Reports', component: ReportsView, icon: '📊' },
  ];

  const ActiveComponent = menuItems.find(item => item.id === activeTab)?.component;

  return (
    <CurrencyProvider>
      <div className="flex h-screen bg-[#0F172A] overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-[#111827] shadow-2xl flex flex-col">
          <div className="p-6 border-b border-gray-800">
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <span className="text-[#3B82F6]">⚡</span>
              Admin Portal
            </h1>
            <p className="text-[#9CA3AF] text-sm mt-1">Control Panel</p>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${activeTab === item.id 
                    ? 'bg-[#3B82F6] text-white shadow-lg shadow-blue-500/20' 
                    : 'text-[#E5E7EB] hover:bg-[#1F2937] hover:text-white'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-800 mt-auto">
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div className="flex-1">
                <p className="text-[#E5E7EB] font-medium text-sm">{user?.name}</p>
                <p className="text-[#9CA3AF] text-xs">Administrator</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 bg-[#EF4444] hover:bg-red-600 px-4 py-2.5 rounded-xl transition-all duration-200 text-white font-medium shadow-md hover:shadow-lg"
            >
              <span>🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="admin-input-scope">
            <div className="p-8">
              <div className="bg-[#1E293B] rounded-2xl shadow-xl border border-gray-800 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-800 bg-[#0F172A]/50">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-[#E5E7EB] flex items-center gap-2">
                      <span className="text-[#3B82F6]">
                        {menuItems.find(item => item.id === activeTab)?.icon}
                      </span>
                      {menuItems.find(item => item.id === activeTab)?.label}
                    </h2>
                    <div className="flex gap-2">
                      {/* NEW: Currency indicator */}
                      <span className="px-2 py-1 text-xs rounded-full bg-[#3B82F6]/20 text-[#3B82F6]">
                        💱 Currency: Rwf
                      </span>
                      <span className="px-2 py-1 text-xs rounded-full bg-[#22C55E]/20 text-[#22C55E]">
                        ● System Online
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 text-[#E5E7EB]">
                  {ActiveComponent && <ActiveComponent />}
                </div>
              </div>

              <div className="mt-6 text-center text-xs text-[#64748B]">
                Dashboard v1.0 • Secure Admin Area
              </div>
            </div>
          </div>
        </main>

        {/* Styles with $ → Rwf fallback */}
        <style>{`
          .admin-input-scope input,
          .admin-input-scope textarea,
          .admin-input-scope select {
            background-color: #F9FAFB !important;
            border: 1px solid #D1D5DB !important;
            color: #111827 !important;
            border-radius: 0.5rem !important;
            padding: 0.5rem 0.75rem !important;
            transition: all 0.2s ease !important;
            font-size: 0.875rem !important;
            width: 100% !important;
          }
          .admin-input-scope input:focus,
          .admin-input-scope textarea:focus,
          .admin-input-scope select:focus {
            border-color: #3B82F6 !important;
            outline: none !important;
            box-shadow: 0 0 0 3px #93C5FD !important;
          }
          .admin-input-scope input::placeholder,
          .admin-input-scope textarea::placeholder {
            color: #9CA3AF !important;
          }
          .admin-input-scope {
            color: #111827;
          }
          .admin-input-scope label,
          .admin-input-scope .label,
          .admin-input-scope .form-label {
            color: #1F2937 !important;
            font-weight: 500;
            font-size: 0.875rem;
            margin-bottom: 0.25rem;
            display: inline-block;
          }
          .admin-input-scope .secondary-text,
          .admin-input-scope .helper-text,
          .admin-input-scope .form-text,
          .admin-input-scope small,
          .admin-input-scope .text-muted {
            color: #374151 !important;
            font-size: 0.75rem;
          }
          .admin-input-scope p,
          .admin-input-scope span:not(.badge):not(.icon),
          .admin-input-scope div:not([class*="bg-"]),
          .admin-input-scope td,
          .admin-input-scope th {
            color: #111827;
          }
          .admin-input-scope input[type="checkbox"],
          .admin-input-scope input[type="radio"] {
            width: auto !important;
            accent-color: #3B82F6;
            box-shadow: none;
          }

          /* Fallback: replace any visible $ with Rwf (text nodes only) */
          .admin-input-scope *:not(input):not(textarea):not(select) {
            transition: all 0.1s ease;
          }
        `}</style>

        {/* JavaScript fallback to replace $ with Rwf in all text content */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function replaceDollarWithRwf(node) {
                  if (node.nodeType === Node.TEXT_NODE && node.textContent.includes('$')) {
                    node.textContent = node.textContent.replace(/\\$/g, 'Rwf');
                  } else if (node.nodeType === Node.ELEMENT_NODE && 
                             !['INPUT', 'TEXTAREA', 'SELECT'].includes(node.tagName)) {
                    node.childNodes.forEach(replaceDollarWithRwf);
                  }
                }
                const observer = new MutationObserver(() => {
                  document.querySelectorAll('.admin-input-scope').forEach(scope => {
                    replaceDollarWithRwf(scope);
                  });
                });
                observer.observe(document.body, { childList: true, subtree: true });
                setTimeout(() => {
                  document.querySelectorAll('.admin-input-scope').forEach(scope => {
                    replaceDollarWithRwf(scope);
                  });
                }, 100);
              })();
            `,
          }}
        />
      </div>
    </CurrencyProvider>
  );
};

export default AdminDashboard;