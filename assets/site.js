// Reset scroll position on refresh only; preserve normal history and anchor navigation.
(() => {
  const navigation = performance.getEntriesByType('navigation')[0];
  if (!(navigation ? navigation.type === 'reload' : performance.navigation?.type === 1)) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const reset = () => window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  reset();
  window.addEventListener('pageshow', () => {
    reset();
    requestAnimationFrame(reset);
    if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
  }, {once: true});
})();
document.addEventListener('DOMContentLoaded',()=>{const m=document.querySelector('#menu'),n=document.querySelector('#nav');if(m&&n)m.addEventListener('click',()=>{m.setAttribute('aria-expanded',String(n.classList.toggle('open')))});const s=document.querySelector('#search');if(s)s.addEventListener('input',()=>document.querySelectorAll('#posts article').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(s.value.toLowerCase())));const drops=[...document.querySelectorAll('nav details.navdrop')];for(const d of drops){const summary=d.querySelector('summary');d.addEventListener('toggle',()=>{if(d.open)for(const other of drops)if(other!==d)other.open=false;});}document.addEventListener('click',e=>{for(const d of drops)if(!d.contains(e.target))d.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of drops)if(d.open){d.open=false;d.querySelector('summary').focus();}});});