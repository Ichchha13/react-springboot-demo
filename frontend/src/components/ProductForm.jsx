import React, { useState } from 'react';
import ProductService from '../services/productService';

/**
 * (b) PRODUCT FORM COMPONENT
 * ──────────────────────────
 * Handles form submission via POST /api/products.
 * Displays error/success messages using HTTP response codes from backend.
 *
 * Try submitting with:
 *   - Empty name     → 400 "Product name is required"
 *   - Price = 0      → 400 "Price must be greater than zero"
 *   - Valid data      → 201 "Product created successfully"
 */
function ProductForm({ onProductCreated }) {
  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
  });
  const [status, setStatus] = useState(null); // { type, message, code }
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const payload = {
        name: form.name,
        category: form.category,
        price: parseFloat(form.price) || 0,
        stock: parseInt(form.stock) || 0,
      };

      const result = await ProductService.createProduct(payload);

      if (result.success) {
        setStatus({
          type: 'success',
          message: result.message,
          code: 201,
        });
        // Reset form
        setForm({ name: '', category: '', price: '', stock: '' });
        // Notify parent to refresh table
        if (onProductCreated) onProductCreated();
      }
    } catch (err) {
      // Axios wraps non-2xx responses in error.response
      if (err.response) {
        const { status: code, data } = err.response;

        switch (code) {
          case 400:
            setStatus({
              type: 'error',
              message: data.message || 'Validation failed',
              code: 400,
            });
            break;
          case 401:
            setStatus({
              type: 'error',
              message: 'Unauthorized — please log in',
              code: 401,
            });
            break;
          case 500:
            setStatus({
              type: 'error',
              message: 'Server error — please try again later',
              code: 500,
            });
            break;
          default:
            setStatus({
              type: 'error',
              message: data.message || `Error (${code})`,
              code,
            });
        }
      } else {
        // Network error — backend not reachable
        setStatus({
          type: 'error',
          message: 'Network error — is the backend running?',
          code: 0,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="component-card">
      <div className="card-header">
        <div>
          <h2>Create Product</h2>
          <p className="subtitle">
            POST /api/products — With validation & error handling
          </p>
        </div>
      </div>

      {/* Status message with HTTP code */}
      {status && (
        <div className={`alert alert-${status.type}`}>
          <span className="status-code">{status.code}</span>
          {status.message}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. iPad Air"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <input
              id="category"
              name="category"
              type="text"
              placeholder="e.g. Tablet"
              value={form.category}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price ($) *</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              placeholder="e.g. 599.99"
              value={form.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock Quantity</label>
            <input
              id="stock"
              name="stock"
              type="number"
              placeholder="e.g. 50"
              value={form.stock}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary btn-full"
        >
          {submitting ? 'Creating…' : 'Create Product → POST /api/products'}
        </button>
      </form>

      {/* Code reference */}
      <details className="code-details">
        <summary>View Axios code with error handling</summary>
        <pre>{`try {
  const response = await API.post('/api/products', {
    name: 'iPad Air',
    category: 'Tablet',
    price: 599.99,
    stock: 50
  });

  // 201 Created
  showSuccess(response.data.message);

} catch (error) {
  if (error.response) {
    const { status, data } = error.response;
    switch (status) {
      case 400: showError(data.message); break;
      case 401: redirectToLogin();       break;
      case 500: showError('Server error'); break;
    }
  } else {
    showError('Network error');
  }
}`}</pre>
      </details>
    </div>
  );
}

export default ProductForm;
