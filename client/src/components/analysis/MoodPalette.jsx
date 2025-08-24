// src/components/analysis/MoodPalette.jsx
import '../../styles/MoodPalette.css';

export default function MoodPalette({ colors, selected, onSelect }) {
  return (
    <div className="mood-palette">
      {Object.entries(colors).map(([mood, color]) => (
        <button
          key={mood}
          className={`mood-color ${selected === mood ? 'selected' : ''}`}
          style={{ backgroundColor: color }}
          onClick={() => onSelect(mood)}
          aria-label={`Select ${mood} mood`}
          title={mood}
        />
      ))}
    </div>
  );
}

