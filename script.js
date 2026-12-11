document.body.classList.add('welcome-locked');
const welcomeScreen=document.getElementById('welcomeScreen');
const exploreButton=document.getElementById('explorePortfolio');
exploreButton.addEventListener('click',()=>{
  welcomeScreen.classList.add('leaving');
  document.body.classList.remove('welcome-locked');
  window.setTimeout(()=>welcomeScreen.remove(),900);
});
const menu=document.getElementById('menu');const links=document.getElementById('links');menu.addEventListener('click',()=>links.classList.toggle('open'));document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));