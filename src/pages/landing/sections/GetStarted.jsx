import { Link } from 'react-router-dom';
import { InteractiveHoverButton } from '../../../components/ui/interactive-hover-button.jsx';

export const GetStarted = () => (
  <section className="sec d1" id="start">
    <div className="spot" />
    <svg width="120" viewBox="0 0 500 380" aria-hidden="true" style={{ marginBottom: '28px' }}>
      <g fill="#C9C9CF">
        <rect x="130" y="270" width="38" height="70" rx="15" />
        <rect x="290" y="276" width="38" height="64" rx="15" />
      </g>
      <path
        d="M72 190C36 186 34 148 58 146c16-2 20 14 8 18"
        fill="none"
        stroke="#C9C9CF"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <ellipse cx="240" cy="190" rx="168" ry="112" fill="url(#pb)" />
      <path d="M300 96L336 46L372 120Z" fill="#E4E4E9" stroke="#E4E4E9" strokeWidth="10" strokeLinejoin="round" />
      <rect x="396" y="168" width="58" height="54" rx="22" fill="#ECECF0" />
      <circle cx="352" cy="160" r="8" fill="#1C1C1E" />
      <rect x="196" y="82" width="84" height="12" rx="6" fill="#2C2C2E" />
    </svg>
    <h2 className="h2">Start saving smarter today.</h2>
    <p className="sub">Free. Works in any browser. Sign up to start.</p>
    <div className="cta">
      <InteractiveHoverButton as={Link} className="pill w" to="/register" text="Get started free" />
    </div>
  </section>
);
