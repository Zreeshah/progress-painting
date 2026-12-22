/* Shared script: one file for all 5 pages. Elements that live on another page
   resolve to a no-op stand-in instead of null, so a missing element can't
   stop the rest of the script (header, reveals, counters) from running. */
var __el0 = new Proxy(function(){}, {
  get: function(t, k){
    if (k === Symbol.toPrimitive) { return function(){ return ""; }; }
    return __el0;
  },
  set: function(){ return true; },
  apply: function(){ return __el0; }
});

// Mobile menu
var burger=(document.getElementById('burger')||__el0),nav=(document.getElementById('mainNav')||__el0);
burger.addEventListener('click',function(){var open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open?'true':'false');burger.setAttribute('aria-label',open?'Close menu':'Open menu');});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
// Scroll reveals
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
// Count-up stats
var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;cio.unobserve(en.target);
  var el=en.target,target=parseFloat(el.dataset.count),dec=parseInt(el.dataset.decimals||'0',10),t0=null;
  function tick(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1),e=1-Math.pow(1-p,3);el.textContent=(target*e).toFixed(dec);if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});
// Marquee: duplicate track for seamless loop
var mt=(document.getElementById('marqueeTrack')||__el0);mt.innerHTML+=mt.innerHTML;
// Colour swatches
var wall=(document.getElementById('colourWall')||__el0),swName=(document.getElementById('swName')||__el0),swDesc=(document.getElementById('swDesc')||__el0);
(document.getElementById('swatches')||__el0).addEventListener('click',function(e){var b=e.target.closest('.sw');if(!b)return;
  document.querySelectorAll('.sw').forEach(function(s){s.setAttribute('aria-pressed','false');});
  b.setAttribute('aria-pressed','true');wall.style.backgroundColor=b.dataset.color;
  swName.textContent=b.dataset.name;swDesc.textContent=b.dataset.desc;});
// Spotlight cards follow the cursor
document.querySelectorAll('.spot-card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});});
// Demo form
(document.getElementById('quoteForm')||__el0).addEventListener('submit',function(e){e.preventDefault();(document.getElementById('formOk')||__el0).style.display='block';});
