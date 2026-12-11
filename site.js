
document.documentElement.classList.add('js');
const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('see')),{threshold:.08});document.querySelectorAll('.rv,main section:not(.nkg-hero),main .card,main .steps li,main figure').forEach(e=>{e.classList.add('rv');o.observe(e)});
// Three-banner hero carousel with accessible manual controls.
const heroSlides=[...document.querySelectorAll('.nkg-hero-slides .nkg-hero-bg')];
const heroDots=[...document.querySelectorAll('.nkg-hero-slide-dots button')];
if(heroSlides.length>1){
 const syncHeroRatio=()=>{};
 heroSlides.forEach(img=>img.addEventListener('load',()=>syncHeroRatio(img)));
 let heroIndex=heroSlides.findIndex(x=>x.classList.contains('is-active'));
 if(heroIndex<0)heroIndex=0;
 const showHeroSlide=(next)=>{
  heroIndex=(next+heroSlides.length)%heroSlides.length;
  heroSlides.forEach((img,i)=>{img.classList.toggle('is-active',i===heroIndex);img.setAttribute('aria-hidden',i===heroIndex?'false':'true')});
  const activeImage=heroSlides[heroIndex]; if(activeImage)syncHeroRatio(activeImage);
  heroDots.forEach((dot,i)=>{dot.classList.toggle('active',i===heroIndex);dot.setAttribute('aria-pressed',i===heroIndex?'true':'false')});
 };
 heroDots.forEach((dot,i)=>dot.addEventListener('click',()=>{showHeroSlide(i);restartHeroTimer()}));
 let heroTimer=setInterval(()=>showHeroSlide(heroIndex+1),6500);
 function restartHeroTimer(){clearInterval(heroTimer);heroTimer=setInterval(()=>showHeroSlide(heroIndex+1),6500)}
 const hero=document.querySelector('.nkg-hero');
 if(hero){hero.addEventListener('mouseenter',()=>clearInterval(heroTimer));hero.addEventListener('mouseleave',restartHeroTimer);hero.addEventListener('focusin',()=>clearInterval(heroTimer));hero.addEventListener('focusout',restartHeroTimer)}
 showHeroSlide(heroIndex);
}
document.querySelector('[aria-label=Menu]').onclick=()=>document.getElementById('mm').classList.toggle('open');
document.querySelectorAll('.wf').forEach(f=>f.onsubmit=e=>{e.preventDefault();const t=['Hi NKG GSM Solutions, '+f.dataset.msg,...[...new FormData(f)].map(a=>a.join(': '))].join('\n');window.open('https://wa.me/917564979349?text='+encodeURIComponent(t),'_blank')});
document.querySelectorAll('[data-faq]').forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden^=1});
const am=document.getElementById('amt');if(am){const u=()=>{document.getElementById('sum').textContent='₹'+(+am.value||0).toLocaleString('en-IN');document.querySelectorAll('.amt').forEach(b=>b.classList.toggle('on',b.dataset.v==am.value))};am.oninput=u;document.querySelectorAll('.amt').forEach(b=>b.onclick=()=>{am.value=b.dataset.v;u()})}
const im=document.getElementById('imei');if(im)im.oninput=()=>{im.value=im.value.replace(/\D/g,'');const n=im.value.length,sum=[...im.value].reduce((t,d,i)=>{d=+d*(i%2?2:1);return t+(d>9?d-9:d)},0),ok=n==15&&sum%10==0;document.getElementById('bar').style.width=n/15*100+'%';document.getElementById('hint').textContent=n<15?n+' of 15 digits':ok?'IMEI format is valid':'Please check the number again';im.setCustomValidity(ok?'':'Enter a valid 15 digit IMEI')};
document.querySelectorAll('.key').forEach(b=>b.onclick=()=>{const k=b.dataset.k;im.value=k=='C'?'':k=='⌫'?im.value.slice(0,-1):(im.value+k).slice(0,15);im.dispatchEvent(new Event('input'))});
const q=document.getElementById('q');
if(q){
 let c='All';
 const list=document.getElementById('list');
 const restrictedTerms=/\b(bypass|frp|icloud|passcode|activation lock|account lock remove|lock remove|remove account|fmi off)\b/i;
 const entries=Object.entries(window.S||{}).filter(([id,item])=>!restrictedTerms.test((item.n||'')+' '+id));
 const count=document.querySelector('.service-count');
 if(list){
   list.innerHTML='';
   entries.forEach(([id,item])=>{
     const a=document.createElement('a');
     a.className='group flex flex-col justify-between rounded-2xl border bg-card p-4 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-brand imei-service-card';
     a.href='service.html?s='+encodeURIComponent(id);
     a.dataset.t=(item.t||[]).join('|');
     const p=document.createElement('p');
     p.className='line-clamp-2 text-sm font-semibold leading-snug group-hover:text-primary';
     p.textContent=item.n||id;
     const row=document.createElement('div');
     row.className='mt-4 flex items-center justify-between gap-2 text-xs';
     const price=document.createElement('span');
     price.className='rounded-full bg-secondary px-2.5 py-1 font-bold text-primary';
     price.textContent=item.p||'Contact for price';
     const delivery=document.createElement('span');
     delivery.className='flex items-center gap-1 text-muted-foreground';
     delivery.textContent=item.d||'On request';
     row.append(price,delivery);a.append(p,row);list.append(a);
   });
 }
 const updateCount=()=>{const n=[...document.querySelectorAll('#list>a')].filter(a=>a.style.display!=='none').length;if(count)count.textContent=n+' services';};
 const f=()=>{
   document.querySelectorAll('#list>a').forEach(a=>{
     const ok=(c==='All'||a.dataset.t.split('|').includes(c))&&a.textContent.toLowerCase().includes(q.value.toLowerCase());
     a.style.display=ok?'':'none';
   });
   document.getElementById('none').hidden=[...document.querySelectorAll('#list>a')].some(a=>a.style.display!=='none');
   updateCount();
 };
 q.oninput=f;
 document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
   c=b.dataset.c;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));f();
 });
 const w=new URLSearchParams(location.search).get('c');
 if(w)document.querySelector('.chip[data-c="'+w+'"]')?.click();else f();
}
const of=document.getElementById('of');if(of){const k=new URLSearchParams(location.search).get('s'),v=S[k]||Object.values(S)[0],$=(i,t)=>document.getElementById(i).textContent=t;
$('nm',v.n);$('pr',v.p);$('tot',v.p);$('dl',v.d);$('cat',v.t[0]);document.title=v.n;
Object.entries(S).filter(([i,x])=>x!=v).sort((x,y)=>(y[1].t[0]==v.t[0])-(x[1].t[0]==v.t[0])).slice(0,4).forEach(([i,x])=>{const a=document.createElement('a');a.href='service.html?s='+i;a.innerHTML='<div class="ph"></div><div><p></p><span></span><span class="d"></span></div>';a.querySelector('p').textContent=x.n;const p=a.querySelectorAll('span');p[0].textContent=x.p;p[1].textContent=x.d;document.getElementById('rel').append(a)});
of.onsubmit=e=>{e.preventDefault();window.open('https://wa.me/917564979349?text='+encodeURIComponent('Hi NKG GSM Solutions, I want to place an order\nService: '+v.n+'\nQuantity: 1\nPrice: '+v.p),'_blank')}}

