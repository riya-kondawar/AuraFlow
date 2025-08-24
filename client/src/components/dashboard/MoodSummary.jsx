import React from 'react';
import { format } from 'date-fns';
import '../../styles/dashboard/MoodSummary.css';

const MoodSummary = () => {
  const today = new Date();

  // placeholder values (replace with real data later)
  const recentMood = "Calm";
  const moodNote = "You've been consistent with your moods lately.";

  return (
    <div className="mood-summary">
      <h3 className="summary-title">Mood Summary</h3>
      <p className="summary-date">{format(today, 'MMMM d, yyyy')}</p>

      <div className="summary-card">
        <p className="summary-label">Recent Mood:</p>
        <p className="summary-mood">{recentMood}</p>
        <p className="summary-note">{moodNote}</p>
      </div>
    </div>
  );
};

export default MoodSummary;
