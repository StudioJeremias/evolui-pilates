(()=>{
const ZAP="5518997047785",IG="https://www.instagram.com/studioevolui/"; // vazio: os botões levam ao Instagram
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const zap=t=>ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:IG,lk=(a,t)=>{a.href=zap(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>lk(a,"Olá! Vi o site da Evolui e quero marcar uma aula de pilates."));
const E=EVOLUI,mist=t=>t<0?0:t>1?1:t,sua=t=>t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2;

/* logo do topo: seis traços sobem e depois se alongam até virar o nome */
const topo=$(".topo .logo"),pn=$$(".nome path",topo),stu=$(".stu",topo),tt=$(".topo__t"),C=213.2;
const largura=ks=>{const w=E.palavra(ks);return w[5].x1-80};
const poe=(ks,sobe)=>{const x=C-largura(ks)/2;E.palavra(ks,x).forEach((l,i)=>{pn[i].setAttribute("d",l.d);const s=sobe?sobe[i]:1;pn[i].setAttribute("transform",s<1?`translate(0 ${239.2*(1-s)})scale(1 ${Math.max(s,.001)})`:"")})};
const DUR=3.1;let ini=0,rodando=0;
const quadro=t=>{const s=[0,1,2,3,4,5].map(i=>sua(mist((t-i*.09)/.75)));
const k=[0,1,2,3,4,5].map(i=>.03+.97*sua(mist((t-.75-i*.12)/1.45)));poe(k,s);const e=sua(mist((t-2.25)/.8));stu.style.opacity=e;stu.setAttribute("transform",`translate(0 ${(1-e)*7})`)};
const fim=()=>{rodando=0;poe([1,1,1,1,1,1]);stu.style.opacity="";stu.removeAttribute("transform");tt.classList.add("v")};
const abre=()=>{if(calmo)return fim();rodando=1;ini=0;const f=n=>{ini=ini||n;const t=(n-ini)/1000;if(t>2.3)tt.classList.add("v");if(t>=DUR)return fim();quadro(t);requestAnimationFrame(f)};quadro(0);requestAnimationFrame(f)};
abre();$("[data-repete]").onclick=()=>{if(!rodando)abre()};
/* mouse sobre a logo: a letra mais perto se alonga e as outras cedem espaço */
if(!calmo&&matchMedia("(hover:hover)").matches){const alvo=[1,1,1,1,1,1],at=[1,1,1,1,1,1],P=[29,51.4,46.7,29,38.9,0],soma=P.reduce((a,b)=>a+b);let anda=0;
const passo=()=>{let d=0;at.forEach((v,i)=>{const n=v+(alvo[i]-v)*.09;d=Math.max(d,Math.abs(alvo[i]-n));at[i]=n});if(rodando){anda=0;return}poe(d<.002?alvo:at);if(d>.002)requestAnimationFrame(passo);else anda=0};
const vai=()=>{if(!anda&&!rodando){anda=1;requestAnimationFrame(passo)}};
topo.addEventListener("pointermove",e=>{const r=topo.getBoundingClientRect(),x=78+(e.clientX-r.left)/r.width*276,c=[97,148,210,264,311,343],g=c.map(q=>1+.55*Math.exp(-Math.pow((x-q)/34,2))),f=soma/g.reduce((a,v,i)=>a+v*P[i],0);g.forEach((v,i)=>alvo[i]=v*f);vai()});
topo.addEventListener("pointerleave",()=>{alvo.fill(1);vai()})}

/* puxe o I */
const palco=$("[data-palco]"),svg=$("svg",palco),pega=$(".pega",palco),resp=$("[data-resp]"),quero=$("[data-quero]"),bt=$$("[data-p]");
const T=["Nunca fiz pilates e quero começar.","Já fiz pilates, parei e quero voltar.","Já pratico pilates e quero continuar."];
svg.innerHTML="<path/>".repeat(6);const pp=$$("path",svg);let W=0,u=1,k0=.1,k1=1,f=0,alvo=0,vel=0,puxa=null,ani=0,nivel=-1,mexeu=0;
const F0=largura(0),F1=largura(1)-F0;
const mede=()=>{W=palco.clientWidth;const h=Math.max(78,Math.min(W*.155,200));u=h/60.6;k1=(W/u-F0-2)/F1;k0=Math.min(.16,k1/4);palco.style.height=h+"px";svg.setAttribute("viewBox",`79 178.9 ${W/u} 61`);svg.style.height=h*61/60.6+"px";{const b=bt[1],x=(E.palavra((k0+k1)/2)[5].x0-79+3.35)*u;b.style.left=Math.min(x,W-bt[2].offsetWidth-14-b.offsetWidth/2)+"px"}pinta()};
const pinta=()=>{const w=E.palavra(k0+(k1-k0)*Math.max(-.04,Math.min(1,f)));w.forEach((l,i)=>pp[i].setAttribute("d",l.d));pega.style.transform=`translateX(${(w[5].x0-79+3.35)*u}px)`;const n=Math.round(Math.max(0,Math.min(1,f))*2);if(n!=nivel){nivel=n;resp.textContent=T[n];resp.classList.remove("troca");void resp.offsetWidth;resp.classList.add("troca");bt.forEach((b,i)=>b.setAttribute("aria-pressed",i==n));pega.setAttribute("aria-valuenow",n);pega.setAttribute("aria-valuetext",T[n]);lk(quero,"Olá! Vi o site da Evolui. "+T[n]+" Quais horários têm vaga?")}};
const anda=()=>{vel=vel*.86+(alvo-f)*.018;f+=vel;pinta();if(Math.abs(vel)>.0002||Math.abs(alvo-f)>.0008)ani=requestAnimationFrame(anda);else{f=alvo;vel=0;ani=0;pinta()}};
const ir=n=>{alvo=n/2;if(calmo){f=alvo;pinta()}else if(!ani)ani=requestAnimationFrame(anda)};
const para=()=>{cancelAnimationFrame(ani);ani=0;vel=0};
const solta=()=>{if(!puxa)return;puxa=null;palco.classList.remove("puxando");ir(Math.round(Math.max(0,Math.min(1,f))*2))};
palco.addEventListener("pointerdown",e=>{if(e.button)return;mexeu=1;para();puxa={x:e.clientX,f};palco.setPointerCapture(e.pointerId);palco.classList.add("puxando")});
palco.addEventListener("pointermove",e=>{if(!puxa)return;f=Math.max(0,Math.min(1,puxa.f+(e.clientX-puxa.x)/((E.palavra(k1)[5].x0-E.palavra(k0)[5].x0)*u)));pinta()});
["pointerup","pointercancel","lostpointercapture"].forEach(n=>palco.addEventListener(n,solta));
bt.forEach((b,i)=>b.onclick=()=>{mexeu=1;ir(i)});
pega.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];const n=e.key=="Home"?0:e.key=="End"?2:d?Math.max(0,Math.min(2,Math.round(alvo*2)+d)):null;if(n!=null){e.preventDefault();mexeu=1;ir(n)}});
mede();document.fonts&&document.fonts.ready.then(mede);addEventListener("resize",()=>{if(palco.clientWidth!=W)mede()});
/* ao aparecer, a palavra se espreguiça uma vez para mostrar que dá para puxar */
if(!calmo)new IntersectionObserver((v,o)=>{if(v[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!mexeu){ir(1);setTimeout(()=>mexeu||ir(0),1500)}},500)}},{threshold:.9}).observe(palco);

