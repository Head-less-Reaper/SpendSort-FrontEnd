import { Link } from 'react-router-dom';
import { Wallet, AlertCircle, CheckCircle2 } from 'lucide-react';

// The centered card used by the login page, for the password reset and email verification pages
export const AuthCard = ({ title, subtitle, children }) => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      background: 'radial-gradient(ellipse at 50% 20%, var(--primary-subtle), transparent 70%), var(--bg-app)',
    }}
  >
    <div
      className="card-glass"
      style={{
        width: '100%',
        maxWidth: '440px',
        padding: '2.5rem',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-xl)',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div
          style={{
            width: '54px',
            height: '54px',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}
        >
          <Wallet size={28} color="var(--primary-foreground)" />
        </div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.4rem', letterSpacing: '-0.02em' }}>{title}</h1>
        {subtitle && <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{subtitle}</p>}
      </div>
      {children}
    </div>
  </div>
);

// type: 'expense' for errors, 'income' for success
export const AuthMessage = ({ type, children }) => {
  const Icon = type === 'expense' ? AlertCircle : CheckCircle2;
  return (
    <div
      role={type === 'expense' ? 'alert' : 'status'}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.65rem',
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius-md)',
        background: `var(--${type}-subtle)`,
        border: `1px solid color-mix(in srgb, var(--${type}) 30%, transparent)`,
        color: `var(--${type}-text)`,
        fontSize: '0.875rem',
        marginBottom: '1.25rem',
      }}
    >
      <Icon size={18} style={{ flexShrink: 0 }} />
      <span>{children}</span>
    </div>
  );
};

export const AuthLink = ({ to, children }) => (
  <div style={{ textAlign: 'center', fontSize: '0.875rem' }}>
    <Link to={to} style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
      {children}
    </Link>
  </div>
);
