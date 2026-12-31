export const SavingsStory = () => (
  <section id="story">
    <div className="stg d0">
      <div className="spot" />
      <div className="hs">
        <h2 className="on">See the trend.</h2>
        <h2>Watch it climb.</h2>
        <h2>Then keep it.</h2>
      </div>
      <div className="lay" id="gr">
        <svg viewBox="-70 0 1080 372" aria-label="Savings graph rising" fontFamily="-apple-system,sans-serif">
          <defs>
            <linearGradient id="lng" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="960" y2="0">
              <stop offset="0" stopColor="#FF453A" />
              <stop offset=".35" stopColor="#FF9F0A" />
              <stop offset=".65" stopColor="#E6D335" />
              <stop offset="1" stopColor="#30D158" />
            </linearGradient>
          </defs>
          <g id="grid" />
          <path
            id="ln"
            d="M20 300C250 292 450 262 600 195C740 132 850 72 960 34"
            fill="none"
            stroke="url(#lng)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <g id="mk" />
          <circle id="dt" r="7" fill="#30D158" />
          <g id="tp">
            <rect width="170" height="38" rx="9" fill="#2C2C2E" stroke="rgba(255,255,255,.14)" />
            <text
              id="tt"
              x="85"
              y="25"
              textAnchor="middle"
              fill="#F5F5F7"
              fontSize="18"
              fontWeight="500"
              fontFamily="-apple-system,sans-serif"
            />
          </g>
        </svg>
      </div>
      <div id="cnt">
        <span>₹</span>
        <i style={{ fontStyle: 'normal' }} id="cv">
          0
        </i>
      </div>
      <div className="lay" id="pg">
        <svg viewBox="0 0 500 380" aria-label="Piggy bank filling with coins">
          <defs>
            <linearGradient id="gcoin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#B07D0A" />
              <stop offset=".45" stopColor="#F6CF4A" />
              <stop offset="1" stopColor="#BE8A12" />
            </linearGradient>
            <linearGradient id="gfill" gradientUnits="userSpaceOnUse" x1="70" y1="190" x2="410" y2="302">
              <stop offset="0" stopColor="#F6CF4A" />
              <stop offset="1" stopColor="#B07D0A" />
            </linearGradient>
            <linearGradient id="pb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#D9D9DE" />
            </linearGradient>
          </defs>
          <ellipse cx="240" cy="352" rx="160" ry="14" fill="#fff" opacity=".07" />
          <g id="coins" fontFamily="-apple-system,sans-serif" fontWeight="600" fontSize="18" textAnchor="middle" />
          <g id="spk" />
          <g id="pig">
            <g fill="#C9C9CF">
              <rect x="130" y="270" width="38" height="70" rx="15" />
              <rect x="190" y="276" width="38" height="64" rx="15" />
              <rect x="290" y="276" width="38" height="64" rx="15" />
              <rect x="345" y="270" width="38" height="70" rx="15" />
            </g>
            <path
              className="tail"
              d="M72 190C36 186 34 148 58 146c16-2 20 14 8 18"
              fill="none"
              stroke="#C9C9CF"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <ellipse cx="240" cy="190" rx="168" ry="112" fill="url(#pb)" />
            <clipPath id="pbc">
              <ellipse cx="240" cy="190" rx="162" ry="106" />
            </clipPath>
            <g clipPath="url(#pbc)">
              <rect id="pfl" x="70" y="302" width="340" height="0" fill="#30D158" opacity=".3" />
              <rect id="pfs" x="70" y="302" width="340" height="4" fill="#30D158" opacity="0" />
            </g>
            <path d="M300 96L336 46L372 120Z" fill="#E4E4E9" stroke="#E4E4E9" strokeWidth="10" strokeLinejoin="round" />
            <rect x="396" y="168" width="58" height="54" rx="22" fill="#ECECF0" />
            <ellipse cx="415" cy="195" rx="4" ry="7" fill="#8E8E93" />
            <ellipse cx="435" cy="195" rx="4" ry="7" fill="#8E8E93" />
            <circle className="eye" cx="352" cy="160" r="7" fill="#1C1C1E" />
            <rect x="196" y="82" width="84" height="12" rx="6" fill="#2C2C2E" />
          </g>
        </svg>
      </div>
    </div>
  </section>
);
