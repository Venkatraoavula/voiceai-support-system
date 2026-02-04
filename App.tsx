import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { UserSupport } from './pages/UserSupport';
import { AdminDashboard } from './pages/AdminDashboard';
import { getCurrentUser, loginMock, logout } from './services/localStorageDb';
import { User } from './types';

// Simple Router implementation since we can't use React Router DOM in this env properly
// if URL manipulation is restricted, but the prompt allows HashRouter.
// However, state-based routing is safer for immediate reliability in this sandbox.

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('login');

  useEffect(() => {
    const storedUser = getCurrentUser();
    if (storedUser) {
      setUser(storedUser);
      setCurrentPage(storedUser.role === 'admin' ? 'admin' : 'support');
    }
  }, []);

  const handleLogin = (role: 'user' | 'admin') => {
    const newUser = loginMock(role);
    setUser(newUser);
    setCurrentPage(role === 'admin' ? 'admin' : 'support');
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setCurrentPage('login');
  };

  const navigate = (page: string) => {
    if (page === 'home') {
      setCurrentPage(user ? (user.role === 'admin' ? 'admin' : 'support') : 'login');
    } else {
      setCurrentPage(page);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'support':
        return <UserSupport />;
      case 'admin':
        return user?.role === 'admin' ? <AdminDashboard /> : <div className="text-center mt-10">Access Denied</div>;
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <Layout 
      user={user} 
      onLogout={handleLogout} 
      currentPage={currentPage} 
      onNavigate={navigate}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;