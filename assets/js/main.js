const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-header nav');if(menu&&nav)menu.addEventListener('click',()=>nav.classList.toggle('open'));document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
/* Som opcional: só toca após ativação explícita do visitante. */
const soundToggle=document.querySelector('.sound-toggle');
if(soundToggle){
  let audioEnabled=false;
  const playIntroTone=()=>{
    const AudioContext=window.AudioContext||window.webkitAudioContext;
    if(!AudioContext)return;
    const ctx=new AudioContext();
    const now=ctx.currentTime;
    [392,523.25,659.25].forEach((freq,i)=>{
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type='sine';osc.frequency.value=freq;
      gain.gain.setValueAtTime(0,now+i*.13);
      gain.gain.linearRampToValueAtTime(.035,now+i*.13+.035);
      gain.gain.exponentialRampToValueAtTime(.0001,now+i*.13+.42);
      osc.connect(gain);gain.connect(ctx.destination);
      osc.start(now+i*.13);osc.stop(now+i*.13+.44);
    });
    setTimeout(()=>ctx.close(),1100);
  };
  soundToggle.addEventListener('click',()=>{
    audioEnabled=!audioEnabled;
    soundToggle.setAttribute('aria-pressed',String(audioEnabled));
    soundToggle.textContent=audioEnabled?'♫ Som ativado':'♫ Ativar som';
    if(audioEnabled&&!sessionStorage.getItem('titan-intro-sound-played')){
      playIntroTone();sessionStorage.setItem('titan-intro-sound-played','1');
    }
  });
}
