import React, { useState, useEffect, useContext, createContext } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import ManageTeachers from '../components/ManageTeachers';
import ManageStudents from '../components/ManageStudents';
import ManageCourses from '../components/ManageCourses';
import Reports from '../components/Reports';

// Translation dictionary
const translations = {
  adminPortal: { en: 'Admin Portal', rw: 'Urubuga rw’Ubutegetsi', fr: 'Portail Admin' },
  superAdmin: { en: 'Super Admin', rw: 'Umuyobozi Mukuru', fr: 'Super Admin' },
  dashboard: { en: 'Dashboard', rw: 'Akabuto k’Ikibanjye', fr: 'Tableau de bord' },
  manageTeachers: { en: 'Manage Teachers', rw: 'Gucunga Abarimu', fr: 'Gérer les enseignants' },
  manageStudents: { en: 'Manage Students', rw: 'Gucunga Abanyeshuri', fr: 'Gérer les étudiants' },
  manageCourses: { en: 'Manage Courses', rw: 'Gucunga Amasomo', fr: 'Gérer les cours' },
  reportsAnalytics: { en: 'Reports & Analytics', rw: 'Ibyegeranyo n’Isesengura', fr: 'Rapports & analyses' },
  logout: { en: 'Logout', rw: 'Sohoka', fr: 'Déconnexion' },
  totalStudents: { en: 'Total Students', rw: 'Abanyeshuri Bose', fr: 'Total étudiants' },
  totalTeachers: { en: 'Total Teachers', rw: 'Abarimu Bose', fr: 'Total enseignants' },
  totalCourses: { en: 'Total Courses', rw: 'Amasomo Yose', fr: 'Total cours' },
  totalEnrollments: { en: 'Total Enrollments', rw: 'Iyandikisha Ryose', fr: 'Total inscriptions' },
  quickActions: { en: 'Quick Actions', rw: 'Ibikorwa Byihuse', fr: 'Actions rapides' },
  addNewStudent: { en: '+ Add New Student', rw: '+ Ongera Umunyeshuri', fr: '+ Ajouter un étudiant' },
  addNewTeacher: { en: '+ Add New Teacher', rw: '+ Ongera Umwarimu', fr: '+ Ajouter un enseignant' },
  createCourse: { en: '+ Create Course', rw: '+ Kora Isomo', fr: '+ Créer un cours' },
  viewReports: { en: 'View Reports', rw: 'Reba Ibyegeranyo', fr: 'Voir les rapports' },
  developedBy: { en: 'Developed by UKOBUKEYE Mordekai', rw: 'Byakozwe na UKOBUKEYE Mordekai', fr: 'Développé par UKOBUKEYE Mordekai' },
  language: { en: 'Language', rw: 'Ururimi', fr: 'Langue' },
};

// Translation Context
const LanguageContext = createContext();

const useLanguage = () => useContext(LanguageContext);

// Sidebar Component
const Sidebar = ({ activeMenu, setActiveMenu }) => {
  const { t } = useLanguage();
  const menuItems = [
    { id: 'dashboard', label: t('dashboard'), icon: '📊' },
    { id: 'teachers', label: t('manageTeachers'), icon: '👨‍🏫' },
    { id: 'students', label: t('manageStudents'), icon: '👨‍🎓' },
    { id: 'courses', label: t('manageCourses'), icon: '📚' },
    { id: 'reports', label: t('reportsAnalytics'), icon: '📈' },
  ];

  return (
    <aside className="w-64 bg-slate-900 shadow-lg min-h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-xl font-bold text-white">{t('adminPortal')}</h2>
        <p className="text-sm text-slate-400 mt-1">{t('superAdmin')}</p>
      </div>
      <nav className="mt-6 flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveMenu(item.id)}
            className={`w-full text-left px-6 py-3 flex items-center gap-3 transition ${
              activeMenu === item.id
                ? 'bg-slate-800 text-blue-400 border-r-4 border-blue-600'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-800 text-center text-slate-500 text-xs">
        {t('developedBy')}
      </div>
    </aside>
  );
};

// Header Component
const Header = ({ user, onLogout, activeMenuLabel }) => {
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm flex-wrap gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{activeMenuLabel}</h1>
      </div>
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <label htmlFor="language-select" className="text-sm text-slate-600 hidden sm:inline">
            {t('language')}:
          </label>
          <select
            id="language-select"
            value={language}
            onChange={handleLanguageChange}
            className="border border-slate-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="en">English</option>
            <option value="rw">Kinyarwanda</option>
            <option value="fr">Français</option>
          </select>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900">{user?.name}</p>
          <p className="text-xs text-slate-500">{user?.email}</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
          {user?.name?.charAt(0) || 'A'}
        </div>
        <button
          onClick={onLogout}
          className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
        >
          {t('logout')}
        </button>
      </div>
    </header>
  );
};

// Main AdminDashboard Component with Language Provider
const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalCourses: 0,
    totalEnrollments: 0,
  });
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('appLanguage') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('appLanguage', language);
  }, [language]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [students, teachers, courses] = await Promise.all([
        axios.get('/api/admin/students'),
        axios.get('/api/admin/teachers'),
        axios.get('/api/admin/courses'),
      ]);
      setStats({
        totalStudents: students.data.length,
        totalTeachers: teachers.data.length,
        totalCourses: courses.data.length,
        totalEnrollments: students.data.reduce((acc, s) => acc + (s.courses?.length || 0), 0),
      });
    } catch (error) {
      toast.error('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getMenuLabel = () => {
    switch (activeMenu) {
      case 'dashboard': return t('dashboard');
      case 'teachers': return t('manageTeachers');
      case 'students': return t('manageStudents');
      case 'courses': return t('manageCourses');
      case 'reports': return t('reportsAnalytics');
      default: return t('dashboard');
    }
  };

  // Translation function
  const t = (key) => {
    return translations[key]?.[language] || key;
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm">{t('totalStudents')}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalStudents}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">👨‍🎓</div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm">{t('totalTeachers')}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalTeachers}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">👨‍🏫</div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm">{t('totalCourses')}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalCourses}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">📚</div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm">{t('totalEnrollments')}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalEnrollments}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">📝</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">{t('quickActions')}</h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setActiveMenu('students')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  {t('addNewStudent')}
                </button>
                <button
                  onClick={() => setActiveMenu('teachers')}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                >
                  {t('addNewTeacher')}
                </button>
                <button
                  onClick={() => setActiveMenu('courses')}
                  className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
                >
                  {t('createCourse')}
                </button>
                <button
                  onClick={() => setActiveMenu('reports')}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition"
                >
                  {t('viewReports')}
                </button>
              </div>
            </div>
          </div>
        );
      case 'teachers':
        return <ManageTeachers />;
      case 'students':
        return <ManageStudents />;
      case 'courses':
        return <ManageCourses />;
      case 'reports':
        return <Reports />;
      default:
        return <ManageTeachers />;
    }
  };

  if (loading && activeMenu === 'dashboard') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Provide translation context to all children
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div className="min-h-screen bg-slate-50 flex">
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        <div className="flex-1">
          <Header user={user} onLogout={handleLogout} activeMenuLabel={getMenuLabel()} />
          <main className="p-8">{renderContent()}</main>
        </div>
      </div>
    </LanguageContext.Provider>
  );
};

export default AdminDashboard;