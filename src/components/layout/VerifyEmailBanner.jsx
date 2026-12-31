import { useState } from 'react';
import { Mail } from 'lucide-react';
import userService from '../../api/userService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { InteractiveHoverButton } from '../ui/interactive-hover-button.jsx';

// A reminder only: unverified accounts can use the whole app
export const VerifyEmailBanner = () => {
  const { user, refreshUser } = useAuth();
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  if (!user || user.isEmailVerified) return null;

  const handleResend = async () => {
    setStatus('sending');
    try {
      await userService.resendVerificationEmail();
      setStatus('sent');
      setMessage(`We sent a new link to ${user.email}. It works for 20 minutes.`);
    } catch (err) {
      setStatus('idle');
      setMessage(err.response?.data?.message || "We couldn't send the email. Please try again later.");
      // Verified in another tab: reload the profile, which hides this banner
      if (err.response?.status === 400) refreshUser();
    }
  };

  return (
    <div
      role="status"
      style={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.75rem',
        padding: '0.75rem 2rem',
        background: 'var(--primary-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        fontSize: '0.875rem',
        color: 'var(--text-primary)',
      }}
    >
      <Mail size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
      <span style={{ flex: '1 1 240px' }}>{message || `Please verify your email address, ${user.email}.`}</span>
      {status !== 'sent' && (
        <InteractiveHoverButton
          text={status === 'sending' ? 'Sending...' : 'Resend email'}
          size="sm"
          onClick={handleResend}
          disabled={status === 'sending'}
        />
      )}
    </div>
  );
};

export default VerifyEmailBanner;
