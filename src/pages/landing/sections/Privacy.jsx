export const Privacy = () => (
  <section className="sec d0" id="privacy">
    <div className="spot" />
    <div className="pv-grid" aria-hidden="true" />
    <p className="pv-ey rv">Privacy</p>
    <h2 className="h2 rv" style={{ transitionDelay: '.08s' }}>
      Your money. Your account.
      <br />
      Only yours.
    </h2>
    <p className="sub rv" style={{ transitionDelay: '.16s' }}>
      Everything is saved to your own account. You sign in to see it, on any device.
    </p>
    <div className="pv-stage rv" style={{ transitionDelay: '.24s' }} aria-hidden="true">
      <div className="pv-ring r3" />
      <div className="pv-ring r2" />
      <div className="pv-ring r1" />
      <div className="pv-glow" />
      <svg className="pv-lock" viewBox="0 -30 160 220">
        <defs>
          <linearGradient id="lb" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#48484A" />
            <stop offset="1" stopColor="#1C1C1E" />
          </linearGradient>
          <linearGradient id="ls" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8E8E93" />
            <stop offset=".5" stopColor="#C7C7CC" />
            <stop offset="1" stopColor="#6E6E73" />
          </linearGradient>
        </defs>
        <path
          className="pv-sh"
          d="M42 90V58a38 38 0 0176 0v32"
          fill="none"
          stroke="url(#ls)"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <rect x="12" y="84" width="136" height="100" rx="24" fill="url(#lb)" stroke="rgba(255,255,255,.14)" />
        <rect x="20" y="90" width="120" height="3" rx="1.5" fill="rgba(255,255,255,.12)" />
        <g className="pv-kh">
          <circle cx="80" cy="128" r="10" />
          <rect x="76" y="132" width="8" height="24" rx="4" />
        </g>
      </svg>
    </div>
    <div className="pv-rec rv" style={{ transitionDelay: '.32s' }}>
      <span className="pv-tag" id="pvt">
        You see
      </span>
      <code id="pvc">Swiggy · Dining · −₹640</code>
    </div>
    <div className="pv-cards">
      <div className="pv-c rv" style={{ transitionDelay: '.4s' }}>
        <i>
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M5.6 5.6l12.8 12.8" />
          </svg>
        </i>
        <h3>No ads</h3>
        <p>No banners and no trackers. Nobody is watching what you buy.</p>
      </div>
      <div className="pv-c rv" style={{ transitionDelay: '.5s' }}>
        <i>
          <svg viewBox="0 0 24 24">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </i>
        <h3>No data selling</h3>
        <p>Your spending is never shared, sold or used to profile you.</p>
      </div>
      <div className="pv-c rv" style={{ transitionDelay: '.6s' }}>
        <i>
          <svg viewBox="0 0 24 24">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 018 0v3" />
          </svg>
        </i>
        <h3>Login protected</h3>
        <p>Your entries open only when you sign in to your account.</p>
      </div>
    </div>
  </section>
);
