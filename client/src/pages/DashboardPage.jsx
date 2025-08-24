// src/pages/DashboardPage.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getMoodHistory } from "../services/dbService";
import LoadingSpinner from "../components/common/LoadingSpinner";
import MoodCalendar from "../components/dashboard/MoodCalendar";
import MoodSummary from "../components/dashboard/MoodSummary";
import StreakCounter from "../components/dashboard/StreakCounter";
import RecentActivities from "../components/dashboard/RecentActivities";
import QuickActions from "../components/dashboard/QuickActions"; // ✅ import
import "../styles/DashboardPage.css";

import { FiRefreshCw } from 'react-icons/fi';

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card" style={{ borderTop: `4px solid ${color}` }}>
      <div className="stat-icon" style={{ background: color, color: "white" }}>
        {icon}
      </div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const [moodHistory, setMoodHistory] = useState([]);
  const [stats, setStats] = useState([]);
  const [streak, setStreak] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser) return;

    const fetchData = async () => {
      try {
        getMoodHistory(currentUser.uid, async (entries) => {
          setMoodHistory(entries);

          if (entries.length > 0) {
            const recent = entries.slice(-7);
            const dominantMood = mostFrequent(recent.map((e) => e.mood));
            const avgColor = averageColor(recent.map((e) => e.color));

            let apiInsight = "Balanced";
            try {
              const res = await fetch(
                `https://www.thecolorapi.com/id?hex=${avgColor.replace("#", "")}`
              );
              const data = await res.json();
              apiInsight = data.name?.value || "Balanced";
            } catch {
              apiInsight = "Balanced";
            }

            const streakCount = calculateStreak(entries);

            setStats([
              {
                title: "Weekly Entries",
                value: recent.length,
                icon: "📅",
                color: "#6c5ce7",
              },
              {
                title: "Dominant Mood",
                value: dominantMood || "N/A",
                icon: "😊",
                color: "#00b894",
              },
              {
                title: "Color Insight",
                value: apiInsight,
                icon: "🎨",
                color: "#fd79a8",
              },
            ]);
            setStreak(streakCount);
          } else {
            setStats([]);
            setStreak(0);
          }

          setIsLoading(false);
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard data");
        setIsLoading(false);
      }
    };

    fetchData();
  }, [currentUser]);

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="page-title">Your Mood Dashboard</h1>
        <button
          className="refresh-button"
          onClick={() => window.location.reload()}
        >
            <FiRefreshCw className="action-icon" /> Refresh
        </button>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      <div className="stats-overview">
        {stats.length > 0 ? (
          stats.map((stat, i) => <StatCard key={i} {...stat} />)
        ) : (
          <p>No mood data yet. Start journaling!</p>
        )}
      </div>

      <div className="dashboard-grid">
        <div className="grid-item">
          <MoodSummary moods={moodHistory.slice(-5)} />
        </div>
        <div className="grid-item">
          <RecentActivities activities={moodHistory.slice(-5)} />
        </div>
        <div className="grid-item">
          <QuickActions /> 
        </div>
        <div className="grid-item full-width">
          <MoodCalendar />
        </div>
        <div className="grid-item">
          <StreakCounter streak={streak} />
        </div>
      </div>

      <div className="cta-section">
        <Link to="/analyze" className="btn btn-primary">
          Analyze Current Mood
        </Link>
        <p className="reminder-section">
          ✨ Keep logging moods to unlock deeper insights!
        </p>
      </div>
    </div>
  );
}

function mostFrequent(arr) {
  if (!arr.length) return null;
  return arr
    .sort(
      (a, b) =>
        arr.filter((v) => v === a).length - arr.filter((v) => v === b).length
    )
    .pop();
}

function averageColor(colors) {
  if (!colors.length) return "#888888";
  let r = 0,
    g = 0,
    b = 0;
  colors.forEach((c) => {
    const bigint = parseInt(c.slice(1), 16);
    r += (bigint >> 16) & 255;
    g += (bigint >> 8) & 255;
    b += bigint & 255;
  });
  r = Math.floor(r / colors.length);
  g = Math.floor(g / colors.length);
  b = Math.floor(b / colors.length);
  return (
    "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
  );
}

function calculateStreak(entries) {
  if (!entries.length) return 0;

  const sorted = [...entries].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1].timestamp);
    const curr = new Date(sorted[i].timestamp);
    const diff = (prev - curr) / (1000 * 60 * 60 * 24);

    if (diff <= 1) {
      streak++;
    } else break;
  }
  return streak;
}
