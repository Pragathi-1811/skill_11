import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import LocalUserList from './components/LocalUserList';
import UserList from './components/UserList';
import FakePostList from './components/FakePostList';
import './styles/global.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const navigate = (page) => setActivePage(page);

  const renderPage = () => {
    switch (activePage) {
      case 'local-users':
        return <LocalUserList onBack={() => navigate('dashboard')} />;
      case 'users-api':
        return <UserList onBack={() => navigate('dashboard')} />;
      case 'fake-posts':
        return <FakePostList onBack={() => navigate('dashboard')} />;
      default:
        return <Dashboard navigate={navigate} />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo" onClick={() => navigate('dashboard')}>
            <span className="logo-icon">◈</span>
            <span className="logo-text">NewsPortal</span>
            <span className="logo-tag">React API Lab</span>
          </div>
          <nav className="header-nav">
            <button
              className={`nav-btn ${activePage === 'dashboard' ? 'active' : ''}`}
              onClick={() => navigate('dashboard')}
            >Dashboard</button>
            <button
              className={`nav-btn ${activePage === 'local-users' ? 'active' : ''}`}
              onClick={() => navigate('local-users')}
            >Local Users</button>
            <button
              className={`nav-btn ${activePage === 'users-api' ? 'active' : ''}`}
              onClick={() => navigate('users-api')}
            >Users API</button>
            <button
              className={`nav-btn ${activePage === 'fake-posts' ? 'active' : ''}`}
              onClick={() => navigate('fake-posts')}
            >Posts API</button>
          </nav>
        </div>
      </header>
      <main className="app-main">
        {renderPage()}
      </main>
      <footer className="app-footer">
        <p>FSAD Workbook · Skill 11 – React API Integration · fetch · axios · local JSON</p>
      </footer>
    </div>
  );
}

export default App;