/* horários */
const q=new URLSearchParams(location.search).get("quando"),agora=()=>{if(q){const d=new Date(q+":00Z");return{dia:d.getUTCDay(),h:d.getUTCHours()+d.getUTCMinutes()/60,data:q.slice(0,10)}}const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),data=`${p.year}-${p.month}-${p.day}`;return{dia:new Date(data+"T12:00Z").getUTCDay(),h:+p.hour+p.minute/60,data}};
const S=[["Segunda",1,20],["Terça",2,20],["Quarta",3,20],["Quinta",4,20],["Sexta",5,19]],FIXOS=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"],MOVEIS=["2027-02-09","2027-03-26","2027-05-27"];
const A=agora(),fer=FIXOS.includes(A.data.slice(5))||MOVEIS.includes(A.data),pc=h=>(h-7)/13*100;
$("[data-grade]").innerHTML=S.map(([n,d,f],i)=>`<div class="dia${d==A.dia?" hoje":""}"><b>${n}</b><div class="tr" style="--i:${i}"><i style="left:0;width:${pc(12)}%"></i><i style="left:${pc(15)}%;width:${pc(f)-pc(15)}%"></i>${d==A.dia&&!fer&&A.h>=7&&A.h<=f?`<em style="left:${pc(A.h)}%"><span>agora</span></em>`:""}</div><span>7h às 12h<br><u>e </u>15h às ${f}h</span></div>`).join("");
{const f=(S.find(s=>s[1]==A.dia)||[])[2],prox=()=>A.dia==5||A.dia==6?"Abre segunda às 7h":"Abre amanhã às 7h";let a,b;
if(fer){a="Hoje é feriado";b="Confirme antes de ir"}else if(!f){a="Fechado hoje";b=A.dia==0?"Abre amanhã às 7h":"Abre segunda às 7h"}else if(A.h<7){a="Fechado agora";b="Abre hoje às 7h"}else if(A.h<12){a="Aberto agora";b="Até 12h, e volta às 15h"}else if(A.h<15){a="Em pausa agora";b="Volta hoje às 15h"}else if(A.h<f){a="Aberto agora";b=`Até ${f}h`}else{a="Fechado agora";b=prox()}
$("[data-agora]").textContent=a;$("[data-agora2]").textContent=b}
$("[data-ano]").textContent=A.data.slice(0,4);
const vs=$$("[data-v]");if(calmo)vs.forEach(e=>e.classList.add("v"));else{const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");o.unobserve(e.target)}}),{threshold:.18});vs.forEach(e=>o.observe(e))}
window.evolui={quadro:t=>{rodando=1;quadro(t)},estado:()=>({f:+f.toFixed(2),alvo,nivel})};
})();
