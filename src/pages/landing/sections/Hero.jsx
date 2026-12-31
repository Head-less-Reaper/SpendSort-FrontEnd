import { InteractiveHoverButton } from '../../../components/ui/interactive-hover-button.jsx';

export const Hero = () => (
  <section className="sec hero">
    <div className="hz hz-l">
      <svg viewBox="0 0 360 420" aria-hidden="true">
        <circle cx="70" cy="300" r="72" fill="#F2F0EA" />
        <circle cx="262" cy="96" r="44" fill="#F2F0EA" />
        <circle cx="300" cy="320" r="50" fill="#F2F0EA" />
        <g className="fl" style={{ '--d': '.5s', '--r': '-6deg' }}>
          <rect x="14" y="40" width="56" height="72" rx="10" fill="#fff" stroke="#E5E5EA" strokeWidth="2" />
          <rect x="24" y="54" width="36" height="5" rx="2.5" fill="#D1D1D6" />
          <rect x="24" y="66" width="26" height="5" rx="2.5" fill="#D1D1D6" />
          <rect x="24" y="78" width="32" height="5" rx="2.5" fill="#D1D1D6" />
          <rect x="24" y="92" width="20" height="6" rx="3" fill="#30D158" />
        </g>
        <g className="fl" style={{ '--d': '.2s', '--r': '8deg' }}>
          <circle cx="128" cy="58" r="27" fill="#FFD60A" />
          <circle cx="128" cy="58" r="20" fill="#FFC300" />
          <text
            x="128"
            y="66"
            textAnchor="middle"
            fontSize="22"
            fontWeight="700"
            fill="#A87400"
            fontFamily="-apple-system,sans-serif"
          >
            ₹
          </text>
        </g>
        <g className="fl" style={{ '--d': '.7s', '--r': '-10deg' }}>
          <path d="M300 52L334 62 309 70Z" fill="#0A84FF" />
          <path d="M309 70L312 84 318 67Z" fill="#0060C7" />
        </g>
        <g className="fl" style={{ '--d': '.35s', '--r': '6deg' }}>
          <path d="M302 196c-24-15-32-28-24-39 7-9 18-7 24 2 6-9 17-11 24-2 8 11 0 24-24 39z" fill="#FF453A" />
        </g>
        <g className="fl" style={{ '--d': '.9s' }}>
          <path d="M286 250q4-12 16-16q-12-4-16-16q-4 12-16 16q12 4 16 16z" fill="#FFD60A" />
        </g>
        <g className="fl" style={{ '--d': '1s' }}>
          <path d="M72 18q2-7 9-9q-7-2-9-9q-2 7-9 9q7 2 9 9z" fill="#64D2FF" transform="translate(0 6)" />
          <path d="M96 30q2-6 8-8q-6-2-8-8q-2 6-8 8q6 2 8 8z" fill="#64D2FF" />
        </g>
        <g className="hc fl" style={{ '--d': '0s', '--r': '-2deg' }}>
          <path
            className="lg"
            d="M152 266q-4 32-20 44"
            fill="none"
            stroke="#1D1D1F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="128" cy="312" rx="13" ry="7" fill="#FF9F0A" />
          <path
            className="lg lg2"
            d="M214 266q6 30 22 40"
            fill="none"
            stroke="#1D1D1F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="240" cy="308" rx="13" ry="7" fill="#FF9F0A" />
          <path d="M112 206q-30 8-38-16" fill="none" stroke="#1D1D1F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="73" cy="188" r="7" fill="#fff" stroke="#1D1D1F" strokeWidth="3" />
          <path
            className="wv"
            d="M266 158q26-16 30-44"
            fill="none"
            stroke="#1D1D1F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="296" cy="112" r="7" fill="#fff" stroke="#1D1D1F" strokeWidth="3" />
          <rect x="108" y="128" width="160" height="144" rx="44" fill="#30D158" />
          <rect x="124" y="142" width="64" height="16" rx="8" fill="#fff" opacity=".3" />
          <rect x="206" y="182" width="68" height="46" rx="18" fill="#248A3D" />
          <circle cx="228" cy="205" r="8" fill="#D6FBE4" />
          <g className="bl">
            <ellipse cx="148" cy="192" rx="5.5" ry="8.5" fill="#1D1D1F" />
            <ellipse cx="180" cy="192" rx="5.5" ry="8.5" fill="#1D1D1F" />
          </g>
          <circle cx="136" cy="212" r="7" fill="#FF8FA3" opacity=".7" />
          <circle cx="192" cy="212" r="7" fill="#FF8FA3" opacity=".7" />
          <path d="M154 212q10 11 20 0" fill="none" stroke="#1D1D1F" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className="fl" style={{ '--d': '.6s', '--r': '10deg' }}>
          <circle cx="226" cy="368" r="24" fill="#FFD60A" />
          <circle cx="226" cy="368" r="17" fill="#FFC300" />
          <text
            x="226"
            y="375"
            textAnchor="middle"
            fontSize="19"
            fontWeight="700"
            fill="#A87400"
            fontFamily="-apple-system,sans-serif"
          >
            ₹
          </text>
        </g>
        <g className="fl" style={{ '--d': '.8s', '--r': '-8deg' }}>
          <rect x="290" y="368" width="44" height="40" rx="10" fill="#E5F1FF" />
          <rect x="299" y="390" width="6" height="10" rx="2" fill="#0A84FF" />
          <rect x="309" y="382" width="6" height="18" rx="2" fill="#0A84FF" />
          <rect x="319" y="376" width="6" height="24" rx="2" fill="#0A84FF" />
        </g>
        <circle className="fl" style={{ '--d': '.4s' }} cx="34" cy="232" r="9" fill="#30D158" />
        <circle className="fl" style={{ '--d': '1.1s' }} cx="150" cy="376" r="8" fill="#FF453A" />
        <circle className="fl" style={{ '--d': '1.2s' }} cx="342" cy="250" r="6" fill="#64D2FF" />
        <circle className="fl" style={{ '--d': '1.3s' }} cx="40" cy="400" r="5" fill="#FFD60A" />
      </svg>
    </div>
    <div className="hz hz-r">
      <svg viewBox="0 0 360 420" aria-hidden="true">
        <circle cx="110" cy="170" r="86" fill="#F2F0EA" />
        <circle cx="290" cy="300" r="56" fill="#F2F0EA" />
        <circle cx="60" cy="360" r="40" fill="#F2F0EA" />
        <g className="fl" style={{ '--d': '.5s', '--r': '5deg' }}>
          <rect x="30" y="20" width="62" height="54" rx="14" fill="#F2F0EA" />
          <rect x="42" y="50" width="8" height="14" rx="3" fill="#C7C7CC" />
          <rect x="56" y="40" width="8" height="24" rx="3" fill="#C7C7CC" />
          <rect x="70" y="32" width="8" height="32" rx="3" fill="#30D158" />
        </g>
        <g className="fl" style={{ '--d': '.3s', '--r': '-6deg' }}>
          <rect x="270" y="40" width="50" height="50" rx="14" fill="#E8F8EC" />
          <path
            d="M283 66l9 9 16-18"
            fill="none"
            stroke="#30D158"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g className="fl" style={{ '--d': '.8s', '--r': '4deg' }}>
          <rect x="296" y="120" width="58" height="32" rx="16" fill="#30D158" />
          <circle cx="312" cy="136" r="4" fill="#fff" />
          <circle cx="325" cy="136" r="4" fill="#fff" />
          <circle cx="338" cy="136" r="4" fill="#fff" />
        </g>
        <g className="hc fl" style={{ '--d': '.1s', '--r': '2deg' }}>
          <path
            className="lg"
            d="M92 206q-2 30-14 42"
            fill="none"
            stroke="#1D1D1F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="74" cy="250" rx="12" ry="7" fill="#0A84FF" />
          <path
            className="lg lg2"
            d="M150 208q4 28 18 38"
            fill="none"
            stroke="#1D1D1F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="172" cy="248" rx="12" ry="7" fill="#0A84FF" />
          <path
            d="M60 160C38 156 36 128 56 126c12-1 15 10 6 13"
            fill="none"
            stroke="#FF7A93"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <ellipse cx="122" cy="162" rx="72" ry="56" fill="#FF9EB0" />
          <path d="M146 112l16-26 14 34z" fill="#FF7A93" stroke="#FF7A93" strokeWidth="6" strokeLinejoin="round" />
          <rect x="96" y="108" width="34" height="7" rx="3.5" fill="#C2185B" opacity=".45" />
          <ellipse cx="190" cy="168" rx="17" ry="14" fill="#FF7A93" />
          <ellipse cx="185" cy="168" rx="3" ry="5" fill="#C2185B" opacity=".6" />
          <ellipse cx="196" cy="168" rx="3" ry="5" fill="#C2185B" opacity=".6" />
          <g className="bl">
            <ellipse cx="148" cy="148" rx="5" ry="7.5" fill="#1D1D1F" />
            <ellipse cx="170" cy="146" rx="5" ry="7.5" fill="#1D1D1F" />
          </g>
          <path d="M146 176q10 9 20 0" fill="none" stroke="#1D1D1F" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className="hc fl" style={{ '--d': '.45s', '--r': '-4deg' }}>
          <path
            className="lg"
            d="M232 352q-4 22-14 30"
            fill="none"
            stroke="#1D1D1F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="214" cy="384" rx="11" ry="6" fill="#30D158" />
          <path
            className="lg lg2"
            d="M266 352q4 20 16 28"
            fill="none"
            stroke="#1D1D1F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="286" cy="382" rx="11" ry="6" fill="#30D158" />
          <path d="M206 236h88v112l-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8z" fill="#FFE7A3" />
          <rect x="220" y="294" width="60" height="5" rx="2.5" fill="#E0C26B" />
          <rect x="220" y="306" width="44" height="5" rx="2.5" fill="#E0C26B" />
          <rect x="220" y="318" width="52" height="5" rx="2.5" fill="#E0C26B" />
          <g className="bl">
            <ellipse cx="236" cy="262" rx="4.5" ry="7" fill="#1D1D1F" />
            <ellipse cx="264" cy="262" rx="4.5" ry="7" fill="#1D1D1F" />
          </g>
          <path d="M242 278q8 8 16 0" fill="none" stroke="#1D1D1F" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g className="fl" style={{ '--d': '.6s', '--r': '-8deg' }}>
          <circle cx="58" cy="306" r="20" fill="none" stroke="#0A84FF" strokeWidth="8" />
          <path d="M72 320l16 16" stroke="#0A84FF" strokeWidth="9" strokeLinecap="round" />
        </g>
        <g className="fl" style={{ '--d': '.9s', '--r': '6deg' }}>
          <path d="M10 228l26-20v12h26v16H36v12z" fill="#30D158" />
        </g>
        <g className="fl" style={{ '--d': '.7s', '--r': '10deg' }}>
          <circle cx="322" cy="226" r="24" fill="#FFD60A" />
          <circle cx="322" cy="226" r="17" fill="#FFC300" />
          <text
            x="322"
            y="233"
            textAnchor="middle"
            fontSize="19"
            fontWeight="700"
            fill="#A87400"
            fontFamily="-apple-system,sans-serif"
          >
            ₹
          </text>
        </g>
        <g className="fl" style={{ '--d': '1s' }}>
          <path d="M226 66q4-12 16-16q-12-4-16-16q-4 12-16 16q12 4 16 16z" fill="#FFD60A" />
        </g>
        <circle className="fl" style={{ '--d': '1.1s' }} cx="240" cy="168" r="8" fill="#64D2FF" />
        <circle className="fl" style={{ '--d': '1.2s' }} cx="18" cy="120" r="6" fill="#FF453A" />
        <circle className="fl" style={{ '--d': '1.3s' }} cx="340" cy="380" r="9" fill="#0A84FF" />
        <circle className="fl" style={{ '--d': '1.4s' }} cx="140" cy="300" r="5" fill="#FFD60A" />
      </svg>
    </div>
    <p className="eb">Introducing SpendSort</p>
    <h1 className="kt" aria-label="Know where every ₹ rupee goes.">
      <span className="w" style={{ '--i': '0' }}>
        Know
      </span>{' '}
      <span className="w" style={{ '--i': '1' }}>
        where
      </span>
      <br />
      <span className="g">
        <span className="w" style={{ '--i': '2' }}>
          every
        </span>{' '}
        <span className="w cur" style={{ '--i': '3' }}>
          ₹
        </span>{' '}
        <span className="w rp" style={{ '--i': '3' }}>
          rupee
          <svg className="ul" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 14C40 4 70 18 104 9S168 4 196 12" />
          </svg>
          <span className="bt" aria-hidden="true">
            <svg viewBox="0 0 40 30">
              <g className="bb">
                <path d="M12 18L20 3L28 18Z" fill="#F2F2F7" stroke="#2B2B2E" strokeWidth="2" strokeLinejoin="round" />
                <path d="M20 3V18" stroke="#2B2B2E" strokeWidth="1.5" />
                <path d="M2 18H38L30 27H10Z" fill="#fff" stroke="#2B2B2E" strokeWidth="2" strokeLinejoin="round" />
              </g>
            </svg>
          </span>
        </span>{' '}
        <span className="w" style={{ '--i': '4' }}>
          goes.
        </span>
      </span>
    </h1>
    <p className="sub">The free expense tracker that sorts itself.</p>
    <div className="cta">
      <InteractiveHoverButton as="a" className="hbtn dk" href="#start" text="Get started free" />
      <InteractiveHoverButton as="a" className="hbtn lt2" href="#sorts" text="See how it works" />
    </div>
    <div className="lap">
      <div className="lid">
        <div className="bz">
          <div className="scr">
            <div className="bar">
              <i />
              <i />
              <i />
              <em>SpendSort</em>
            </div>
            <div className="dash">
              <div className="bal">
                <small>Monthly balance</small>
                <strong>₹48,250</strong>{' '}
                <svg viewBox="0 0 500 80" width="100%" fill="none">
                  <path
                    d="M0 68C80 68 140 48 220 42S360 22 440 24 485 12 500 8"
                    stroke="#34C759"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="rows">
                <div className="row">
                  <div>
                    Swiggy<small>Dining</small>
                  </div>
                  −₹640
                </div>
                <div className="row">
                  <div>
                    Starbucks<small>Coffee</small>
                  </div>
                  −₹420
                </div>
                <div className="row">
                  <div>
                    Metro<small>Transport</small>
                  </div>
                  −₹120
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="base" />
    </div>
  </section>
);
