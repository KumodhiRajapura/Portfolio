
const D={
 name:"Hameesha Kumodhi Rajapura",first:"Kumodhi",
 headline:["Think.","Create.","Developer."],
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
const IDS=["hero","about","skills","projects","experience","contact"],BG={or:"#FF3402",dk:"#080B16",li:"#18FF14"};
$("#nav").innerHTML=IDS.map(i=>`<a href="#${i}"><i><b>${i==="hero"?"Home":i[0].toUpperCase()+i.slice(1)}</b><b>${i==="hero"?"Home":i[0].toUpperCase()+i.slice(1)}</b></i></a>`).join("");
let n=0;$("#big").setAttribute("aria-label",D.headline.join(" "));
$("#big").innerHTML=D.headline.map(l=>`<span class="ln" aria-hidden="true">${[...l].map(c=>`<span class="ch" style="--i:${n++}">${c}</span>`).join("")}</span>`).join("");
$("#intro").innerHTML=`<h1>${D.hello}</h1><p>${D.intro}</p>`;
$("#foot").innerHTML=`<a class="cue" href="#about" style="border:0;margin:0">Explore my world <span>↓</span></a><div class="mono"><a href="${D.github}">GitHub</a><a href="${D.linkedin}">LinkedIn</a><a href="mailto:${D.email}">Email</a></div>`;
$("#ab").innerHTML=`<h2>About</h2><img class="me" src="photo.jpg" alt="${D.name}" onerror="this.remove()"><p class="lead">${D.aboutLead}</p>${D.about.map(p=>`<p>${p}</p>`).join("")}<ul class="facts">${D.facts.map(f=>`<li><span class="mono">${f[0]}</span><span>${f[1]}</span></li>`).join("")}</ul>`;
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
addEventListener("scroll",()=>{const p=Math.min(1,scrollY/innerHeight);bigEl.style.transform=`translateY(-50%) translateX(${-p*90}px)`;bigEl.style.opacity=1-p*.9;introEl.style.opacity=1-p*1.3},{passive:true});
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
const w=$("#wipe"),k=el.dataset.bg;w.textContent=title(id);w.style.background=k==="dk"?BG.li:BG.dk;w.style.color=k==="dk"?BG.dk:BG[k];w.style.visibility="visible";
const move=(from,to)=>w.animate([{transform:`translateY(${from})`},{transform:`translateY(${to})`}],{duration:450,easing:"cubic-bezier(.7,0,.2,1)",fill:"forwards"}).finished;
try{await move("101%","0%");
const items=id==="hero"?[]:[...el.querySelectorAll("h2,#ab>*,#sk>div,#pr>.card,#ex>li,#ct>*")];items.forEach(x=>x.classList.add("sl"));
document.documentElement.style.scrollSnapType="none";scrollTo({top:el.offsetTop,behavior:"instant"});history.pushState(null,"","#"+id);
await new Promise(r=>setTimeout(r,220));
items.forEach(x=>x.classList.add("shown"));setTimeout(()=>items.forEach(x=>x.classList.remove("sl","shown")),1700);
await move("0%","-101%")}finally{w.style.visibility="hidden";w.getAnimations().forEach(n=>n.cancel());document.documentElement.style.scrollSnapType="";busy=false}});
/* 3D chrome sculpture */
try{
const cv=$("#gl"),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(38,1,.1,60);C.position.z=9;
/* studio reflections: dark room with orange, lime and white light strips */
const ec=document.createElement("canvas");ec.width=1024;ec.height=512;const x=ec.getContext("2d");
x.fillStyle="#05070f";x.fillRect(0,0,1024,512);
const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,"rgba(255,52,2,.95)");g.addColorStop(.4,"rgba(255,52,2,0)");g.addColorStop(.65,"rgba(24,255,20,0)");g.addColorStop(1,"rgba(24,255,20,.9)");x.fillStyle=g;x.fillRect(0,0,1024,512);
x.fillStyle="#fff";[[70,140,130,28],[360,190,220,14],[690,110,100,80],[880,250,150,16],[520,60,160,20]].forEach(r=>x.fillRect(r[0],r[1],r[2],r[3]));
x.fillStyle="#18FF14";x.fillRect(240,330,320,14);x.fillRect(800,380,120,40);
const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(10,48,24),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(ec),side:THREE.BackSide})));
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(es,0,.1,100).texture;
const chrome=new THREE.MeshStandardMaterial({color:0xc8cde0,metalness:1,roughness:.06,envMapIntensity:1.4});
const dark=new THREE.MeshStandardMaterial({color:0x080B16,metalness:.7,roughness:.12,envMapIntensity:1.2});
const lime=new THREE.MeshStandardMaterial({color:0x18FF14,emissive:0x18FF14,emissiveIntensity:.7,roughness:.3});
const sc=new THREE.Group();S.add(sc);
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.1,.4,320,56,2,3),chrome);sc.add(knot);
[[2.5,0],[3.1,1.1]].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r[0],.018,8,200),new THREE.MeshBasicMaterial({color:0x18FF14}));m.rotation.x=1.2+i*.5;m.rotation.y=r[1];sc.add(m)});
const orbs=[],mats=[chrome,dark,lime];
for(let i=0;i<12;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(.14+(i%3)*.06,32,24),mats[i%3]);o.userData={a:i*.52,r:2.6+(i%4)*.25,sp:.25+(i%5)*.05,tl:i*.4,s:1};sc.add(o);orbs.push(o)}
/* layout targets per section: x, y, scale */
const T=[[-.7,0,.85],[3.4,-.2,.8],[4.8,2.1,.42],[4.4,2.2,.4],[4.3,0,.7],[3.6,.2,.9]];
function tgt(i){const m=innerWidth<760;return m?(i===0?[0,1.6,.52]:[1.2,3.1,.26]):T[i]}
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}size();addEventListener("resize",size);
let mx=0,my=0,hov=null,spin=0;const rc=new THREE.Raycaster(),v2=new THREE.Vector2(),tip=$("#tip");
const over=e=>e.target.closest&&e.target.closest("nav,a,.card,.intro,.foot");
function pick(e){v2.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);rc.setFromCamera(v2,C);const h=rc.intersectObjects(orbs.concat(knot),false)[0];return h?h.object:null}
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;hov=over(e)?null:pick(e);cv.parentNode.style.cursor=document.body.style.cursor=hov?"pointer":"";if(hov){tip.textContent=hov===knot?"Spin me":"Poke";tip.style.left=e.clientX+"px";tip.style.top=e.clientY+"px";tip.style.opacity=1}else tip.style.opacity=0});
addEventListener("click",e=>{if(!over(e)&&pick(e))spin=.12});
let t=0;const lp=(v,to,k)=>v+(to-v)*k;
(function loop(){requestAnimationFrame(loop);t+=reduce?0:.01;spin*=.95;
const q=tgt(cur),k=reduce?1:.06;sc.position.x=lp(sc.position.x,q[0],k);sc.position.y=lp(sc.position.y,q[1]+Math.sin(t)*.12,k);sc.scale.setScalar(lp(sc.scale.x,q[2],k));
sc.rotation.y=lp(sc.rotation.y,mx*.5,.05);sc.rotation.x=lp(sc.rotation.x,my*.3,.05);
knot.rotation.y=t*.45+scrollY*.002+spin*20;knot.rotation.x=t*.25;
orbs.forEach(o=>{const u=o.userData,a=u.a+t*u.sp;o.position.set(Math.cos(a)*u.r,Math.sin(a*.7+u.tl)*1.3,Math.sin(a)*u.r*.6);o.scale.setScalar(lp(o.scale.x,hov===o?2:1,.15))});
R.render(S,C)})();
}catch(e){$("#gl")&&$("#gl").remove()}
