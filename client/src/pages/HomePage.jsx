
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { FiArrowRight, FiActivity, FiBarChart2, FiUsers } from 'react-icons/fi';
import { FaPalette } from "react-icons/fa";
import welcomeIllustration from '../assets/welcome.gif';
import colorAnalysisIllustration from '../assets/color-analysis.png';
import moodHistoryIllustration from '../assets/mood-history.png';
import communityIllustration from '../assets/community.png';
import '../styles/global.css';
import '../styles/HomePage.css';

export default function HomePage() {
  const { currentUser } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Simulate loading for demo purposes
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading AuraFlow...</p>
      </div>
    );
  }

  return (
    <div className="home-page">

      <section className="hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Discover Your Emotional Colors</h1>
          <p className="hero-subtitle">
            AuraFlow helps you understand and track your emotions through color psychology
          </p>

          {error && (
            <motion.div
              className="error-message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.div>
          )}

          <div className="hero-actions">
            {currentUser ? (
              <Link to="/analyze" className="primary-button">
                Analyze Your Mood <FiArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/auth?tab=login" className="primary-button">
                  Sign In
                </Link>
                <Link to="/auth?tab=register" className="secondary-button">
                  Create Account
                </Link>
              </>
            )}
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img
            src={welcomeIllustration}
            alt="Person exploring colors"
            id='welcome'
            className="illustration"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>How AuraFlow Works</h2>

        <div className="features-grid">
          <motion.div
            className="feature-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="feature-icon">
              <FaPalette />
            </div>
            <img
              src={colorAnalysisIllustration}
              alt="Color selection"
              className="feature-image"
            />
            <h3>Color Analysis</h3>
            <p>
              Select or draw colors that represent your current mood and get instant analysis
              based on color psychology principles.
            </p>
            <Link to="/analyze" className="feature-link">
              Try it out <FiArrowRight />
            </Link>
          </motion.div>

          <motion.div
            className="feature-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="feature-icon">
              <FiBarChart2 />
            </div>
            <img
              src={moodHistoryIllustration}
              alt="Mood tracking"
              className="feature-image"
            />
            <h3>Mood Tracking</h3>
            <p>
              Visualize your emotional patterns over time with our intuitive mood history
              timeline and analytics.
            </p>
            {currentUser ? (
              <Link to="/history" className="feature-link">
                View history <FiArrowRight />
              </Link>
            ) : (
              <Link to="/auth" className="feature-link">
                Sign in to view
              </Link>
            )}
          </motion.div>

          <motion.div
            className="feature-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="feature-icon">
              <FiUsers />
            </div>
            <img
              src={communityIllustration}
              alt="Community support"
              className="feature-image"
            />
            <h3>Community Insights</h3>
            <p>
              Explore anonymous mood patterns from our community and discover how colors
              affect emotions globally.
            </p>
            <Link to="/community" className="feature-link">
              Explore <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="cta-section">
        <motion.div
          className="cta-card"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Explore Your Emotional Colors?</h2>
          {currentUser ? (
            <Link to="/analyze" className="primary-button btn2 large">
              Analyze Your Mood Now <FiActivity />
            </Link>
          ) : (
            <div className="cta-actions">
              <Link to="/auth?tab=register" className="primary-button large">
                Get Started Free
              </Link>
              <Link to="/about" className="text-button">
                Learn more about color psychology
              </Link>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
}