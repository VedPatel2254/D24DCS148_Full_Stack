import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="auth-container">
      <div className="auth-card fade-in text-center">
        <div className="auth-body">
          <div className="mb-4">
            <i className="fas fa-exclamation-triangle fa-5x text-warning"></i>
          </div>
          <h1 className="display-4 fw-bold text-primary mb-3">404</h1>
          <h3 className="mb-3">Page Not Found</h3>
          <p className="text-muted mb-4">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>
          <div className="d-grid gap-2 d-md-flex justify-content-md-center">
            <Link to="/" className="btn btn-primary me-md-2">
              <i className="fas fa-home me-2"></i>
              Go Home
            </Link>
            <button 
              className="btn btn-outline-primary" 
              onClick={() => window.history.back()}
            >
              <i className="fas fa-arrow-left me-2"></i>
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
