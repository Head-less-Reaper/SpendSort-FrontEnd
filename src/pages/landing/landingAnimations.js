// Scroll, drag and canvas animations for the SpendSort landing page.
// They change the DOM directly because they run on every scroll frame; going
// through React state would re-render the page each time.

// Starts everything and returns a function that stops it all. Nothing may keep
// running after the visitor leaves for /login or the app.
export function startLandingAnimations(root) {
  const controller = new AbortController();
  const { signal } = controller;
  const observers = [];
  const added = [];

  const on = (target, type, handler, options) => target.addEventListener(type, handler, { ...options, signal });

  // Same names as the browser's own functions, but they go quiet after cleanup.
  const requestAnimationFrame = (cb) => window.requestAnimationFrame((t) => signal.aborted || cb(t));
  const setTimeout = (cb, ms) => window.setTimeout(() => signal.aborted || cb(), ms);
  const setInterval = (cb, ms) => {
    const id = window.setInterval(cb, ms);
    signal.addEventListener('abort', () => window.clearInterval(id));
    return id;
  };
  const tracked = (Observer) =>
    class extends Observer {
      constructor(...args) {
        super(...args);
        observers.push(this);
      }
    };
  const IntersectionObserver = tracked(window.IntersectionObserver);
  const ResizeObserver = tracked(window.ResizeObserver);

  // Shared by the laptop's opening and the cards on its screen.
  let laptopProgress = null;
  let renderLaptopCards = null;

  // React's StrictMode runs effects twice in development, so start from empty.
  ['mk', 'coins', 'spk', 'hm'].forEach((id) => document.getElementById(id).replaceChildren());

  function sectionParallax() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var P = [
        ['.hero', '#open'],
        ['#story', '#receipt'],
        ['#features', '#privacy'],
        ['#privacy', '#details'],
        ['#details', '#start'],
      ]
        .map(function (a) {
          var p = document.querySelector(a[0]),
            n = document.querySelector(a[1]);
          if (!p || !n) return null;
          p.classList.add('pl-p');
          n.classList.add('pl-n');
          return { p: p, n: n, v: -1 };
        })
        .filter(Boolean),
      q = 0;
    function f() {
      q = 0;
      var h = innerHeight;
      P.forEach(function (o) {
        var t = o.n.getBoundingClientRect().top,
          x = Math.min(1, Math.max(0, (h - t) / h));
        x = x * x * (3 - 2 * x);
        x = Math.round(x * 1000) / 1000;
        if (x !== o.v) {
          o.v = x;
          o.p.style.setProperty('--pq', x);
        }
      });
    }
    function rq() {
      if (!q) {
        q = 1;
        requestAnimationFrame(f);
      }
    }
    on(window, 'scroll', rq, { passive: true });
    on(window, 'resize', rq);
    f();
  }

  function pauseHiddenHero() {
    var h = document.querySelector('.hero');
    if (!h) return;
    var off = false;
    function c() {
      var o = scrollY > 650;
      if (o !== off) {
        off = o;
        h.classList.toggle('off', o);
      }
    }
    on(window, 'scroll', c, { passive: true });
    c();
  }

  function storyAndCarousel() {
    var $ = function (i) {
        return document.getElementById(i);
      },
      cl = function (v, a, b) {
        return Math.min(b, Math.max(a, v));
      };
    /* ---- scroll story ---- */
    var st = $('story'),
      ln = $('ln'),
      dt = $('dt'),
      tp = $('tp'),
      tt = $('tt'),
      gr = $('gr'),
      pg = $('pg'),
      cnt = $('cnt'),
      cv = $('cv'),
      pig = $('pig'),
      coins = $('coins'),
      hs = st.querySelectorAll('.hs h2');
    var GS = [
      [0, [255, 69, 58]],
      [0.35, [255, 159, 10]],
      [0.65, [230, 211, 53]],
      [1, [48, 209, 88]],
    ];
    function gc(t) {
      t = Math.min(1, Math.max(0, t));
      for (var i = 1; i < GS.length; i++) {
        if (t <= GS[i][0]) {
          var a = GS[i - 1],
            b = GS[i],
            u = (t - a[0]) / (b[0] - a[0]);
          return (
            'rgb(' +
            [0, 1, 2].map(function (k) {
              return Math.round(a[1][k] + (b[1][k] - a[1][k]) * u);
            }) +
            ')'
          );
        }
      }
      return 'rgb(48,209,88)';
    }
    var L = ln.getTotalLength(),
      NS = 'http://www.w3.org/2000/svg',
      cs = [],
      full = false,
      last = -1;
    ln.style.strokeDasharray = L;
    var vY = function (y) {
        return 12400 + (300 - y) * 99.62;
      },
      mks = [];
    (function () {
      var s = '',
        k,
        y,
        v,
        mj,
        x,
        M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      for (v = 10000; v <= 40000; v += 5000) {
        y = 300 - (v - 12400) / 99.62;
        mj = v % 10000 === 0;
        s +=
          '<line x1="0" x2="1000" y1="' +
          y.toFixed(1) +
          '" y2="' +
          y.toFixed(1) +
          '" stroke="' +
          (mj ? '#3A3A3C' : '#262628') +
          '"' +
          (mj ? '' : ' stroke-dasharray="4 6"') +
          '/>';
        if (mj)
          s +=
            '<text x="-14" y="' +
            (y + 5).toFixed(1) +
            '" text-anchor="end" fill="#8E8E93" font-size="15">\u20b9' +
            v / 1000 +
            'k</text>';
      }
      for (k = 0; k < 12; k++) {
        x = 20 + (k * 940) / 11;
        s +=
          '<line x1="' +
          x.toFixed(1) +
          '" x2="' +
          x.toFixed(1) +
          '" y1="8" y2="340" stroke="#1F1F21"/><text x="' +
          x.toFixed(1) +
          '" y="362" text-anchor="middle" fill="#8E8E93" font-size="15">' +
          M[k] +
          '</text>';
      }
      s += '<line x1="0" x2="1000" y1="340" y2="340" stroke="#48484A"/>';
      $('grid').innerHTML = s;
      var mk = $('mk');
      for (k = 0; k < 12; k++) {
        x = 20 + (k * 940) / 11;
        var a = 0,
          b = L,
          m,
          p;
        for (var it = 0; it < 24; it++) {
          m = (a + b) / 2;
          p = ln.getPointAtLength(m);
          if (p.x < x) a = m;
          else b = m;
        }
        p = ln.getPointAtLength(m);
        var g = document.createElementNS(NS, 'g'),
          c = document.createElementNS(NS, 'circle'),
          t = document.createElementNS(NS, 'text');
        g.setAttribute('transform', 'translate(' + p.x + ',' + p.y + ')');
        g.style.opacity = 0;
        g.style.transition = 'opacity .35s';
        c.setAttribute('r', 5);
        c.setAttribute('fill', '#000');
        c.setAttribute('stroke', gc((p.x - 20) / 940));
        c.setAttribute('stroke-width', 2.5);
        t.setAttribute('y', 28);
        t.setAttribute('text-anchor', 'middle');
        t.setAttribute('fill', '#A1A1A6');
        t.setAttribute('font-size', 14);
        t.setAttribute('font-weight', 500);
        t.textContent = '\u20b9' + (vY(p.y) / 1000).toFixed(1) + 'k';
        g.appendChild(c);
        g.appendChild(t);
        mk.appendChild(g);
        mks.push({ g: g, l: m });
      }
    })();
    for (var i = 0; i < 6; i++) {
      var g = document.createElementNS(NS, 'g'),
        c = document.createElementNS(NS, 'circle'),
        t = document.createElementNS(NS, 'text');
      c.setAttribute('r', 17);
      c.setAttribute('fill', '#30D158');
      t.setAttribute('y', 6);
      t.setAttribute('fill', '#000');
      t.textContent = '₹';
      g.appendChild(c);
      g.appendChild(t);
      g.style.opacity = 0;
      coins.appendChild(g);
      cs.push(g);
    }
    (function () {
      var sp = $('spk');
      for (var j = 0; j < 12; j++) {
        var a = (j / 12) * Math.PI * 2,
          c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', 238);
        c.setAttribute('cy', 88);
        c.setAttribute('r', j % 2 ? 3.5 : 5);
        c.setAttribute('fill', j % 3 ? '#30D158' : '#FFD60A');
        c.style.setProperty('--dx', (Math.cos(a) * 110).toFixed(0) + 'px');
        c.style.setProperty('--dy', (Math.sin(a) * 80 - 30).toFixed(0) + 'px');
        c.style.animationDelay = (j % 4) * 0.04 + 's';
        sp.appendChild(c);
      }
    })();
    function fmt(n) {
      return Math.round(n).toLocaleString('en-IN');
    }
    function render() {
      var r = st.getBoundingClientRect(),
        p = cl(-r.top / (innerHeight * 3.2), 0, 1);
      var d = cl(p / 0.5, 0, 1),
        ease = 1 - Math.pow(1 - d, 3);
      ln.style.strokeDashoffset = L * (1 - ease);
      var pt = ln.getPointAtLength(L * ease);
      dt.setAttribute('fill', gc((pt.x - 20) / 940));
      dt.setAttribute('cx', pt.x);
      dt.setAttribute('cy', pt.y);
      tp.setAttribute('transform', 'translate(' + cl(pt.x - 185, 0, 830) + ',' + Math.max(4, pt.y - 58) + ')');
      tt.textContent = '₹' + fmt(vY(pt.y)) + ' saved';
      mks.forEach(function (o) {
        o.g.style.opacity = L * ease >= o.l - 2 ? 1 : 0;
      });
      var ch = p < 0.2 ? 0 : p < 0.55 ? 1 : 2;
      if (ch !== last) {
        hs.forEach(function (h, i) {
          h.classList.toggle('on', i === ch);
        });
        last = ch;
      }
      var show = p >= 0.55;
      gr.style.opacity = show ? 0 : 1;
      pg.style.opacity = show ? 1 : 0;
      cnt.style.opacity = show ? 1 : 0;
      var q = cl((p - 0.58) / 0.34, 0, 1);
      cv.textContent = fmt(50000 * q);
      cs.forEach(function (g, i) {
        var t = cl((q * 1.5 - i * 0.18) / 0.45, 0, 1),
          x = 240 + (1 - t) * (i % 2 ? 90 : -90) + (i - 2.5) * 10,
          y = 64 - (1 - t) * (190 - i * 14);
        g.setAttribute(
          'transform',
          'translate(' + x + ',' + y + ') scale(' + (0.3 + 0.7 * Math.abs(Math.cos(t * 8))) + ',1)',
        );
        g.style.opacity = t > 0 && t < 1 ? 1 : 0;
      });
      if (q >= 1 && !full) {
        full = true;
        pig.classList.remove('bn');
        void pig.getBoundingClientRect();
        pig.classList.add('bn');
        pig.classList.add('full');
        var sp = $('spk');
        sp.classList.remove('go');
        void sp.getBoundingClientRect();
        sp.classList.add('go');
      }
      if (q < 1) {
        full = false;
        pig.classList.remove('full');
        $('spk').classList.remove('go');
      }
      var fh = 216 * q;
      $('pfl').setAttribute('y', 302 - fh);
      $('pfl').setAttribute('height', fh);
      $('pfs').setAttribute('y', 302 - fh);
      $('pfs').setAttribute('opacity', q > 0 ? 0.7 : 0);
      var fc = gc(q);
      $('pfl').style.fill = fc;
      $('pfs').style.fill = fc;
    }
    on(
      window,
      'scroll',
      function () {
        requestAnimationFrame(render);
      },
      { passive: true },
    );
    on(window, 'resize', render);
    render();
    /* ---- carousel ---- */
    var tr = $('tr'),
      cw = $('cw'),
      cards = tr.children,
      pills = $('seg').children,
      dots = $('dots').children,
      idx = 0,
      timer;
    function go(i, manual) {
      idx = (i + cards.length) % cards.length;
      var c = cards[idx];
      tr.style.transform = 'translateX(' + (cw.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2)) + 'px)';
      for (var k = 0; k < cards.length; k++) {
        cards[k].classList.toggle('on', k === idx);
        pills[k].classList.toggle('on', k === idx);
        dots[k].classList.toggle('on', k === idx);
      }
      if (manual) {
        clearInterval(timer);
      }
    }
    for (var k = 0; k < cards.length; k++)
      (function (k) {
        pills[k].onclick =
          dots[k].onclick =
          cards[k].onclick =
            function () {
              go(k, 1);
            };
      })(k);
    var sx = null;
    on(tr, 'pointerdown', function (e) {
      sx = e.clientX;
    });
    on(window, 'pointerup', function (e) {
      if (sx !== null && Math.abs(e.clientX - sx) > 40) go(idx + (e.clientX < sx ? 1 : -1), 1);
      sx = null;
    });
    on(window, 'keydown', function (e) {
      if (e.key === 'ArrowRight') go(idx + 1, 1);
      if (e.key === 'ArrowLeft') go(idx - 1, 1);
    });
    on(window, 'resize', function () {
      go(idx);
    });
    go(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      timer = setInterval(function () {
        go(idx + 1);
      }, 6000);
  }

  function laptopOpening() {
    var zv = document.getElementById('zv'),
      s = document.getElementById('open'),
      lid = document.getElementById('olid'),
      w = document.getElementById('olp'),
      od = document.getElementById('od'),
      bv = document.getElementById('obv'),
      sv = document.getElementById('osv'),
      bp = document.getElementById('obp'),
      bf = document.getElementById('obf'),
      pa = document.getElementById('opa'),
      dt = document.getElementById('odt'),
      rows = s.querySelectorAll('.row'),
      L = pa.getTotalLength(),
      rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    pa.style.strokeDasharray = L;
    if (rm) s.style.height = 'auto';
    function cl(v) {
      return Math.min(1, Math.max(0, v));
    }
    function sg(p, a, b) {
      return cl((p - a) / (b - a));
    }
    function ez(t) {
      return 1 - Math.pow(1 - t, 3);
    }
    function fm(n) {
      return Math.round(n).toLocaleString('en-IN');
    }
    function r() {
      var b = s.getBoundingClientRect(),
        tp = rm ? 1 : cl(-b.top / (s.offsetHeight - innerHeight)),
        p;
      if (laptopProgress == null || rm) laptopProgress = tp;
      laptopProgress += (tp - laptopProgress) * 0.14;
      if (Math.abs(tp - laptopProgress) < 0.0004) laptopProgress = tp;
      else requestAnimationFrame(r);
      var P = laptopProgress,
        z = rm ? 0 : sg(P, 0.84, 1);
      p = cl(P / 0.82);
      var o = ez(sg(p, 0, 0.32));
      var q = sg(p, 0, 0.32),
        te = q * q * (3 - 2 * q),
        al = 90 * te,
        k = cl(1 - al / 3.7),
        fa = document.querySelector('.fa'),
        dkb = document.querySelector('.dkb'),
        sl = document.querySelector('.sl'),
        lp = lid.querySelector('.lp');
      lid.style.transform = 'rotateX(' + (al - 90) + 'deg)';
      var ltE = lid.querySelector('.lt');
      ltE.style.transform = 'rotateX(-90deg) scaleY(' + (1 - 0.7 * te) + ')';
      ltE.style.opacity = 1 - 0.6 * te;
      lid.style.visibility = al < 3.6 ? 'hidden' : 'visible';
      lp.style.filter = 'brightness(' + (1 + 1.5 * (1 - te)) + ')';
      fa.style.opacity = k;
      dkb.style.opacity = 1 - te;
      sl.style.display = k > 0 ? 'block' : 'none';
      sl.style.transform = 'translateY(' + -11.11 * (1 - k) + '%) scaleY(' + k + ')';
      var e = z * z * (3 - 2 * z),
        s0 = 0.9 + 0.1 * o,
        ovE = s.querySelector('.ov'),
        K =
          (innerWidth < innerHeight
            ? innerWidth / ovE.offsetWidth
            : Math.max(innerWidth / ovE.offsetWidth, innerHeight / ovE.offsetHeight)) * 1.04,
        sc = s0 + (K - s0) * e,
        tx = (innerWidth / 2 - (w.offsetLeft + w.offsetWidth * 0.5)) * e,
        ty = (innerHeight / 2 - (w.offsetTop + w.offsetHeight * 0.426)) * e;
      w.style.transformOrigin = '50% 42.6%';
      w.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sc + ')';
      zv.style.opacity = sg(z, 0.55, 0.95);
      od.style.opacity = sg(p, 0.28, 0.4);
      bv.textContent = '₹' + fm(48250 * ez(sg(p, 0.36, 0.72)));
      var g = ez(sg(p, 0.4, 0.76));
      pa.style.strokeDashoffset = L * (1 - g);
      var pt = pa.getPointAtLength(L * g);
      dt.setAttribute('cx', pt.x);
      dt.setAttribute('cy', pt.y);
      sv.textContent = '+' + (14.2 * g).toFixed(1) + '% saved';
      var m = ez(sg(p, 0.5, 0.8));
      bf.style.width = 72 * m + '%';
      bp.textContent = Math.round(72 * m) + '%';
      for (var i = 0; i < rows.length; i++) {
        var t = ez(sg(p, 0.4 + i * 0.06, 0.5 + i * 0.06));
        rows[i].style.opacity = t;
        rows[i].style.transform = 'translateX(' + (1 - t) * 28 + 'px)';
      }
      if (renderLaptopCards) renderLaptopCards();
    }
    on(
      window,
      'scroll',
      function () {
        requestAnimationFrame(r);
      },
      { passive: true },
    );
    on(window, 'resize', r);
    r();
  }

  function fitLaptopScreen() {
    var o = document.querySelector('#open .ov'),
      d = document.getElementById('od');
    function f() {
      d.style.transform = 'scale(' + o.clientWidth / (innerWidth <= 700 ? 640 : 900) + ')';
    }
    on(window, 'resize', f);
    on(window, 'load', f);
    f();
  }

  function laptopCards() {
    var s = document.getElementById('open'),
      cs = s.querySelectorAll('.c2'),
      bi = s.querySelectorAll('.cb u i'),
      bl = s.querySelectorAll('.cb b'),
      rg = document.getElementById('grg'),
      gp = document.getElementById('gpc'),
      ga = document.getElementById('gam'),
      V = [38, 24, 21, 17],
      W = [95, 60, 52, 42];
    function cl(v) {
      return Math.min(1, Math.max(0, v));
    }
    function sg(p, a, b) {
      return cl((p - a) / (b - a));
    }
    function ez(t) {
      return 1 - Math.pow(1 - t, 3);
    }
    function r() {
      var b = s.getBoundingClientRect(),
        p = laptopProgress == null ? cl(-b.top / (s.offsetHeight - innerHeight)) : cl(laptopProgress / 0.82),
        t = ez(sg(p, 0.58, 0.68)),
        i;
      for (i = 0; i < cs.length; i++) {
        cs[i].style.opacity = t;
        cs[i].style.transform = 'translateY(' + (1 - t) * 20 + 'px)';
      }
      for (i = 0; i < bi.length; i++) {
        var e = ez(sg(p, 0.64 + i * 0.05, 0.84 + i * 0.05));
        bi[i].style.width = W[i] * e + '%';
        bl[i].textContent = Math.round(V[i] * e) + '%';
      }
      var g = ez(sg(p, 0.7, 0.95));
      rg.style.strokeDashoffset = 251.3 * (1 - 0.78 * g);
      gp.textContent = Math.round(78 * g) + '%';
      ga.textContent = '₹' + Math.round(39000 * g).toLocaleString('en-IN');
    }
    renderLaptopCards = r;
    on(
      window,
      'scroll',
      function () {
        requestAnimationFrame(r);
      },
      { passive: true },
    );
    on(window, 'resize', r);
    r();
  }

  function alertSorting() {
    var story = document.getElementById('story'),
      sec = document.getElementById('sorts'),
      win = sec.querySelector('.win'),
      hd = sec.querySelectorAll('h2,.sub'),
      al = win.querySelector('.it p'),
      ar = win.querySelector('.ar'),
      rs = win.querySelector('.it.o'),
      am = rs.querySelector('b'),
      rm = matchMedia('(prefers-reduced-motion: reduce)').matches,
      FULL = al.textContent,
      cur = null;
    al.innerHTML = '<span id="tyE"></span><span id="trE" style="visibility:hidden">' + FULL + '</span>';
    var tyE = document.getElementById('tyE'),
      trE = document.getElementById('trE');
    function cl(v) {
      return Math.min(1, Math.max(0, v));
    }
    function sg(p, a, b) {
      return cl((p - a) / (b - a));
    }
    function sm(t) {
      return t * t * (3 - 2 * t);
    }
    function eo(t) {
      return 1 - Math.pow(1 - t, 3);
    }
    function poly(pi) {
      var T = [],
        B = [],
        m = 0.04;
      for (var i = 0; i <= 28; i++) {
        var x = i / 28,
          u = sm(cl(x / 0.9)),
          s = Math.pow(u, 1.5) * (1 - m) + m,
          h = 1 - pi * (1 - s),
          c = 50 + 26 * pi * (1 - u) * (1 - u),
          xx = (x * 100).toFixed(1) + '%';
        T.push(xx + ' ' + (c - 50 * h).toFixed(1) + '%');
        B.unshift(xx + ' ' + (c + 50 * h).toFixed(1) + '%');
      }
      return 'polygon(' + T.concat(B).join(',') + ')';
    }
    function r() {
      var b = sec.getBoundingClientRect(),
        t = rm ? 0.7 : cl(-b.top / (innerHeight * 1.5));
      if (cur != null && !rm && (b.bottom < -100 || b.top > innerHeight * 1.2)) return;
      if (cur == null || rm) cur = t;
      cur += (t - cur) * 0.14;
      if (Math.abs(t - cur) < 0.0004) cur = t;
      else requestAnimationFrame(r);
      var s = cur,
        eB = rm ? 1 : eo(sg(s, 0.03, 0.3)),
        q = rm ? 0 : cl((innerHeight - story.getBoundingClientRect().top) / innerHeight),
        eq = sm(q);
      var cy = win.offsetTop + win.offsetHeight / 2,
        cx = win.offsetLeft + win.offsetWidth / 2,
        scB = 0.5 + 0.5 * eB,
        txB = (win.offsetWidth * 0.25 - 10 - cx) * (1 - eB),
        tyB = (innerHeight / 2 - cy) * (1 - eB);
      win.style.opacity = rm ? 1 : cl(eB * 4);
      win.style.transform =
        'translate(' + txB + 'px,' + (tyB - eq * innerHeight * 0.14) + 'px) scale(' + scB * (1 - 0.06 * eq) + ')';
      win.style.clipPath = 1 - eB > 0.002 ? poly(1 - eB) : 'none';
      win.style.filter = 1 - eB > 0.002 ? 'brightness(' + (1 + 0.7 * (1 - eB)).toFixed(2) + ')' : '';
      for (var i = 0; i < hd.length; i++) {
        hd[i].style.opacity = 1 - (innerWidth <= 700 ? 1 : 0) * eB;
        hd[i].style.transform = eq ? 'translateY(' + -eq * innerHeight * 0.22 + 'px)' : '';
      }
      var n = Math.floor(FULL.length * (rm ? 1 : sg(s, 0.26, 0.4)));
      tyE.textContent = FULL.slice(0, n);
      trE.textContent = FULL.slice(n);
      ar.style.opacity = rm ? 1 : sg(s, 0.38, 0.44);
      var q = rm ? 1 : sm(sg(s, 0.42, 0.54));
      rs.style.opacity = q;
      rs.style.transform = 'translateY(' + (1 - q) * 16 + 'px)';
      am.textContent = '\u2212\u20b9' + Math.round(2450 * q).toLocaleString('en-IN');
    }
    on(
      window,
      'scroll',
      function () {
        requestAnimationFrame(r);
      },
      { passive: true },
    );
    on(window, 'resize', r);
    r();
  }

  function privacyDemo() {
    var s = document.getElementById('privacy'),
      c = document.getElementById('pvc'),
      tg = document.getElementById('pvt'),
      P = [
        'Swiggy \u00b7 Dining \u00b7 \u2212\u20b9640',
        'Metro \u00b7 Transport \u00b7 \u2212\u20b9120',
        'Salary \u00b7 Income \u00b7 +\u20b982,000',
      ],
      H = 'ABCDEFGHJKabcdefghk0123456789+/=',
      i = 0,
      rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function enc(t) {
      var o = '';
      for (var k = 0; k < t.length; k++) o += H[(t.charCodeAt(k) * 7 + k * 13) % H.length];
      return o;
    }
    function morph(to, done) {
      var n = 0,
        N = 20,
        iv = setInterval(function () {
          n++;
          var r = '';
          for (var k = 0; k < to.length; k++) r += k < (to.length * n) / N ? to[k] : H[(Math.random() * H.length) | 0];
          c.textContent = r;
          if (n >= N) {
            clearInterval(iv);
            c.textContent = to;
            if (done) done();
          }
        }, 40);
    }
    function cycle() {
      var p = P[i % P.length];
      tg.textContent = 'You see';
      tg.className = 'pv-tag';
      morph(p, function () {
        setTimeout(function () {
          tg.textContent = 'They see';
          tg.className = 'pv-tag on';
          morph(enc(p), function () {
            setTimeout(function () {
              i++;
              cycle();
            }, 2400);
          });
        }, 1800);
      });
    }
    if (!('IntersectionObserver' in window)) {
      s.classList.add('in');
      c.textContent = enc(P[0]);
      return;
    }
    new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            s.classList.add('in');
            if (!s.dataset.go) {
              s.dataset.go = 1;
              if (rm) {
                tg.textContent = 'They see';
                tg.className = 'pv-tag on';
                c.textContent = enc(P[0]);
              } else setTimeout(cycle, 900);
            }
          }
        });
      },
      { threshold: 0.2 },
    ).observe(s);
  }

  function detailCards() {
    var s = document.getElementById('details'),
      hm = document.getElementById('hm'),
      L = ['#C6F2D2', '#8FE3A6', '#4CD472', '#30B350'],
      cs = [],
      i;
    for (i = 0; i < 28; i++) {
      var c = document.createElement('i');
      c.style.setProperty('--lv', L[(i * 7 + 3) % 4]);
      hm.appendChild(c);
      cs.push(c);
    }
    cs[27].className = 'td';
    function fm(n) {
      return Math.round(n).toLocaleString('en-IN');
    }
    function go() {
      s.classList.add('in');
      cs.forEach(function (c, k) {
        setTimeout(
          function () {
            c.classList.add('on');
          },
          300 + k * 35,
        );
      });
      Array.prototype.forEach.call(s.querySelectorAll('[data-to]'), function (e) {
        var to = +e.getAttribute('data-to'),
          t0 = null;
        function st(t) {
          if (!t0) t0 = t;
          var p = Math.min(1, (t - t0) / 1400),
            q = 1 - Math.pow(1 - p, 3);
          e.textContent = fm(to * q);
          if (p < 1) requestAnimationFrame(st);
        }
        setTimeout(function () {
          requestAnimationFrame(st);
        }, 350);
      });
    }
    if (!('IntersectionObserver' in window)) {
      go();
      return;
    }
    var ob = new IntersectionObserver(
      function (es) {
        if (es[0].isIntersecting) {
          go();
          ob.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    ob.observe(s);
  }

  function backToTop() {
    var f = document.querySelector('footer.ft'),
      u = document.getElementById('ftup');
    u.onclick = function () {
      scrollTo({ top: 0, behavior: 'smooth' });
    };
    if (!('IntersectionObserver' in window)) {
      f.classList.add('in');
      return;
    }
    var o = new IntersectionObserver(
      function (e) {
        if (e[0].isIntersecting) {
          f.classList.add('in');
          o.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    o.observe(f);
  }

  function mobileMenu() {
    var b = document.getElementById('mb'),
      m = document.getElementById('mnu');
    if (!b || !m) return;
    var h = document.documentElement,
      mq = matchMedia('(max-width:700px)'),
      sh = m.querySelectorAll('.s');
    function set(v) {
      h.classList.toggle('mo', v);
      h.style.overflow = v ? 'hidden' : '';
      b.setAttribute('aria-expanded', v);
      m.setAttribute('aria-hidden', !v);
      b.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
      if (!v) lit(-1);
    }
    function lit(n) {
      for (var i = 0; i < sh.length; i++) sh[i].classList.toggle('on', i === n);
    }
    on(b, 'click', function () {
      set(!h.classList.contains('mo'));
    });
    on(m, 'click', function (e) {
      if (e.target.closest('a')) set(false);
    });
    on(window, 'keydown', function (e) {
      if (e.key === 'Escape' && h.classList.contains('mo')) {
        set(false);
        b.focus();
      }
    });
    var L = m.querySelectorAll('.ml');
    for (var i = 0; i < L.length; i++) {
      (function (a) {
        var n = +a.getAttribute('data-s');
        on(a, 'mouseenter', function () {
          lit(n);
        });
        on(a, 'focus', function () {
          lit(n);
        });
        on(
          a,
          'touchstart',
          function () {
            lit(n);
          },
          { passive: true },
        );
        on(a, 'mouseleave', function () {
          lit(-1);
        });
      })(L[i]);
    }
    on(mq, 'change', function (e) {
      if (!e.matches) set(false);
    });
  }

  function footerWordmark() {
    var root = document.getElementById('hw');
    if (!root) return;
    var cv = root.querySelector('canvas'),
      ctx = cv.getContext('2d');
    if (!ctx) return;
    var WORD = 'ayush',
      BG = '#1D1D1F',
      INK = [245, 245, 247],
      WARM = [246, 207, 74],
      GAP = 6,
      RAD = 80,
      CROP = 0.08,
      GRAIN = 0.5,
      FF = '-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif',
      FW = 800;
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var w = 0,
      h = 0,
      dpr = 1,
      px = -1e5,
      py = -1e5,
      raf = 0,
      visible = false,
      awake = true,
      ring = { x: 0, y: 0, t: -1 },
      dots = new Float32Array(0),
      count = 0,
      grain = null;
    function layout() {
      var r = root.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      var mk = document.createElement('canvas');
      mk.width = w;
      mk.height = h;
      var m = mk.getContext('2d', { willReadFrequently: true });
      if (!m) return;
      m.font = FW + ' 100px ' + FF;
      var meas = m.measureText(WORD).width,
        fit = meas > 0 ? ((w * 1.02) / meas) * 100 : 0;
      m.font = FW + ' ' + fit + 'px ' + FF;
      var box = m.measureText(WORD),
        cap = box.actualBoundingBoxAscent || fit * 0.72;
      m.fillStyle = '#000';
      m.textBaseline = 'alphabetic';
      m.fillText(WORD, (w - box.width) / 2, h + cap * CROP);
      var img = m.getImageData(0, 0, w, h).data;
      var cols = Math.ceil(w / GAP),
        rows = Math.ceil(h / GAP),
        t = [];
      for (var gy = 0; gy < rows; gy++)
        for (var gx = 0; gx < cols; gx++) {
          var s = 0;
          for (var sy = 0; sy < 3; sy++)
            for (var sx = 0; sx < 3; sx++) {
              var x = Math.min(w - 1, Math.floor(gx * GAP + ((sx + 0.5) * GAP) / 3)),
                y = Math.min(h - 1, Math.floor(gy * GAP + ((sy + 0.5) * GAP) / 3));
              s += img[(y * w + x) * 4 + 3];
            }
          var cov = s / (9 * 255);
          if (cov < 0.06) continue;
          var hx = gx * GAP + GAP / 2,
            hy = gy * GAP + GAP / 2;
          t.push(hx, hy, 0, 0, hx, hy, Math.sqrt(cov) * GAP * 0.56);
        }
      dots = new Float32Array(t);
      count = t.length / 7;
      grain = document.createElement('canvas');
      grain.width = grain.height = 256;
      var g = grain.getContext('2d'),
        id = g.createImageData(256, 256);
      for (var i = 0; i < id.data.length; i += 4) {
        var v = Math.random() * 255;
        id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
        id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
      }
      g.putImageData(id, 0, 0);
      awake = true;
    }
    function draw(now) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);
      var r = reduced ? 0 : RAD,
        age = ring.t < 0 ? 1e9 : now - ring.t,
        rr = age * 0.9,
        moving = false,
        inkS = 'rgb(' + INK + ')';
      for (var i = 0; i < count; i++) {
        var j = i * 7,
          x = dots[j],
          y = dots[j + 1],
          vx = dots[j + 2],
          vy = dots[j + 3],
          hx = dots[j + 4],
          hy = dots[j + 5];
        if (!reduced) {
          if (age < 900) {
            var dx = hx - ring.x,
              dy = hy - ring.y,
              d = Math.sqrt(dx * dx + dy * dy) + 0.001,
              band = 1 - Math.min(1, Math.abs(d - rr) / 26);
            if (band > 0) {
              var f = band * 3.2 * (1 - age / 900);
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }
          var ex = x - px,
            ey = y - py,
            d2 = ex * ex + ey * ey;
          if (r > 0 && d2 < r * r) {
            var dd = Math.sqrt(d2) + 0.001,
              ff = (1 - dd / r) * 2.6;
            vx += (ex / dd) * ff;
            vy += (ey / dd) * ff;
          }
          vx = (vx + (hx - x) * 0.05) * 0.84;
          vy = (vy + (hy - y) * 0.05) * 0.84;
          x += vx;
          y += vy;
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true;
          else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }
          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }
        var k = Math.min(1, Math.hypot(x - hx, y - hy) / 28);
        ctx.fillStyle =
          k > 0.02
            ? 'rgb(' +
              Math.round(INK[0] + (WARM[0] - INK[0]) * k) +
              ',' +
              Math.round(INK[1] + (WARM[1] - INK[1]) * k) +
              ',' +
              Math.round(INK[2] + (WARM[2] - INK[2]) * k) +
              ')'
            : inkS;
        ctx.beginPath();
        ctx.arc(x, y, dots[j + 6], 0, 6.2832);
        ctx.fill();
      }
      if (grain && GRAIN > 0) {
        ctx.globalAlpha = GRAIN * 0.09;
        ctx.globalCompositeOperation = 'overlay';
        var p = ctx.createPattern(grain, 'repeat');
        if (p) {
          ctx.fillStyle = p;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }
      awake = moving || age < 900 || px > -1e4;
    }
    function loop(now) {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (awake) raf = requestAnimationFrame(loop);
    }
    function wake() {
      awake = true;
      if (!raf && visible) raf = requestAnimationFrame(loop);
    }
    function loc(e) {
      var b = cv.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    }
    on(root, 'pointermove', function (e) {
      var p = loc(e);
      px = p[0];
      py = p[1];
      wake();
    });
    on(root, 'pointerleave', function () {
      px = py = -1e5;
      wake();
    });
    on(root, 'pointerdown', function (e) {
      if (reduced) return;
      var p = loc(e);
      ring = { x: p[0], y: p[1], t: performance.now() };
      wake();
    });
    layout();
    draw(performance.now());
    if ('ResizeObserver' in window)
      new ResizeObserver(function () {
        layout();
        draw(performance.now());
        wake();
      }).observe(root);
    if ('IntersectionObserver' in window)
      new IntersectionObserver(function (e) {
        visible = e[0].isIntersecting;
        if (visible) wake();
      }).observe(root);
    else {
      visible = true;
      wake();
    }
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(function () {
        layout();
        draw(performance.now());
        wake();
      });
  }

  function receiptPrinter() {
    var $ = function (i) {
        return document.getElementById(i);
      },
      R = $('rp');
    if (!R) return;
    var sec = $('receipt'),
      pr = $('rpPr'),
      pp = $('rpPp'),
      paper = $('rpPaper'),
      btn = $('rpBtn'),
      bt = btn.querySelector('.ihb-label'),
      btHover = btn.querySelector('.ihb-text'),
      st = $('rpSt'),
      led = $('rpLed'),
      amt = $('rpAmt'),
      ml = $('rpMl'),
      mb = $('rpMs').children;
    var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var M = [
      {
        n: 'October',
        s: '1-31 Oct 2026',
        d: 31,
        o: 'SS-1026',
        tx: 64,
        b: 45000,
        it: [
          ['Rent', 22000],
          ['Food & dining', 6900],
          ['Groceries', 4580],
          ['Shopping', 4100],
          ['Transport', 2450],
          ['Bills', 1898],
        ],
      },
      {
        n: 'November',
        s: '1-30 Nov 2026',
        d: 30,
        o: 'SS-1126',
        tx: 58,
        b: 45000,
        it: [
          ['Rent', 22000],
          ['Food & dining', 6200],
          ['Groceries', 4350],
          ['Shopping', 3400],
          ['Transport', 2100],
          ['Bills', 1898],
        ],
      },
      {
        n: 'December',
        s: '1-31 Dec 2026',
        d: 31,
        o: 'SS-1226',
        tx: 52,
        b: 45000,
        it: [
          ['Rent', 22000],
          ['Food & dining', 5080],
          ['Groceries', 4120],
          ['Shopping', 2150],
          ['Transport', 1860],
          ['Bills', 2397],
        ],
      },
    ];
    var mi = 2,
      shown = 0,
      S = { f: 0, x: 0, y: 0, r: 0, o: 1, g: 0 },
      A = {},
      ph = 'idle',
      drag = null,
      TEAR = 74,
      HOLD = 0.24,
      RY = 30,
      RR = -2.2;
    function cl(v, a, b) {
      return Math.min(b, Math.max(a, v));
    }
    function f(v) {
      return Math.round(v).toLocaleString('en-IN');
    }
    function money(v) {
      return '\u20b9' + f(v);
    }
    function total() {
      return M[mi].it.reduce(function (s, i) {
        return s + i[1];
      }, 0);
    }
    var eo = function (t) {
        return 1 - Math.pow(1 - t, 3);
      },
      eb = function (t) {
        var c = 1.4;
        return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
      },
      ein = function (t) {
        return t * t * t;
      };
    function build() {
      var m = M[mi],
        sub = total(),
        sd = 0,
        h,
        i,
        bar = '';
      for (i = 0; i < m.o.length; i++) sd = (sd * 31 + m.o.charCodeAt(i)) % 9973;
      for (i = 0; i < 55; i++)
        bar +=
          '<rect x="' +
          i * 4 +
          '" width="' +
          [1.3, 2.6, 1.3, 3.2, 0, 2][(i * 13 + sd + ((i * i) % 7)) % 6] +
          '" height="34" fill="#2a2926"/>';
      h =
        '<p class="hd">SpendSort</p><p class="c">Monthly spending summary</p><div class="ru"></div><p class="ln"><span>' +
        m.s +
        '</span><span>' +
        m.d +
        ' days</span></p><p class="ln"><span>No. ' +
        m.o +
        '</span><span>' +
        m.tx +
        ' entries</span></p><div class="ru"></div>';
      for (i = 0; i < m.it.length; i++)
        h +=
          '<p class="ln"><span>' + m.it[i][0].replace('&', '&amp;') + '</span><span>' + f(m.it[i][1]) + '</span></p>';
      h +=
        '<div class="ru"></div><p class="ln"><span>Budget</span><span>' +
        f(m.b) +
        '</span></p><p class="ln sv"><span>Saved</span><span>' +
        f(m.b - sub) +
        '</span></p><p class="ln tot"><span>Total spent</span><span>' +
        money(sub) +
        '</span></p><svg viewBox="0 0 220 34" preserveAspectRatio="none" aria-hidden="true">' +
        bar +
        '</svg><p class="ms">Spend less. Save more.</p>';
      paper.innerHTML = h;
    }
    function follow() {
      var d = drag;
      if (!d.free) {
        S.y = d.dy < 0 ? d.dy * 0.06 : d.dy * HOLD;
        S.x = d.dx * 0.03;
        S.r = cl(-d.dx * 0.014 * cl(d.dy / TEAR, 0, 1), -2.4, 2.4);
      } else {
        var g = S.g;
        S.y = d.by + d.dy - g * d.held;
        S.x = d.bx + d.dx * (1 - g * 0.97);
        S.r = cl(d.dx * 0.035, -9, 9) * (1 - g) + S.r * g;
      }
    }
    function apply() {
      if (drag) follow();
      pp.style.transform =
        'translate(' +
        S.x.toFixed(2) +
        'px,calc(' +
        ((S.f - 1) * 100).toFixed(2) +
        '% + ' +
        S.y.toFixed(2) +
        'px)) rotate(' +
        S.r.toFixed(2) +
        'deg)';
      pp.style.opacity = S.o;
    }
    function stop(k) {
      A[k] = null;
    }
    function tw(k, to, d, e, cb) {
      var id = {},
        fr = S[k],
        t0 = performance.now();
      A[k] = id;
      if (rm || d <= 0) {
        S[k] = to;
        apply();
        if (cb) cb();
        return;
      }
      requestAnimationFrame(function s(n) {
        if (A[k] !== id) return;
        var t = cl((n - t0) / d, 0, 1);
        S[k] = fr + (to - fr) * e(t);
        apply();
        if (t < 1) requestAnimationFrame(s);
        else if (cb) cb();
      });
    }
    var FD = (function () {
      var at = [0],
        ti = [0],
        N = 21,
        w = [],
        sum = 0,
        t = 0,
        i;
      for (i = 0; i < N; i++) {
        w.push(1 + ((i * 7) % 5) * 0.13 + (i === 4 || i === 11 || i === 16 ? 0.9 : 0));
        sum += w[i];
      }
      for (i = 0; i < N; i++) {
        at.push((i + 1) / N, (i + 1) / N);
        ti.push((t + Math.min(0.62, w[i] * 0.6)) / sum, i === N - 1 ? 1 : (t + w[i]) / sum);
        t += w[i];
      }
      return { at: at, ti: ti };
    })();
    function feed(cb) {
      var t0 = performance.now(),
        id = {};
      A.f = id;
      requestAnimationFrame(function s(n) {
        if (A.f !== id) return;
        var t = cl((n - t0) / 2300, 0, 1),
          j = 1;
        while (j < FD.ti.length - 1 && FD.ti[j] < t) j++;
        var a = FD.ti[j - 1],
          b = FD.ti[j],
          u = b > a ? cl((t - a) / (b - a), 0, 1) : 1;
        S.f = FD.at[j - 1] + (FD.at[j] - FD.at[j - 1]) * u;
        apply();
        if (t < 1) requestAnimationFrame(s);
        else {
          S.f = 1;
          apply();
          cb();
        }
      });
    }
    var LB = {
        idle: 'Print summary',
        printing: 'Printing',
        printed: 'Tear off',
        torn: 'New receipt',
        leaving: 'New receipt',
      },
      SL = { idle: 'Ready', printing: 'Printing', printed: 'Pull to tear', torn: 'Thank you', leaving: 'Ready' };
    function go(p) {
      var old = LB[ph],
        out = p === 'printed' || p === 'torn';
      ph = p;
      R.className = 'rp ph-' + p + (out ? ' out' : '') + (p === 'torn' || p === 'leaving' ? ' cut' : '');
      if (LB[p] !== old) {
        bt.textContent = LB[p];
        btHover.textContent = LB[p];
        bt.classList.remove('sw');
        void bt.offsetWidth;
        bt.classList.add('sw');
      }
      st.textContent = SL[p];
      led.classList.toggle('on', p === 'printing');
      pr.classList.toggle('pr', p === 'printing' && !rm);
      var busy = p === 'printing' || p === 'leaving';
      btn.classList.toggle('busy', busy);
      btn.setAttribute('aria-disabled', busy);
      for (var i = 0; i < mb.length; i++) mb[i].disabled = p !== 'idle';
      pp.setAttribute('aria-hidden', !out);
    }
    function setTotal(v) {
      var fr = shown,
        t0 = performance.now(),
        id = {};
      A.amt = id;
      if (rm) {
        shown = v;
        amt.textContent = money(v);
        return;
      }
      requestAnimationFrame(function s(n) {
        if (A.amt !== id) return;
        var t = cl((n - t0) / 700, 0, 1);
        shown = fr + (v - fr) * eo(t);
        amt.textContent = money(shown);
        if (t < 1) requestAnimationFrame(s);
      });
    }
    function pick(i) {
      mi = i;
      for (var k = 0; k < mb.length; k++) mb[k].setAttribute('aria-checked', k === i);
      ml.textContent = M[i].n;
      build();
      setTotal(total());
    }
    for (var k = 0; k < mb.length; k++)
      (function (k) {
        mb[k].onclick = function () {
          if (ph === 'idle' && k !== mi) pick(k);
        };
      })(k);
    function print() {
      if (ph !== 'idle') return;
      if (rm) {
        S.f = 1;
        apply();
        return go('printed');
      }
      go('printing');
      feed(function () {
        go('printed');
      });
    }
    function settle() {
      var d = rm ? 0 : 550;
      tw('y', RY, d, eb);
      tw('x', 0, d, eb);
      tw('r', RR, d, eb);
    }
    function tear() {
      go('torn');
      try {
        if (navigator.vibrate) navigator.vibrate([8, 14, 12]);
      } catch {}
    }
    function next() {
      go('leaving');
      var d = rm ? 0 : 240;
      if (!rm) tw('y', RY + 90, d, ein);
      tw('o', 0, d, ein, function () {
        stop('x');
        stop('y');
        stop('r');
        S.f = 0;
        S.x = 0;
        S.y = 0;
        S.r = 0;
        S.o = 1;
        apply();
        go('idle');
      });
    }
    btn.onclick = function () {
      if (ph === 'idle') print();
      else if (ph === 'printed') {
        tear();
        settle();
      } else if (ph === 'torn') next();
    };
    on(pp, 'pointerdown', function (e) {
      if ((ph !== 'printed' && ph !== 'torn') || drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
      try {
        pp.setPointerCapture(e.pointerId);
      } catch {}
      stop('x');
      stop('y');
      stop('r');
      stop('g');
      S.g = 0;
      drag = {
        id: e.pointerId,
        sx: e.clientX,
        sy: e.clientY,
        bx: S.x,
        by: ph === 'torn' ? S.y : 0,
        dx: 0,
        dy: 0,
        free: ph === 'torn',
        held: 0,
      };
    });
    on(pp, 'pointermove', function (e) {
      var d = drag;
      if (!d || d.id !== e.pointerId) return;
      d.dx = e.clientX - d.sx;
      d.dy = e.clientY - d.sy;
      if (!d.free && d.dy > TEAR) {
        d.held = d.dy * (1 - HOLD);
        d.free = true;
        S.g = 1;
        tear();
        tw('g', 0, rm ? 0 : 320, eo);
      }
      apply();
    });
    function up(e) {
      var d = drag;
      if (!d || d.id !== e.pointerId) return;
      drag = null;
      stop('g');
      if (d.free) return settle();
      var s = rm ? 0 : 400;
      tw('y', 0, s, eb);
      tw('x', 0, s, eb);
      tw('r', 0, s, eb);
    }
    on(pp, 'pointerup', up);
    on(pp, 'pointercancel', up);
    pick(2);
    go('idle');
    apply();
    if (!('IntersectionObserver' in window)) {
      sec.classList.add('in');
      print();
      return;
    }
    var o1 = new IntersectionObserver(
      function (e) {
        if (e[0].isIntersecting) {
          sec.classList.add('in');
          o1.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    o1.observe(sec);
    var o2 = new IntersectionObserver(
      function (e) {
        if (e[0].isIntersecting) {
          o2.disconnect();
          setTimeout(print, 600);
        }
      },
      { threshold: 0.35 },
    );
    o2.observe(R);
  }

  function heroParallax() {
    var h = document.querySelector('.hero'),
      z = h && h.querySelectorAll('.hz');
    if (!z || !z.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var mx = 0,
      my = 0,
      sy = 0,
      q = 0;
    function up() {
      q = 0;
      var f = Math.max(0, 1 - sy / 600);
      z[0].style.transform = 'translate(' + mx * -14 + 'px,' + (my * -10 - sy * 0.25) + 'px)';
      z[1].style.transform = 'translate(' + mx * 14 + 'px,' + (my * -10 - sy * 0.25) + 'px)';
      z[0].style.opacity = z[1].style.opacity = f;
    }
    function rq() {
      if (!q) {
        q = 1;
        requestAnimationFrame(up);
      }
    }
    on(h, 'mousemove', function (e) {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      rq();
    });
    on(
      window,
      'scroll',
      function () {
        sy = scrollY;
        rq();
      },
      { passive: true },
    );
  }

  function scrollReveal() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var d = document,
      bar = d.createElement('div');
    bar.className = 'sp-bar';
    root.appendChild(bar);
    added.push(bar);
    function skip(e) {
      return e.closest('#story,#open,#sorts,.hero,.rv,.rp-fade,.fr2,footer');
    }
    var rv = [].slice
      .call(
        d.querySelectorAll(
          'main section .h2, main section .sub, main section .cta, main section .win, main section .pill',
        ),
      )
      .filter(function (e) {
        return !skip(e);
      });
    rv.forEach(function (e) {
      e.classList.add('sr');
      var s = e.previousElementSibling,
        k = 0;
      while (s && k < 3) {
        if (rv.indexOf(s) > -1) k++;
        s = s.previousElementSibling;
      }
      e.style.transitionDelay = k * 0.12 + 's';
    });
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (x) {
          if (x.isIntersecting) {
            x.target.classList.add('sr-in');
            io.unobserve(x.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    rv.forEach(function (e) {
      io.observe(e);
    });
    var px = [];
    [].forEach.call(d.querySelectorAll('main section .h2'), function (e) {
      if (!e.closest('#story,#open,#sorts,.hero')) px.push({ e: e, s: 0.08, c: 18 });
    });
    [].forEach.call(d.querySelectorAll('.spot'), function (e) {
      px.push({ e: e, s: 0.3, sp: 1 });
    });
    var orbs = [
      ['#features', '#30D158', '10%', '12%', 0.22],
      ['#features', '#0A84FF', '78%', '62%', -0.16],
      ['#receipt', '#FFD60A', '6%', '70%', 0.2],
      ['#receipt', '#30D158', '85%', '18%', -0.18],
      ['#details', '#AF52DE', '88%', '10%', 0.24],
      ['#details', '#FF9F0A', '4%', '80%', -0.14],
      ['#privacy', '#30D158', '50%', '40%', 0.12],
    ];
    orbs.forEach(function (o) {
      var s = d.querySelector(o[0]);
      if (!s) return;
      s.classList.add('px-host');
      var b = d.createElement('div');
      b.className = 'px-orb';
      b.style.cssText = 'left:' + o[2] + ';top:' + o[3] + ';background:' + o[1];
      s.insertBefore(b, s.firstChild);
      added.push(b);
      px.push({ e: b, s: o[4] });
    });
    var cw = d.getElementById('cw'),
      fs = d.getElementById('features'),
      q = 0;
    function f() {
      q = 0;
      var h = innerHeight,
        y = scrollY,
        m = d.documentElement.scrollHeight - h;
      bar.style.transform = 'scaleX(' + (m > 0 ? y / m : 0) + ')';
      for (var i = 0; i < px.length; i++) {
        var p = px[i],
          r = p.e.getBoundingClientRect();
        if (r.bottom < -200 || r.top > h + 200) continue;
        var c = r.top + r.height / 2 - h / 2;
        var v = -c * p.s;
        if (p.c) v = Math.max(-p.c, Math.min(p.c, v));
        v = v.toFixed(1);
        p.e.style.setProperty('--py', v + 'px');
      }
      if (cw && fs) {
        var r2 = fs.getBoundingClientRect(),
          t = Math.min(1, Math.max(0, (h - r2.top) / (h * 0.85))),
          e = 1 - Math.pow(1 - t, 3),
          mob = innerWidth <= 768,
          sc = mob ? 0.82 + 0.18 * e : 1.05 - 0.05 * e;
        cw.style.transform =
          'perspective(1000px) rotateX(' + (20 * (1 - e)).toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        cw.style.opacity = (0.35 + 0.65 * e).toFixed(3);
      }
    }
    function rq() {
      if (!q) {
        q = 1;
        requestAnimationFrame(f);
      }
    }
    on(window, 'scroll', rq, { passive: true });
    on(window, 'resize', rq);
    f();
  }

  function heroHeadline() {
    var h = document.querySelector('.hero h1.kt');
    if (!h) return;
    function line(ws) {
      var ls = [];
      ws.forEach(function (w) {
        var t = w.firstChild;
        if (!t || t.nodeType !== 3) return;
        var f = document.createDocumentFragment();
        t.textContent.split('').forEach(function (c) {
          var s = document.createElement('span');
          s.className = 'l';
          s.setAttribute('aria-hidden', 'true');
          s.textContent = c;
          f.appendChild(s);
          ls.push(s);
        });
        w.replaceChild(f, t);
      });
      var m = (ls.length - 1) / 2;
      ls.forEach(function (s, i) {
        var d = m ? Math.abs(i - m) / m : 0;
        s.style.setProperty('--ld', (1.4 + d * 0.7).toFixed(2) + 's');
      });
      var wm = (ws.length - 1) / 2;
      ws.forEach(function (w, i) {
        var d = wm ? Math.abs(i - wm) / wm : 0;
        var t = (0.15 + d * 0.3).toFixed(2) + 's';
        w.style.animationDelay = w.classList.contains('rp') ? t + ',1.4s' : t;
      });
    }
    var all = [].slice.call(h.querySelectorAll('.w'));
    line(
      all.filter(function (w) {
        return !w.closest('.g');
      }),
    );
    line(
      all.filter(function (w) {
        return !!w.closest('.g');
      }),
    );
  }

  sectionParallax();
  pauseHiddenHero();
  storyAndCarousel();
  laptopOpening();
  fitLaptopScreen();
  laptopCards();
  alertSorting();
  privacyDemo();
  detailCards();
  backToTop();
  mobileMenu();
  footerWordmark();
  receiptPrinter();
  heroParallax();
  scrollReveal();
  heroHeadline();

  return () => {
    controller.abort();
    observers.forEach((o) => o.disconnect());
    added.forEach((el) => el.remove());
    delete document.getElementById('privacy')?.dataset.go;
    document.documentElement.classList.remove('mo');
    document.documentElement.style.overflow = '';
  };
}
