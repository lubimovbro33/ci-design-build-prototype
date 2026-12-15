/* r4 · the client's call of 11.12.2026 (the home page): the blocks rebuilt in this round — Our Projects, the clients' films, the last
   block. None of them is driven by the scroll: each is a slider or a still screen, so nothing here can lag behind the wheel. */
(function(){
  'use strict';
  function qa(root, s){ return [].slice.call(root.querySelectorAll(s)); }

  /* ---------------------------------------------------------------- the header's page names (About Us, Portfolio, Solutions) stand on the page with no plate under them
     (the user, 15.12: «не в рамке, просто текстом»), so each one reads what lies under it, the way the rail's chapters do (js/chapters.js
     chapInk): over a light panel — the white card of The CI Difference, an open answer of the FAQ — a name takes ink (.lt, css/r4.css),
     over photographs and dark fields it stays light. Read while the page scrolls and twice a second besides (a panel can open in place). */
  (function(){
    var hdr = document.getElementById('hdr'); if (!hdr) return;
    var as = qa(hdr, '.nav a').slice(0, 3), chap = document.getElementById('chap'), cur = document.getElementById('cur'), last = 0, tail = 0;
    if (!as.length || !document.elementsFromPoint) return;
    function lum(c){ var m = c && c.match(/[\d.]+/g); if (!m || (m.length > 3 && +m[3] < .5)) return -1; return (.2126 * m[0] + .7152 * m[1] + .0722 * m[2]) / 255; }
    function under(x, y){
      var st = document.elementsFromPoint(x, y);
      for (var i = 0; i < st.length; i++){
        var e = st[i]; if (hdr.contains(e) || (chap && chap.contains(e)) || (cur && cur.contains(e))) continue;
        var cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < .5) continue;
        var t = e.tagName; if (t === 'IMG' || t === 'VIDEO' || t === 'CANVAS' || t === 'image') return 0;
        if (cs.backgroundImage.indexOf('url(') >= 0) return 0;
        var l = lum(cs.backgroundColor); if (l >= 0) return l;
      }
      return 0;
    }
    function read(){
      for (var i = 0; i < as.length; i++){
        var r = as[i].getBoundingClientRect(); if (!r.width) continue;
        var lt = under(r.left + Math.min(r.width / 2, 40), r.top + r.height / 2) > .6;
        if (lt !== as[i]._lt){ as[i]._lt = lt; as[i].classList.toggle('lt', lt); }
      }
    }
    function ask(){ var now = performance.now(); if (now - last > 90){ last = now; requestAnimationFrame(read); } clearTimeout(tail); tail = setTimeout(read, 260); }
    window.addEventListener('scroll', ask, {passive: true}); window.addEventListener('resize', ask);
    setInterval(function(){ if (!document.hidden) read(); }, 500);
    ask();
  })();

  /* ---------------------------------------------------------------- Philosophy: the small list «Architecture, materials, lighting…» begins under the word «lifestyle»
     of the large lines over it (the user, 15.12: «где начинается слово lifestyle, под этим текстом расположить мелко вот этот текст»).
     Where that word stands depends on how the large lines wrap, so it is measured: its left edge inside the paragraph → --lsx. */
  (function(){
    var w = document.querySelector('.ch-phil .ph-ls'), sm = document.querySelector('.ch-phil .ph-env-s'); if (!w || !sm) return;
    function set(){ var x = w.offsetLeft - w.parentNode.offsetLeft; if (w.offsetParent === w.parentNode) x = w.offsetLeft; sm.style.setProperty('--lsx', Math.max(0, x) + 'px'); }
    set(); window.addEventListener('resize', set); window.addEventListener('load', set);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(set);
  })();

  /* ---------------------------------------------------------------- Our Projects: arrows, the square index, swipe, keys; 7 s a slide */
  (function(){
    var sec = document.querySelector('.pj5'); if (!sec) return;
    var ims = qa(sec, '.pj5-im'), cs = qa(sec, '.pj5-c'), ths = qa(sec, '.pj5-th button'), N = ims.length, cur = 0, lock = 0;
    function show(s){
      cur = s;
      ims.forEach(function(e, k){ e.classList.toggle('on', k === s); });
      cs.forEach(function(e, k){ e.classList.toggle('on', k === s); e.tabIndex = k === s ? 0 : -1; });
      ths.forEach(function(e, k){ e.classList.toggle('on', k === s); e.classList.remove('run'); });
      void sec.offsetWidth; ths[s].classList.add('run');
    }
    function go(s){ s = (s + N) % N; var now = performance.now(); if (s === cur || now < lock) return; lock = now + 700; show(s); }
    ths.forEach(function(b, i){ b.addEventListener('click', function(){ go(i); }); });
    sec.querySelector('.pj5-ar.prev').addEventListener('click', function(){ go(cur - 1); });
    sec.querySelector('.pj5-ar.next').addEventListener('click', function(){ go(cur + 1); });
    sec.addEventListener('animationend', function(e){ if (e.animationName === 'pj5-prog') go(cur + 1); });
    qa(sec, '.pj5-bar').forEach(function(el){
      el.addEventListener('pointerenter', function(e){ if (e.pointerType !== 'touch') sec.classList.add('hold'); });
      el.addEventListener('pointerleave', function(){ sec.classList.remove('hold'); });
    });
    sec.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); });
    var sx = null, sy = 0, stage = sec.querySelector('.pj5-stage');
    stage.addEventListener('pointerdown', function(e){ if (e.pointerType === 'mouse' || e.target.closest('.pj5-bar')) return; sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', function(e){ if (sx === null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1)); });
    cs.forEach(function(e, k){ e.tabIndex = k === 0 ? 0 : -1; });
    sec.classList.add('paused');
    if ('IntersectionObserver' in window) new IntersectionObserver(function(en){ sec.classList.toggle('paused', !en[0].isIntersecting); }, {threshold: .5}).observe(sec);
    else sec.classList.remove('paused');
  })();

  /* ---------------------------------------------------------------- The clients' films: arrows, swipe, keys; no timer — the reader leads */
  (function(){
    var sec = document.querySelector('.rv7'); if (!sec) return;
    var fs = qa(sec, '.rv7-f'), qs = qa(sec, '.rv7-q'), n = sec.querySelector('#rv7N'), N = fs.length, cur = 0;
    function go(s){ s = (s + N) % N; if (s === cur) return; cur = s;
      fs.forEach(function(e, k){ e.classList.toggle('on', k === s); e.tabIndex = k === s ? 0 : -1; }); qs.forEach(function(e, k){ e.classList.toggle('on', k === s); });
      if (n) n.textContent = (s < 9 ? '0' : '') + (s + 1); }
    sec.querySelector('.rv7-ar.prev').addEventListener('click', function(){ go(cur - 1); });
    sec.querySelector('.rv7-ar.next').addEventListener('click', function(){ go(cur + 1); });
    sec.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); });
    var sx = null, sy = 0, box = sec.querySelector('.rv7-fs');
    box.addEventListener('pointerdown', function(e){ if (e.pointerType === 'mouse') return; sx = e.clientX; sy = e.clientY; });
    box.addEventListener('pointerup', function(e){ if (sx === null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1)); });
    fs.forEach(function(e, k){ e.tabIndex = k === 0 ? 0 : -1; });
  })();

  /* ---------------------------------------------------------------- the still blocks come in once, as they enter the screen */
  (function(){
    var secs = qa(document, '.cl6, .rv7, .ct2'); if (!secs.length) return;
    secs.forEach(function(sec){ qa(sec, '.cl6-title, .cl6-say, .cl6-p, .cl6-film, .cl6-l1, .cl6-l2, .rv7-title, .rv7-qs, .rv7-ctl, .rv7-fs, .ct2-h, .ct2-say, .ct2-p, .ct2-btn')
      .forEach(function(e, i){ e.classList.add('r4rv'); e.style.setProperty('--rd', (i * .08).toFixed(2) + 's'); }); });
    if (!('IntersectionObserver' in window)){ secs.forEach(function(s){ s.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }); }, {threshold: .22});
    secs.forEach(function(s){ io.observe(s); });
  })();

  /* ---------------------------------------------------------------- the logo: back to the first screen, without the film
     (the client's call 11.12). The page is long and pinned, so it does not ride back up: a short veil, the top, the veil off. */
  (function(){
    var wms = document.querySelectorAll('.hdr a.wm[href="#"], .ch-ftr a.ft-logo[href="#"]'); if (!wms.length) return;   /* the header's mark and the footer's */
    var busy = false;
    function home(e){
      e.preventDefault(); if (busy || window.scrollY < 4) return; busy = true;
      var v = document.createElement('div'); v.className = 'r4veil'; v.setAttribute('aria-hidden', 'true'); document.body.appendChild(v);
      v.getBoundingClientRect(); v.classList.add('on');
      setTimeout(function(){ window.scrollTo(0, 0);
        setTimeout(function(){ v.classList.remove('on'); setTimeout(function(){ if (v.parentNode) v.parentNode.removeChild(v); busy = false; }, 320); }, 120); }, 260);
    }
    Array.prototype.forEach.call(wms, function(a){ a.addEventListener('click', home); });
  })();

  /* ---------------------------------------------------------------- Process (14.12.2026 — the block is new, see index.html).
     One string and six pictures of one home. A picture hangs from the string by its corner (the white square is the node).
     · the heap: the string is a tangle, the pictures lie out of order, each at its own angle and size («The Project Is Complex»);
     · the first scroll inside the block pulls the string straight — by its own clock, 1.35 s, left to right — and the six stand
       in a row in their order («CI's Process Simplifies»); back at the very top it tangles again;
     · then the steps open one after another by themselves, 3.2 s each (a hover or a tap opens any, a swipe on a phone);
     · further down the pin the row evens out and the last words take the title's place.
     Only this clock and the pin's progress drive it; nothing is laid out by the scroll itself. Phones: the row is a strip, the open
     picture stands at the left edge and the next one looks in from the right. */
  (function(){
    var sec = document.getElementById('process'); if (!sec || !sec.classList.contains('pr7')) return;
    var pin = sec.querySelector('.pr7-pin'), stage = sec.querySelector('.pr7-stage'), svg = sec.querySelector('.pr7-svg'), kp = svg && svg.querySelector('.k'), ip = svg && svg.querySelector('.in');
    var t1 = sec.querySelector('.pr7-t1'), t2 = sec.querySelector('.pr7-t2'), end = sec.querySelector('.pr7-end'), cap = sec.querySelector('.pr7-cap'), sq = sec.querySelector('.pr7-sq'), S = qa(sec, '.pr7-s');
    if (!pin || !stage || !kp || !ip || !t1 || !t2 || !end || S.length !== 6) return;
    var sh = S.map(function(e){ return e.querySelector('.pr7-ph > i'); }), tx = S.map(function(e){ return e.querySelector('.pr7-tx'); }), ds = S.map(function(e){ return e.querySelector('.pr7-d'); });
    var mm = window.matchMedia, reduced = !!(mm && mm('(prefers-reduced-motion: reduce)').matches), fine = !!(mm && mm('(hover: hover) and (pointer: fine)').matches);
    function c01(v){ return v < 0 ? 0 : v > 1 ? 1 : v; }
    function sg(v, a, b){ return c01((v - a) / (b - a)); }
    function sm(v){ return v * v * (3 - 2 * v); }
    function io(v){ return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
    function lerp(a, b, k){ return a + (b - a) * k; }
    function f1(v){ return (Math.round(v * 10) / 10).toString(); }
    function set(e, k, v){ if (e && e['__' + k] !== v){ e['__' + k] = v; e.style[k] = v; } }
    /* the heap, in the frame's units (1920 × 1080; x is counted from the right edge, y from the middle): the node, the angle, the size */
    var HEAP = [[1052, 300, -9, .60], [1492, 214, 7, .70], [1222, 470, -5, .82], [1694, 440, 10, .62], [1016, 640, 6, .56], [1476, 648, -7, .72]];
    /* phones: the node within the field under the title (fractions of its width and height), the angle, the size */
    var HEAP_P = [[.07, .03, -8, .40], [.55, .00, 6, .47], [.30, .29, -5, .54], [.66, .37, 9, .42], [.05, .57, 5, .41], [.47, .62, -6, .47]];
    /* the string between two nodes bends twice (a third and two thirds of the way, off the chord by this share of its length) */
    var BEND = [[.26, -.10], [.30, .26], [-.26, .30], [.22, -.24], [-.32, .20]], LEAD = [[136, -40], [40, -70]], TAIL = [[170, 96], [292, -18]];
    var W = 1, H = 1, U = 1, POR = false, M = 48, XL = 0, XR = 0, GAP = 20, Y = 0, EW = 100, PW = 100, PH = 100, NT = 44, lastSz = '';
    var HP = [], vis = false, raf = 0, LT = 0, first = true;
    var UT = {v: 0, to: 0}, EK = {v: 0, to: 0}, act = 0, hov = -1, clock = 0, A = [0, 0, 0, 0, 0, 0], F = 0, SX = 0, T0 = performance.now();
    function size(){
      var rc = stage.getBoundingClientRect(); W = rc.width; H = rc.height; POR = W < H;
      U = POR ? W / 390 : Math.min(W / 1920, H / 1080);
      if (!POR){
        var oy = Math.max(0, H - 1080 * U) * .36; M = 48 * U; XL = M; XR = W - M; GAP = 20 * U; NT = 44 * U; Y = 340 * U + oy;
        EW = (XR - XL - 5 * GAP) / 6;
        PH = Math.max(150 * U, Math.min(460 * U, H - (Y + NT) - (22 + 34 + 14 + 4.3 * 23) * U - Math.max(58, 78 * U)));
        stage.style.setProperty('--oy', f1(oy) + 'px');
        t2.style.top = end.style.top = f1(150 * U + oy) + 'px';
        if (cap) cap.style.top = f1(Y - 32 * U) + 'px';
        HP = HEAP.map(function(h){ return [W - (1920 - h[0]) * U, H / 2 + (h[1] - 540) * U, h[2], h[3]]; });
      } else {
        M = 20; XL = M; XR = W - M; GAP = 12; NT = 26; t2.style.top = end.style.top = '';
        var tb = Math.max(t2.offsetTop + t2.offsetHeight, end.offsetTop + end.offsetHeight); Y = tb + 34;
        PW = Math.min(W - 2 * M - 58, 340); EW = PW;
        PH = Math.max(140, Math.min(400, H - (Y + NT) - (14 + 22 + 10 + 3.2 * 16.1) - 22));
        if (cap) cap.style.top = f1(Y - 22) + 'px';
        var fy0 = t1.offsetTop + t1.offsetHeight + 34, fh = H - 70 - fy0, fw = W - 2 * M;
        HP = HEAP_P.map(function(h){ return [M + h[0] * fw, fy0 + h[1] * fh, h[2], h[3] * Math.min(1, fh / 520)]; });
      }
      stage.style.setProperty('--ph', f1(PH) + 'px'); stage.style.setProperty('--ew', f1(EW) + 'px');
      svg.setAttribute('viewBox', '0 0 ' + f1(W) + ' ' + f1(H));
    }
    /* a smooth line through the points (Catmull-Rom as cubic Béziers); when they lie in a row it is a straight line */
    function spline(P){
      var d = 'M' + f1(P[0][0]) + ' ' + f1(P[0][1]);
      for (var i = 0; i < P.length - 1; i++){ var p0 = P[i ? i - 1 : 0], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2 < P.length ? i + 2 : i + 1];
        d += 'C' + f1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f1(p2[0]) + ' ' + f1(p2[1]); }
      return d;
    }
    function frame(dt){
      var sz = window.innerWidth + 'x' + window.innerHeight; if (sz !== lastSz){ lastSz = sz; size(); }
      var r = pin.getBoundingClientRect(), span = r.height - H, p = span > 8 ? c01(-r.top / span) : 1, i;
      /* the two switches of the pin, each with a little hysteresis; the clocks follow them */
      if (reduced || span <= 8){ UT.to = 1; EK.to = 0; }
      else { UT.to = p > .035 ? 1 : (p < .012 ? 0 : UT.to); EK.to = p > .72 ? 1 : (p < .64 ? 0 : EK.to); }
      if (first || reduced){ UT.v = UT.to; EK.v = EK.to; first = false; }
      if (UT.v !== UT.to) UT.v = UT.to > UT.v ? Math.min(1, UT.v + dt / 1.35) : Math.max(0, UT.v - dt / .7);
      if (EK.v !== EK.to) EK.v = EK.to > EK.v ? Math.min(1, EK.v + dt / .7) : Math.max(0, EK.v - dt / .5);
      var ord = UT.v >= 1, ek = sm(EK.v), eq = POR ? 0 : ek;
      if (!ord){ act = 0; clock = 0; }
      else if ((POR || !EK.to) && hov < 0 && !reduced){ clock += dt; if (clock > 3.2){ clock = 0; act = (act + 1) % 6; } }
      var ka = 1 - Math.exp(-dt / .17);
      for (i = 0; i < 6; i++){ var at = UT.v > .82 && (POR || !EK.to) && i === act ? 1 : 0;   /* the first step opens as the row lands, not after */ A[i] += (at - A[i]) * ka; if (Math.abs(at - A[i]) < .001) A[i] = at; }
      F += (act - F) * (1 - Math.exp(-dt / .2)); if (Math.abs(act - F) < .001) F = act;
      /* the row: where each node stands on the straight string, and how wide its picture is */
      var ox = [], ow = [], x, T = (performance.now() - T0) / 1000;
      if (!POR){ var sum = 0, tot = XR - XL - 5 * GAP; for (i = 0; i < 6; i++) sum += 1 + 1.16 * A[i];
        x = XL; for (i = 0; i < 6; i++){ ow[i] = tot * (1 + 1.16 * A[i]) / sum; ox[i] = x; x += ow[i] + GAP; } }
      else for (i = 0; i < 6; i++){ ow[i] = PW; ox[i] = M + (i - F) * (PW + GAP); }
      /* the frames: from the heap to the row, one after another from the left */
      var N = [], E = [];
      for (i = 0; i < 6; i++){
        var e = io(c01((UT.v - i * .05) / .75)), h = HP[i], k = 1 - e, sw = reduced ? 0 : k;
        var hx = h[0] + Math.sin(T * .43 + i * 1.7) * 7 * U * sw * (POR ? 1.6 : 1), hy = h[1] + Math.cos(T * .37 + i * 2.3) * 6 * U * sw * (POR ? 1.6 : 1);
        var nx = lerp(hx, ox[i], e), ny = lerp(hy, Y, e), rot = (h[2] + Math.sin(T * .5 + i * 1.3) * 1.5 * sw) * k, sc = lerp(h[3], 1, e);
        N[i] = [nx, ny]; E[i] = e;
        set(S[i], 'transform', 'translate3d(' + f1(nx) + 'px,' + f1(ny) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')');
        set(S[i], 'width', f1(lerp(EW, ow[i], e)) + 'px');
        set(S[i], 'zIndex', String(e < 1 ? [2, 4, 6, 3, 1, 5][i] : 2));
        var lit = Math.max(A[i], eq), br = lerp(.84, .46 + .54 * lit, e);
        set(sh[i], 'opacity', (1 - br).toFixed(3));
        set(tx[i], 'opacity', sm(sg(e, .8, 1)).toFixed(3));
        set(ds[i], 'opacity', (e >= 1 ? Math.max(A[i], eq) : 0).toFixed(3));
        var on = e >= 1 && (A[i] > .5 || eq > .5); if (S[i].__on !== on){ S[i].__on = on; S[i].classList.toggle('on', on); }
      }
      /* the string: through the nodes, bending between them while it is a tangle */
      var P = [], n0 = N[0], n5 = N[5], e0 = E[0], e5 = E[5], l;
      if (e0 < 1) for (l = 0; l < 2; l++) P.push([n0[0] + LEAD[l][0] * U * (POR ? .45 : 1) * (1 - e0), n0[1] + LEAD[l][1] * U * (POR ? .5 : 1) * (1 - e0)]);
      for (i = 0; i < 6; i++){ P.push(N[i]);
        if (i < 5){ var a = N[i], b = N[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], kb = 1 - (E[i] + E[i + 1]) / 2;
          P.push([a[0] + dx * .33 - dy * BEND[i][0] * kb, a[1] + dy * .33 + dx * BEND[i][0] * kb]);
          P.push([a[0] + dx * .66 - dy * BEND[i][1] * kb, a[1] + dy * .66 + dx * BEND[i][1] * kb]); } }
      var ex = POR ? W + 30 : XR;
      P.push([lerp(n5[0] + TAIL[0][0] * U * (POR ? .4 : 1), (n5[0] + ex) / 2, e5), lerp(n5[1] + TAIL[0][1] * U * (POR ? .5 : 1), Y, e5)]);
      P.push([lerp(n5[0] + TAIL[1][0] * U * (POR ? .4 : 1), ex, e5), lerp(n5[1] + TAIL[1][1] * U * (POR ? .5 : 1), Y, e5)]);
      var d = spline(P); if (kp.__d !== d){ kp.__d = d; kp.setAttribute('d', d); }
      /* the square walks the straight string to the open step (to the string's end with the last words); the string is white up to it */
      var og = sm(sg(UT.v, .93, 1)), sxT = POR ? XL : (EK.to ? XR : ox[act]);
      if (!ord) SX = XL; else { SX += (sxT - SX) * (1 - Math.exp(-dt / .22)); if (Math.abs(sxT - SX) < .3) SX = sxT; }
      set(kp, 'opacity', (POR ? 1 : 1 - .66 * og).toFixed(3));
      if (!POR){ var di = 'M' + f1(XL) + ' ' + f1(Y) + 'H' + f1(Math.max(XL + .1, SX)); if (ip.__d !== di){ ip.__d = di; ip.setAttribute('d', di); } }
      set(ip, 'opacity', POR ? '0' : og.toFixed(3));
      if (sq){ set(sq, 'opacity', POR ? '0' : og.toFixed(3)); set(sq, 'transform', 'translate3d(' + f1(SX) + 'px,' + f1(Y) + 'px,0)'); }
      /* the words: the heap's title leaves as the string tightens, the row's title comes, the last words take its place */
      var o1 = 1 - sm(sg(UT.v, .04, .42)), o2 = sm(sg(UT.v, .62, 1)) * (1 - sm(sg(EK.v, 0, .5))), o3 = ord ? sm(sg(EK.v, .5, 1)) : 0;
      set(t1, 'opacity', o1.toFixed(3)); set(t1, 'visibility', o1 > 0 ? 'visible' : 'hidden');
      set(t1, 'transform', POR ? 'translate3d(0,' + f1(-14 * (1 - o1)) + 'px,0)' : 'translate3d(0,' + f1(-22 * U * (1 - o1)) + 'px,0) translateY(-56%)');
      set(t2, 'opacity', o2.toFixed(3)); set(t2, 'visibility', o2 > 0 ? 'visible' : 'hidden'); set(t2, 'transform', 'translate3d(0,' + f1(14 * (1 - sm(sg(UT.v, .62, 1)))) + 'px,0)');
      set(end, 'opacity', o3.toFixed(3)); set(end, 'visibility', o3 > 0 ? 'visible' : 'hidden'); set(end, 'transform', 'translate3d(0,' + f1(12 * (1 - o3)) + 'px,0)');
      if (cap) set(cap, 'opacity', sm(sg(UT.v, .85, 1)).toFixed(3));
    }
    function loop(){ raf = 0; if (!vis) return; var n = performance.now(), dt = Math.min(.05, Math.max(0, (n - LT) / 1000)); LT = n; frame(dt); raf = requestAnimationFrame(loop); }
    function wake(){ if (vis && !raf){ LT = performance.now(); raf = requestAnimationFrame(loop); } }
    if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ var v = es[es.length - 1].isIntersecting; if (v && !vis) first = true; vis = v; wake(); }, {rootMargin: '25% 0px'}).observe(pin);
    else { vis = true; wake(); }
    function pick(i){ if (UT.v < 1) return; act = i; clock = 0; }
    S.forEach(function(e, i){
      e.addEventListener('click', function(){ pick(i); });
      if (fine){ e.addEventListener('mouseenter', function(){ hov = i; pick(i); }); e.addEventListener('mouseleave', function(){ if (hov === i) hov = -1; clock = 0; }); }
    });
    var tsx = 0, tsy = 0;
    stage.addEventListener('touchstart', function(ev){ var t = ev.touches[0]; tsx = t.clientX; tsy = t.clientY; }, {passive: true});
    stage.addEventListener('touchend', function(ev){ var t = ev.changedTouches[0], dx = t.clientX - tsx, dy = t.clientY - tsy;
      if (UT.v >= 1 && Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.3){ act = Math.max(0, Math.min(5, act + (dx < 0 ? 1 : -1))); clock = 0; } }, {passive: true});
    window.addEventListener('resize', function(){ lastSz = ''; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ lastSz = ''; });
    frame(0);
  })();
})();
