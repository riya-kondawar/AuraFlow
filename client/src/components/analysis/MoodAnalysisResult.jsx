import { useEffect, useState } from "react";
import { analyzeColor } from "@/services/colorApi";

export default function MoodAnalysisResult({ selectedColor }) {
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    if (selectedColor) {
      analyzeColor(selectedColor).then((data) => setAnalysis(data));
    }
  }, [selectedColor]);

  if (!analysis) return <p>Pick a color to see insights ✨</p>;

  return (
    <div className="p-4 bg-gray-900 text-white rounded-lg shadow">
      <h2 className="text-lg font-bold">Mood Analysis</h2>
      <p>🎨 Name: {analysis.name.value}</p>
      <p>🌈 HEX: {analysis.hex.value}</p>
      <p>🔮 RGB: {analysis.rgb.r}, {analysis.rgb.g}, {analysis.rgb.b}</p>
    </div>
  );
}
