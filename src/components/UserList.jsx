import React, { useState, useEffect } from 'react';
import '../styles/UserList.css';

// Part B – Fetching from JSONPlaceholder using fetch()
function UserList({ onBack }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Network response was not ok. Status: ${response.status}`);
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

  const avatarColors = [
    '#2563eb','#7c3aed','#db2777','#059669','#d97706',
    '#dc2626','#0891b2','#65a30d','#ea580c','#8b5cf6'
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div>
          <span className="page-tag teal">Part B · JSONPlaceholder API</span>
          <h2 className="page-title">Users API</h2>
          <p className="page-desc">
            Fetched from <code>https://jsonplaceholder.typicode.com/users</code> using <code>fetch()</code>.
          </p>
        </div>
      </div>

      <div className="code-note">
        <span className="code-note-icon">⚙</span>
        <code>fetch('https://jsonplaceholder.typicode.com/users')</code>
      </div>

      {loading && (
        <div className="state-box">
          <div className="spinner teal-spin"></div>
          <p>Fetching users from JSONPlaceholder...</p>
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
          <p className="result-count">{users.length} users fetched from JSONPlaceholder API</p>
          <div className="cards-grid">
            {users.map((user, idx) => (
              <div className="user-card" key={user.id}>
                <div className="user-avatar" style={{ background: avatarColors[idx % avatarColors.length] }}>
                  {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="user-info">
                  <h3 className="user-name">{user.name}</h3>
                  <span className="user-role" style={{ color: avatarColors[idx % avatarColors.length] }}>
                    @{user.username}
                  </span>
                  <div className="user-details">
                    <p><span className="detail-icon">✉</span>{user.email}</p>
                    <p><span className="detail-icon">☎</span>{user.phone}</p>
                    <p><span className="detail-icon">🌐</span>{user.website}</p>
                    <p><span className="detail-icon">🏢</span>{user.company?.name}</p>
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

export default UserList;
