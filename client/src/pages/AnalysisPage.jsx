
import { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { useAuth } from "../contexts/AuthContext";
import MoodPalette from "../components/analysis/MoodPalette";
import { analyzeColor as fetchColorData } from "../services/colorApi";
import { saveMoodEntry } from "../services/dbService";
import "../styles/AnalysisPage.css";
// import "../styles/Pages.css";

const moodColors = {
  happy: "#FFD700",
  calm: "#87CEEB",
  energetic: "#FF6347",
  sad: "#6495ED",
  angry: "#FF4500",
};

function AnalysisResult({ analysis }) {
  if (!analysis) return null;

  const { mood, energy, color, suggestions, date, apiColorName } = analysis;

  return (
    <div className="result-card" >
      <div className="result-header">
        <span
          className="result-color-swatch"
          style={{ backgroundColor: color }}
        ></span>
        <h3 className="result-mood">
          {mood.charAt(0).toUpperCase() + mood.slice(1)}
        </h3>
      </div>
      <p className="result-meta">Analysis from {date}</p>
      <p>
        <strong>Color Name:</strong> {apiColorName}
      </p>
      <p>
        <strong>HEX:</strong> {color}
      </p>
      <p>
        <strong>Energy Level:</strong> {energy}
      </p>
      <h4>Suggestions for you:</h4>
      <ul className="suggestions-list">
        {suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default function AnalysisPage() {
  const { currentUser } = useAuth();
  const [color, setColor] = useState("#aabbcc");
  const [selectedMood, setSelectedMood] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getSuggestions = (mood) => {
    const suggestions = {
      happy: [
        "Share your happiness with others",
        "Try creative activities",
        "Go for a walk in nature",
      ],
      calm: [
        "Practice mindfulness meditation",
        "Listen to soothing music",
        "Write in a journal",
      ],
      energetic: [
        "Engage in physical exercise",
        "Start a new project",
        "Dance to upbeat music",
      ],
      sad: [
        "Reach out to loved ones",
        "Watch a comforting movie",
        "Practice self-care",
      ],
      angry: [
        "Try deep breathing exercises",
        "Write down what upset you",
        "Take a timeout to cool down",
      ],
      neutral: [
        "Explore new activities",
        "Reflect on your current state",
        "Try something creative",
      ],
    };
    return suggestions[mood] || suggestions.neutral;
  };

  const analyzeColor = async () => {
    if (!color) {
      setError("Please select a color first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await fetchColorData(color);

      if (!data) throw new Error("No response from Color API");

      const colorName = data.name.value.toLowerCase();
      let mood = "neutral";
      let energy = "medium";

      if (colorName.includes("red")) {
        mood = "angry";
        energy = "high";
      } else if (colorName.includes("blue")) {
        mood = "calm";
        energy = "low";
      } else if (colorName.includes("yellow")) {
        mood = "happy";
        energy = "high";
      } else if (colorName.includes("green")) {
        mood = "energetic";
        energy = "medium";
      }

      const newAnalysis = {
        mood,
        energy,
        color: data.hex.value,
        suggestions: getSuggestions(mood),
        date: new Date().toLocaleDateString(),
        apiColorName: data.name.value,
      };

      setAnalysis(newAnalysis);

      // Save to Firebase if logged in
      if (currentUser) {
        await saveMoodEntry(currentUser.uid, newAnalysis);
      }
    } catch (err) {
      setError("Failed to analyze color. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleColorPickerChange = (newColor) => {
    setColor(newColor);
    setSelectedMood(null);
  };

  return (
    <div className="analysis-page">
      <h1>Color Mood Analysis</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="analysis-container">
        <div className="color-selection card">
          <h2>Choose Your Mood Color</h2>

          <MoodPalette
            colors={moodColors}
            selected={selectedMood}
            onSelect={(mood) => {
              setSelectedMood(mood);
              setColor(moodColors[mood]);
            }}
          />

          <p className="or-divider">
            <span>OR</span>
          </p>

          <div className="color-picker-container">
            <HexColorPicker color={color} onChange={handleColorPickerChange} />
            <div className="selected-color-preview-wrapper">
              <div
                className="selected-color-preview"
                style={{ backgroundColor: color }}
              />
              <span>{color}</span>
            </div>
          </div>

          <button
            onClick={analyzeColor}
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Analyze My Mood"}
          </button>
        </div>

        <div className="analysis-results">
          {analysis ? (
            <AnalysisResult analysis={analysis} />
          ) : (
            <div className="empty-state card">
              <h3>Your analysis will appear here</h3>
              <p>
                Select a color from the palette or picker, then click "Analyze
                My Mood" to begin.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
