/* Admin Login Page - Firebase Auth email/password sign-in, admin-only */
import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNoHeaderOffset } from '../../hooks/useNoHeaderOffset';
import './Admin.css';

const AdminLogin = () => {
  const { login, resetPassword, currentUser, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  useNoHeaderOffset();
  const [mode, setMode] = useState('login'); // 'login' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && currentUser && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(
        err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found'
          ? 'Invalid email or password.'
          : err.message || 'Failed to log in.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);
    try {
      await resetPassword(email);
      setMessage('If an account exists for that email, a password reset link has been sent.');
    } catch (err) {
      // Don't reveal whether the email exists - just surface real failures (bad format, rate limit, etc).
      if (err.code === 'auth/user-not-found') {
        setMessage('If an account exists for that email, a password reset link has been sent.');
      } else {
        setError(err.message || 'Failed to send reset email.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError(null);
    setMessage(null);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">
          <img src="/Image/codelemnotechlogo.png" alt="Code Lemon Tech" />
        </div>
        <h1 className="admin-login-title">{mode === 'login' ? 'Admin Login' : 'Reset Password'}</h1>
        <p className="admin-login-subtitle">
          {mode === 'login'
            ? 'Sign in to manage blog posts and job listings.'
            : 'Enter your admin email and we\'ll send you a reset link.'}
        </p>

        {error && (
          <div className="admin-login-error">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}
        {message && (
          <div className="admin-login-error" style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.3)', color: '#059669' }}>
            <i className="fas fa-check-circle"></i>
            <span>{message}</span>
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleSubmit} className="admin-login-form">
            <div className="admin-form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@codelemontech.com"
                autoComplete="username"
              />
            </div>
            <div className="admin-form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="admin-login-btn" disabled={submitting}>
              {submitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
            <button
              type="button"
              className="admin-login-forgot-link"
              onClick={() => switchMode('forgot')}
            >
              Forgot password?
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetSubmit} className="admin-login-form">
            <div className="admin-form-group">
              <label htmlFor="reset-email">Email</label>
              <input
                type="email"
                id="reset-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@codelemontech.com"
                autoComplete="username"
              />
            </div>
            <button type="submit" className="admin-login-btn" disabled={submitting}>
              {submitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Sending...</span>
                </>
              ) : (
                <span>Send Reset Link</span>
              )}
            </button>
            <button
              type="button"
              className="admin-login-forgot-link"
              onClick={() => switchMode('login')}
            >
              <i className="fas fa-arrow-left"></i> Back to sign in
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
