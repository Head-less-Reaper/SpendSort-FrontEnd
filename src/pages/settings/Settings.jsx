import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import userService from '../../api/userService.js';
import expenseService from '../../api/expenseService.js';
import { formatCurrency } from '../../utils/formatters.js';
import { getAvatarUrl } from '../../utils/avatar.js';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';
import {
  User,
  DollarSign,
  Lock,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ShieldCheck,
  FileSpreadsheet,
  Globe,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', region: 'United States' },
  { code: 'EUR', symbol: '€', name: 'Euro', region: 'European Union' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', region: 'India' },
  { code: 'GBP', symbol: '£', name: 'British Pound', region: 'United Kingdom' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', region: 'Canada' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', region: 'Australia' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', region: 'Japan' },
];

export const Settings = () => {
  const { user, updateUserState, logout } = useAuth();
  const location = useLocation();

  // The sidebar and top bar link to #profile and #currency
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [location]);

  // Profile Form State
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [avatarUrl, setAvatarUrl] = useState(getAvatarUrl(user));
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Currency State
  const [selectedCurrency, setSelectedCurrency] = useState(user?.currency || 'USD');
  const [currencySuccess, setCurrencySuccess] = useState('');
  const [currencyError, setCurrencyError] = useState('');
  const [isSavingCurrency, setIsSavingCurrency] = useState(false);

  // Password Form State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  // CSV Export State
  const [isExporting, setIsExporting] = useState(false);

  // Profile Update Handler
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');
    setIsSavingProfile(true);

    try {
      const updatedUser = await userService.updateProfile({
        fullName: fullName.trim(),
        avatar: avatarUrl.trim(),
      });

      if (updatedUser) {
        updateUserState(updatedUser);
        setProfileSuccess('Profile updated successfully!');
      }
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  // Currency Update Handler
  const handleUpdateCurrency = async (currencyCode) => {
    if (currencyCode === selectedCurrency && currencyCode === user?.currency) return;
    setSelectedCurrency(currencyCode);
    setCurrencySuccess('');
    setCurrencyError('');
    setIsSavingCurrency(true);

    try {
      const updatedUser = await userService.updateProfile({ currency: currencyCode });
      if (updatedUser) {
        updateUserState(updatedUser);
        setCurrencySuccess(`Default currency changed to ${currencyCode}!`);
      }
    } catch (err) {
      setCurrencyError(err.response?.data?.message || 'Failed to update currency preference.');
    } finally {
      setIsSavingCurrency(false);
    }
  };

  // Password Change Handler
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordSuccess('');
    setPasswordError('');

    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setIsSavingPassword(true);

    try {
      await userService.changePassword({ oldPassword, newPassword });
      setPasswordSuccess('Password changed successfully!');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Failed to change password. Verify your current password.');
    } finally {
      setIsSavingPassword(false);
    }
  };

  // CSV Export Trigger
  const handleExportCSV = async () => {
    try {
      setIsExporting(true);
      await expenseService.exportCSV();
    } catch (err) {
      alert('Failed to export expenses CSV. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  // Account Deletion Handler
  const handleDeleteAccount = async () => {
    const confirmation = window.prompt(
      'WARNING: This will permanently delete your account, expenses, incomes, budgets, and custom categories.\n\nType DELETE to confirm:'
    );
    if (confirmation !== 'DELETE') return;

    try {
      await userService.deleteAccount();
      alert('Your account has been deleted.');
      logout();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete account.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header */}
      <div
        className="card-glass"
        style={{
          padding: '1.75rem 2rem',
          borderRadius: 'var(--radius-xl)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
            <Sparkles size={16} /> Preferences & Account Configuration
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.3rem' }}>
            Settings & Profile
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage your personal profile, global currency symbol, security credentials, and data exports.
          </p>
        </div>

        <div className="badge badge-primary" style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}>
          Active Currency: <strong>{user?.currency || 'USD'}</strong>
        </div>
      </div>

      {/* SECTION 1: Personal Profile (scroll margin clears the sticky top bar) */}
      <div
        id="profile"
        className="card-glass"
        style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', scrollMarginTop: '90px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Profile Information</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Update your display name and public account credentials.</p>
          </div>
        </div>

        {profileSuccess && (
          <div className="badge badge-income" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <CheckCircle2 size={16} />
            <span>{profileSuccess}</span>
          </div>
        )}

        {profileError && (
          <div className="badge badge-expense" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <AlertCircle size={16} />
            <span>{profileError}</span>
          </div>
        )}

        <form onSubmit={handleUpdateProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input
                type="text"
                required
                className="input-field"
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Username</label>
              <input
                type="text"
                disabled
                className="input-field"
                value={user?.username || ''}
                style={{ opacity: 0.65, cursor: 'not-allowed' }}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '0.25rem' }}>
                Username cannot be changed.
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input
                type="email"
                disabled
                className="input-field"
                value={user?.email || ''}
                style={{ opacity: 0.65, cursor: 'not-allowed' }}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--income)', marginTop: '0.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <ShieldCheck size={14} /> Registered Account Email
              </span>
            </div>

            <div className="input-group">
              <label className="input-label">Avatar Image URL (Optional)</label>
              <input
                type="url"
                className="input-field"
                placeholder="https://example.com/avatar.jpg"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <InteractiveHoverButton
              type="submit"
              text={isSavingProfile ? 'Saving...' : 'Save Profile Changes'}
              disabled={isSavingProfile}
            />
          </div>
        </form>
      </div>

      {/* SECTION 2: Currency & Localization Selection */}
      <div
        id="currency"
        className="card-glass"
        style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', scrollMarginTop: '90px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--income-subtle)', color: 'var(--income)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DollarSign size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Global Currency & Formatting</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Select your primary currency. All income, expenses, budgets, and dashboards format accordingly.
            </p>
          </div>
        </div>

        {currencySuccess && (
          <div className="badge badge-income" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <CheckCircle2 size={16} />
            <span>{currencySuccess}</span>
          </div>
        )}

        {currencyError && (
          <div className="badge badge-expense" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <AlertCircle size={16} />
            <span>{currencyError}</span>
          </div>
        )}

        {/* Currency Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {CURRENCIES.map((c) => {
            const isSelected = (user?.currency || 'USD') === c.code;

            return (
              <div
                key={c.code}
                onClick={() => handleUpdateCurrency(c.code)}
                style={{
                  padding: '1.25rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  background: isSelected ? 'var(--primary-subtle)' : 'var(--bg-surface-elevated)',
                  border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-medium)',
                  cursor: isSavingCurrency ? 'wait' : 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 800, color: isSelected ? 'var(--primary)' : 'var(--text-primary)' }}>
                    {c.symbol}
                  </span>
                  <span className={`badge ${isSelected ? 'badge-primary' : 'badge-ghost'}`} style={{ fontSize: '0.75rem' }}>
                    {c.code}
                  </span>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{c.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{c.region}</div>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.4rem', marginTop: '0.2rem' }}>
                  Preview: <strong>{formatCurrency(1250, c.code)}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: Security & Password Management */}
      <div className="card-glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--warning-subtle)', color: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Security & Password</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Update your secret credentials to maintain strong account protection.</p>
          </div>
        </div>

        {passwordSuccess && (
          <div className="badge badge-income" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <CheckCircle2 size={16} />
            <span>{passwordSuccess}</span>
          </div>
        )}

        {passwordError && (
          <div className="badge badge-expense" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <AlertCircle size={16} />
            <span>{passwordError}</span>
          </div>
        )}

        <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '520px' }}>
          <div className="input-group">
            <label className="input-label">Current Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showOldPassword ? 'text' : 'password'}
                required
                className="input-field"
                placeholder="Enter current password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                style={{ paddingRight: '2.5rem' }}
              />
              <button
                type="button"
                onClick={() => setShowOldPassword(!showOldPassword)}
                style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                {showOldPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">New Password (minimum 8 characters)</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showNewPassword ? 'text' : 'password'}
                required
                minLength={8}
                className="input-field"
                placeholder="Enter new strong password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                style={{ paddingRight: '2.5rem' }}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Confirm New Password</label>
            <input
              type="password"
              required
              minLength={8}
              className="input-field"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <InteractiveHoverButton
            type="submit"
            text={isSavingPassword ? 'Updating Password...' : 'Change Password'}
            style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
            disabled={isSavingPassword}
          />
        </form>
      </div>

      {/* SECTION 4: Data Portability & CSV Export Center */}
      <div className="card-glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--info-subtle)', color: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileSpreadsheet size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Data Portability & Export</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Download your complete expense history as a structured CSV spreadsheet compatible with Excel and Google Sheets.
              </p>
            </div>
          </div>

          <InteractiveHoverButton
            text={isExporting ? 'Generating CSV...' : 'Download Expenses CSV'}
            tone="neutral"
            onClick={handleExportCSV}
            disabled={isExporting}
          />
        </div>
      </div>

      {/* SECTION 5: Danger Zone */}
      <div
        className="card-glass"
        style={{
          padding: '2rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid color-mix(in srgb, var(--expense) 30%, transparent)',
          background: 'color-mix(in srgb, var(--expense) 3%, transparent)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--expense)', fontWeight: 700, marginBottom: '0.3rem' }}>
              <AlertTriangle size={18} /> Danger Zone
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Delete Account & Erase All Financial Records</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '600px' }}>
              Permanently delete your user profile along with all associated expenses, income transactions, category definitions, and monthly budgets. This action cannot be undone.
            </p>
          </div>

          <InteractiveHoverButton text="Delete My Account" tone="expense" onClick={handleDeleteAccount} />
        </div>
      </div>
    </div>
  );
};

export default Settings;

