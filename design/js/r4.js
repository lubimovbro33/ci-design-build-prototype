/* r4 · the client's call of 11.12.2026 (the home page): the blocks rebuilt in this round — Our Projects, the clients' films, the last
   block. None of them is driven by the scroll: each is a slider or a still screen, so nothing here can lag behind the wheel. */
(function(){
  'use strict';
  function qa(root, s){ return [].slice.call(root.querySelectorAll(s)); }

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
})();
