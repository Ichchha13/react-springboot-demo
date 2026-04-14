import axios from 'axios';

// ═══════════════════════════════════════════════════════════════════════════
//  AXIOS INSTANCE — Central API client
// ═══════════════════════════════════════════════════════════════════════════
const API = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── REQUEST INTERCEPTOR ─────────────────────────────────────────────────
// Automatically attaches the JWT token to every outgoing request.
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── RESPONSE INTERCEPTOR ────────────────────────────────────────────────
// On 401, clear the token and redirect to login page.
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('jwt_token');
      // Redirect to login (works with react-router)
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
