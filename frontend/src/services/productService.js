import API from './api';

// ═══════════════════════════════════════════════════════════════════════════
//  PRODUCT SERVICE — CRUD operations for /api/products
// ═══════════════════════════════════════════════════════════════════════════

const ProductService = {
  /**
   * (a) GET /api/products — Public endpoint, no auth required
   * Returns: { success, data: Product[], message }
   */
  getAllProducts: async () => {
    const response = await API.get('/api/products');
    return response.data;
  },

  /**
   * (b) POST /api/products — Create a new product
   * Backend validates: name (required), price (must be > 0)
   * Returns: { success, data: Product, message } or error with status code
   */
  createProduct: async (product) => {
    const response = await API.post('/api/products', product);
    return response.data;
  },

  /**
   * Alternative: Same calls using native Fetch API instead of Axios.
   * Shown here for reference — the app uses Axios above.
   */
  getAllProductsFetch: async () => {
    const response = await fetch('http://localhost:8080/api/products');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  },

  createProductFetch: async (product) => {
    const token = localStorage.getItem('jwt_token');
    const response = await fetch('http://localhost:8080/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(product),
    });
    const data = await response.json();
    if (!response.ok) {
      // Attach the status code so the UI can switch on it
      const error = new Error(data.message || 'Request failed');
      error.status = response.status;
      error.data = data;
      throw error;
    }
    return data;
  },
};

export default ProductService;
