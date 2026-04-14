import API from './api';

// ═══════════════════════════════════════════════════════════════════════════
//  AUTH SERVICE — Login, logout, token helpers
// ═══════════════════════════════════════════════════════════════════════════

const AuthService = {
  /**
   * POST /api/auth/login
   * On success, stores the JWT in localStorage.
   */
  login: async (username, password) => {
    const response = await API.post('/api/auth/login', { username, password });
    if (response.data.success) {
      localStorage.setItem('jwt_token', response.data.data.token);
      localStorage.setItem('username', response.data.data.username);
    }
    return response.data;
  },

  /** Clear stored credentials */
  logout: () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('username');
  },

  /** Check if user is authenticated */
  isAuthenticated: () => {
    return !!localStorage.getItem('jwt_token');
  },

  /** Get stored username */
  getUsername: () => {
    return localStorage.getItem('username');
  },

  /** Get the raw token */
  getToken: () => {
    return localStorage.getItem('jwt_token');
  },
};

export default AuthService;
