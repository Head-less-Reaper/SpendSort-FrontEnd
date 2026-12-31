import { Component } from 'react';
import { InteractiveHoverButton } from '../ui/interactive-hover-button.jsx';
import { AlertTriangle } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an unhandled error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/app';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
        >
          <div
            className="card-glass"
            style={{
              maxWidth: '520px',
              width: '100%',
              padding: '2.5rem',
              borderRadius: 'var(--radius-xl)',
              textAlign: 'center',
              border: '1px solid color-mix(in srgb, var(--expense) 30%, transparent)',
            }}
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--expense-subtle)',
                color: 'var(--expense)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
              }}
            >
              <AlertTriangle size={28} />
            </div>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              Something went wrong
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              An unexpected client error occurred while rendering this view. Your financial records are safe.
            </p>

            {this.state.error && (
              <div
                style={{
                  background: 'var(--bg-surface-elevated)',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  color: 'var(--expense-text)',
                  textAlign: 'left',
                  marginBottom: '1.5rem',
                  overflowX: 'auto',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {this.state.error.toString()}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
              <InteractiveHoverButton text="Reload Page" tone="neutral" onClick={() => window.location.reload()} />
              <InteractiveHoverButton text="Return to Dashboard" onClick={this.handleReset} />
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

