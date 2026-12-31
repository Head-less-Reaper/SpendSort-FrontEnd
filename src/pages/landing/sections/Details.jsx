export const Details = () => (
  <section className="sec gr" id="details">
    <p className="dt-ey rv">Details</p>
    <h2 className="h2 rv" style={{ transitionDelay: '.08s' }}>
      Small details. Big difference.
    </h2>
    <p className="sub rv" style={{ transitionDelay: '.16s' }}>
      The little numbers that keep you on track, every single day.
    </p>
    <div className="bg">
      <div className="t s7 rv" style={{ transitionDelay: '.22s' }}>
        <div className="th">
          <span className="ti" style={{ '--c': '#FF9F0A', '--cb': '#FFF3E0' }}>
            <svg viewBox="0 0 24 24">
              <path d="M12 3c1 4 5 5.5 5 10a5 5 0 01-10 0c0-2.5 1.5-4 2.5-5 .3 2 1.5 3 2.5 3-1-3 0-6 0-8z" />
            </svg>
          </span>
          Daily streak
        </div>
        <div>
          <b>
            <em data-to="48">0</em> days
          </b>
          <small>You've logged your spending every day since Nov 9.</small>
        </div>
        <div className="hm" id="hm" aria-hidden="true" />
      </div>
      <div className="t s5 rv" style={{ transitionDelay: '.3s' }}>
        <div className="th">
          <span className="ti" style={{ '--c': '#30B350', '--cb': '#E6F8EC' }}>
            <svg viewBox="0 0 24 24">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </span>
          Less takeout
        </div>
        <div>
          <b style={{ color: 'var(--g)' }}>
            −<em data-to="18">0</em>%
          </b>
          <small>Compared with last month.</small>
        </div>
        <div className="cmp" aria-hidden="true">
          <div>
            <span>₹6,200</span>
            <u>
              <i style={{ height: '100%' }} />
            </u>
            Nov
          </div>
          <div>
            <span>₹5,080</span>
            <u>
              <i className="g" style={{ height: '82%', transitionDelay: '.8s' }} />
            </u>
            Dec
          </div>
        </div>
      </div>
      <div className="t s4 rv" style={{ transitionDelay: '.38s' }}>
        <div className="th">
          <span className="ti" style={{ '--c': '#7D5CF0', '--cb': '#F0ECFE' }}>
            <svg viewBox="0 0 24 24">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
          </span>
          Left this month
        </div>
        <div className="rw">
          <div>
            <b className="md">
              ₹<em data-to="13600">0</em>
            </b>
            <small>of ₹20,000 budget</small>
          </div>
          <svg className="rg" viewBox="0 0 100 100" aria-hidden="true">
            <g transform="rotate(-90 50 50)" fill="none" strokeWidth="11">
              <circle cx="50" cy="50" r="40" stroke="#EDEDF0" />
              <circle
                className="rg2"
                cx="50"
                cy="50"
                r="40"
                stroke="#7D5CF0"
                strokeLinecap="round"
                strokeDasharray="251.3"
              />
            </g>
            <text
              x="50"
              y="56"
              textAnchor="middle"
              fontSize="18"
              fontWeight="600"
              fill="#1D1D1F"
              fontFamily="-apple-system,sans-serif"
            >
              68%
            </text>
          </svg>
        </div>
      </div>
      <div className="t s4 rv" style={{ transitionDelay: '.46s' }}>
        <div className="th">
          <span className="ti" style={{ '--c': '#0A84FF', '--cb': '#E6F1FF' }}>
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 8v4l2.5 2.5" />
            </svg>
          </span>
          Left today
        </div>
        <div>
          <b className="md">
            ₹<em data-to="1850">0</em>
          </b>
          <small>Safe to spend until midnight.</small>
        </div>
        <div className="td2" aria-hidden="true">
          <u>
            <i />
          </u>
          <div>
            <span>Spent ₹1,150</span>
            <span>Limit ₹3,000</span>
          </div>
        </div>
      </div>
      <div className="t s4 rv" style={{ transitionDelay: '.54s' }}>
        <div className="th">
          <span className="ti" style={{ '--c': '#FF375F', '--cb': '#FFE9EE' }}>
            <svg viewBox="0 0 24 24">
              <rect x="8" y="3" width="8" height="4" rx="1" />
              <path d="M16 5h2a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h2" />
            </svg>
          </span>
          Paste and sort
        </div>
        <div>
          <b className="md">UPI</b>
          <small>Paste an alert. It's sorted in a second.</small>
        </div>
        <div className="up" aria-hidden="true">
          <div className="up1">Debited ₹299 via UPI to Jio Prepaid</div>
          <div className="up2">
            <span>Jio Prepaid</span>
            <em>Bills</em>
            <b>−₹299</b>
          </div>
        </div>
      </div>
    </div>
  </section>
);
