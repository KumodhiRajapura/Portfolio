/* ========== EDIT YOUR DETAILS HERE ========== */
const D={
 name:"Hameesha Kumodhi Rajapura",first:"Kumodhi",
 headline:["Think.","Create.","Engineer."],
 hello:"Hi, I’m Kumodhi.",
 intro:"Computer Science undergraduate at UCSC, working across <mark>AI, ML</mark> and software engineering.",
 aboutLead:"I build intelligent software that ships.",
 about:["I’m an undergraduate at the University of Colombo School of Computing, working across AI, software engineering and full-stack development.","At FabFlow I help build an industry-level SaaS manufacturing ERP and CRM platform, bridging design vision and technical execution, from flood-risk ML models to intelligent chatbots."],
 facts:[["Now","AI Engineer and Full-Stack Developer at FabFlow"],["Studying","BSc Computer Science, UCSC"],["Based in","Colombo, Sri Lanka"],["Open to","Internships, projects and collaborations"]],
 skills:{"Languages":["Python","C / C++","JavaScript","PHP","SQL"],"Frontend":["React.js","Next.js","TypeScript","Tailwind CSS"],"Backend":["FastAPI","Node.js","NestJS","Django","REST APIs"],"AI and ML":["LLMs","LangChain","OpenAI API"],"Databases":["PostgreSQL","Prisma","MongoDB","MySQL"],"Cloud and DevOps":["Docker","GitHub Actions","Git / Linux"]},
 projects:[
  ["MLOpsidian","1st runner-up","A flood-risk platform for Sri Lanka. An XGBoost, LightGBM and CatBoost ensemble scores all 25 districts from 20,886 records, served through an end-to-end MLOps pipeline.","Python · FastAPI · Docker · GitHub Actions"],
  ["Vellora.lk","Ongoing","A full-stack phone store, built independently: product browsing, cart, authentication, checkout and account management.","Next.js · TypeScript · NestJS · PostgreSQL"],
  ["AI Medical Assistant","","Semantic search and conversational AI workflows for health Q&A.","Python · Flask · LangChain · Pinecone"],
  ["AI PDF Chatbot","","Contextual question answering over documents using vector retrieval and LLM orchestration.","LangChain · Pinecone · OpenAI API"],
  ["Event Booking System","","A MERN platform with JWT authentication, role-based access control and a responsive interface.","MongoDB · Express · React · Node.js"],
  ["Medinex","2nd-year group project","Pharmacy management covering medicine inventory, billing and patient records.","HTML · CSS · JavaScript · PHP"]],
 experience:[
  ["Now","AI Engineer and Full-Stack Developer","FabFlow","Python, FastAPI, Node.js, Next.js and PostgreSQL on a SaaS manufacturing ERP and CRM."],
  ["2026 – 2027","Secretary","Rotaract Club of UCSC","Documentation, meeting coordination and internal communications."],
  ["2026 – 2027","Assistant Secretary","Robotics and Automation Club of UCSC","Administration and coordination for robotics initiatives."],
  ["2025 – 2026","PR Director","Rotaract Club of UCSC","Public relations, campaigns and event communications."],
  ["2025 – 2026","Team Leader, B2B","AIESEC in Colombo","Partnership development and volunteer programme management."],
  ["2025","Volunteer","Ironman 70.3 Colombo","Event operations for a premier triathlon."],
  ["Sports","Player","University of Colombo Football Team","Representing the university alongside studies and work."]],
 email:"kumodhirajapura@gmail.com",github:"https://github.com/KumodhiRajapura",linkedin:"https://www.linkedin.com/in/kumodhi-rajapura-668131338"
};
/* ========== END OF YOUR DETAILS ========== */
const $=s=>document.querySelector(s),reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const IDS=["hero","about","skills","projects","experience","contact"],BG={or:"#FF3402",dk:"#080B16"};
$("#nav").innerHTML=IDS.map(i=>`<a href="#${i}"><i><b>${i==="hero"?"Home":i[0].toUpperCase()+i.slice(1)}</b><b>${i==="hero"?"Home":i[0].toUpperCase()+i.slice(1)}</b></i></a>`).join("");
let n=0;$("#big").setAttribute("aria-label",D.headline.join(" "));
$("#big").innerHTML=D.headline.map(l=>`<span class="ln" aria-hidden="true">${[...l].map(c=>`<span class="ch" style="--i:${n++}">${c}</span>`).join("")}</span>`).join("");
$("#intro").innerHTML=`<div class="tbar mono" aria-hidden="true"><i></i><i></i><i></i><span>kumodhi@ucsc: ~</span></div><div class="tbody"><h1>${D.hello}</h1><p>${D.intro}</p><div class="type mono" aria-hidden="true"><div><b>$</b> <span id="cmd">whoami</span><em></em></div><div id="res">AI Engineer &amp; Full-Stack Developer</div></div></div>`;
$("#foot").innerHTML=`<a class="cue" href="#about" style="border:0;margin:0">Explore my world <span>↓</span></a><div class="mono"><a href="${D.github}">GitHub</a><a href="${D.linkedin}">LinkedIn</a><a href="mailto:${D.email}">Email</a></div>`;
$("#ab").innerHTML=`<div><h2>About</h2><p class="lead">${D.aboutLead}</p>${D.about.map(p=>`<p>${p}</p>`).join("")}</div><ul class="facts">${D.facts.map(f=>`<li><span class="mono">${f[0]}</span><span>${f[1]}</span></li>`).join("")}</ul>`;
$("#sk").innerHTML=Object.entries(D.skills).map(([k,v])=>`<div><h3 class="mono">${k}</h3><ul>${v.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("");
$("#pr").innerHTML=D.projects.map(p=>`<article class="card"><h3>${p[0]}</h3>${p[1]?`<span class="tag mono">${p[1]}</span>`:""}<p>${p[2]}</p><div class="st mono">${p[3].split(" · ").map(x=>`<span>${x}</span>`).join("")}</div></article>`).join("");
$("#ex").innerHTML=D.experience.map(e=>`<li><span class="mono">${e[0]}</span><div><h3>${e[1]}, ${e[2]}</h3><p>${e[3]}</p></div></li>`).join("");
$("#ct").innerHTML=`<p class="cta">Let’s talk.</p><p class="narrow">Open for internships, projects and collaborations in AI and software engineering.</p><a class="btn" href="mailto:${D.email}">${D.email} <span>→</span></a><button type="button" class="btn g" id="copy">Copy email</button><a class="btn g" href="${D.github}">GitHub ↗</a><a class="btn g" href="${D.linkedin}">LinkedIn ↗</a><p class="mono" style="margin-top:50px">© 2026 ${D.name}</p>`;
/* 3D card tilt */
if(!reduce)document.querySelectorAll(".card").forEach(c=>{c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`rotateX(${(.5-y)*10}deg) rotateY(${(x-.5)*12}deg) translateZ(8px)`;c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")});c.addEventListener("pointerleave",()=>c.style.transform="")});
/* scroll environments */
let cur=0;const navs=[...document.querySelectorAll("nav a")];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=IDS.indexOf(e.target.id);$("#bgf").style.backgroundColor=BG[e.target.dataset.bg];navs.forEach((a,i)=>a.classList.toggle("on",i===cur));document.querySelectorAll("#dots a").forEach((a,i)=>a.classList.toggle("on",i===cur))}}),{rootMargin:"-50% 0px -50% 0px"});
IDS.forEach(i=>io.observe($("#"+i)));
/* slide transitions: side dots, hero slide-away, staggered slide-in */
const dots=document.createElement("div");dots.id="dots";dots.setAttribute("aria-label","Slides");dots.innerHTML=IDS.map(i=>`<a href="#${i}" aria-label="${i==="hero"?"Home":i}"><span class="mono">${i==="hero"?"Home":i}</span></a>`).join("");document.body.appendChild(dots);
const bigEl=$("#big"),introEl=$("#intro");
addEventListener("scroll",()=>{if(innerWidth<=900){bigEl.style.opacity=introEl.style.opacity="";return}const p=Math.min(1,scrollY/innerHeight);bigEl.style.transform=`translateY(-50%) translateX(${-p*90}px)`;bigEl.style.opacity=1-p*.9;introEl.style.opacity=1-p*1.3},{passive:true});
if(!reduce){const seen=new Set(),els=[];document.querySelectorAll("#ab>*,#sk>div,#pr>.card,#ex>li,#ct>*,section:not(#hero) h2").forEach(el=>{if(!seen.has(el)){seen.add(el);els.push(el)}});
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;el.classList.add("shown");rv.unobserve(el);setTimeout(()=>el.classList.remove("sl","shown"),1500)}}),{threshold:.15});
els.forEach(el=>{el.classList.add("sl");el.style.setProperty("--d",Math.min([...el.parentNode.children].indexOf(el),6)*.08+"s");rv.observe(el)})}
/* next-section buttons */
const title=i=>i==="hero"?"Home":i[0].toUpperCase()+i.slice(1);
IDS.slice(1).forEach((id,k)=>{const nx=IDS[k+2]||"hero",a=document.createElement("a");a.className="next";a.href="#"+nx;a.textContent=nx==="hero"?"Back to top ↑":"Next: "+title(nx)+" ↓";$("#"+id).appendChild(a)});
/* sliding nav highlight + progress bar */
const ind=document.createElement("span");ind.id="ind";$("#nav").appendChild(ind);
function mark(){const a=navs[cur];ind.style.width=a.offsetWidth+"px";ind.style.transform=`translateX(${a.offsetLeft}px)`}
new MutationObserver(mark).observe($("#nav"),{subtree:true,attributeFilter:["class"]});addEventListener("resize",mark);document.fonts&&document.fonts.ready.then(mark);mark();
const prog=()=>$("#bar").style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;addEventListener("scroll",prog,{passive:true});prog();
/* copy email */
$("#copy").addEventListener("click",async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(D.email);b.textContent="Copied ✓"}catch(_){b.textContent="Couldn't copy"}setTimeout(()=>b.textContent="Copy email",2000)});
/* wipe transition for in-page links */
let busy=false;
addEventListener("click",async e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||reduce||e.ctrlKey||e.metaKey||e.shiftKey)return;const id=a.getAttribute("href").slice(1),el=IDS.includes(id)&&$("#"+id);if(!el||!el.animate)return;e.preventDefault();if(busy)return;busy=true;
const w=$("#wipe"),k=el.dataset.bg;w.textContent=title(id);w.style.background=k==="dk"?BG.or:BG.dk;w.style.color=k==="dk"?BG.dk:BG.or;w.style.visibility="visible";
const move=(from,to)=>w.animate([{transform:`translateY(${from})`},{transform:`translateY(${to})`}],{duration:450,easing:"cubic-bezier(.7,0,.2,1)",fill:"forwards"}).finished;
try{await move("101%","0%");
const items=id==="hero"?[]:[...el.querySelectorAll("h2,#ab>*,#sk>div,#pr>.card,#ex>li,#ct>*")];items.forEach(x=>x.classList.add("sl"));
document.documentElement.style.scrollSnapType="none";scrollTo({top:el.offsetTop,behavior:"instant"});history.pushState(null,"","#"+id);
await new Promise(r=>setTimeout(r,220));
items.forEach(x=>x.classList.add("shown"));setTimeout(()=>items.forEach(x=>x.classList.remove("sl","shown")),1700);
await move("0%","-101%")}finally{w.style.visibility="hidden";w.getAnimations().forEach(n=>n.cancel());document.documentElement.style.scrollSnapType="";busy=false}});
/* terminal typing */
if(!reduce){const L=[["whoami","AI Engineer & Full-Stack Developer"],["cat stack.txt","Python · FastAPI · Next.js · LangChain"],["run flood_model.py","25 districts scored ✓"],["git status","open to internships"]];let k=0;const c=$("#cmd"),r=$("#res"),wait=ms=>new Promise(f=>setTimeout(f,ms));
(async()=>{for(;;){await wait(2400);k=(k+1)%L.length;r.textContent="";c.textContent="";for(const ch of L[k][0]){c.textContent+=ch;await wait(65)}await wait(350);r.textContent=L[k][1]}})()}
/* neural network behind the portrait: cursor connects, click fires signals */
{const cv=$("#net"),x=cv.getContext("2d"),hero=$("#hero");let W,H,N=[],E=[],P=[],mx=-999,my=-999,on=true;
function build(){W=hero.clientWidth;H=hero.clientHeight;const d=Math.min(devicePixelRatio,2);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
const cols=W<900?5:11,rows=W<900?8:6;N=[];for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)N.push({bx:(i+.2+Math.random()*.6)*W/cols,by:(j+.2+Math.random()*.6)*H/rows,p:Math.random()*7,f:0,x:0,y:0});
E=[];N.forEach((a,i)=>N.map((b,j)=>[Math.hypot(a.bx-b.bx,a.by-b.by),j]).sort((p,q)=>p[0]-q[0]).slice(1,4).forEach(([,j])=>{if(!E.some(e=>e[0]===j&&e[1]===i))E.push([i,j])}));P=[]}
function fire(i,hops){N[i].f=1;const out=E.filter(e=>e.includes(i)).sort(()=>Math.random()-.5).slice(0,2);out.forEach(e=>{if(P.length<160)P.push({a:i,b:e[0]===i?e[1]:e[0],t:0,h:hops})})}
function draw(t){x.clearRect(0,0,W,H);N.forEach(n=>{n.x=n.bx+Math.sin(t/1400+n.p)*9;n.y=n.by+Math.cos(t/1700+n.p)*9;n.f*=.95});
x.lineWidth=1.2;x.strokeStyle="rgba(8,11,22,.28)";x.beginPath();E.forEach(([i,j])=>{x.moveTo(N[i].x,N[i].y);x.lineTo(N[j].x,N[j].y)});x.stroke();
x.strokeStyle="#FFFFFF";N.forEach(n=>{const d=Math.hypot(n.x-mx,n.y-my);if(d<180){x.globalAlpha=1-d/180;x.beginPath();x.moveTo(mx,my);x.lineTo(n.x,n.y);x.stroke()}});x.globalAlpha=1;
N.forEach(n=>{x.fillStyle=n.f>.15?"#FFFFFF":"#080B16";x.beginPath();x.arc(n.x,n.y,4+n.f*7,0,7);x.fill()});
P=P.filter(p=>{p.t+=.035;const a=N[p.a],b=N[p.b];if(p.t>=1){if(p.h>0)fire(p.b,p.h-1);else N[p.b].f=1;return false}x.fillStyle="#FFFFFF";x.strokeStyle="#080B16";x.beginPath();x.arc(a.x+(b.x-a.x)*p.t,a.y+(b.y-a.y)*p.t,5,0,7);x.fill();x.stroke();return true})}
build();addEventListener("resize",build);
if(reduce)draw(0);else{new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hero);(function loop(t){requestAnimationFrame(loop);if(on)draw(t||0)})();
setInterval(()=>{if(on&&!document.hidden)fire(Math.random()*N.length|0,3)},900);
hero.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});hero.addEventListener("pointerleave",()=>mx=my=-999);
hero.addEventListener("pointerdown",e=>{if(e.target.closest("a,.intro"))return;const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;let b=0;N.forEach((n,i)=>{if(Math.hypot(n.x-px,n.y-py)<Math.hypot(N[b].x-px,N[b].y-py))b=i});fire(b,5)})}}

/* fit every section to the window (desktop): shrink content only if it would overflow */
{const secs=[...document.querySelectorAll("main .s")];
function fit(){secs.forEach(s=>{const c=s.querySelector(".in");c.style.zoom="";s.classList.remove("grow");
if(innerWidth<=900)return;
const cs=getComputedStyle(s),avail=innerHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),h=()=>c.getBoundingClientRect().height;
if(h()<=avail)return;
let lo=.5,hi=1;for(let i=0;i<7;i++){const m=(lo+hi)/2;c.style.zoom=m;if(h()<=avail)lo=m;else hi=m}
c.style.zoom=lo;if(h()>avail+1){c.style.zoom="";s.classList.add("grow")}})}
fit();addEventListener("resize",fit);addEventListener("load",fit);document.fonts&&document.fonts.ready.then(fit)}
