export const Features = () => (
  <section className="sec lt" id="features">
    <h2 className="h2">Four things. Done well.</h2>
    <div className="seg" id="seg">
      <button>Categories</button>
      <button>Budgets</button>
      <button>Insights</button>
      <button>Reminders</button>
    </div>
    <div className="cw" id="cw">
      <div className="tr" id="tr">
        <div className="cd c1">
          <div>
            <div className="ey">
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M4 6h16M4 12h10M4 18h6" />
                </svg>
              </i>
              Categories
            </div>
            <h3>Sorted automatically.</h3>
            <p>Every payment lands in the right bucket before dinner ends.</p>
            <ul className="ck">
              <li>Reads UPI and card alerts</li>
              <li>Learns your usual merchants</li>
              <li>Fix it once, remembered forever</li>
            </ul>
          </div>
          <div className="vz">
            <div className="pn">
              <h5>
                Today<span>3 sorted</span>
              </h5>
              <div className="tx">
                <span className="av" style={{ background: '#FC8019' }}>
                  S
                </span>
                <div>
                  Swiggy<small>8:42 PM</small>
                </div>
                <span className="chip" style={{ background: '#FFF1E3', color: '#C85A00' }}>
                  Food
                </span>
                <b>−₹640</b>
              </div>
              <div className="tx">
                <span className="av" style={{ background: '#1B2A5C' }}>
                  M
                </span>
                <div>
                  Metro card<small>6:10 PM</small>
                </div>
                <span className="chip" style={{ background: '#E8F2FF', color: '#0A60C0' }}>
                  Travel
                </span>
                <b>−₹120</b>
              </div>
              <div className="tx">
                <span className="av" style={{ background: '#E50914' }}>
                  N
                </span>
                <div>
                  Netflix<small>9:00 AM</small>
                </div>
                <span className="chip" style={{ background: '#F5ECFF', color: '#8A3FCB' }}>
                  Bills
                </span>
                <b>−₹649</b>
              </div>
              <div className="dn">
                <svg viewBox="0 0 42 42" fill="none" strokeWidth="6">
                  <circle cx="21" cy="21" r="15.915" stroke="#FF9F0A" strokeDasharray="37 63" />
                  <circle cx="21" cy="21" r="15.915" stroke="#0A84FF" strokeDasharray="23 77" strokeDashoffset="-38" />
                  <circle cx="21" cy="21" r="15.915" stroke="#AF52DE" strokeDasharray="20 80" strokeDashoffset="-62" />
                  <circle cx="21" cy="21" r="15.915" stroke="#FF375F" strokeDasharray="16 84" strokeDashoffset="-83" />
                </svg>
                <div className="lg">
                  <span>
                    <i style={{ background: '#FF9F0A' }} />
                    Food 38%
                  </span>
                  <span>
                    <i style={{ background: '#0A84FF' }} />
                    Travel 24%
                  </span>
                  <span>
                    <i style={{ background: '#AF52DE' }} />
                    Bills 21%
                  </span>
                  <span>
                    <i style={{ background: '#FF375F' }} />
                    Shopping 17%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cd c2">
          <div>
            <div className="ey">
              <i>
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </i>
              Budgets
            </div>
            <h3>Stay on track.</h3>
            <p>A gentle nudge before spending starts to hurt.</p>
            <ul className="ck">
              <li>A limit for every category</li>
              <li>Alerts at 70% and 90%</li>
              <li>Unspent money rolls over</li>
            </ul>
          </div>
          <div className="vz">
            <div className="pn">
              <h5>
                December budgets<span>₹13,600 left</span>
              </h5>
              <div className="bb">
                <div>
                  Food<span>₹7,200 of ₹10,000</span>
                </div>
                <u>
                  <i style={{ width: '72%', background: 'linear-gradient(90deg,#FFD60A,#FF9F0A)' }} />
                </u>
              </div>
              <div className="bb">
                <div>
                  Travel<span>₹2,250 of ₹5,000</span>
                </div>
                <u>
                  <i
                    style={{
                      width: '45%',
                      background: 'linear-gradient(90deg,#64D2FF,#0A84FF)',
                      transitionDelay: '.35s',
                    }}
                  />
                </u>
              </div>
              <div className="bb">
                <div>
                  Shopping<span>₹5,400 of ₹6,000</span>
                </div>
                <u>
                  <i
                    style={{
                      width: '90%',
                      background: 'linear-gradient(90deg,#FF6482,#FF375F)',
                      transitionDelay: '.5s',
                    }}
                  />
                </u>
              </div>
              <div className="ts">
                <i />
                You've used 72% of Food. ₹2,800 left for 4 days.
              </div>
            </div>
          </div>
        </div>
        <div className="cd c3">
          <div>
            <div className="ey">
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M5 20V11M11 20V5M17 20v-6M3 20h18" />
                </svg>
              </i>
              Insights
            </div>
            <h3>See what to cut.</h3>
            <p>SpendSort spots the patterns you'd miss, like the weekend spike.</p>
            <ul className="ck">
              <li>Weekly and monthly trends</li>
              <li>Your top merchants at a glance</li>
              <li>Tips you can act on</li>
            </ul>
          </div>
          <div className="vz">
            <div className="pn">
              <h5>
                This week<span>₹9,860 spent</span>
              </h5>
              <div className="wk">
                <div>
                  <em style={{ height: '40%' }} />M
                </div>
                <div>
                  <em style={{ height: '55%', transitionDelay: '.05s' }} />T
                </div>
                <div>
                  <em style={{ height: '45%', transitionDelay: '.1s' }} />W
                </div>
                <div>
                  <em style={{ height: '50%', transitionDelay: '.15s' }} />T
                </div>
                <div>
                  <em style={{ height: '70%', transitionDelay: '.2s' }} />F
                </div>
                <div className="hi">
                  <span className="tip">+₹2,140</span>
                  <em style={{ height: '100%', transitionDelay: '.25s' }} />S
                </div>
                <div>
                  <em style={{ height: '62%', transitionDelay: '.3s' }} />S
                </div>
              </div>
              <div className="ins">
                <b>Tip</b>Weekend takeout is up 18%. Cooking one Saturday saves about ₹1,200.
              </div>
            </div>
          </div>
        </div>
        <div className="cd c4">
          <div>
            <div className="ey">
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M6 9a6 6 0 0112 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9" />
                  <path d="M10 20a2 2 0 004 0" />
                </svg>
              </i>
              Reminders
            </div>
            <h3>Never miss a bill.</h3>
            <p>Due dates come to you, so late fees don't.</p>
            <ul className="ck">
              <li>Finds recurring bills on its own</li>
              <li>A heads-up three days before</li>
              <li>Mark as paid in one tap</li>
            </ul>
          </div>
          <div className="vz">
            <div className="pn">
              <h5>
                Upcoming<span>4 bills</span>
              </h5>
              <div className="tx">
                <span className="av" style={{ background: '#FFECEB' }}>
                  <svg viewBox="0 0 24 24" stroke="#FF3B30">
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <path d="M3 10h18" />
                  </svg>
                </span>
                <div>
                  Credit card<small>₹18,420</small>
                </div>
                <span className="chip due" style={{ background: '#FFECEB', color: '#D70015' }}>
                  Due in 3 days
                </span>
              </div>
              <div className="tx">
                <span className="av" style={{ background: '#F5ECFF' }}>
                  <svg viewBox="0 0 24 24" stroke="#AF52DE">
                    <path d="M4 11l8-6 8 6v9H4z" />
                    <path d="M10 20v-5h4v5" />
                  </svg>
                </span>
                <div>
                  Rent<small>₹22,000</small>
                </div>
                <span className="chip" style={{ background: '#F2F2F5', color: '#6E6E73' }}>
                  Jan 1
                </span>
              </div>
              <div className="tx">
                <span className="av" style={{ background: '#E8F2FF' }}>
                  <svg viewBox="0 0 24 24" stroke="#0A84FF">
                    <path d="M4 11.5a11 11 0 0116 0M7.5 15a6 6 0 019 0M12 18.5h.01" />
                  </svg>
                </span>
                <div>
                  Broadband<small>₹799</small>
                </div>
                <span className="chip" style={{ background: '#F2F2F5', color: '#6E6E73' }}>
                  Jan 2
                </span>
              </div>
              <div className="tx">
                <span className="av" style={{ background: '#E9F9EE' }}>
                  <svg viewBox="0 0 24 24" stroke="#30B350">
                    <rect x="7" y="3" width="10" height="18" rx="2" />
                    <path d="M11 18h2" />
                  </svg>
                </span>
                <div>
                  Phone recharge<small>₹299</small>
                </div>
                <span className="chip" style={{ background: '#F2F2F5', color: '#6E6E73' }}>
                  Jan 5
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="dots" id="dots">
      <button aria-label="Slide 1" />
      <button aria-label="Slide 2" />
      <button aria-label="Slide 3" />
      <button aria-label="Slide 4" />
    </div>
  </section>
);
