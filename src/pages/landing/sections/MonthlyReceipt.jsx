import { InteractiveHoverButton } from '../../../components/ui/interactive-hover-button.jsx';

export const MonthlyReceipt = () => (
  <section className="sec" id="receipt">
    <div className="rp-wrap">
      <div className="rp-txt rp-fade">
        <p className="rp-ey">Monthly summary</p>
        <h2 className="h2">
          Your month,
          <br />
          printed.
        </h2>
        <p className="sub">
          SpendSort adds up where every rupee went and hands it to you like a bill. Pick a month, print it, then pull the
          paper to tear it off.
        </p>
        <ul className="rp-pts">
          <li>Every category totalled</li>
          <li>Budget and savings at the bottom</li>
          <li>Switch months in one tap</li>
        </ul>
        <p className="rp-hint">Drag the receipt down to tear it off.</p>
      </div>
      <div className="rp rp-fade" id="rp" style={{ transitionDelay: '.15s' }}>
        <div className="rp-pr" id="rpPr">
          <div className="rp-sc">
            <div>
              <p className="rp-l">
                Spent in <span id="rpMl">December</span>
              </p>
              <p className="rp-amt" id="rpAmt">
                ₹0
              </p>
            </div>
            <p className="rp-st" role="status">
              <span id="rpSt">Ready</span>
              <i id="rpLed" aria-hidden="true" />
            </p>
          </div>
          <div className="rp-ms" role="radiogroup" aria-label="Month" id="rpMs">
            <button type="button" role="radio" aria-checked="false">
              Oct
            </button>
            <button type="button" role="radio" aria-checked="false">
              Nov
            </button>
            <button type="button" role="radio" aria-checked="true">
              Dec
            </button>
          </div>
          <InteractiveHoverButton className="rp-btn" id="rpBtn" type="button" text="Print summary" />
          <div className="rp-slot" aria-hidden="true">
            <span />
          </div>
        </div>
        <div className="rp-pw">
          <div className="rp-pp" id="rpPp" role="group" aria-label="SpendSort monthly receipt" aria-hidden="true">
            <div className="rp-sh">
              <span className="rp-roll" aria-hidden="true" />
              <div className="rp-paper" id="rpPaper" />
            </div>
          </div>
          <span className="rp-shade" aria-hidden="true" />
        </div>
      </div>
    </div>
  </section>
);
