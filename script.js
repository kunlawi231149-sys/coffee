const menu=document.querySelector('.menu'),links=document.querySelector('.links');
if(menu)menu.onclick=()=>links.classList.toggle('open');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.opacity=1;e.target.style.transform='none';io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
const form=document.querySelector('#contactForm');
if(form)form.onsubmit=e=>{e.preventDefault();const b=form.querySelector('button');b.textContent='Thanks! We will be in touch ☕';b.disabled=true};
