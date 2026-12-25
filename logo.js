// A logo da Evolui em letras que esticam: k = 1 é a logo; mudar k alonga só o vão, o traço fica igual.
(function(g){
const n=v=>+v.toFixed(2),T=179.2,B=239.2,O={a:30,b:24.9,r:-20.2,cy:209.3,dx:-.2};
const ret=(a,b)=>`M${n(a)} ${T}H${n(b)}V${B}H${n(a)}z`;
// cada letra: x de início e k; devolve [desenho, x final]
const pe=(s,R)=>{const w=Math.min(1,(R-s)/14);return`M${n(s-.3)} 238.3H${n(R-10.5*w)}C${n(R-5*w)} 237.4 ${n(R-.6*w)} ${n(238.3-5*w)} ${n(R+1.9*w)} ${n(238.3-10.2*w)}L${n(R)} ${B}H${n(s-.3)}z`};
const L={
E(x,k){const s=x+7,R=s+27.6*k,w=Math.min(1,(R-s)/14),m=s+17.4*k,q=Math.min(1,k);return[ret(x,s)+`M${n(s-.3)} ${T}H${n(R+.6)}V${n(T+6.8*w)}C${n(R-4*w)} ${n(T+3.2*w)} ${n(R-9*w)} ${n(T+1)} ${n(R-14*w)} ${n(T+1)}H${n(s-.3)}z`+`M${n(s-.3)} 197.5C${n(s+.6*k)} 203 ${n(s+5.5*k)} 207.4 ${n(s+12*k)} 207.5L${n(m)} 207.4V${n(207.4+6.7*q)}C${n(s+10.5*k)} ${n(207.4+2.6*q)} ${n(s+2*k)} 208.2 ${n(s-.3)} 200.5z`+pe(s,R),s+28.9*k]},
V(x,k){const a=x+25.3*k,r=x+51.4*k,h=60,t=7.2,f=1.05,m1=(a-x)/h,m2=(a+.9-r)/h,y=(r-f-x-t)/(m1-m2);return[y>0&&y<h?`M${n(x)} ${T}H${n(x+t)}L${n(x+t+m1*y)} ${n(T+y)}L${n(r-f)} ${T}H${n(r)}L${n(a+.9)} ${B}H${n(a)}z`:`M${n(x)} ${T}H${n(x+t)}L${n(a+.9)} ${B}H${n(a)}z`,Math.max(r,x+t)]},
O(x,k){const R=Math.max(4,30.1*k),c=x+R,i=Math.max(0,R-6.75),o=O,t=o.r*Math.PI/180,C=.5523,ex=Math.hypot(o.b*Math.cos(t),o.a*Math.sin(t)),
P=(u,v)=>{const X=u*o.b*Math.cos(t)-v*o.a*Math.sin(t),Y=u*o.b*Math.sin(t)+v*o.a*Math.cos(t);return n(c+o.dx+X*i/ex)+" "+n(o.cy+Y)};
return[`M${n(c-R)} 209.4C${n(c-R)} ${n(209.4-30.3*C)} ${n(c-R*C)} 179.1 ${n(c)} 179.1S${n(c+R)} ${n(209.4-30.3*C)} ${n(c+R)} 209.4S${n(c+R*C)} 239.7 ${n(c)} 239.7S${n(c-R)} ${n(209.4+30.3*C)} ${n(c-R)} 209.4z`+(i>.5?`M${P(0,-1)}C${P(-C,-1)} ${P(-1,-C)} ${P(-1,0)}C${P(-1,C)} ${P(-C,1)} ${P(0,1)}C${P(C,1)} ${P(1,C)} ${P(1,0)}C${P(1,-C)} ${P(C,-1)} ${P(0,-1)}z`:""),c+R]},
L(x,k){const s=x+6.8,R=s+27.2*k;return[ret(x,s)+pe(s,R),s+28.9*k]},
U(x,k){const s=x+6.8,w=38.9*k,R=s+w,X=f=>n(s+w*f),q=Math.min(1,k),c=n(x+(s+w*.43-x)*.02);return[`M${n(x)} ${T}H${n(s)}V219C${n(s)} 229 ${X(.2)} 238.7 ${X(.46)} 238.7C${X(.72)} 238.7 ${n(R-.95)} 231 ${n(R-.95)} 217C${n(R-.95)} 203 ${n(R-1.3*q-.9)} 188 ${n(R-6.6*q)} ${T}H${n(R)}V217C${n(R)} 231 ${X(.75)} 239.8 ${X(.44)} 239.8C${X(.1)} 239.8 ${n(x)} 230 ${n(x)} 219z`,R]},
I(x){return[ret(x,x+6.7),x+6.7]}};
const V={E:6.2,V:6.2,O:6,L:6,U:5.8};
// ks: um k por letra (ou um número só). Começa em x = 80, como no arquivo original.
const palavra=(ks,x=80)=>{const o=[];"EVOLUI".split("").forEach((l,i)=>{const k=ks.length?ks[i]:ks,[d,f]=L[l](x,k);o.push({l,d,x0:x,x1:f});x=f+(V[l]||0)});return o};
// STUDIO (letras pequenas, só no tamanho natural)
const S=(()=>{const p=[[299.9,253.4,.5],[298.9,251.5,1.2],[296.9,250.1,.7],[294.4,250.1,.5],[292.6,252,1.0],[293.2,254.7,1.3],[296.3,256.6,1.4],[299.2,258.6,1.3],[299.9,260.6,.8],[298.5,262.6,.5],[295.8,263,.6],[293.4,261.9,1.2],[291.9,259.2,.5]],e=[],d=[],
cr=(a,b,c,z,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-z)*t*t+(3*b-a-3*c+z)*t*t*t),q=[];
for(let i=0;i<p.length-1;i++)for(let t=0;t<1;t+=.125)q.push([0,1,2].map(j=>cr((p[i-1]||p[i])[j],p[i][j],p[i+1][j],(p[i+2]||p[i+1])[j],t)));q.push(p[p.length-1]);
q.forEach((a,i)=>{const u=q[i-1]||a,v=q[i+1]||a,h=Math.hypot(v[0]-u[0],v[1]-u[1]),x=-(v[1]-u[1])/h*a[2]/2,y=(v[0]-u[0])/h*a[2]/2;e.push(n(a[0]+x)+" "+n(a[1]+y));d.unshift(n(a[0]-x)+" "+n(a[1]-y))});return"M"+e.concat(d).join("L")+"z"})();
const studio=[S,"M305.8 249.9H307.4V263.1H305.8zM301.1 249.9H312.1V252C311.1 250.7 309.8 250.2 308 250.2H305.2C303.5 250.2 302.2 250.7 301.1 252z",
"M313.3 249.9H315V258.6C315 260.9 316.9 262.8 319 262.8C321.4 262.8 322.7 261.1 322.7 258.4C322.7 254.6 322.6 251.6 321.7 249.9H323.1V258.4C323.1 261.4 321.4 263.2 318.7 263.2C315.4 263.2 313.3 261.4 313.3 258.4z",
"M324.5 249.9H328.1C332.1 249.9 334.8 252.6 334.8 256.5S332.1 263.1 328.1 263.1H324.5zM326.1 250.2V262.8H327.9C331.2 262.8 333.3 260.3 333.3 256.5S331.2 250.2 327.9 250.2z","M336.5 249.9H338.1V263.1H336.5z",
"M339.2 256.5C339.2 252.8 342.1 249.8 345.8 249.8S352.4 252.8 352.4 256.5S349.5 263.2 345.8 263.2S339.2 260.2 339.2 256.5zM344.6 250.2C341.7 250.8 340.3 253.4 340.8 256.9C341.3 260.4 344 263.3 347 262.8C349.9 262.2 351.3 259.6 350.8 256.1C350.3 252.6 347.6 249.7 344.6 250.2z"];
g.EVOLUI={palavra,studio,O,todo:()=>palavra(1).map(a=>a.d).concat(studio)};if(typeof module!="undefined")module.exports=g.EVOLUI})(typeof window=="undefined"?globalThis:window);
