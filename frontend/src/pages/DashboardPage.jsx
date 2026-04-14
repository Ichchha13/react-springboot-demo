import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminService from '../services/adminService';
import AuthService from '../services/authService';

/**
 * (c) DASHBOARD PAGE — PROTECTED ROUTE
 * ─────────────────────────────────────
 * GET /api/admin/dashboard with JWT token in Authorization header.
 *
 * The Axios interceptor (api.js) automatically:
 *   1. Attaches "Authorization: Bearer <token>" to the request
 *   2. Catches 401 responses and redirects to /login
 */
function DashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Guard: if no token, redirect immediately
    if (!AuthService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const fetchDashboard = async () => {
      try {
        const result = await AdminService.getDashboard();
        if (result.success) {
          setStats(result.data);
        }
      } catch (err) {
        // 401 is handled by the Axios interceptor → auto-redirect
        // Other errors show inline
        if (err.response?.status !== 401) {
          setError(err.response?.data?.message || 'Failed to load dashboard');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };

  return (
    <div className="component-card">
      <div className="card-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="subtitle">
            GET /api/admin/dashboard — Protected (JWT required)
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className="badge badge-auth">
            ● Authenticated as {AuthService.getUsername()}
          </span>
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>

      {/* Token display */}
      <div className="token-display">
        <strong>Authorization Header:</strong>
        <code>Bearer {AuthService.getToken()?.substring(0, 40)}…</code>
      </div>

      {error && (
        <div className="alert alert-error">{error}</div>
      )}

      {loading ? (
        <p style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
          Loading dashboard data…
        </p>
      ) : stats ? (
        <div className="stats-grid">
          {Object.entries(stats)
            .filter(([key]) => key !== 'user')
            .map(([key, value]) => (
              <div key={key} className="stat-card">
                <div className="stat-label">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
                <div className="stat-value">{value}</div>
              </div>
            ))}
        </div>
      ) : null}

      {/* Code reference */}
      <details className="code-details">
        <summary>View JWT Axios interceptor code</summary>
        <pre>{`// services/api.js — Axios interceptors

// REQUEST: Attach token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwt_token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

// RESPONSE: Redirect to login on 401
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('jwt_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Usage — token attached automatically:
const data = await API.get('/api/admin/dashboard');`}</pre>
      </details>
    </div>
  );
}

export default DashboardPage;
