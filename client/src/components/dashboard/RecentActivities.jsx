import React from 'react';
import '../../styles/Dashboard/RecentActivities.css';

const RecentActivities = () => {
  // placeholder data (replace with real API data later)
  const activities = [
    { id: 1, text: "Logged mood: Happy", time: "Today, 10:30 AM" },
    { id: 2, text: "Checked Mood History", time: "Yesterday, 8:00 PM" },
    { id: 3, text: "Analyzed mood trends", time: "2 days ago" },
  ];

  return (
    <div className="recent-activities">
      <h3 className="activities-title">Recent Activities</h3>
      <ul className="activities-list">
        {activities.map((activity) => (
          <li key={activity.id} className="activity-item">
            <p className="activity-text">{activity.text}</p>
            <span className="activity-time">{activity.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivities;
