if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const counters=[...document.querySelectorAll('.metric b')];
  const values=counters.map(el=>Number(el.textContent.replace(/\s/g,'')));
  const observer=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    observer.disconnect();
    const start=performance.now();
    function step(t){
      const k=Math.min(1,Math.max(0,(t-start)/800));
      counters.forEach((el,i)=>el.textContent=Math.round(values[i]*(1-(1-k)**3)).toLocaleString('ru-RU'));
      if(k<1)requestAnimationFrame(step);
      else entry.target.classList.add('is-ready');
    }
    requestAnimationFrame(step);
  },{threshold:.22});
  observer.observe(document.querySelector('.stats'));
}
