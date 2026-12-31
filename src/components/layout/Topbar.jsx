import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Avatar } from '../common/Avatar.jsx';
import { Coins, Bell } from 'lucide-react';

const routeTitles = {
  '/app': 'Executive Dashboard',
  '/app/expenses': 'Expense Management',
  '/app/income': 'Income Streams',
  '/app/budgets': 'Budget Intelligence',
  '/app/analytics': 'Analytics & Reports',
  '/app/categories': 'Categories',
  '/app/settings': 'Settings & Preferences',
};

export const Topbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const title = routeTitles[location.pathname] || 'SpendSort Overview';
  const currency = user?.currency || 'USD';

  return (
    <header
      style={{
        height: '70px',
        borderBottom: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-glass)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
          {title}
        </h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Currency Badge */}
        <Link
          to="/app/settings#currency"
          title="Change your currency"
          className="badge badge-primary hover:brightness-125"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.4rem 0.85rem',
            fontSize: '0.825rem',
          }}
        >
          <Coins size={15} />
          <span>Currency: <strong>{currency}</strong></span>
        </Link>

        {/* User Pill */}
        <Link
          to="/app/settings#profile"
          title="Open your profile"
          className="hover:brightness-125"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.35rem 0.85rem',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-full)',
          }}
        >
          <div
            style={{
              width: '26px',
              height: '26px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--primary)',
              color: 'var(--primary-foreground)',
              fontSize: '0.75rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Avatar user={user} />
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {user?.username}
          </span>
        </Link>
      </div>
    </header>
  );
};

export default Topbar;
