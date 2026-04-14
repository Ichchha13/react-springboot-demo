import API from './api';

// ═══════════════════════════════════════════════════════════════════════════
//  ADMIN SERVICE — Protected endpoints (JWT required)
// ═══════════════════════════════════════════════════════════════════════════

const AdminService = {
  /**
   * (c) GET /api/admin/dashboard — Protected endpoint
   *
   * The Axios interceptor in api.js automatically attaches the JWT token.
   * If the token is missing/expired, the response interceptor catches the
   * 401 and redirects to /login.
   */
  getDashboard: async () => {
    const response = await API.get('/api/admin/dashboard');
    return response.data;
  },

  /**
   * Alternative: Fetch API version with manual token attachment.
   */
  getDashboardFetch: async () => {
    const token = localStorage.getItem('jwt_token');

    const response = await fetch('http://localhost:8080/api/admin/dashboard', {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    // Handle 401 — redirect to login
    if (response.status === 401) {
      localStorage.removeItem('jwt_token');
      window.location.href = '/login';
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
  },
};

export default AdminService;
