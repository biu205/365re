(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Hero: logo entrance + typewriter
(function () {
  var hero = document.querySelector('.hero');
  var lines = hero ? hero.querySelectorAll('.type') : [];
  if (!lines.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var actions = hero.querySelector('.actions');
  var caret = document.createElement('span');
  caret.className = 'caret';
  caret.setAttribute('aria-hidden', 'true');

  // Split each line into per-character spans; full text stays in the DOM for SEO / screen readers.
  var queue = [];
  lines.forEach(function (el, i) {
    el.setAttribute('aria-label', el.textContent.replace(/✦/g, '').trim());
    // Keep the class of inline wrappers (e.g. green ✦) on each character
    var parts = Array.from(el.childNodes).map(function (n) {
      return { text: n.textContent, cls: n.nodeType === 1 ? n.className : '' };
    });
    el.textContent = '';
    parts.forEach(function (part) {
      Array.from(part.text).forEach(function (c) {
        var s = document.createElement('span');
        s.className = 'ch' + (part.cls ? ' ' + part.cls : '');
        s.setAttribute('aria-hidden', 'true');
        s.textContent = c;
        el.appendChild(s);
        queue.push({ el: s, line: i, cjk: /[　-鿿＀-￯]/.test(c) });
      });
    });
  });
  document.documentElement.classList.add('anim');

  var i = 0;
  function tick() {
    if (i >= queue.length) {
      if (actions) actions.classList.add('on');
      return;
    }
    var item = queue[i];
    item.el.classList.add('on');
    item.el.after(caret);
    i++;
    var next = queue[i];
    var delay = item.cjk ? 130 : 65;
    if (next && next.line !== item.line) delay = 600;   // pause between the two lines
    if (/[，。.]/.test(item.el.textContent)) delay += 220; // breathe at punctuation
    setTimeout(tick, delay);
  }
  lines[0].appendChild(caret);
  setTimeout(tick, 1000); // start after the logo settles
})();

// Hero fills the first screen: viewport minus header and the green marquee
(function () {
  var hero = document.querySelector('.hero');
  var header = document.querySelector('.site-header');
  var marquee = document.querySelector('.marquee');
  if (!hero || !header || !marquee) return;
  function fit() {
    var root = document.documentElement.style;
    root.setProperty('--hdr', header.offsetHeight + 'px');
    root.setProperty('--mq', marquee.offsetHeight + 'px');
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
})();

/* gentle scroll reveal */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var els=[];
  document.querySelectorAll('.sec > *, .page-title').forEach(function(el){
    if(el.classList.contains('wrap')||el.classList.contains('grid')){
      Array.prototype.forEach.call(el.classList.contains('wrap')&&el.firstElementChild&&el.firstElementChild.classList.contains('grid')?el.firstElementChild.children:el.children,function(c,i){c.style.setProperty('--d',(i%5)*0.08+'s');els.push(c);});
    }else els.push(el);
  });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:0.08,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){el.classList.add('rv');io.observe(el);});
})();
