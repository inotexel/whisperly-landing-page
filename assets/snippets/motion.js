// Motion helper. Smooth things (CTA, panels) use the spring/ease tokens; stepped motion is NOT used by the app, so none here.
// Reveal-on-scroll: fade + 8px rise + 4px blur clear over 260ms, the app's fade-in-up (tailwind.config.js:93,128-131).
export function reveal(selector='[data-reveal]'){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els=[...document.querySelectorAll(selector)];
  if(reduce){els.forEach(e=>{e.style.opacity=1});return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
    e.target.animate([{opacity:0,transform:'translateY(8px)',filter:'blur(4px)'},{opacity:1,transform:'none',filter:'blur(0)'}],
      {duration:260,easing:'cubic-bezier(0.23,1,0.32,1)',fill:'both',delay:+e.target.dataset.delay||0});io.unobserve(e.target)}),{threshold:.15});
  els.forEach(e=>{e.style.opacity=0;io.observe(e)});
}
