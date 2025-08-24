import React from 'react';
import '../../styles/dashboard/QuickActions.css';
import { Link } from 'react-router-dom';
import { FiPlusCircle, FiBarChart2, FiHome } from 'react-icons/fi';

export default function QuickActions() {
  return (
    <div className="quick-actions-card">
      <h3 className="card-title">Quick Actions</h3>
      
      <div className="actions-list">
        <Link to="/analyze" className="action-btn">
          <FiBarChart2 className="action-icon" />
          Analyze Mood
        </Link>

        <Link to="/dashboard" className="action-btn">
          <FiPlusCircle className="action-icon" />
          Add Mood Entry
        </Link>

        <Link to="/" className="action-btn">
          <FiHome className="action-icon" />
          Back To Home
        </Link>
      </div>
    </div>
  );
}
