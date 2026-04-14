import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductTable from '../components/ProductTable';
import ProductForm from '../components/ProductForm';
import AuthService from '../services/authService';

/**
 * HOME PAGE
 * Combines (a) ProductTable and (b) ProductForm on one page.
 * Links to (c) Login / Dashboard.
 */
function HomePage() {
  const tableRef = useRef();

  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="nav-icon">⚡</span>
          React + Spring Boot Demo
        </div>
        <div className="nav-links">
          {AuthService.isAuthenticated() ? (
            <Link to="/dashboard" className="btn btn-secondary">
              Dashboard →
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login (JWT) →
            </Link>
          )}
        </div>
      </nav>

      {/* (a) Product Table — GET /api/products */}
      <ProductTable ref={tableRef} />

      {/* (b) Product Form — POST /api/products */}
      <ProductForm />
    </div>
  );
}

export default HomePage;
