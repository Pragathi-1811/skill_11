import React from 'react';
import '../styles/Dashboard.css';

const cards = [
  {
    id: 'local-users',
    title: 'Local Users',
    subtitle: 'Part A',
    description: 'Fetches user data from a local users.json file placed in the /public folder using the browser fetch() API.',
    icon: '🗂️',
    tech: 'fetch() + Local JSON',
    color: 'card-amber',
  },
  {
    id: 'users-api',
    title: 'Users API',
    subtitle: 'Part B',
    description: 'Calls the JSONPlaceholder public REST API to load 10 real-looking user records with name, email, and phone.',
    icon: '🌐',
    tech: 'fetch() + JSONPlaceholder',
    color: 'card-teal',
  },
  {
    id: 'fake-posts',
    title: 'Fake API Posts',
    subtitle: 'Part C',
    description: 'Uses Axios to call DummyJSON and display posts. Includes a Refresh button and a dropdown filter by userId.',
    icon: '📰',
    tech: 'axios + DummyJSON',
    color: 'card-rose',
  },
];

function Dashboard({ navigate }) {
  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <p className="dashboard-eyebrow">FSAD · Skill 11</p>
        <h1 className="dashboard-title">React API Integration</h1>
        <p className="dashboard-subtitle">
          Explore how React fetches data using <code>fetch()</code>, <code>axios</code>, and local JSON files.
          Select a module below to get started.
        </p>
      </div>

      <div className="dashboard-grid">
        {cards.map((card) => (
          <button
            key={card.id}
            className={`dash-card ${card.color}`}
            onClick={() => navigate(card.id)}
          >
            <div className="card-header">
              <span className="card-icon">{card.icon}</span>
              <span className="card-subtitle">{card.subtitle}</span>
            </div>
            <h2 className="card-title">{card.title}</h2>
            <p className="card-desc">{card.description}</p>
            <div className="card-footer">
              <span className="card-tech">{card.tech}</span>
              <span className="card-arrow">→</span>
            </div>
          </button>
        ))}
      </div>

      <div className="dashboard-concepts">
        <h3 className="concepts-heading">Concepts Covered</h3>
        <div className="concepts-grid">
          {[
            { label: 'useState', desc: 'Manage loading, error & data state' },
            { label: 'useEffect', desc: 'Trigger fetch on component mount' },
            { label: 'fetch()', desc: 'Native browser HTTP requests' },
            { label: 'axios', desc: 'Promise-based HTTP client library' },
            { label: 'Local JSON', desc: 'Static data from /public folder' },
            { label: 'Conditional Rendering', desc: 'Loading spinners & error UI' },
          ].map((c) => (
            <div className="concept-chip" key={c.label}>
              <span className="chip-label">{c.label}</span>
              <span className="chip-desc">{c.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
