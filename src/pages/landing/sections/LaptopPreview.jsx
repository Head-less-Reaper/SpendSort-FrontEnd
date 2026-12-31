import laptopBase from '../../../assets/landing/laptopBase.webp';
import laptopFront from '../../../assets/landing/laptopFront.webp';
import laptopScreenLight from '../../../assets/landing/laptopScreenLight.webp';
import laptopLid from '../../../assets/landing/laptopLid.webp';
import laptopDeck from '../../../assets/landing/laptopDeck.webp';

export const LaptopPreview = () => (
  <section id="open" aria-label="SpendSort dashboard preview">
    <div className="ost">
      <div className="olp" id="olp">
        <img className="dkb" alt="" src={laptopBase} width="1240" height="148" />
        <img className="fr fa" alt="" src={laptopFront} width="1240" height="811" />
        <img
          className="sl"
          alt=""
          src={laptopScreenLight}
          width="1240"
          height="54"
          style={{ top: '82.491%', height: '6.658%' }}
        />
        <div className="lid" id="olid">
          <img className="lp" alt="" src={laptopLid} width="1240" height="663" />
          <div className="lb" />
          <div className="lt" />
          <div className="lf" />
          <div className="ov">
            <div id="od">
              <div className="bar">
                <i />
                <i />
                <i />
                <em>SpendSort</em>
              </div>
              <div className="dash">
                <div className="bal">
                  <small>Monthly balance</small>
                  <strong id="obv">₹0</strong>
                  <svg
                    viewBox="-58 -12 604 168"
                    width="100%"
                    fill="none"
                    fontFamily="-apple-system,sans-serif"
                    fontSize="16"
                  >
                    <g stroke="#E5E5EA" strokeWidth="1">
                      <line x1="0" x2="500" y1="108" y2="108" />
                      <line x1="0" x2="500" y1="75" y2="75" />
                      <line x1="0" x2="500" y1="42" y2="42" />
                      <line x1="0" x2="500" y1="10" y2="10" />
                    </g>
                    <line x1="0" x2="500" y1="22" y2="22" stroke="#FF9F0A" strokeWidth="1.5" strokeDasharray="6 6" />
                    <text x="4" y="38" fill="#FF9F0A">
                      Limit
                    </text>
                    <g fill="#8E8E93" textAnchor="end">
                      <text x="-10" y="113">
                        ₹0
                      </text>
                      <text x="-10" y="80">
                        ₹20k
                      </text>
                      <text x="-10" y="47">
                        ₹40k
                      </text>
                      <text x="-10" y="15">
                        ₹60k
                      </text>
                    </g>
                    <g fill="#8E8E93" textAnchor="middle">
                      <text x="0" y="140">
                        Week 1
                      </text>
                      <text x="167" y="140">
                        Week 2
                      </text>
                      <text x="333" y="140">
                        Week 3
                      </text>
                      <text x="500" y="140">
                        Week 4
                      </text>
                    </g>
                    <path
                      id="opa"
                      d="M0 108C70 104 120 84 200 74S330 44 400 36 470 18 500 10"
                      stroke="#34C759"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <circle id="odt" r="7" fill="#34C759" stroke="#fff" strokeWidth="3" />
                  </svg>
                  <small id="osv" style={{ fontWeight: '500' }}>
                    +0.0% saved
                  </small>
                </div>
                <div className="rows">
                  <div className="row bud" style={{ display: 'block' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Budget used</span>
                      <span id="obp">0%</span>
                    </div>
                    <div className="mt">
                      <i id="obf" />
                    </div>
                  </div>
                  <div className="row sw">
                    <div className="ri">
                      <span className="ic">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 11c0-4 3.5-7 8-7s8 3 8 7z" />
                          <path d="M3 14h18" />
                          <path d="M4 17h16v1a2 2 0 01-2 2H6a2 2 0 01-2-2z" />
                        </svg>
                      </span>
                      <div>
                        Swiggy<small>Dining</small>
                      </div>
                    </div>
                    −₹640
                  </div>
                  <div className="row sb">
                    <div className="ri">
                      <span className="ic">
                        <svg viewBox="0 0 24 24">
                          <path d="M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4z" />
                          <path d="M16 11h1.5a2.5 2.5 0 010 5H16" />
                          <path d="M8 3v3M12 3v3" />
                        </svg>
                      </span>
                      <div>
                        Starbucks<small>Coffee</small>
                      </div>
                    </div>
                    −₹420
                  </div>
                  <div className="row mtr">
                    <div className="ri">
                      <span className="ic">
                        <svg viewBox="0 0 24 24">
                          <path d="M7 3h10a2 2 0 012 2v10a3 3 0 01-3 3H8a3 3 0 01-3-3V5a2 2 0 012-2z" />
                          <path d="M5 11h14" />
                          <path d="M9 15h.01M15 15h.01" />
                          <path d="M8 18l-2 3M16 18l2 3" />
                        </svg>
                      </span>
                      <div>
                        Metro<small>Transport</small>
                      </div>
                    </div>
                    −₹120
                  </div>
                </div>
              </div>
              <div className="d2">
                <div className="c2">
                  <h4>Spending by category</h4>
                  <div className="cb">
                    <span>Food</span>
                    <u>
                      <i style={{ background: '#FF9F0A' }} />
                    </u>
                    <b>0%</b>
                  </div>
                  <div className="cb">
                    <span>Travel</span>
                    <u>
                      <i style={{ background: '#0A84FF' }} />
                    </u>
                    <b>0%</b>
                  </div>
                  <div className="cb">
                    <span>Bills</span>
                    <u>
                      <i style={{ background: '#AF52DE' }} />
                    </u>
                    <b>0%</b>
                  </div>
                  <div className="cb">
                    <span>Shopping</span>
                    <u>
                      <i style={{ background: '#FF375F' }} />
                    </u>
                    <b>0%</b>
                  </div>
                </div>
                <div className="c2">
                  <h4>Savings goal</h4>
                  <div className="gl">
                    <svg viewBox="0 0 100 100">
                      <g transform="rotate(-90 50 50)" fill="none" strokeWidth="12">
                        <circle cx="50" cy="50" r="40" stroke="#E5E5EA" />
                        <circle
                          id="grg"
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="#34C759"
                          strokeLinecap="round"
                          strokeDasharray="251.3"
                          strokeDashoffset="251.3"
                        />
                      </g>
                      <text
                        id="gpc"
                        x="50"
                        y="56"
                        textAnchor="middle"
                        fontSize="20"
                        fontWeight="600"
                        fill="#1D1D1F"
                        fontFamily="-apple-system,sans-serif"
                      >
                        0%
                      </text>
                    </svg>
                    <div>
                      <strong id="gam">₹0</strong>
                      <small>of ₹50,000 goal</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img className="dk" alt="" src={laptopDeck} width="1240" height="148" />
      </div>
      <div className="zv" id="zv" />
    </div>
  </section>
);
