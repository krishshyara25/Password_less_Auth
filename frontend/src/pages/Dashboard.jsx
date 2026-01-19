import React from 'react';

const Dashboard = ({ user, handleLogout }) => {
    return (
        <div className="dashboard-container">
            <div className="dashboard-content">
                <div className="dashboard-header">
                    <p className="dashboard-subtitle">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <h1 className="dashboard-title">Welcome back, {user?.name || 'User'}</h1>
                    <p className="dashboard-subtitle">Mobile: +{user?.mobile || 'N/A'}</p>
                </div>

                <div className="dashboard-grid">
                    <div className="dash-card">
                        <div className="dash-label">Status</div>
                        <div className="dash-value">Verified</div>
                    </div>
                    <div className="dash-card">
                        <div className="dash-label">Member Since</div>
                        <div className="dash-value">January 2026</div>
                    </div>
                    <div className="dash-card">
                        <div className="dash-label">Account Type</div>
                        <div className="dash-value">Standard</div>
                    </div>
                </div>

                <button onClick={handleLogout} className="logout-btn">
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
