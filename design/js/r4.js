/* r4 · the client's call of 11.12.2026 (the home page): the blocks rebuilt in this round — Our Projects, the clients' films, the last
   block. The films and the last block are not driven by the scroll: each is a slider or a still screen. Our Projects (15.12) is a
   row that passes sideways while its block holds the screen: one transform a frame. */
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

  /* ---------------------------------------------------------------- Our Projects: five frames in one row, wider than the screen (the user, 15.12 21:54, with a
     frame of oblikworks.com: «Вот так расположим картинки… идея такая»). The block holds the screen and the row passes sideways with
     the scroll: .pj6-run is as high as the screen plus the row's overflow (÷ SPD) plus a short rest at the end, .pj6-pin is sticky in
     it, and the row's shift is the share of that way already scrolled. Only a transform is written, once a frame, while the block
     is near the screen. Phones, narrow windows, «reduce motion»: nothing is pinned — the row is a strip moved by hand (css/r4.css).
     A frame reached with the keyboard is brought on screen: the page is scrolled to where the row shows it.
     The blue line over the row begins under the word «Projects»: its left edge is measured → --w2x. */
  (function(){
    var sec = document.querySelector('.pj6'); if (!sec) return;
    var hd = sec.querySelector('.pj6-hd'), ttl = sec.querySelector('.pj6-ttl'), w2 = sec.querySelector('.pj6-w2'), run = sec.querySelector('.pj6-run'), pin = sec.querySelector('.pj6-pin'), line = sec.querySelector('.pj6-line');
    var mq = window.matchMedia ? window.matchMedia('(max-aspect-ratio: 1/1), (max-width:900px), (prefers-reduced-motion:reduce)') : null;
    var SPD = 1.4, flow = false, trv = 0, way = 0, last = -1, raf = 0, near = true;
    function measure(){
      if (w2 && ttl) hd.style.setProperty('--w2x', Math.max(0, w2.getBoundingClientRect().left - ttl.getBoundingClientRect().left).toFixed(1) + 'px');
      flow = !!(mq && mq.matches);
      if (flow){ run.style.height = ''; line.style.transform = ''; trv = way = 0; last = -1; return; }
      trv = Math.max(0, line.offsetWidth - pin.clientWidth); way = trv / SPD;
      run.style.height = 'calc(100vh + ' + Math.round(way + (trv > 0 ? window.innerHeight * .12 : 0)) + 'px)';
      last = -1; draw();
    }
    function draw(){
      raf = 0; if (flow || !near) return;
      var p = way > 0 ? Math.max(0, Math.min(1, -run.getBoundingClientRect().top / way)) : 0;
      if (p === last) return; last = p;
      line.style.transform = 'translate3d(' + (-p * trv).toFixed(1) + 'px,0,0)';
    }
    function ask(){ if (!raf) raf = requestAnimationFrame(draw); }
    window.addEventListener('scroll', ask, {passive: true});
    window.addEventListener('resize', measure); window.addEventListener('load', measure);
    if (mq){ if (mq.addEventListener) mq.addEventListener('change', measure); else if (mq.addListener) mq.addListener(measure); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    line.addEventListener('focusin', function(e){
      var it = e.target.closest ? e.target.closest('.pj6-i, .pj6-end') : null; if (!it || flow || trv <= 0) return;
      var x = it.offsetLeft, w = it.offsetWidth, vw = pin.clientWidth, sh = last < 0 ? 0 : last * trv, m = line.firstElementChild ? line.firstElementChild.offsetLeft : 0;
      if (x - sh >= m - 1 && x + w - sh <= vw - m + 1) return;   /* already whole on screen */
      var p = Math.max(0, Math.min(1, (x - m) / trv));
      window.scrollTo(0, run.getBoundingClientRect().top + window.scrollY + p * way);
    });
    /* the words and the row come in once */
    [ttl, sec.querySelector('.pj6-sub')].concat(qa(sec, '.pj6-lead p')).forEach(function(e, i){ if (e){ e.classList.add('r4rv'); e.style.setProperty('--rd', (i * .09).toFixed(2) + 's'); } });
    sec.classList.add('js');
    if ('IntersectionObserver' in window){
      var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }); }, {threshold: .12});
      io.observe(hd); io.observe(run);
      new IntersectionObserver(function(es){ near = es[es.length - 1].isIntersecting; if (near){ last = -1; ask(); } }, {rootMargin: '50% 0px'}).observe(run);
    } else { hd.classList.add('in'); run.classList.add('in'); }
    measure();
  })();

  /* ---------------------------------------------------------------- The clients' films: arrows, swipe, keys; no timer — the reader leads */
  (function(){
    var sec = document.querySelector('.rv7'); if (!sec) return;
    var fs = qa(sec, '.rv7-f'), qs = qa(sec, '.rv7-q'), n = sec.querySelector('#rv7N'), N = fs.length, cur = 0;
    var box = sec.querySelector('.rv7-fs'), title = sec.querySelector('.rv7-title'), xb = sec.querySelector('.rv8-x'), open = false, vid = null, y0 = 0;
    /* a film plays from its data-src, inside the frame; with none (the films are CI's to send) the still itself grows */
    function stop(){ if (vid){ try { vid.pause(); } catch (e){} if (vid.parentNode) vid.parentNode.removeChild(vid); vid = null; } }
    function play(){ stop(); var src = fs[cur].getAttribute('data-src'); if (!src) return;
      vid = document.createElement('video'); vid.className = 'rv8-v'; vid.src = src; vid.controls = true; vid.playsInline = true; vid.setAttribute('playsinline', '');
      box.insertBefore(vid, xb); var p = vid.play(); if (p && p.catch) p.catch(function(){}); }
    function setOpen(v){ if (open === v) return; open = v; sec.classList.toggle('open', v); if (xb) xb.tabIndex = v ? 0 : -1;
      if (v){ y0 = window.pageYOffset; if (title) sec.style.setProperty('--th', title.offsetHeight + 'px'); play(); } else stop(); }
    function go(s){ s = (s + N) % N; if (s === cur) return; cur = s;
      fs.forEach(function(e, k){ e.classList.toggle('on', k === s); e.tabIndex = k === s ? 0 : -1; }); qs.forEach(function(e, k){ e.classList.toggle('on', k === s); });
      if (n) n.textContent = (s < 9 ? '0' : '') + (s + 1);
      if (open) play(); }
    sec.querySelector('.rv7-ar.prev').addEventListener('click', function(){ go(cur - 1); });
    sec.querySelector('.rv7-ar.next').addEventListener('click', function(){ go(cur + 1); });
    fs.forEach(function(e){ e.addEventListener('click', function(){ setOpen(!open); }); });
    if (xb) xb.addEventListener('click', function(){ setOpen(false); });
    sec.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); else if (e.key === 'Escape') setOpen(false); });
    var sx = null, sy = 0;
    if (box){
      box.addEventListener('pointerdown', function(e){ if (e.pointerType === 'mouse') return; sx = e.clientX; sy = e.clientY; });
      box.addEventListener('pointerup', function(e){ if (sx === null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1)); });
    }
    fs.forEach(function(e, k){ e.tabIndex = k === 0 ? 0 : -1; });
    /* the page moves on: an open film grows small again; a film never opened grows smaller as the page carries it away
       (and comes to its size as the page brings it) */
    var near = false, raf = 0, lastSc = '';
    function tick(){ raf = 0; if (!near) return;
      var r = sec.getBoundingClientRect(), H = window.innerHeight || 1, p = -r.top / H;
      if (open && Math.abs(window.pageYOffset - y0) > Math.max(40, H * .06)) setOpen(false);
      var sc = p > 0 ? 1 - .5 * Math.min(1, p) : 1 - .22 * Math.min(1, -p), k = sc.toFixed(3);
      if (k !== lastSc){ lastSc = k; box.style.setProperty('--sc', k); }
      raf = requestAnimationFrame(tick); }
    if (box && 'IntersectionObserver' in window) new IntersectionObserver(function(es){ near = es[es.length - 1].isIntersecting; if (!near && open) setOpen(false); if (near && !raf) raf = requestAnimationFrame(tick); }, {rootMargin: '20% 0px'}).observe(sec);
  })();

  /* ---------------------------------------------------------------- the still blocks come in once, as they enter the screen */
  (function(){
    var secs = qa(document, '.cl6, .rv7, .ct2'); if (!secs.length) return;
    secs.forEach(function(sec){ qa(sec, '.cl6-title, .cl6-say, .cl6-p, .cl6-film, .cl6-l1, .cl6-l2, .rv7-title, .rv8-mid, .rv7-qs, .rv7-n, .ct2-h, .ct2-say, .ct2-btn, .ct3-ft')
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

  /* ---------------------------------------------------------------- Process (15.12.2026 22:24, the user — see index.html): the first idea is back.
     · «The Project Is Complex»: one knotted line under the words (a 3D knot drawn as one white line, turning);
     · the first scroll inside the block pulls it straight — by its own clock, 1.25 s (the client, 11.12: «мы скроллим, и оно сразу
       развязывается») — into the line across the middle of the screen; back at the very top it knots again;
     · then the pin's scroll carries the strip from right to left: the title, the six steps (a black and white picture hanging from
       its node, over the line and under it in turn, its words beside it), the last words over the line's free end. A white square
       marks the place: at every rest it stands on a node. A step is shown only whole: it comes when all of it is on the screen and
       goes when its node leaves by the left edge, so nothing ever rests cut by the screen's edge; its node stays on the line.
     The pin's length is set here from the strip's length. The strip's resting places are written on the pin (data-stops, shares of
     the pin's scroll) for the page's stops. Phones: the same line, one step a screen. No motion asked: the row lies whole and is
     moved by hand. */
  (function(){
    var sec = document.getElementById('process'); if (!sec || !sec.classList.contains('pr8')) return;
    var pin = sec.querySelector('.pr8-pin'), stage = sec.querySelector('.pr8-stage'), cv = sec.querySelector('.pr8-cv'), strip = sec.querySelector('.pr8-strip'), ax = sec.querySelector('.pr8-ax');
    var t1 = sec.querySelector('.pr8-t1'), t2 = sec.querySelector('.pr8-t2'), end = sec.querySelector('.pr8-end'), sq = sec.querySelector('.pr8-sq'), S = qa(sec, '.pr8-s');
    var cx = cv && cv.getContext && cv.getContext('2d');
    if (!pin || !stage || !cx || !strip || !ax || !t1 || !t2 || !end || !sq || S.length !== 6) return;
    var bx = S.map(function(e){ return e.querySelector('.pr8-bx'); }), ph = S.map(function(e){ return e.querySelector('.pr8-ph'); }), imgs = qa(sec, '.pr8-ph img');
    var mm = window.matchMedia, reduced = !!(mm && mm('(prefers-reduced-motion: reduce)').matches);
    function c01(v){ return v < 0 ? 0 : v > 1 ? 1 : v; }
    function sg(v, a, b){ return c01((v - a) / (b - a)); }
    function sm(v){ return v * v * (3 - 2 * v); }
    function f1(v){ return (Math.round(v * 10) / 10).toString(); }
    function set(e, k, v){ if (e['__' + k] !== v){ e['__' + k] = v; e.style[k] = v; } }
    function cls(e, on){ if (e.__in !== on){ e.__in = on; e.classList.toggle('in', on); } }
    /* the knot: a (2,5) torus knot, a little irregular, seen in perspective; where it passes in front of itself the strand behind breaks */
    var N = 320, KN = [], i; for (i = 0; i < N; i++){ var t = i / N * Math.PI * 2, kr = 2 + .9 * Math.cos(5 * t); KN.push([kr * Math.cos(2 * t), kr * Math.sin(2 * t), -.9 * Math.sin(5 * t)]); }
    KN.push(KN[0]);
    var SPD = 1.7, SPD2 = 3.2;                                           /* the strip's pixels for one pixel of the page's scroll; and on the last way, where only the line's end is left to pass */
    var W = 1, H = 1, U = 1, POR = false, DPR = 1, X0 = 0, Y = 0, KR = 1, KX = 0, KY = 0, LEN = 1, ENDX = 0, ENDL = 0, HD = 0, TR = 0, O1 = 0, ND = [], SW = [], OFFS = [0], SQX = [0], lastSz = '';
    var UT = {v: 0, to: 0}, PS = -1, vis = false, raf = 0, LT = 0, first = true, T0 = performance.now(), blank = true;
    function size(){
      var rc = stage.getBoundingClientRect(), sw = SW, k, j, o; W = rc.width; H = rc.height; POR = W <= H;
      DPR = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); blank = true;
      strip.style.width = '';
      if (!POR){
        U = Math.min(W / 1920, H / 1080); X0 = 48 * U;
        var TL = 140 * U, BL = H - Math.max(58, 78 * U) - 16 * U; Y = Math.round((TL + BL) / 2);
        KR = Math.min(W * .16, H * .21) / 2.9; KX = W * .5; KY = H * .63;
        stage.style.setProperty('--y', Y + 'px');
        for (k = 0; k < 6; k++) sw[k] = bx[k].offsetWidth;
        /* a step leaves the line a little before the one on the other side has ended; two on the same side keep a gap */
        ND[0] = reduced ? X0 + t2.offsetWidth + 120 * U : W * 1.08;
        for (k = 1; k < 6; k++) ND[k] = Math.max(ND[k - 1] + sw[k - 1] * .58, k > 1 ? ND[k - 2] + sw[k - 2] + 90 * U : 0);
        /* the line ends at the sixth step's far edge. The last words are not on it: the strip goes on until the line has left
           the screen, and they stand alone in the middle (no motion asked: they follow the line's end in the row) */
        ENDL = ND[5] + sw[5]; ENDX = ENDL + 140 * U;
        LEN = reduced ? ENDX + end.offsetWidth + X0 : ENDL + 60 * U + W;
        /* the rests: the title; then, each time, the first step not yet seen whole stands near the left edge; the last words, alone */
        OFFS = [0]; SQX = [X0]; k = 0;
        while (k < 6){ o = ND[k] - W * .08; OFFS.push(o); SQX.push(W * .08);
          j = k; while (j < 6 && ND[j] + sw[j] <= o + W - 30 * U) j++; k = j > k ? j : k + 1; }
        OFFS.push(LEN - W); SQX.push(W / 2);
      } else {
        U = 1; X0 = 20; Y = Math.round(H * .54); KR = Math.min(W * .3, H * .21) / 2.9; KX = W * .5; KY = H * .56;
        stage.style.setProperty('--y', Y + 'px');
        var pw = ph[0].offsetWidth || W * .68, step = pw + 26;
        for (k = 0; k < 6; k++){ ND[k] = (reduced ? X0 + W : W + X0) + k * step; sw[k] = pw; }
        ENDL = ND[5] + pw; ENDX = ENDL + 40; LEN = reduced ? ENDX + end.offsetWidth + X0 : ENDL + 30 + W;
        OFFS = [0]; SQX = [X0]; for (k = 0; k < 6; k++){ OFFS.push(ND[k] - X0); SQX.push(X0); } OFFS.push(LEN - W); SQX.push(X0);
      }
      for (k = 0; k < 6; k++) S[k].style.left = f1(ND[k]) + 'px';
      ax.style.left = f1(X0) + 'px'; ax.style.width = f1(ENDL - X0) + 'px'; end.style.left = reduced ? f1(ENDX) + 'px' : '';
      if (reduced){ strip.style.width = f1(LEN) + 'px'; cls(t2, true); cls(end, true); S.forEach(function(e){ cls(e, true); }); pin.removeAttribute('data-stops'); return; }
      /* the pin: a little room for the knot, the strip's way, a short hold on the last words */
      HD = H * .35; O1 = OFFS[OFFS.length - 2]; TR = O1 / SPD + (LEN - W - O1) / SPD2; var span = HD + TR + H * .1;
      pin.style.height = Math.round(H + span) + 'px';
      pin.setAttribute('data-stops', [0].concat(OFFS.map(function(v){ return HD + (v <= O1 ? v / SPD : TR); })).map(function(v){ return (v / span).toFixed(4); }).join(' '));
    }
    function sqx(off){
      /* the last way: the square runs ahead to the line's end, stops there and leaves the screen with it */
      var n = OFFS.length - 1, o0 = OFFS[n - 1];
      if (n > 1 && off > o0){ var s0 = o0 + SQX[n - 1]; return s0 + (ENDL - s0) * sm(c01((off - o0) / ((OFFS[n] - o0) * .4))) - off; }
      for (var k = 1; k < OFFS.length; k++) if (off <= OFFS[k]){ var d = OFFS[k] - OFFS[k - 1], f = d > 0 ? sm(c01((off - OFFS[k - 1]) / d)) : 1; return SQX[k - 1] + (SQX[k] - SQX[k - 1]) * f; }
      return SQX[SQX.length - 1];
    }
    function draw(T){
      var e = sm(sg(UT.v, .04, .86)), e2 = e * e * (3 - 2 * e), op = 1 - sg(UT.v, .9, 1), X1 = W + 20, k, j;
      cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.clearRect(0, 0, W, H); if (op <= 0) return; cx.globalAlpha = op;
      var ay = T * .38 + UT.v * 2.6, axr = 1.0 + .25 * Math.sin(T * .21 + UT.v), ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(axr), sb = Math.sin(axr), F = 7.5, P = [];
      for (k = 0; k <= N; k++){ var q = KN[k], x = q[0] * ca + q[2] * sa, z = -q[0] * sa + q[2] * ca, y = q[1] * cb - z * sb; z = q[1] * sb + z * cb;
        var f = F / (F - z), u = k / N, kx = KX + x * KR * f, ky = KY - y * KR * f, fx = X0 + u * (X1 - X0);
        P.push([kx + (fx - kx) * e2, ky + (Y - ky) * e2, z * (1 - e2)]); }
      /* one weight, 1.5 px, white, butt ends. Far strands first; each run clears a gap under itself, so a strand in front breaks the one behind */
      var CH = 4, runs = [];
      for (k = 0; k < N; k += CH) runs.push([k, (P[k][2] + P[Math.min(N, k + CH)][2]) / 2]);
      if (e2 < 1) runs.sort(function(a, b){ return a[1] - b[1]; });
      cx.lineCap = 'butt'; cx.lineJoin = 'round';
      for (j = 0; j < runs.length; j++){ var j0 = runs[j][0], j1 = Math.min(N, j0 + CH), jb = Math.max(0, j0 - 1);
        if (e2 < .98){ cx.strokeStyle = '#0B0B0C'; cx.lineWidth = 1.5 + 9 * (1 - e2); cx.beginPath(); cx.moveTo(P[j0][0], P[j0][1]); for (k = j0 + 1; k <= j1; k++) cx.lineTo(P[k][0], P[k][1]); cx.stroke(); }
        cx.strokeStyle = '#FFFFFF'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(P[jb][0], P[jb][1]); for (k = jb + 1; k <= j1; k++) cx.lineTo(P[k][0], P[k][1]); cx.stroke(); }
      cx.globalAlpha = 1; blank = false;
    }
    function frame(dt){
      var sz = window.innerWidth + 'x' + window.innerHeight; if (sz !== lastSz){ lastSz = sz; size(); }
      if (reduced) return;
      var r = pin.getBoundingClientRect(), sc = -r.top, k;
      /* the knot's switch, with a little hysteresis; its clock follows */
      UT.to = sc > H * .05 ? 1 : (sc < H * .015 ? 0 : UT.to);
      if (first){ UT.v = UT.to; first = false; }
      if (UT.v !== UT.to) UT.v = UT.to > UT.v ? Math.min(1, UT.v + dt / 1.25) : Math.max(0, UT.v - dt / .6);
      if (UT.v < 1) draw((performance.now() - T0) / 1000);
      else if (!blank){ cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); blank = true; }
      var o1 = 1 - sm(sg(UT.v, .08, .5)), ga = sm(sg(UT.v, .88, 1)), on = ga > .5;
      set(t1, 'opacity', o1.toFixed(3)); set(t1, 'visibility', o1 > 0 ? 'visible' : 'hidden'); set(t1, 'transform', 'scale(' + (1 - .06 * (1 - o1)).toFixed(4) + ')');
      set(strip, 'opacity', ga.toFixed(3)); set(strip, 'visibility', ga > 0 ? 'visible' : 'hidden');
      /* the strip follows the scroll with a tenth of a second of inertia, so it glides and does not step with the wheel */
      var sp = Math.max(0, sc - HD), s1 = O1 / SPD, s = Math.min(LEN - W, sp <= s1 ? sp * SPD : O1 + (sp - s1) * SPD2);
      if (PS < 0 || Math.abs(s - PS) > .25 * (LEN - W)) PS = s; else if (PS !== s){ PS += (s - PS) * (1 - Math.exp(-dt / .1)); if (Math.abs(s - PS) < .05) PS = s; }
      var off = PS;
      set(strip, 'transform', 'translate3d(' + f1(-off) + 'px,0,0)');
      set(sq, 'opacity', ga.toFixed(3)); set(sq, 'transform', 'translate3d(' + f1(sqx(off)) + 'px,' + Y + 'px,0)');
      cls(t2, on);
      var tol = POR ? 10 : 16 * U;
      for (k = 0; k < 6; k++){ var x = ND[k] - off, was = S[k].__in; cls(S[k], on && (was ? x > -3 * tol && x + SW[k] < W + 3 * tol : x > -tol && x + SW[k] < W - tol)); }
      var xe = ENDL - off; cls(end, on && xe < W * (end.__in ? .3 : .17));
    }
    function loop(){ raf = 0; if (!vis) return; var n = performance.now(), dt = Math.min(.05, Math.max(0, (n - LT) / 1000)); LT = n; frame(dt); raf = requestAnimationFrame(loop); }
    function wake(){ if (vis && !raf){ LT = performance.now(); raf = requestAnimationFrame(loop); } }
    function near(v){ if (v && !vis){ first = true; imgs.forEach(function(m){ if (m.loading === 'lazy') m.loading = 'eager'; }); } vis = v; wake(); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ near(es[es.length - 1].isIntersecting); }, {rootMargin: '50% 0px'}).observe(pin);
    else near(true);
    window.addEventListener('resize', function(){ lastSz = ''; if (!vis) frame(0); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ lastSz = ''; if (!vis) frame(0); });
    frame(0);
  })();

  /* ---------------------------------------------------------------- the hooks (the user, 15.12 22:26: «Нужно автоматизировать скролл в целом во всех блоках, и
     обязательно во всех блоках нужно предусмотреть крючки, то есть остановки блока текста, фиксацию»).
     The page has rests: the places where a block's words stand still and whole. One push of the wheel (or a key) carries the page
     from the rest it is at to the next one, at its own pace, and it stops there; the scenes between two rests play by themselves.
     A rest is written in the markup: data-stops on a pinned block — fractions of its pinned way, «f@s» for a way that takes s
     seconds (a scene that must be read) — and data-stop on a block that is one still screen (its top; data-stop="end": its foot
     too). Blocks that set their own length write their own (Process here; About in js/chapters.js). A second push on the way
     hurries the page to the rest and on to the next. A finger is never held: when it lets go and the page has stopped, the page
     glides to the rest ahead if it is near. The rail, the scrollbar and links move the page as before. No motion asked: nothing. */
  (function(){
    var mm = window.matchMedia, reduced = !!(mm && mm('(prefers-reduced-motion: reduce)').matches);
    if (reduced || /[?&]nohooks\b/.test(location.search)) return;
    var coarse = !!(mm && mm('(pointer: coarse)').matches), root = document.documentElement, doc = document;
    var tw = null, raf = 0, expect = -1, endAt = 0, lastT = 0, lastDir = 0, lastMag = 0, gest0 = 0, ready = false;
    function vhNow(){ return window.innerHeight || 1; }
    function stops(){
      var vh = vhNow(), max = Math.max(0, root.scrollHeight - vh), sy = window.pageYOffset, out = [{y: 0, d: 0}];
      qa(doc, '[data-stops]').forEach(function(pin){
        var top = pin.getBoundingClientRect().top + sy, span = Math.max(0, pin.offsetHeight - vh);
        (pin.getAttribute('data-stops') || '').split(/\s+/).forEach(function(tok){ if (!tok) return; var m = tok.split('@'), f = parseFloat(m[0]); if (isNaN(f)) return; out.push({y: top + f * span, d: m[1] ? +m[1] || 0 : 0}); }); });
      qa(doc, '[data-stop]').forEach(function(sec){
        var top = sec.getBoundingClientRect().top + sy, h = sec.offsetHeight, k, n; out.push({y: top, d: 0});
        /* a still block taller than the screen (the questions, with answers open): its foot too, and steps of four fifths of a screen between */
        if (sec.getAttribute('data-stop') === 'end' && h > vh * 1.12){ n = Math.ceil((h - vh) / (vh * .8)); for (k = 1; k <= n; k++) out.push({y: top + (h - vh) * k / n, d: 0}); } });
      out.push({y: max, d: 0});
      out.forEach(function(o){ o.y = Math.round(Math.max(0, Math.min(max, o.y))); });
      out.sort(function(a, b){ return a.y - b.y; });
      var res = []; out.forEach(function(o){ var l = res[res.length - 1]; if (l && o.y - l.y < Math.max(24, vh * .04)){ if (o.d && !l.d) l.d = o.d; return; } res.push(o); });
      return res;
    }
    function isReady(){ return ready || (ready = !!doc.querySelector('.pre.out') || !doc.querySelector('.pre')); }
    function held(){ return root.classList.contains('mn-open') || root.classList.contains('fm-open'); }
    function ease(t){ return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    function soft(t){ var a = .16; return t < a ? t * t / (2 * a * (1 - a)) : t > 1 - a ? 1 - (1 - t) * (1 - t) / (2 * a * (1 - a)) : (t - a / 2) / (1 - a); }   /* an even pace with soft ends: a scene that is read */
    function stopTw(){ tw = null; if (raf){ cancelAnimationFrame(raf); raf = 0; } expect = -1; }
    function frame(now){
      raf = 0; if (!tw) return;
      var t = Math.min(1, (now - tw.t0) / tw.dur), y = tw.y0 + (tw.y1 - tw.y0) * (tw.soft ? soft(t) : ease(t));
      if (t >= 1) y = tw.y1;
      window.scrollTo(0, y); expect = window.pageYOffset;
      if (t >= 1){ var q = tw.queue, dir = tw.dir; tw = null; endAt = now; expect = -1; if (q) go(dir); return; }
      raf = requestAnimationFrame(frame);
    }
    function go(dir, from){
      var S = stops(), y = window.pageYOffset, vh = vhNow(), eps = 8, i, tg = null, pv = null;
      if (dir > 0){ for (i = 0; i < S.length; i++) if (S[i].y > y + eps){ tg = S[i]; pv = S[i - 1] || null; break; } }
      else { for (i = S.length - 1; i >= 0; i--) if (S[i].y < y - eps){ tg = S[i]; break; } }
      if (!tg) return false;
      var dist = Math.abs(tg.y - y), dur = Math.max(.85, Math.min(2.7, .62 + .5 * dist / vh)), sf = false;
      /* a way with its own time (forward only): the part of it still ahead takes its share */
      if (dir > 0 && tg.d && pv){ var full = Math.max(1, tg.y - pv.y); dur = Math.max(1.1, tg.d * Math.min(1, dist / full)); sf = true; }
      tw = {y0: y, y1: tg.y, t0: performance.now(), dur: dur * 1000, dir: dir, soft: sf, queue: 0};
      if (!raf) raf = requestAnimationFrame(frame);
      return true;
    }
    function hurry(){ if (!tw) return; var now = performance.now(), t = Math.min(1, (now - tw.t0) / tw.dur), yNow = window.pageYOffset, left = tw.dur * (1 - t);
      tw.y0 = yNow; tw.t0 = now; tw.dur = Math.max(260, Math.min(left * .4, 700)); tw.soft = false; tw.queue = 1; }
    /* the wheel: called by js/site.js with the push's size; true = taken */
    function wheel(d){
      if (!isReady() || held()) return false;
      var now = performance.now(), dir = d > 0 ? 1 : -1, mag = Math.abs(d), gap = now - lastT;
      var fresh = gap > 170 || dir !== lastDir || (now - gest0 > 480 && mag > lastMag * 1.7 + 14);
      /* a wheel that keeps turning notch after notch is a new push once the page has rested a moment */
      if (!fresh && !tw && mag >= 40 && now - endAt > 320) fresh = true;
      lastT = now; lastDir = dir; lastMag = mag; if (fresh) gest0 = now;
      if (!fresh) return true;                                           /* the rest of a push already answered (a trackpad's glide) */
      if (mag < 2) return true;
      if (tw){ if (dir !== tw.dir){ stopTw(); go(dir); } else hurry(); return true; }
      if (!go(dir)) return true;
      return true;
    }
    window.__hooks = { wheel: wheel, stops: stops, go: go, busy: function(){ return !!tw; } };
    /* something else moved the page (the rail, a link, the scrollbar): the way is dropped */
    window.addEventListener('scroll', function(){ if (tw && expect >= 0 && Math.abs(window.pageYOffset - expect) > 4) stopTw(); }, {passive: true});
    window.addEventListener('keydown', function(e){
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !isReady() || held()) return;
      var t = e.target, tn = t && t.tagName; if (tn === 'INPUT' || tn === 'TEXTAREA' || tn === 'SELECT' || (t && t.isContentEditable)) return;
      var k = e.key, dir = k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey) ? 1 : k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey) ? -1 : 0;
      if (!dir || (k === ' ' && (tn === 'BUTTON' || tn === 'A' || tn === 'VIDEO'))) return;
      e.preventDefault(); if (tw){ if (dir !== tw.dir){ stopTw(); go(dir); } else hurry(); } else go(dir);
    });
    /* a finger: the page is the finger's while it is down and while it still glides; once it has stopped, the rest ahead takes
       it if it is within nine tenths of a screen (a step back to the rest just left, if it was hardly left) */
    if (coarse){
      var down = false, idle = 0, yPrev = window.pageYOffset, tdir = 0;
      var settle = function(){
        if (down || tw || !isReady() || held()) return; if (window.visualViewport && Math.abs(window.visualViewport.scale - 1) > .02) return;
        var S = stops(), y = window.pageYOffset, vh = vhNow(), a = null, b = null, i;
        for (i = 0; i < S.length; i++){ if (S[i].y <= y + 2) a = S[i]; else { b = S[i]; break; } }
        if (!a || !b || y - a.y < 6 || b.y - y < 6) return;
        var gap = b.y - a.y, f = (y - a.y) / gap, to = null;
        if (tdir >= 0){ if (f < .1 && y - a.y < vh * .25) to = a; else if (b.y - y <= vh * .9) to = b; }
        else { if (f > .9 && b.y - y < vh * .25) to = b; else if (y - a.y <= vh * .9) to = a; }
        if (!to) return;
        var dist = Math.abs(to.y - y); tw = {y0: y, y1: to.y, t0: performance.now(), dur: Math.max(420, Math.min(1500, 380 + 900 * dist / vh)), dir: to.y > y ? 1 : -1, soft: false, queue: 0};
        if (!raf) raf = requestAnimationFrame(frame);
      };
      var later = function(){ clearTimeout(idle); idle = setTimeout(settle, 170); };
      window.addEventListener('touchstart', function(){ down = true; clearTimeout(idle); if (tw) stopTw(); }, {passive: true});
      window.addEventListener('touchend', function(){ down = false; later(); }, {passive: true});
      window.addEventListener('touchcancel', function(){ down = false; later(); }, {passive: true});
      window.addEventListener('scroll', function(){ var y = window.pageYOffset; if (tw) { yPrev = y; return; } if (y !== yPrev){ tdir = y > yPrev ? 1 : -1; yPrev = y; } if (!down) later(); }, {passive: true});
    }
  })();
})();
