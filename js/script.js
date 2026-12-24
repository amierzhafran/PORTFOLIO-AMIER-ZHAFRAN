{
const $=i=>document.getElementById(i),root=document.documentElement;
// ---- Projects: [type, title, description] ----
const works=[['FYP DEGREE 2026','UrHome UrFuture','A residential property site where buyers customise a home and book a lot in real time. I designed the system and database for buyers and developers, built the responsive front end, and improved it with SUS and Nielsen’s heuristics.'],['FYP DIPLOMA 2022','Weather-sensing roof','A roof that opens and closes itself when rain or light changes. I wrote the C++ logic for the ESP32, wired up the sensors and servo motors, and tuned the sensitivity until it moved smoothly.']];
const pics=[['images/urhome-urfuture.webp','Home page of the UrHome UrFuture website'],['images/weather-sensing-roof.webp','The weather-sensing roof prototype with its circuit board and LCD, beside a laptop showing the project presentation']],extra=['<a class="lift go" href="https://urhome-urfuture.netlify.app/" target="_blank" rel="noopener">Visit the live site ↗</a>',''];
$('works').innerHTML=works.map((w,i)=>`<article><div class="pic"><img src="${pics[i][0]}" alt="${pics[i][1]}"><span class="lift">${w[0]}</span></div><h3>${w[1]}<span class="mono">0${i+1}</span></h3><p>${w[2]}</p>${extra[i]}</article>`).join('');
// isometric boxes: x,y,z,width,depth,height
const box=([x,y,z,w,d,h])=>{const p=(a,b,c)=>[(80+(a-b)*17.3).toFixed(1),(112+(a+b)*10-c*20).toFixed(1)].join(),X=x+w,Y=y+d,Z=z+h;return `<path fill="var(--f)" d="M${p(x,y,Z)}L${p(X,y,Z)}L${p(X,Y,Z)}L${p(x,Y,Z)}ZM${p(x,Y,Z)}L${p(x,Y,z)}L${p(X,Y,z)}L${p(X,y,z)}L${p(X,y,Z)}M${p(X,Y,Z)}L${p(X,Y,z)}"/>`};
const steps=[['Listen','I ask questions first,','long before any layout.',[[-1,-1,0,2,2,2]]],['Sketch','I put rough ideas on paper','while they’re cheap to change.',[[-2,-2,0,4,4,.2],[-1.4,-1.4,.2,1.2,1.2,.8],[.3,.3,.2,1.2,1.2,1.6]]],['Design','I turn the best sketch into screens,','from phone to desktop.',[[-2,-1,0,3.4,.3,2.8],[.6,.8,0,1.2,.3,1.8]]],['Build','I put the real thing together','so it can be clicked, not imagined.',[[-1.5,-1.5,0,1.5,1.5,1.5],[0,-1.5,0,1.5,1.5,1.5],[-1.5,0,0,1.5,1.5,1.5],[0,0,0,1.5,1.5,1.5],[-.75,-.75,2.2,1.5,1.5,1.5]]],['Polish','I test it, fix it','and test it one more time.',[[-2.2,-2.2,0,4.4,4.4,.4],[-1.5,-1.5,.4,3,3,.4],[-.9,-.9,.8,1.8,1.8,.4],[-.5,-.5,2.2,1,1,1]]]];
const S=$('steps');S.innerHTML=steps.map((s,i)=>`<article><span class="mono">${s[0]}</span><h3>${s[1]}<span>${s[2]}</span></h3><svg viewBox="0 0 160 160" style="--f:${i%2?'#f1f5f8':'#003049'}" aria-hidden="true">${s[3].map(box).join('')}</svg></article>`).join('');
const go=n=>S.scrollBy({left:n*(S.firstElementChild.offsetWidth+24),behavior:'smooth'});
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);S.onkeydown=e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n){e.preventDefault();go(n)}};
const stage=document.querySelector('.stage'),hero=stage.parentNode,sc=()=>{stage.classList.toggle('on',scrollY>(hero.offsetHeight-innerHeight)*.4);mood()};addEventListener('scroll',sc,{passive:true});
// ---- Face: mood follows where the cursor is, eyes ease towards it ----
const big=document.querySelector('.big'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tx=0,ty=0,gx=0,gy=0,used=false;
function mood(){big.dataset.mood=stage.classList.contains('on')?'grin':ty<-.55?'huh':tx>.6?'hmm':'calm'}
const look=(x,y)=>{tx=x;ty=y;mood()};
const aim=e=>{used=true;const r=big.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height*.62,k=Math.max(r.width*.45,Math.hypot(x,y));look(x/k,y/k)};
let blink=0;setInterval(()=>{blink=performance.now()},3600);
const loop=t=>{gx+=(tx-gx)*.16;gy+=(ty-gy)*.16;const b=t-blink<150&&!still?.12:1;
$('gi').setAttribute('transform',`translate(${gx*19} ${gy*13+699*(1-b)}) scale(1 ${b})`);$('gl').setAttribute('transform',`translate(${gx*8} ${gy*7+(b<1?14:0)})`);$('feat').setAttribute('transform',`translate(${gx*7} ${gy*5})`);
if(scrollY<hero.offsetHeight)requestAnimationFrame(loop);else setTimeout(()=>requestAnimationFrame(loop),300)};requestAnimationFrame(loop);
// phones have no cursor, so he glances around by himself until someone touches or moves
const glance=[[0,0],[-.9,.1],[0,0],[.1,-.95],[0,0],[.95,.1]];let gi=0;if(!still)setInterval(()=>{if(!used)look(...glance[++gi%6])},1900);
document.documentElement.addEventListener('pointerleave',()=>look(0,0));
// ---- Things that trail the cursor. ----
const items=[["F1", 4.0, "images/trail-f1.webp"], ["Dota 2", 0.9913294797687862, "images/trail-dota-2.webp"], ["Liverpool FC", 0.5395833333333333, "images/trail-liverpool-fc.webp"], ["NewJeans", 1.9310344827586208, "images/trail-newjeans.webp"], ["MotoGP", 6.233766233766234, "images/trail-motogp.webp"]].map(([n,r,src])=>[`<img src="${src}" alt="">`,r]);
let lx=0,ly=0,ni=0,first=true;
const drop=e=>{if(still||stage.classList.contains('on')||e.target.closest('header,nav'))return;const r=stage.getBoundingClientRect(),x=e.clientX-r.x,y=e.clientY-r.y;if(first){first=false;lx=x;ly=y;return}if(Math.hypot(x-lx,y-ly)<Math.min(135,innerWidth*.22))return;lx=x;ly=y;
const d=document.createElement('div'),a=(ni%2?1:-1)*(5+ni*7%10),at=k=>`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${a}deg) scale(${k})`;d.className='item';const [html,ratio]=items[ni++%items.length],w=Math.sqrt(ratio)*Math.min(112,Math.max(74,innerWidth*.09));d.style.cssText=`width:${w}px;aspect-ratio:${ratio}`;d.innerHTML=html;stage.append(d);
d.animate([{transform:at(.5),opacity:0},{transform:at(1.05),opacity:1,offset:.14},{transform:at(1),opacity:1,offset:.55},{transform:at(.85),opacity:0}],{duration:1500,easing:'ease-out'}).onfinish=()=>d.remove()};
addEventListener('pointermove',aim);addEventListener('pointerdown',aim);hero.addEventListener('pointermove',drop);sc();
// ---- Big name: the letter under the cursor or finger lights up and lifts ----
const big5=document.querySelector('.name'),letters=[...big5.children];let held=0;
const hot=k=>letters.forEach((l,i)=>l.classList.toggle('hot',i===k));
const touchName=e=>{held=performance.now();hot(letters.findIndex(l=>{const b=l.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<b.right}))};
big5.addEventListener('pointermove',touchName);big5.addEventListener('pointerdown',touchName);big5.addEventListener('pointerleave',()=>hot(-1));
// with no mouse, the light runs through the letters by itself while the name is on screen
if(!still&&matchMedia('(hover:none)').matches){let k=0;setInterval(()=>{const b=big5.getBoundingClientRect();if(performance.now()-held<1800||b.top>innerHeight||b.bottom<0)return;k=(k+1)%(letters.length+3);hot(k<letters.length?k:-1)},340)}
// ---- The pinned sentence lights up word by word ----
root.classList.toggle('js',!still);
const story=document.querySelector('.story'),line=story.querySelector('h2');
[...line.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const w=document.createElement('span');w.className='w';w.textContent=t;f.append(w)});n.replaceWith(f)});
const units=[...line.querySelectorAll('.w,.pill')];
const light=()=>{const b=story.getBoundingClientRect(),p=(innerHeight*.35-b.top)/(b.height-innerHeight*.95);units.forEach((u,i)=>u.classList.toggle('lit',still||p>=(i+1)/units.length))};
addEventListener('scroll',light,{passive:true});addEventListener('resize',light);light();
// ---- Everything else fades in from a blur when it reaches the screen ----
const soft='cubic-bezier(.2,.8,.2,1)',bounce='cubic-bezier(.3,1.6,.5,1)',up=y=>({translate:`0 ${y}px`}),plan=new Map();
const reveal=(sel,from,gap=0,ease=soft,ms=900)=>document.querySelectorAll(sel).forEach((e,i)=>{const k=gap?[...e.parentNode.children].filter(x=>x.matches(sel)).indexOf(e):0;plan.set(e,[typeof from==='function'?from(k):from,k*gap,ease,ms])});
if(!still&&'IntersectionObserver' in window){
reveal('.pin p',up(24));
reveal('.head h2,.row h2',up(32));reveal('.head p',up(16));reveal('.arrows',up(16));
reveal('.works article',up(80),130);reveal('.steps article',up(60),110);
reveal('.edu .yr',up(16));reveal('.edu h3',up(32));reveal('.edu .pl,.edu .cg',up(16));
reveal('.tools li',{scale:'.3',rotate:'-18deg'},60,bounce,650);reveal('.crest',{translate:'50px 0',rotate:'10deg'});
reveal('.exp',up(32));reveal('.jobs article',up(60),130);
reveal('.id',{translate:'-30px 0',rotate:'-6deg'});reveal('.txt h2',up(32));reveal('.txt p',up(20),120);reveal('.skills span',{scale:'.4'},45,bounce,550);
reveal('footer h2',up(48));reveal('.clocks>div',k=>({translate:'0 40px',scale:'.5',rotate:(k%2?14:-15)+'deg'}),110,bounce,800);
reveal('.stick',{scale:'.3'},0,bounce,650);reveal('.soc .tag',{translate:'0 30px',scale:'.6'},55,bounce,650);reveal('.mail,.up',up(24));reveal('.name',up(80),0,soft,1100);
const io=new IntersectionObserver(a=>a.forEach(({isIntersecting,target:e})=>{if(!isIntersecting)return;io.unobserve(e);const [from,delay,easing,duration]=plan.get(e);e.style.opacity='';e.animate([{opacity:0,filter:'blur(14px)',...from},{opacity:1,filter:'blur(0px)',offset:.7},{opacity:1}],{duration,delay,easing,fill:'backwards'})}),{rootMargin:'0px 0px -8% 0px'});
plan.forEach((_,e)=>{e.style.opacity=0;io.observe(e)})}
$('nav').onclick=e=>{if(e.target.href)$('nav').hidePopover()};
const zones=[['Kuala Lumpur','Asia/Kuala_Lumpur','MY'],['Tokyo','Asia/Tokyo','JP',true],['London','Europe/London','GB'],['New York','America/New_York','US']];
$('clocks').innerHTML=zones.map(([n,z,c])=>`<div><p>${n}<span class="mono">${c}</span></p><b></b><span class="chip"></span><div class="bar"><i></i></div></div>`).join('');
const tick=()=>zones.forEach(([,z,,alwaysAsleep],i)=>{const d=$('clocks').children[i],t=new Date().toLocaleTimeString('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'}),h=+t.slice(0,2)+t.slice(3)/60,up=!alwaysAsleep&&h>=7&&h<23,chip=d.querySelector('.chip');d.querySelector('b').textContent=t;chip.textContent=up?'awake':'asleep';chip.classList.toggle('zz',!up);d.querySelector('.bar i').style.left=4+h/24*92+'%'});
tick();setInterval(tick,15000);
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText('zhafran.amier02@gmail.com');b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(b.previousElementSibling);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',1800)});
}
