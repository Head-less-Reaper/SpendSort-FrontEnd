import { ArrowUp } from 'lucide-react';
import { InteractiveHoverButton } from '../../../components/ui/interactive-hover-button.jsx';

export const LandingFooter = () => (
  <footer className="ft">
    <div className="fi">
      <div className="ft-top">
        <div className="ft-brand fr2">
          <a href="#top" className="ft-logo" aria-label="SpendSort, back to top">
            <span className="ft-mk">
              <svg viewBox="0 0 24 24">
                <path d="M8 5h8M8 9h8M9 5c5 0 5 8 0 8h-1l7 6" />
              </svg>
            </span>
            SpendSort
          </a>
          <p>The free expense tracker that sorts itself.</p>
          <div className="ft-bd">
            <span>
              <i />
              Free forever
            </span>
            <span>
              <i />
              Free sign-up
            </span>
            <span>
              <i />
              Data stays in your account
            </span>
          </div>
        </div>
        <div className="ft-nav fr2" style={{ transitionDelay: '.1s' }}>
          <div>
            <h4>Explore</h4>
            <a href="#sorts">How it sorts</a>
            <a href="#story">Savings story</a>
            <a href="#features">Features</a>
            <a href="#details">Details</a>
            <a href="#receipt">Monthly receipt</a>
          </div>
          <div id="trust">
            <h4>Trust</h4>
            <a href="#privacy">Privacy promise</a>
            <a href="#privacy">How data is stored</a>
          </div>
        </div>
        <a className="ft-cta fr2" style={{ transitionDelay: '.2s' }} href="#start">
          <span>Ready when you are</span>
          <b>Open SpendSort</b>
          <em>→</em>
        </a>
      </div>
      <div className="ft-bot fr2" style={{ transitionDelay: '.3s' }}>
        <span>© 2026 SpendSort. Free, private web app. Figures shown are sample data.</span>
        <InteractiveHoverButton className="ft-up" id="ftup" type="button" icon={ArrowUp} text="Back to top" />
      </div>
    </div>
    <div className="hw" id="hw">
      <span className="hwsr">ayush</span>
      <canvas aria-hidden="true" />
    </div>
  </footer>
);
