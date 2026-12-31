import { useState } from 'react';
import { useParams } from 'react-router-dom';
import userService from '../../api/userService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { AuthCard, AuthLink, AuthMessage } from '../../components/auth/AuthCard.jsx';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';

export const ResetPassword = () => {
  const { token } = useParams();
  const { isAuthenticated, logout } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Login ignores spaces at either end, so they don't count here either
    const newPassword = password.trim();
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSaving(true);
    try {
      await userService.resetPassword(token, newPassword);
      // The reset ended every session, including one open in this browser
      if (isAuthenticated) await logout();
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (done) {
    return (
      <AuthCard title="Password changed">
        <AuthMessage type="income">Your new password is set. Sign in with it to continue.</AuthMessage>
        <AuthLink to="/login">Go to sign in</AuthLink>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Set a new password" subtitle="Use at least 6 characters">
      {error && <AuthMessage type="expense">{error}</AuthMessage>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="new-password">New Password</label>
          <input
            id="new-password"
            type={showPassword ? 'text' : 'password'}
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="confirm-password">Confirm New Password</label>
          <input
            id="confirm-password"
            type={showPassword ? 'text' : 'password'}
            className="form-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
          Show passwords
        </label>
        <InteractiveHoverButton
          type="submit"
          text={isSaving ? 'Saving...' : 'Save New Password'}
          disabled={isSaving}
          style={{ width: '100%', padding: '0.85rem', fontSize: '0.95rem', marginBottom: '1.25rem' }}
        />
      </form>

      <AuthLink to="/forgot-password">Request a new link</AuthLink>
    </AuthCard>
  );
};

export default ResetPassword;
