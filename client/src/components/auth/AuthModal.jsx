// src/components/AuthModal.jsx
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
import '../../styles/auth/AuthModal.css';

export default function AuthModal({ mode, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  const { 
    login, 
    signup, 
    signInWithGoogle, 
    signInWithGithub, 
    error: authError, 
    clearError,
    validateEmail,
    validatePassword
  } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    clearError();
    setErrors({});

    // Client-side validation
    const newErrors = {};
    
    if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (mode === 'register' && !validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase and numbers';
    }
    
    if (mode === 'register' && password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await signup(email, password, confirmPassword);
      }
      onClose();
    } catch (error) {
      // Error is already handled in context
      console.error('Auth error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    clearError();
    
    try {
      if (provider === 'google') {
        await signInWithGoogle();
      } else if (provider === 'github') {
        await signInWithGithub();
      }
      onClose();
    } catch (error) {
      console.error('Social login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <h2>{mode === 'login' ? 'Sign In' : 'Create Account'}</h2>
        
        {authError && <div className="error-message">{authError}</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>
          
          {mode === 'register' && (
            <div className="form-group">
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && (
                <span className="field-error">{errors.confirmPassword}</span>
              )}
            </div>
          )}
          
          <button 
            type="submit" 
            className="auth-btn primary"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : (mode === 'login' ? 'Sign In' : 'Create Account')}
          </button>
        </form>
        
        <div className="social-auth">
          <p>Or continue with</p>
          <div className="social-buttons">
            <button 
              type="button" 
              className="auth-btn google"
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
            >
              <FcGoogle /> Google
            </button>
            <button 
              type="button" 
              className="auth-btn github"
              onClick={() => handleSocialLogin('github')}
              disabled={isLoading}
            >
              <FaGithub /> GitHub
            </button>
          </div>
        </div>
        
        <div className="auth-footer">
          {mode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button 
                type="button" 
                className="link-btn"
                onClick={() => window.dispatchEvent(new CustomEvent('authModeChange', { detail: 'register' }))}
              >
                Sign up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button 
                type="button" 
                className="link-btn"
                onClick={() => window.dispatchEvent(new CustomEvent('authModeChange', { detail: 'login' }))}
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}