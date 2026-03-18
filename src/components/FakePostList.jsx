import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import '../styles/FakePostList.css';

// Part C – Fetching from DummyJSON using axios
// Part D (Task 6) – Dropdown filter by userId
function FakePostList({ onBack }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [filterUserId, setFilterUserId] = useState('all');

  const fetchPosts = useCallback(() => {
    setLoading(true);
    setError(null);

    axios
      .get('https://dummyjson.com/posts?limit=30')
      .then((response) => {
        setPosts(response.data.posts);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch posts');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts, refreshKey]);

  const handleRefresh = () => {
    setFilterUserId('all');
    setRefreshKey((prev) => prev + 1);
  };

  // Get unique userIds for the dropdown filter
  const userIds = [...new Set(posts.map((p) => p.userId))].sort((a, b) => a - b);

  const filteredPosts =
    filterUserId === 'all'
      ? posts
      : posts.filter((p) => p.userId === Number(filterUserId));

  const tagColors = ['#7c3aed', '#0891b2', '#059669', '#d97706', '#dc2626', '#db2777'];

  return (
    <div className="page-container">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div>
          <span className="page-tag rose">Part C · DummyJSON · axios</span>
          <h2 className="page-title">Fake API Posts</h2>
          <p className="page-desc">
            Fetched from <code>https://dummyjson.com/posts</code> using <strong>axios</strong>. Filter by User ID.
          </p>
        </div>
      </div>

      <div className="code-note">
        <span className="code-note-icon">⚙</span>
        <code>axios.get('https://dummyjson.com/posts?limit=30').then(res =&gt; setPosts(res.data.posts))</code>
      </div>

      <div className="toolbar">
        <div className="filter-group">
          <label className="filter-label" htmlFor="user-filter">Filter by User ID:</label>
          <select
            id="user-filter"
            className="filter-select"
            value={filterUserId}
            onChange={(e) => setFilterUserId(e.target.value)}
            disabled={loading}
          >
            <option value="all">All Users</option>
            {userIds.map((uid) => (
              <option key={uid} value={uid}>User {uid}</option>
            ))}
          </select>
        </div>
        <button className="refresh-btn" onClick={handleRefresh} disabled={loading}>
          <span className={loading ? 'spin-icon' : ''}>↻</span> Refresh
        </button>
      </div>

      {loading && (
        <div className="state-box">
          <div className="spinner rose-spin"></div>
          <p>Loading posts via axios...</p>
        </div>
      )}

      {error && (
        <div className="state-box error">
          <span className="state-icon">✕</span>
          <p>Error: {error}</p>
          <button className="refresh-btn" onClick={handleRefresh}>Try Again</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="result-count">
            Showing <strong>{filteredPosts.length}</strong> of {posts.length} posts
            {filterUserId !== 'all' && ` · User ID: ${filterUserId}`}
          </p>
          <div className="posts-grid">
            {filteredPosts.map((post, idx) => (
              <div className="post-card" key={post.id}>
                <div className="post-header">
                  <span className="post-user" style={{ color: tagColors[post.userId % tagColors.length] }}>
                    User #{post.userId}
                  </span>
                  <span className="post-id">Post #{post.id}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-body">{post.body}</p>
                <div className="post-tags">
                  {post.tags?.map((tag) => (
                    <span
                      className="tag"
                      key={tag}
                      style={{ background: tagColors[idx % tagColors.length] + '22', color: tagColors[idx % tagColors.length] }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="post-stats">
                  <span>👍 {post.reactions?.likes ?? 0}</span>
                  <span>👎 {post.reactions?.dislikes ?? 0}</span>
                  <span>👁 {post.views ?? 0}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default FakePostList;
