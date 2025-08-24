// src/components/common/LoadingSpinner.jsx
import '../../styles/Common.css';

export default function LoadingSpinner({ fullPage = false }) {
  return (
    <div className={`loading-container ${fullPage ? 'full-page' : ''}`}>
      <div className="loading-spinner"></div>
      <p>Loading...</p>
    </div>
  );
}
