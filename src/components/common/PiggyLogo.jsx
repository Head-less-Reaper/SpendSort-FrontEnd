import { cn } from '../../lib/utils.js';

// The piggy from the landing page's navbar (LandingNav.jsx). It animates while the link around it
// is hovered or focused; see .piggy in index.css.
export const PiggyLogo = ({ className }) => (
  <svg viewBox="26 36 436 312" className={cn('piggy', className)} aria-hidden="true">
    <g fill="#C9C9CF">
      <rect x="130" y="270" width="38" height="70" rx="15" />
      <rect x="290" y="276" width="38" height="64" rx="15" />
    </g>
    <path
      className="piggy-tail"
      d="M72 190C36 186 34 148 58 146c16-2 20 14 8 18"
      fill="none"
      stroke="#C9C9CF"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <circle className="piggy-coin" cx="238" cy="50" r="30" fill="#F6CF4A" stroke="#B07D0A" strokeWidth="6" />
    <ellipse cx="240" cy="190" rx="168" ry="112" fill="#F2F2F5" />
    <path d="M300 96L336 46L372 120Z" fill="#E4E4E9" stroke="#E4E4E9" strokeWidth="10" strokeLinejoin="round" />
    <rect x="396" y="168" width="58" height="54" rx="22" fill="#ECECF0" />
    <circle cx="352" cy="160" r="9" fill="#1C1C1E" />
    <rect x="196" y="82" width="84" height="12" rx="6" fill="#2C2C2E" />
  </svg>
);
