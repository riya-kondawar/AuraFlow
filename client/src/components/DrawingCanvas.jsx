import { useRef, useState } from "react";
import { ReactSketchCanvas } from "react-sketch-canvas";

export default function DrawingCanvas({ onAnalyzeDrawing }) {
  const canvasRef = useRef(null);
  const [brushColor, setBrushColor] = useState("#000000");

  const analyzeDrawing = async () => {
    // Here, you could extract the image or base64 for real analysis
    onAnalyzeDrawing(brushColor);
  };

  const clearCanvas = () => {
    canvasRef.current?.clearCanvas();
  };

  return (
    <div className="drawing-container">
      <div className="drawing-controls">
        <input
          type="color"
          value={brushColor}
          onChange={(e) => setBrushColor(e.target.value)}
        />
        <button onClick={clearCanvas}>Clear</button>
      </div>

      <ReactSketchCanvas
        ref={canvasRef}
        strokeColor={brushColor}
        strokeWidth={4}
        width="500px"
        height="400px"
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          marginTop: "10px",
        }}
      />

      <button className="analyze-btn" onClick={analyzeDrawing}>
        Analyze My Drawing
      </button>
    </div>
  );
}
