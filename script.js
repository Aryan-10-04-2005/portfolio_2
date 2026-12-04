const $=id=>document.getElementById(id),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),L=(a,b,t)=>a+(b-a)*t;
const words="Frontend developer building responsive, user-friendly web apps with JavaScript and React.".split(" ");
$("tx").innerHTML=words.map((w,i)=>`<span class="${/^React/.test(w)?"hl":""}">${w}</span>`).join(" ");
const sp=[...document.querySelectorAll("#tx span")];
const m=$("m"),gl=$("gl"),all=$("all"),s2=$("s2"),hd=$("hd"),hint=$("hint"),pl=$("pl"),pr=$("pr");
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const hasFinePointer=matchMedia("(hover: hover) and (pointer: fine)").matches;
let target=0,cur=0,px=0,py=0;
const prog=()=>{const t=$("track");return cl(scrollY/(t.offsetHeight-innerHeight))};
addEventListener("scroll",()=>target=prog(),{passive:true});
addEventListener("pointermove",e=>{px=(e.clientX/innerWidth-.5)*2;py=(e.clientY/innerHeight-.5)*2});
const ease=t=>t*t*(3-2*t);
let ex=0,ey=0,blinkT=-1e4,nextBlink=1200;
const lids=[...document.querySelectorAll(".lid")],lashes=[...document.querySelectorAll(".lash")];
const projectCards=[...document.querySelectorAll(".project-card")];
if(!still&&hasFinePointer){
 projectCards.forEach(card=>{
  card.addEventListener("pointermove",e=>{
   const rect=card.getBoundingClientRect();
   const x=(e.clientX-rect.left)/rect.width-.5;
   const y=(e.clientY-rect.top)/rect.height-.5;
   card.style.setProperty("--tilt-x",`${x*7}deg`);
   card.style.setProperty("--tilt-y",`${y*-7}deg`);
  });
  card.addEventListener("pointerleave",()=>{
   card.style.setProperty("--tilt-x","0deg");
   card.style.setProperty("--tilt-y","0deg");
  });
 });
}
function frame(){
 cur=still?target:cur+(target-cur)*.12;
 const p=cur,a=ease(cl(p/.28)),b=cl((p-.28)/.5),c=cl((p-.76)/.2);
 const rx=L(9,50,a),ry=L(11,50,a);
 m.setAttribute("rx",rx);m.setAttribute("ry",ry);m.setAttribute("cy",L(228,212,a));
 const ty=L(0,-40,a),sc=L(1,.6,a);
 gl.setAttribute("transform",`translate(200 192) scale(${sc}) translate(-200 -192) translate(0 ${ty/sc})`);
 const k=1-a,tx=px*7*k,ty2=py*5*k;ex+=(tx-ex)*.14;ey+=(ty2-ey)*.14;
 const now=performance.now();if(now>nextBlink){blinkT=now;nextBlink=now+2200+Math.random()*3200}
 const bp=cl((now-blinkT)/170),bl=bp<1?Math.sin(bp*Math.PI):0,lh=bl*38;
 lids.forEach(r=>r.setAttribute("height",lh));lashes.forEach(r=>r.setAttribute("y",170+lh));
 pl.setAttribute("transform",`translate(${ex} ${ey})`);pr.setAttribute("transform",`translate(${ex} ${ey})`);
 const size=Math.min(innerWidth,innerHeight)*.75,size2=Math.min(size,754),ppu=size2/400;
 const need=Math.hypot(innerWidth,innerHeight)/2/(50*ppu)*1.12;
 const s=1+(need-1)*Math.pow(ease(b),1.6);
 all.style.transform=`scale(${s})`;
 s2.style.opacity=c;s2.classList.toggle("live",c>.85);
 const n=Math.round(cl((p-.78)/.16)*sp.length);sp.forEach((w,i)=>w.classList.toggle("on",i<n));
 hd.classList.toggle("lt",b>.55);hint.style.opacity=p<.04?1:0;
 requestAnimationFrame(frame)}
target=prog();frame();
