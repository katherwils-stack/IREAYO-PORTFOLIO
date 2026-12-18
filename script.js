const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const track=document.getElementById('projectTrack');
const cards=[...track.children];let index=0;let timer;let paused=false;
function stepSize(){if(!cards.length)return 0;const style=getComputedStyle(track);return cards[0].getBoundingClientRect().width+parseFloat(style.gap||16);}
function maxIndex(){return Math.max(0,cards.length-(window.innerWidth<=680?1:window.innerWidth<=900?2:3));}
function goTo(next){index=next>maxIndex()?0:next<0?maxIndex():next;track.style.transform=`translateX(${-index*stepSize()}px)`;}
document.getElementById('nextProject').addEventListener('click',()=>goTo(index+1));
document.getElementById('prevProject').addEventListener('click',()=>goTo(index-1));
function start(){clearInterval(timer);timer=setInterval(()=>{if(!paused)goTo(index+1)},3600)}
track.addEventListener('mouseenter',()=>paused=true);track.addEventListener('mouseleave',()=>paused=false);
track.addEventListener('focusin',()=>paused=true);track.addEventListener('focusout',()=>paused=false);
window.addEventListener('resize',()=>goTo(Math.min(index,maxIndex())));start();
