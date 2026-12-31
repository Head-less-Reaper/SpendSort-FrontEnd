import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import userService from '../../api/userService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { AuthCard, AuthLink, AuthMessage } from '../../components/auth/AuthCard.jsx';

export const VerifyEmail = () => {
  const { token } = useParams();
  const { user, isAuthenticated, isLoading, updateUserState } = useAuth();
  const [status, setStatus] = useState('checking');
  const [error, setError] = useState('');
  const started = useRef(false); // the link works once, so never send it twice

  useEffect(() => {
    if (isLoading || started.current) return;
    started.current = true;

    userService
      .verifyEmail(token)
      .then(() => {
        if (isAuthenticated) updateUserState({ isEmailVerified: true });
        setStatus('done');
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Something went wrong. Please try again.');
        setStatus('failed');
      });
  }, [isLoading, isAuthenticated, token, updateUserState]);

  const next = isAuthenticated
    ? <AuthLink to="/app">Go to your dashboard</AuthLink>
    : <AuthLink to="/login">Go to sign in</AuthLink>;

  if (status === 'checking') {
    return <AuthCard title="Verifying your email" subtitle="This can take a minute if the server was asleep..." />;
  }

  // An old link opened again after the account was verified is not a problem
  if (status === 'done' || user?.isEmailVerified) {
    return (
      <AuthCard title="Email verified">
        <AuthMessage type="income">Your email address is confirmed.</AuthMessage>
        {next}
      </AuthCard>
    );
  }

  return (
    <AuthCard title="This link didn't work">
      <AuthMessage type="expense">{error}</AuthMessage>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textAlign: 'center', marginBottom: '1.25rem' }}>
        Links work once, for 20 minutes. If your email isn't verified yet, sign in and use "Resend email" at the top of the page.
      </p>
      {next}
    </AuthCard>
  );
};

export default VerifyEmail;
