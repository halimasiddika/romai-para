const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('on')),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const here=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.links a').forEach(a=>{if(a.getAttribute('href')===here)a.classList.add('active')});
document.getElementById('menu').onclick=()=>document.querySelector('.links').classList.toggle('open');
let en=localStorage.getItem('lang')==='en';function apply(){document.querySelectorAll('[data-en]').forEach(el=>{if(!el.dataset.bn)el.dataset.bn=el.innerHTML;el.innerHTML=en?el.dataset.en:el.dataset.bn});document.getElementById('lang').textContent=en?'বাংলা':'English';document.documentElement.lang=en?'en':'bn'}apply();
document.getElementById('lang').onclick=()=>{en=!en;localStorage.setItem('lang',en?'en':'bn');apply()};
