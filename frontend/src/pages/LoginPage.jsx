import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';

/**
 * (c) LOGIN PAGE
 * ──────────────
 * POST /api/auth/login → receives JWT token → stores in localStorage
 * On success, redirects to /dashboard (protected route).
 *
 * Demo credentials: admin / password123
 */
function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await AuthService.login(form.username, form.password);

      if (result.success) {
        // Token is stored by AuthService.login()
        navigate('/dashboard');
      } else {
        setError(result.message);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Invalid username or password');
      } else {
        setError('Login failed — is the backend running?');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">⚿</div>
          <h2>JWT Authentication</h2>
          <p className="subtitle">POST /api/auth/login</p>
        </div>

        {error && (
          <div className="alert alert-error">
            <span className="status-code">401</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="admin"
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="password123"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-full"
          >
            {loading ? 'Authenticating…' : 'Login'}
          </button>
        </form>

        <p className="demo-hint">
          Demo credentials: <code>admin</code> / <code>password123</code>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
