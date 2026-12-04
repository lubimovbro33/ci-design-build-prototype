/* Typograph for every page (the designer, 04.12.2026): a short word (as, how, to, the, you, your…) never ends a line in the middle of
   a text; it starts the next line instead. Two cases:
   1. a line the text set by hand (<br>) that ends with a short word: the break moves to before that word, so the word opens the next
      line; a line left holding nothing loses its break (the word joins the line before it);
   2. a line the browser wraps: a short word is tied to the next word with a no-break space.
   The last word of a text is never touched. Text nodes only, so the markup (styled halves, classes of the breaks) stays as it is.
   Left alone: the per-letter titles (.hero-title, .df2-title), SVG (its lines are set by the scripts that draw it), the chapter rail,
   buttons and form fields. This file runs before the other scripts: the ones that split a text into word spans keep a tied pair in
   one span. */
(function(){
  /* the short words: articles, prepositions, conjunctions, pronouns, and a few more («is», «not», «one», «CI»); not every
     short word: «way», «day», «art» or «own» may end a line */
  var W = 'a|an|the|as|at|by|for|from|in|into|of|off|on|onto|per|to|up|via|with|upon|and|but|or|nor|so|yet|if|than|i|me|my|we|us|our|you|your|he|him|his|she|her|it|its|they|them|their|how|who|why|is|be|are|not|no|one|ci', SHORT, TAIL, LAST;
  try {
    SHORT = new RegExp('(?<=^|[\\s(“‘"—–])(' + W + ')[ \\t\\n\\r\\f]+(?=\\S)', 'gi');
    TAIL = new RegExp('(?<=^|[\\s(“‘"—–])(' + W + ')[ \\t\\n\\r\\f]+$', 'i');
    LAST = new RegExp('(?:^|[\\s(“‘"—–])((?:' + W + '))[\\s]*$', 'i');
  } catch (e) { return; }                                                          /* a browser without lookbehind keeps plain spaces */
  /* .st-tk: «This is / turnkey» in its square — «IS TURNKEY» on one line does not fit the square, so it keeps its drawn break */
  var SKIP = 'script,style,svg,textarea,select,option,button,code,pre,.chap,.hero-title,.df2-title,.st-tk,.no-typo';
  var INLINE = /^(SPAN|A|EM|STRONG|B|I|SMALL|MARK|ABBR|Q|CITE|U)$/, WS = /^[\s]*$/;

  /* the last text node before node n on its line: back through the siblings and into inline elements, never past a break or a block */
  function lastIn(el){
    for (var c = el.lastChild; c; c = c.previousSibling){
      if (c.nodeType === 3){ if (!WS.test(c.nodeValue)) return c; continue; }
      if (c.nodeType !== 1 || c.nodeName === 'BR' || !INLINE.test(c.nodeName)) return null;
      var t = lastIn(c); if (t) return t; if (!WS.test(c.textContent)) return null;
    }
    return null;
  }
  function textBefore(n){
    for (var c = n.previousSibling; c; c = c.previousSibling){
      if (c.nodeType === 3){ if (!WS.test(c.nodeValue)) return c; continue; }
      if (c.nodeType !== 1 || c.nodeName === 'BR' || !INLINE.test(c.nodeName)) return null;
      var t = lastIn(c); if (t) return t; if (!WS.test(c.textContent)) return null;
    }
    return n.parentNode && INLINE.test(n.parentNode.nodeName) ? textBefore(n.parentNode) : null;
  }
  /* is there any text after n before the next break or the end of its block? */
  function textAfter(n){
    for (var c = n.nextSibling; c; c = c.nextSibling){
      if (c.nodeType === 3){ if (!WS.test(c.nodeValue)) return true; continue; }
      if (c.nodeType !== 1 || c.nodeName === 'BR') return false;
      if (!WS.test(c.textContent)) return true;
    }
    return n.parentNode && INLINE.test(n.parentNode.nodeName) ? textAfter(n.parentNode) : false;
  }
  function trimStartAfter(n){                                                      /* the space that followed the old break */
    for (var c = n.nextSibling; c; c = c.nextSibling){
      if (c.nodeType === 3){ c.nodeValue = c.nodeValue.replace(/^[ \t\n\r\f]+/, ''); if (c.nodeValue) return; continue; }
      return;
    }
  }

  /* 1. the hand-set breaks */
  var queue = [].slice.call(document.body.querySelectorAll('br')).filter(function(b){ return !b.closest(SKIP); }), guard = 0;
  while (queue.length && guard++ < 2000){
    var br = queue.shift(); if (!br.parentNode || !textAfter(br)) continue;
    var tn = textBefore(br); if (!tn) continue;
    var m = tn.nodeValue.match(LAST); if (!m) continue;
    var at = tn.nodeValue.length - m[0].length + m[0].indexOf(m[1]);              /* where the short word starts */
    var word = tn.splitText(at);                                                   /* tn: the line before it; word: the short word */
    tn.nodeValue = tn.nodeValue.replace(/[ \t\n\r\f]+$/, '');
    word.nodeValue = m[1] + ' ';                                              /* tied to the first word of the next line */
    trimStartAfter(br);
    var nb = br.cloneNode(false); word.parentNode.insertBefore(nb, word); br.parentNode.removeChild(br);
    if (!textBefore(nb)) { nb.parentNode.removeChild(nb); continue; }             /* that line held only the short word */
    queue.push(nb);                                                                /* the line before may now end with one too */
  }

  /* 2. the lines the browser wraps */
  var blocks = [];                                                                 /* the blocks that hold a tie, for fit() */
  function block(el){ while (el && el !== document.body && /^inline/.test(getComputedStyle(el).display)) el = el.parentElement; return el; }
  function note(el){ var b = block(el); if (b && blocks.indexOf(b) < 0) blocks.push(b); }
  var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: function(n){
    var p = n.parentElement; return p && !WS.test(n.nodeValue) && !p.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
  }}), list = [], n;
  while ((n = tw.nextNode())) list.push(n);
  list.forEach(function(n){
    var v = n.nodeValue.replace(SHORT, '$1 ').replace(/[ \t\n\r\f]+(—|–)/g, ' $1');
    /* «the <span>word</span>»: the short word closes this text node and its word opens the next inline element */
    if (TAIL.test(v)){ var s = n.nextSibling; if (s && s.nodeType === 1 && INLINE.test(s.tagName) && /^\S/.test(s.textContent)) v = v.replace(/[ \t\n\r\f]+$/, ' '); }
    if (v !== n.nodeValue){ n.nodeValue = v; note(n.parentElement); }
    else if (v.indexOf(' ') >= 0) note(n.parentElement);                      /* a tie the first pass made */
  });

  /* 3. texts the pages already carry as one span per word (<span class="w">, for their word-by-word entrance): a no-break space
     does not hold two such spans together, so a short word's span and the span after it go into one span that does not wrap */
  var ws = [].slice.call(document.body.querySelectorAll('span.w')), WORD = new RegExp('^[(“‘"]*(?:' + W + ')$', 'i');
  ws.forEach(function(w){
    if (w.closest(SKIP) || !WORD.test(w.textContent.trim())) return;
    var gap = w.nextSibling, nx = gap && gap.nodeType === 3 && WS.test(gap.nodeValue) ? gap.nextSibling : null;
    if (!nx || nx.nodeType !== 1 || !nx.classList.contains('w')) return;           /* the last word of its line or of its text */
    var g = w.parentNode.classList.contains('nw') && w === w.parentNode.lastChild ? w.parentNode : null;
    if (!g){ g = document.createElement('span'); g.className = 'nw'; g.style.whiteSpace = 'nowrap'; w.parentNode.insertBefore(g, w); g.appendChild(w); }
    g.appendChild(gap); g.appendChild(nx); note(g);
  });

  /* 4. a tie may not push a text past its column or past the screen (a large title in a narrow phone column, a sentence made only
     of short words): where a tied group runs past the edge, that group's ties are let go one at a time, as long as letting go
     makes the text narrower; the rest of the block keeps its ties. Checked again when a block changes width (a panel opening,
     the window turning) and when the window changes size. */
  var loose = [], widths = [], last = 0, doc = document.documentElement;
  function out(rs, L, R){ for (var i = 0; i < rs.length; i++) if (rs[i].width && (rs[i].right > R + 1 || rs[i].left < L - 1)) return true; return false; }
  function size(b){ return b.scrollWidth + doc.scrollWidth; }
  function fit(){
    for (var j = loose.length - 1; j >= 0; j--){ var r = loose[j]; if (r.g) r.g.style.whiteSpace = 'nowrap'; else if (r.n.isConnected) r.n.nodeValue = r.v; }   /* last first: the oldest value is the tied one */
    loose = [];
    var vw = doc.clientWidth;
    blocks.forEach(function(b, bi){
      if (!b.isConnected || !b.clientWidth) return;
      for (var k = 0; k < 60; k++){
        var rc = b.getBoundingClientRect(), L = rc.left, R = rc.right, wide = doc.scrollWidth > vw + 1;
        if (wide){ L = Math.max(L, 0); R = Math.min(R, vw); }                     /* the page runs past the screen: its edge counts */
        if (b.scrollWidth <= b.clientWidth + 1 && !(wide && (rc.right > vw + 1 || rc.left < -1))) break;
        var hit = null, gs = b.querySelectorAll('.nw'), i, x;
        for (i = 0; i < gs.length && !hit; i++) if (gs[i].style.whiteSpace !== 'normal' && out(gs[i].getClientRects(), L, R)) hit = {g: gs[i]};
        var t = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), rg = document.createRange();
        while (!hit && (x = t.nextNode())){
          if (x.nodeValue.indexOf('\u00a0') < 0) continue;
          rg.selectNodeContents(x); if (out(rg.getClientRects(), L, R)) hit = {n: x, v: x.nodeValue};
        }
        if (!hit) break;
        var before = size(b);
        if (hit.g) hit.g.style.whiteSpace = 'normal'; else hit.n.nodeValue = hit.v.replace('\u00a0', ' ');   /* the group's first tie */
        if (size(b) >= before){ if (hit.g) hit.g.style.whiteSpace = 'nowrap'; else hit.n.nodeValue = hit.v; break; }   /* no narrower: keep it */
        loose.push(hit);
      }
    });
    blocks.forEach(function(b, bi){ widths[bi] = b.clientWidth; }); last = Date.now();
  }
  var ft = 0; function later(){ clearTimeout(ft); ft = setTimeout(fit, 180); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later); else later();
  window.addEventListener('load', later); window.addEventListener('resize', later);
  if (window.ResizeObserver){
    var ro = new ResizeObserver(function(){
      if (Date.now() - last < 400) return;                                         /* fit's own changes */
      for (var i = 0; i < blocks.length; i++) if (Math.abs(blocks[i].clientWidth - (widths[i] || 0)) > 1){ later(); return; }
    });
    blocks.forEach(function(b){ ro.observe(b); });
  }
  window.ciTypo = {fit: fit, blocks: blocks, loose: function(){ return loose; }};   /* for checking the rule in a browser */
})();
