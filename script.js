const root=document.documentElement,btn=document.getElementById('theme');
let saved;
try{saved=localStorage.getItem('portfolio-theme')}catch{};
function apply(t){root.dataset.theme=t;
btn.textContent=t==='dark'?'Light mode':'Dark mode';
btn.setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' mode')}apply(saved==='light'||saved==='dark'?saved:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
btn.addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';
apply(t);
try{localStorage.setItem('portfolio-theme',t)}catch{}});

