import { Link } from 'react-router-dom';
import { InteractiveHoverButton } from '../../../components/ui/interactive-hover-button.jsx';

export const LandingNav = () => (
  <>
    <nav>
      <div className="nv">
        <a className="pgl" href="#top" aria-label="SpendSort, back to top">
          <svg viewBox="26 36 436 312" width="39" height="28" aria-hidden="true">
            <g fill="#C9C9CF">
              <rect x="130" y="270" width="38" height="70" rx="15" />
              <rect x="290" y="276" width="38" height="64" rx="15" />
            </g>
            <path
              className="tl"
              d="M72 190C36 186 34 148 58 146c16-2 20 14 8 18"
              fill="none"
              stroke="#C9C9CF"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <g className="cn">
              <circle cx="238" cy="50" r="30" fill="#F6CF4A" stroke="#B07D0A" strokeWidth="6" />
            </g>
            <ellipse cx="240" cy="190" rx="168" ry="112" fill="#F2F2F5" />
            <path d="M300 96L336 46L372 120Z" fill="#E4E4E9" stroke="#E4E4E9" strokeWidth="10" strokeLinejoin="round" />
            <rect x="396" y="168" width="58" height="54" rx="22" fill="#ECECF0" />
            <circle cx="352" cy="160" r="9" fill="#1C1C1E" />
            <rect x="196" y="82" width="84" height="12" rx="6" fill="#2C2C2E" />
          </svg>
        </a>
        <div className="ls">
          <a href="#sorts">Overview</a>
          <a href="#story">Story</a>
          <a href="#features">Features</a>
          <a href="#privacy">Privacy</a>
        </div>
        <InteractiveHoverButton as={Link} className="op" to="/register" text="Get started" />
        <button className="mb" id="mb" type="button" aria-expanded="false" aria-controls="mnu">
          <span className="mbt">
            <i>Menu</i>
            <i>Close</i>
          </span>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M7.33 16V0h1.34v16z" fill="currentColor" />
            <path d="M16 8.67H0V7.33h16z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </nav>
    <div className="mnu" id="mnu" aria-hidden="true">
      <div className="ly l1" />
      <div className="ly l2" />
      <div className="ly l3" />
      <div className="sh">
        <svg viewBox="0 0 400 400" fill="none">
          <g className="s" data-s="0">
            <circle cx="80" cy="120" r="40" fill="rgba(48,209,88,.18)" />
            <circle cx="300" cy="80" r="60" fill="rgba(246,207,74,.14)" />
            <circle cx="200" cy="300" r="80" fill="rgba(48,209,88,.12)" />
            <circle cx="350" cy="280" r="30" fill="rgba(246,207,74,.2)" />
          </g>
          <g className="s" data-s="1">
            <path d="M0 200Q100 100 200 200T400 200" stroke="rgba(48,209,88,.22)" strokeWidth="60" />
            <path d="M0 280Q100 180 200 280T400 280" stroke="rgba(246,207,74,.16)" strokeWidth="40" />
          </g>
          <g className="s" data-s="2">
            <circle cx="50" cy="50" r="8" fill="rgba(48,209,88,.35)" />
            <circle cx="150" cy="50" r="8" fill="rgba(246,207,74,.35)" />
            <circle cx="250" cy="50" r="8" fill="rgba(48,209,88,.35)" />
            <circle cx="350" cy="50" r="8" fill="rgba(246,207,74,.35)" />
            <circle cx="100" cy="150" r="12" fill="rgba(246,207,74,.3)" />
            <circle cx="200" cy="150" r="12" fill="rgba(48,209,88,.3)" />
            <circle cx="300" cy="150" r="12" fill="rgba(246,207,74,.3)" />
            <circle cx="50" cy="250" r="10" fill="rgba(48,209,88,.35)" />
            <circle cx="150" cy="250" r="10" fill="rgba(246,207,74,.35)" />
            <circle cx="250" cy="250" r="10" fill="rgba(48,209,88,.35)" />
            <circle cx="350" cy="250" r="10" fill="rgba(246,207,74,.35)" />
          </g>
          <g className="s" data-s="3">
            <line x1="0" y1="100" x2="300" y2="400" stroke="rgba(48,209,88,.2)" strokeWidth="30" />
            <line x1="100" y1="0" x2="400" y2="300" stroke="rgba(246,207,74,.16)" strokeWidth="25" />
            <line x1="200" y1="0" x2="400" y2="200" stroke="rgba(48,209,88,.14)" strokeWidth="20" />
          </g>
        </svg>
      </div>
      <div className="mc">
        <ul>
          <li>
            <a className="ml" href="#sorts" data-s="0">
              <span style={{ '--i': '0' }}>Overview</span>
            </a>
          </li>
          <li>
            <a className="ml" href="#story" data-s="1">
              <span style={{ '--i': '1' }}>Story</span>
            </a>
          </li>
          <li>
            <a className="ml" href="#features" data-s="2">
              <span style={{ '--i': '2' }}>Features</span>
            </a>
          </li>
          <li>
            <a className="ml" href="#privacy" data-s="3">
              <span style={{ '--i': '3' }}>Privacy</span>
            </a>
          </li>
        </ul>
        <div className="mf">
          <small>
            Free forever.
            <br />
            Private by design.
          </small>
          <InteractiveHoverButton as={Link} to="/register" text="Get started" />
        </div>
      </div>
    </div>
  </>
);
