import React, { useState, useEffect, useCallback } from 'react';
import ProductService from '../services/productService';

/**
 * (a) PRODUCT TABLE COMPONENT
 * ───────────────────────────
 * Calls GET /api/products (public endpoint) using Axios
 * and displays the response in a styled HTML table.
 */
function ProductTable() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await ProductService.getAllProducts();
      if (result.success) {
        setProducts(result.data);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Failed to fetch products. Is the backend running on port 8080?'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="component-card">
      <div className="card-header">
        <div>
          <h2>Product Catalog</h2>
          <p className="subtitle">
            GET /api/products — Public endpoint, no authentication required
          </p>
        </div>
        <button
          onClick={fetchProducts}
          disabled={loading}
          className="btn btn-secondary"
        >
          {loading ? 'Loading…' : '↻ Refresh'}
        </button>
      </div>

      {/* Error banner */}
      {error && (
        <div className="alert alert-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Success banner */}
      {!error && products.length > 0 && (
        <div className="alert alert-success">
          ✓ Loaded {products.length} products — HTTP 200 OK
        </div>
      )}

      {/* Data table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>
                  Loading products…
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <span className="badge badge-id">#{product.id}</span>
                  </td>
                  <td className="font-medium">{product.name}</td>
                  <td>
                    <span className="badge badge-category">{product.category}</span>
                  </td>
                  <td className="font-mono">${product.price.toFixed(2)}</td>
                  <td>{product.stock} units</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Code reference */}
      <details className="code-details">
        <summary>View Axios code for this call</summary>
        <pre>{`// services/productService.js
import API from './api';

const getAllProducts = async () => {
  const response = await API.get('/api/products');
  return response.data;
  // → { success: true, data: [...], message: "..." }
};`}</pre>
      </details>
    </div>
  );
}

export default ProductTable;
