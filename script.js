// --- Particle Background ---
const canvas=document.getElementById('hero-canvas');
const ctx=canvas.getContext('2d');
let particlesArray;
const mouse={x:null,y:null,radius:120};
window.addEventListener('mousemove',e=>{mouse.x=e.x; mouse.y=e.y;});

function initCanvas(){
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
    particlesArray=[];
    const numberOfParticles=Math.floor(canvas.width/10);
    for(let i=0;i<numberOfParticles;i++){
        particlesArray.push({
            x:Math.random()*canvas.width,
            y:Math.random()*canvas.height,
            size:Math.random()*3+1,
            speedX:(Math.random()-0.5)*1.5,
            speedY:(Math.random()-0.5)*1.5
        });
    }
}
function connectParticles(){
    for(let a=0;a<particlesArray.length;a++){
        for(let b=a;b<particlesArray.length;b++){
            const dx=particlesArray[a].x-particlesArray[b].x;
            const dy=particlesArray[a].y-particlesArray[b].y;
            const distance=Math.sqrt(dx*dx+dy*dy);
            if(distance<100){
                ctx.beginPath();
                ctx.strokeStyle=`rgba(255,255,255,${1-distance/100})`;
                ctx.lineWidth=1;
                ctx.moveTo(particlesArray[a].x,particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x,particlesArray[b].y);
                ctx.stroke();
                ctx.closePath();
            }
        }
    }
}
function animateParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particlesArray.forEach(p=>{
        p.x+=p.speedX; p.y+=p.speedY;
        if(p.x<0||p.x>canvas.width)p.speedX*=-1;
        if(p.y<0||p.y>canvas.height)p.speedY*=-1;

        // Mouse repulsion
        const dx=mouse.x-p.x;
        const dy=mouse.y-p.y;
        const distance=Math.sqrt(dx*dx+dy*dy);
        if(distance<mouse.radius){
            const angle=Math.atan2(dy,dx);
            const force=(mouse.radius-distance)/mouse.radius;
            p.x-=Math.cos(angle)*force*4;
            p.y-=Math.sin(angle)*force*4;
        }

        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle='rgba(255,255,255,0.7)';
        ctx.fill();
        ctx.closePath();
    });
    connectParticles();
    requestAnimationFrame(animateParticles);
}
window.addEventListener('resize', initCanvas);
initCanvas();
animateParticles();

// --- Smooth Scrolling ---
document.querySelectorAll('nav a').forEach(link=>{
    link.addEventListener('click',e=>{
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
});

// --- Dark/Light Mode ---
const toggle=document.getElementById('theme-toggle');
toggle.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    toggle.textContent=document.body.classList.contains('dark')?'☀️':'🌙';
});

// --- Animate Skills ---
const skills=document.querySelectorAll('.skill-level');
function animateSkills(){
    const triggerBottom=window.innerHeight*0.85;
    skills.forEach(skill=>{
        const skillTop=skill.getBoundingClientRect().top;
        if(skillTop<triggerBottom){ skill.style.width=skill.dataset.level; }
    });
}

// --- Scroll Animations ---
const animatedElements=document.querySelectorAll('[data-animate]');
function animateOnScroll(){
    animatedElements.forEach(el=>{
        const triggerBottom=window.innerHeight*0.85;
        const elTop=el.getBoundingClientRect().top;
        if(elTop<triggerBottom){ el.classList.add('show'); }
    });
}

// --- Typing Effect ---
const typingEl=document.getElementById('typing');
const words=["Web Developer","Frontend Developer","Tech Enthusiast"];
let i=0,j=0,currentWord='',isDeleting=false;
function type(){
    if(i>=words.length)i=0;
    currentWord=words[i];
    if(isDeleting){
        typingEl.textContent=currentWord.substring(0,j--);
        if(j<0){isDeleting=false;i++; setTimeout(type,200);}
        else setTimeout(type,50);
    } else {
        typingEl.textContent=currentWord.substring(0,j++);
        if(j>currentWord.length){isDeleting=true; setTimeout(type,1000);}
        else setTimeout(type,100);
    }
}
type();

// --- Tilt Effect ---
const tiltCards=document.querySelectorAll('[data-tilt]');
tiltCards.forEach(card=>{
    card.addEventListener('mousemove',e=>{
        const rect=card.getBoundingClientRect();
        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;
        const midX=rect.width/2;
        const midY=rect.height/2;
        const rotateX=((y-midY)/midY)*10;
        const rotateY=((x-midX)/midX)*10;
        card.style.transform=`rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    card.addEventListener('mouseleave',()=>{card.style.transform=`rotateX(0deg) rotateY(0deg) scale(1)`;});
});

// --- Scroll Event ---
window.addEventListener('scroll',()=>{
    animateSkills();
    animateOnScroll();
});
window.addEventListener('load',()=>{
    animateSkills();
    animateOnScroll();
});
const contactForm = document.querySelector('#contact form');
contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    fetch(this.action, {
        method: this.method,
        body: new FormData(this),
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if(response.ok){
            alert('Thank you! Your message has been sent. 📬');
            contactForm.reset();
        } else {
            alert('Oops! Something went wrong.');
        }
    });
});
