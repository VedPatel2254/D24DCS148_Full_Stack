import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="container mt-4">
      <div className="fade-in">
        {/* Welcome Section */}
        <div className="profile-card">
          <div className="profile-avatar">
            <i className="fas fa-user"></i>
          </div>
          <h2>{getTimeGreeting()}, {user?.firstName}!</h2>
          <p className="mb-0">Welcome to your personal dashboard</p>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className="stats-card">
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <i className="fas fa-user-circle fa-2x text-primary"></i>
                </div>
                <div>
                  <h5 className="mb-1">Profile Status</h5>
                  <p className="mb-0 text-muted">
                    {user?.isActive ? 
                      <span className="text-success"><i className="fas fa-check-circle me-1"></i>Active</span> : 
                      <span className="text-danger"><i className="fas fa-times-circle me-1"></i>Inactive</span>
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="stats-card">
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <i className="fas fa-calendar-alt fa-2x text-success"></i>
                </div>
                <div>
                  <h5 className="mb-1">Member Since</h5>
                  <p className="mb-0 text-muted">
                    {user?.createdAt ? formatDate(user.createdAt) : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="stats-card">
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <i className="fas fa-clock fa-2x text-info"></i>
                </div>
                <div>
                  <h5 className="mb-1">Last Login</h5>
                  <p className="mb-0 text-muted">
                    {user?.lastLogin ? formatDate(user.lastLogin) : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="dashboard-container">
          <h4 className="mb-4">
            <i className="fas fa-info-circle me-2"></i>
            Account Information
          </h4>
          
          <div className="row">
            <div className="col-md-6 mb-3">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title text-muted">Full Name</h6>
                  <p className="card-text h5">{user?.firstName} {user?.lastName}</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-3">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title text-muted">Email Address</h6>
                  <p className="card-text h5">{user?.email}</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-3">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title text-muted">Phone Number</h6>
                  <p className="card-text h5">{user?.phone || 'Not provided'}</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-3">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title text-muted">Date of Birth</h6>
                  <p className="card-text h5">
                    {user?.dateOfBirth ? formatDate(user.dateOfBirth) : 'Not provided'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-3">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title text-muted">Account Role</h6>
                  <p className="card-text h5">
                    <span className={`badge ${user?.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                      {user?.role?.toUpperCase()}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 mb-3">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="card-title text-muted">Account ID</h6>
                  <p className="card-text h5 font-monospace">{user?._id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-container">
          <h4 className="mb-4">
            <i className="fas fa-bolt me-2"></i>
            Quick Actions
          </h4>
          
          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <i className="fas fa-edit fa-3x text-primary mb-3"></i>
                  <h5 className="card-title">Update Profile</h5>
                  <p className="card-text text-muted">Edit your personal information</p>
                  <a href="/profile" className="btn btn-primary">
                    <i className="fas fa-arrow-right me-1"></i>
                    Go to Profile
                  </a>
                </div>
              </div>
            </div>
            
            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <i className="fas fa-lock fa-3x text-warning mb-3"></i>
                  <h5 className="card-title">Change Password</h5>
                  <p className="card-text text-muted">Update your account password</p>
                  <a href="/profile" className="btn btn-warning">
                    <i className="fas fa-key me-1"></i>
                    Change Password
                  </a>
                </div>
              </div>
            </div>
            
            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <i className="fas fa-shield-alt fa-3x text-success mb-3"></i>
                  <h5 className="card-title">Security</h5>
                  <p className="card-text text-muted">Manage account security settings</p>
                  <button className="btn btn-success" disabled>
                    <i className="fas fa-cog me-1"></i>
                    Coming Soon
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
