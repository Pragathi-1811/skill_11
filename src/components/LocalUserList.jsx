import React, { useState, useEffect } from 'react';
import '../styles/UserList.css';

// Part A – Fetching from Local JSON using fetch()
function LocalUserList({ onBack }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch('/users.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const roleColors = {
    'Senior Editor': '#d97706',
    'Correspondent': '#0891b2',
    'Photojournalist': '#7c3aed',
    'Sub-Editor': '#059669',
    'Reporter': '#dc2626',
    'Content Strategist': '#db2777',
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div>
          <span className="page-tag amber">Part A · Local JSON</span>
          <h2 className="page-title">Local Users</h2>
          <p className="page-desc">
            Data loaded from <code>/public/users.json</code> using the native <code>fetch()</code> API.
          </p>
        </div>
      </div>

      <div className="code-note">
        <span className="code-note-icon">⚙</span>
        <code>fetch('/users.json').then(res =&gt; res.json()).then(data =&gt; setUsers(data))</code>
      </div>

      {loading && (
        <div className="state-box">
          <div className="spinner"></div>
          <p>Loading local users...</p>
        </div>
      )}

      {error && (
        <div className="state-box error">
          <span className="state-icon">✕</span>
          <p>Error: {error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="result-count">{users.length} users loaded from local JSON</p>
          <div className="cards-grid">
            {users.map((user) => (
              <div className="user-card" key={user.id}>
                <div className="user-avatar" style={{ background: roleColors[user.role] || '#64748b' }}>
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="user-info">
                  <h3 className="user-name">{user.name}</h3>
                  <span className="user-role" style={{ color: roleColors[user.role] || '#64748b' }}>
                    {user.role}
                  </span>
                  <div className="user-details">
                    <p><span className="detail-icon">✉</span>{user.email}</p>
                    <p><span className="detail-icon">☎</span>{user.phone}</p>
                    <p><span className="detail-icon">📍</span>{user.city}</p>
                  </div>
                </div>
                <div className="user-id">#{user.id}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default LocalUserList;
