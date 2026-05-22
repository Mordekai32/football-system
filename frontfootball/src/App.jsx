import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import CoachDashboard from './components/CoachDashboard';
import PlayerDashboard from './components/PlayerDashboard';
import AccountantDashboard from './components/AccountantDashboard';

function PrivateRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/login" />;
  return children;
}

function App() {
  const { user } = useAuth();

  const getDashboard = () => {
    if (!user) return <Login />;
    switch (user.role) {
      case 'admin': return <AdminDashboard />;
      case 'coach': return <CoachDashboard />;
      case 'player': return <PlayerDashboard />;
      case 'accountant': return <AccountantDashboard />;
      default: return <Login />;
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <PrivateRoute allowedRoles={['admin', 'coach', 'player', 'accountant']}>
            {getDashboard()}
          </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;