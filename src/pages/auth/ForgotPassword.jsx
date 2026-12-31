import { useState } from 'react';
import userService from '../../api/userService.js';
import { AuthCard, AuthLink, AuthMessage } from '../../components/auth/AuthCard.jsx';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSending(true);
    try {
      await userService.forgotPassword(email.trim());
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <AuthCard title="Forgot your password?" subtitle="Enter your email and we'll send you a link to set a new one">
      {error && <AuthMessage type="expense">{error}</AuthMessage>}

      {sent ? (
        <AuthMessage type="income">
          If an account exists for {email.trim()}, a reset link is on its way. It works for 20 minutes. Check your spam folder too.
        </AuthMessage>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" htmlFor="forgot-email">Email Address</label>
            <input
              id="forgot-email"
              type="email"
              className="form-input"
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>
          <InteractiveHoverButton
            type="submit"
            text={isSending ? 'Sending...' : 'Send Reset Link'}
            disabled={isSending}
            style={{ width: '100%', padding: '0.85rem', fontSize: '0.95rem', marginBottom: '1.25rem' }}
          />
        </form>
      )}

      <AuthLink to="/login">Back to sign in</AuthLink>
    </AuthCard>
  );
};

export default ForgotPassword;
