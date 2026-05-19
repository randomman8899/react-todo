import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ForgotPassword = () => {
  const { users, resetPassword } = useAuth();
  const navigate = useNavigate();

  // Step state: 1 = Email check, 2 = New password entry
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Validations & errors
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const handleVerifyEmail = (e) => {
    e.preventDefault();
    setSubmitError('');
    setErrors({});

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setErrors({ email: 'Email is required.' });
      return;
    } else if (!emailRegex.test(email)) {
      setErrors({ email: 'Please enter a valid email address.' });
      return;
    }

    const emailLower = email.toLowerCase().trim();
    const emailExists = users.some(u => u.email.toLowerCase() === emailLower);

    if (emailExists) {
      setStep(2);
    } else {
      setSubmitError('No account found with this email address.');
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setSubmitError('');
    setErrors({});

    const newErrors = {};
    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = resetPassword(email, password);

    if (result.success) {
      navigate('/login', { state: { successMessage: 'Password reset successful! Please log in with your new password.' } });
    } else {
      setSubmitError(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card glass">
        <div className="auth-header">
          <h2 className="auth-title">Reset Password</h2>
          <p className="auth-subtitle">
            {step === 1 
              ? 'Enter your registered email address to reset password' 
              : 'Enter a secure new password for your account'}
          </p>
        </div>

        {submitError && (
          <div className="alert alert-error">
            <span>⚠️ {submitError}</span>
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleVerifyEmail} noValidate>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              Verify Email
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} noValidate>
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                className={`form-input ${errors.confirmPassword ? 'input-error' : ''}`}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              Update Password
            </button>
          </form>
        )}

        <div className="auth-footer">
          Back to <Link to="/login" className="auth-link">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
