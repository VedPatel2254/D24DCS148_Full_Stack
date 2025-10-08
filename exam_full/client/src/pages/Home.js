import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-12">
          <div className="auth-container">
            <div className="text-center text-white">
              <div className="fade-in">
                <h1 className="display-4 fw-bold mb-4">
                  <i className="fas fa-shield-alt me-3"></i>
                  Welcome to MERN Auth Portal
                </h1>
                <p className="lead mb-5">
                  A secure and modern authentication system built with MongoDB, Express.js, React, and Node.js
                </p>
                
                {isAuthenticated ? (
                  <div className="auth-card mx-auto" style={{ maxWidth: '600px' }}>
                    <div className="auth-header">
                      <h2>Welcome back, {user?.firstName}!</h2>
                      <p className="mb-0">You are successfully logged in</p>
                    </div>
                    <div className="auth-body">
                      <div className="row g-3">
                        <div className="col-md-6">
                          <Link to="/dashboard" className="btn btn-primary w-100 py-3">
                            <i className="fas fa-tachometer-alt me-2"></i>
                            Go to Dashboard
                          </Link>
                        </div>
                        <div className="col-md-6">
                          <Link to="/profile" className="btn btn-outline-primary w-100 py-3">
                            <i className="fas fa-user me-2"></i>
                            View Profile
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="auth-card mx-auto" style={{ maxWidth: '500px' }}>
                    <div className="auth-header">
                      <h2>Get Started</h2>
                      <p className="mb-0">Join thousands of users who trust our platform</p>
                    </div>
                    <div className="auth-body">
                      <div className="row g-3">
                        <div className="col-md-6">
                          <Link to="/register" className="btn btn-primary w-100 py-3">
                            <i className="fas fa-user-plus me-2"></i>
                            Sign Up
                          </Link>
                        </div>
                        <div className="col-md-6">
                          <Link to="/login" className="btn btn-outline-primary w-100 py-3">
                            <i className="fas fa-sign-in-alt me-2"></i>
                            Sign In
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="row mt-5 text-white">
                  <div className="col-md-4 mb-4">
                    <div className="text-center">
                      <i className="fas fa-lock fa-3x mb-3"></i>
                      <h4>Secure</h4>
                      <p>Enterprise-grade security with JWT authentication and bcrypt password hashing</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-4">
                    <div className="text-center">
                      <i className="fas fa-mobile-alt fa-3x mb-3"></i>
                      <h4>Responsive</h4>
                      <p>Beautiful and intuitive interface that works perfectly on all devices</p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-4">
                    <div className="text-center">
                      <i className="fas fa-rocket fa-3x mb-3"></i>
                      <h4>Modern</h4>
                      <p>Built with the latest technologies and best practices in web development</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
