const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Projects. Screenshot: img:"shots/naam.jpg" | link: live:"https://..." ---------- */
const gh = r => "https://github.com/MARIAHUSSAIN123/" + r;
const featured = [
 {t:"Sahulat FraudGuard AI",tag:"AI · Hackathon",d:"Payment risk dashboard that scores transactions for fraud, built for Sahulat FemHack 2026 with Streamlit and SQLite.",h:230,img:"shots/sahulat-anim.webp",code:gh("sahulat-app"),live:"https://sahulat-app-5toy7srzsqmxklpm6fzd8n.streamlit.app/"},
 {t:"Support Flow",tag:"Web app",d:"AI support desk: ticket triage, agent dashboard and live workflow demo.",h:265,img:"shots/support-anim.webp",code:gh("support-flow-frontend"),live:"https://support-flow-frontend-rho.vercel.app/"},
 {t:"Mezbaan",tag:"Client work · Food ordering",d:"Restaurant website for a Karachi eatery with delivery or pick-up selection, menu, cart and WhatsApp contact.",h:215,img:"shots/mezbaan-anim.webp",live:"https://mezbaan-frontend.vercel.app/"},
 {t:"Deluxe Travel Express",tag:"Client · Booking system",d:"Luxury intercity travel booking for Canada, frontend and backend.",img:"shots/travel.webp",code:gh("deluxetravelexpress"),live:"https://www.deluxetravelexpress.com"},
 {t:"Pro Master Cleaning",tag:"Client · Canada",d:"Website for a cleaning and building maintenance company.",img:"shots/promaster.webp",code:gh("pro-master-frontend"),live:"https://www.masterprocleaning.ca"},
 {t:"Lyyvora",tag:"Client · Business",d:"Custom business website with advanced UI and animations.",img:"shots/lyyvora-anim.webp",live:"https://marvelous-creponne-531960.netlify.app/",code:gh("client-project"),h:260},
 {t:"AI & Data Science Book",tag:"RAG chatbot",d:"English and Roman Urdu book with an AI tutor, built with Docusaurus, Gemini and Qdrant.",img:"shots/ai-book-anim.webp",h:250,code:gh("rag-chatbot-book"),live:"https://rag-chatbot-book-two.vercel.app/"},
 {t:"Modern Web App Book",tag:"RAG chatbot",d:"4 modules and 81 topics, with a tutor that explains any topic with examples.",img:"shots/web-book-anim.webp",h:200,code:gh("web-App-book-rag"),live:"https://web-app-book-rag.vercel.app/"},
 {t:"Hackathon Data Science App",tag:"AI & Data · Hackathon",d:"Food delivery analytics on 38,964 records: cleaning, charts, insights and a chatbot, built with Streamlit.",img:"shots/hackathon-anim.webp",code:gh("Hackhaton-project-"),live:"https://mariahussain123-hackhaton-project--app-jodx46.streamlit.app/"},
 {t:"Fire & Smoke Detection",tag:"AI · Computer vision",d:"MobileNetV2 transfer learning that classifies fire, smoke and normal images.",img:"shots/fire-anim.webp",h:210,code:gh("fire-smoke-deployment"),live:"https://fire-smoke-deployment-kdbt29frokyfxupphytqdi.streamlit.app/"},
 {t:"Makeup Website",tag:"React",d:"Beauty services website with a cart.",img:"shots/makeup.webp",code:gh("makeup-with-react"),live:"https://makeup-with-react.vercel.app/"}
];
const projects = [
 {t:"Resume Generator",c:"web",d:"CV builder with live preview",code:gh("hackhaton-resume"),live:"https://hackhaton-resume.vercel.app/"},
 {t:"Complaint Portal",c:"web",d:"Authentication and database",code:gh("complain-portal"),live:"https://complain-portal-eight.vercel.app/"},
 {t:"Chat Application",c:"web",d:"Realtime messaging with Firebase",code:gh("chatapp-firebase"),live:"https://taupe-froyo-e78f23.netlify.app/"},
 {t:"Quiz App with Timer",c:"web",d:"Timer and backend",code:gh("Quiz-app"),live:"https://funny-lolly-2f0c2b.netlify.app/"},
 {t:"Quiz App 2026",c:"web",d:"Instant scoring",code:gh("quiz-app-2026"),live:"https://quiz-app-2026-wine.vercel.app/"},
];
const links=p=>(p.live?`<a href="${p.live}" target="_blank" rel="noopener">Live ↗</a>`:"")+(p.code?`<a href="${p.code}" target="_blank" rel="noopener">Code ↗</a>`:"");
function draw(f="all"){$("#list").innerHTML=projects.filter(p=>f==="all"||p.c===f).map(p=>`<div class="line"><h3>${p.t}</h3><p>${p.d}</p><span>${links(p)}</span></div>`).join("")}
draw();
$$("#tabs button").forEach(b=>b.onclick=()=>{$$("#tabs button").forEach(x=>x.classList.toggle("on",x===b));draw(b.dataset.f)});

/* ---------- Laptop showcase: scroll se website chalti hai ---------- */
const work=$("#work"),screen=$("#screen"),laptop=$("#laptop");let cur=-1;
screen.innerHTML=featured.map(p=>`<div class="page" style="--h:${p.h||30}"><div class="ph"><b>${p.t}</b><span>${p.tag}</span></div>${p.img?`<img src="${p.img}" alt="${p.t} website" onload="this.parentNode.classList.add('has')" onerror="this.remove()">`:""}${p.video?`<video src="${p.video}" muted loop playsinline preload="metadata" onloadeddata="this.parentNode.classList.add('has')" onerror="this.remove()"></video>`:""}</div>`).join("");
const playing=()=>[...screen.children].forEach(c=>{const v=c.querySelector("video");if(v)c.classList.contains("on")?v.play().catch(()=>{}):v.pause()});
$("#dots").innerHTML=featured.map((p,i)=>`<button aria-label="${p.t}"></button>`).join("");
/* auto slider: scroll ki zaroorat nahi */
const DUR=4500,N=featured.length;let t=0,last=0,seen=false;
function show(n){
  cur=(n+N)%N;t=0;const p=featured[cur];
  $("#ptag").textContent=String(cur+1).padStart(2,"0")+" / "+String(N).padStart(2,"0")+" · "+p.tag;
  $("#ptitle").textContent=p.t;$("#pdesc").textContent=p.d;$("#plinks").innerHTML=links(p);
  [...screen.children].forEach((c,k)=>c.classList.toggle("on",k===cur));
  $$("#dots button").forEach((b,k)=>b.classList.toggle("on",k===cur));playing();
  const img=screen.children[cur].querySelector("img");if(img)img.style.transform="";
}
function tick(now){
  const dt=Math.min(100,now-(last||now));last=now;
  if(seen&&!calm&&!document.querySelector("#zoom.on")){
    t+=dt;if(t>=DUR)show(cur+1);
    const img=screen.children[cur].querySelector("img");
    if(img)img.style.transform=`translateY(${-Math.max(0,img.offsetHeight-screen.clientHeight)*Math.max(0,Math.min(1,(t/DUR-.08)/.84))}px)`;
  }
  requestAnimationFrame(tick);
}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;laptop.style.setProperty("--open",seen||calm?1:0)},{threshold:.35}).observe(work);
$$("#dots button").forEach((b,i)=>b.onclick=()=>show(i));
let x0=null,y0=0;
work.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
work.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(cur+(dx<0?1:-1))},{passive:true});
show(0);requestAnimationFrame(tick);

/* ---------- Liquid silk background (WebGL) ---------- */
(()=>{const c=$("#silk"),g=c.getContext("webgl");if(!g)return;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o};
const p=g.createProgram();g.attachShader(p,sh(35633,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));
g.attachShader(p,sh(35632,`precision mediump float;uniform vec2 r,m;uniform float t;
void main(){vec2 u=(gl_FragCoord.xy*2.-r)/r.y;u+=m*.15;
for(float i=1.;i<5.;i++){u.x+=.55/i*sin(i*1.7*u.y+t*.35);u.y+=.45/i*cos(i*1.4*u.x+t*.27);}
float a=.5+.5*sin(u.x+u.y*1.6),b=pow(.5+.5*sin(u.x*2.3-u.y),5.);
vec3 col=mix(vec3(.02,.01,.035),vec3(.06,.14,.62),a*a*a);col+=vec3(.48,.30,1.)*b*a*.75;
float v=1.-.35*length((gl_FragCoord.xy-.5*r)/r.y);gl_FragColor=vec4(col*v,1.);}`));
g.linkProgram(p);g.useProgram(p);g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
const U=n=>g.getUniformLocation(p,n),R=U("r"),T=U("t"),M=U("m");let mx=0,my=0,on=true;
const fit=()=>{c.width=c.offsetWidth*.5;c.height=c.offsetHeight*.5;g.viewport(0,0,c.width,c.height)};fit();addEventListener("resize",()=>{fit();if(calm)f(8000)});
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=.5-e.clientY/innerHeight});
function f(t){g.uniform2f(R,c.width,c.height);g.uniform2f(M,mx,my);g.uniform1f(T,t/1000);g.drawArrays(4,0,3);if(!calm&&on)requestAnimationFrame(f)}
new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was)requestAnimationFrame(f)}).observe(c);
requestAnimationFrame(f)})();

/* ---------- 3D skill orbit, parallax, spotlight, loader ---------- */
const orbit=$("#orbit"),skills=["React","Python","Node.js","MongoDB","AI","Deep Learning","Firebase","JavaScript","Gemini","Express"];
orbit.innerHTML=skills.map(s=>`<i>${s}</i>`).join("");const chips=[...orbit.children];
function spin(t){
  const R=Math.min(innerWidth*.42,430);
  chips.forEach((c,i)=>{const a=(calm?0:t/4500)+i/chips.length*Math.PI*2,z=Math.sin(a),s=.75+.3*(z+1)/2;
    c.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*R}px,${z*70-Math.cos(a)*40}px) scale(${s})`;
    c.style.zIndex=z>0?4:1;c.style.opacity=.45+.55*(z+1)/2});
  if(!calm)requestAnimationFrame(spin)}
spin(0);
addEventListener("pointermove",e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5,s=document.documentElement.style;
  s.setProperty("--mx",e.clientX+"px");s.setProperty("--my",e.clientY+"px");if(!calm){s.setProperty("--px",x);s.setProperty("--py",y)}});
/* ---------- Opening: 3D shatranj, ghora board tor deta hai ---------- */
(()=>{
  let done=false;
  const finish=()=>{if(done)return;done=true;document.body.classList.add("ready");document.body.classList.remove("locked");setTimeout(()=>$("#loader").remove(),1200)};
  $("#skip").onclick=finish;
  if(calm){finish();return}
  document.body.classList.add("locked");
  let started=false;setTimeout(()=>{if(!started)finish()},6000);
  const lib=document.createElement("script");lib.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";lib.onerror=finish;
  lib.onload=()=>{const me=new Image();me.onerror=finish;me.onload=()=>{if(done)return;try{run(me)}catch(e){console.error(e);finish()}};me.src="maria-cut.webp"};
  document.head.append(lib);
  function run(me){
    started=true;
    const T=THREE,W=innerWidth,H=innerHeight,R=new T.WebGLRenderer({canvas:$("#intro"),antialias:true});
    R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(W,H,false);R.setClearColor(0x07050a);
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,200),far=Math.max(15,5/(Math.tan(Math.PI/9)*W/H));
    scene.add(new T.HemisphereLight(0x9fd8ff,0x140a30,.75));
    const sun=new T.DirectionalLight(0xffffff,.85);sun.position.set(4,9,6);scene.add(sun);
    const glow=new T.PointLight(0x7b4dff,1.6,30);glow.position.set(-4,3,2);scene.add(glow);
    const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)},rnd=(a,b)=>a+Math.random()*(b-a);
    const std=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.35,metalness:.25},o));
    /* board */
    const box=new T.BoxGeometry(.96,.4,.96),light=std(0xcfefff),dark=std(0x1b3aa8),tiles=[];
    for(let r=0;r<8;r++)for(let k=0;k<8;k++){const m=new T.Mesh(box,(r+k)%2?dark:light);m.userData={x:k-3.5,z:r-3.5,d:(r+k)*.035};scene.add(m);tiles.push(m)}
    /* ghora */
    const gold=std(0x7b4dff,{metalness:.55,roughness:.25,emissive:0x1a0a55}),knight=new T.Group();
    knight.add(new T.Mesh(new T.LatheGeometry([[0,0],[.55,0],[.55,.12],[.42,.2],[.34,.45],[0,.45]].map(p=>new T.Vector2(p[0],p[1])),32),gold));
    const s=new T.Shape();s.moveTo(-.32,.4);
    [[-.38,.85],[-.2,1.2],[-.12,1.45],[-.02,1.68],[.08,1.45],[.28,1.36],[.6,1.02],[.52,.84],[.24,.93],[.08,.82],[.3,.55],[.32,.4]].forEach(p=>s.lineTo(p[0],p[1]));
    const head=new T.ExtrudeGeometry(s,{depth:.24,bevelEnabled:true,bevelSize:.05,bevelThickness:.06,bevelSegments:3});head.translate(0,0,-.12);
    knight.add(new T.Mesh(head,gold));knight.scale.setScalar(1.35);scene.add(knight);
    /* tasveer aur 3D naam */
    const flat=(w,h,draw)=>{const o=document.createElement("canvas");o.width=w;o.height=h;draw(o.getContext("2d"));const t=new T.CanvasTexture(o);return t};
    const plane=(tex,w,h,o={})=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(Object.assign({map:tex,transparent:true,depthWrite:false},o)));
    const hero=new T.Group();scene.add(hero);
    const sunDisc=new T.Mesh(new T.CircleGeometry(2.9,64),new T.MeshBasicMaterial({color:0x2164ff}));sunDisc.position.set(0,3.4,-1.6);hero.add(sunDisc);
    const ratio=me.width/me.height,ph=Math.min(7,9/ratio);
    const photo=plane(flat(me.width,me.height,x=>x.drawImage(me,0,0)),ph*ratio,ph);photo.position.set(0,ph/2-.9,-.6);hero.add(photo);
    const letters=[];
    [["MARIA",1.9,1.3],["HUSSAIN",1.35,-.25]].forEach(([word,size,y])=>{
      const step=size*.69,x0=-(word.length-1)*step/2;
      [...word].forEach((ch,i)=>{
        const tex=col=>flat(256,256,x=>{x.font="800 190px Arial Black, Arial, sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillStyle=col;x.fillText(ch,128,136,240)});
        const side=tex("#2450d8"),front=tex("#eafbff"),g=new T.Group();
        for(let n=0;n<10;n++){const m=plane(n<9?side:front,size,size);m.material.alphaTest=.5;m.material.depthWrite=true;m.position.z=n*.035;g.add(m)}
        g.userData={x:x0+i*step,y,n:letters.length};hero.add(g);letters.push(g);
      });
    });
    const moves=[[-2.5,2.5],[-1.5,.5],[.5,1.5],[.5,-.5]];let t0,boomed=false;
    requestAnimationFrame(function frame(ms){
      if(done){R.dispose();return}
      t0??=ms;const t=(ms-t0)/1000,b=Math.max(0,t-3.6);
      tiles.forEach(m=>{const u=m.userData,up=ease((t-u.d)/.45);
        if(!b){m.position.set(u.x,-.2-(1-up)*6,u.z);return}
        if(!u.v)u.v=[u.x*rnd(1.2,3),rnd(3,11),u.z*rnd(1.2,3),rnd(-6,6),rnd(-6,6)];
        const v=u.v;m.position.set(u.x+v[0]*b,-.2+v[1]*b-6*b*b,u.z+v[2]*b);m.rotation.set(v[3]*b,0,v[4]*b)});
      /* ghore ki chaalein, phir ooncha jump */
      const m=Math.max(0,Math.min(2.999,(t-.9)/.6)),i=m|0,f=ease(m-i),[x1,z1]=moves[i],[x2,z2]=moves[i+1];
      knight.position.set(x1+(x2-x1)*f,Math.sin(f*Math.PI)*1.5,z1+(z2-z1)*f);
      if(t>2.75){const q=Math.min(1,(t-2.75)/.85);knight.position.set(.5*(1-q),Math.sin(q*Math.PI)*4.2,-.5*(1-q));knight.rotation.y=q*Math.PI*4}
      knight.visible=t>.5&&!b;
      if(b&&!boomed){boomed=true;glow.intensity=7}
      glow.intensity+=(1.6-glow.intensity)*.08;
      hero.visible=b>0;const rise=ease(b/1.1);
      hero.position.y=(1-rise)*-7;sunDisc.scale.setScalar(ease((b-.2)/.8)||.001);
      letters.forEach(g=>{const u=g.userData,a=ease((t-4.2-u.n*.08)/.6);g.visible=a>0;
        g.position.set(u.x,u.y,1.2+(1-a)*9);g.rotation.y=(1-a)*Math.PI*1.5+Math.sin(t*1.6+u.n*.4)*.18*a});
      const k=ease((t-3.6)/1.2),shake=b&&b<.45?(0.45-b)*.7:0;
      cam.position.set(rnd(-shake,shake)+Math.sin(t*.6)*1.2*(1-k*.5),far*.62*(1-k)+2.2*k+rnd(-shake,shake),far*.78*(1-k)+far*k);
      cam.lookAt(0,1.8*k,0);
      R.render(scene,cam);
      $("#solving").textContent=t<3.6?"> your move\u2026":t<5?"> checkmate \u2713":"Full Stack Developer \u00b7 AI Data Engineer";
      if(t<7.6)requestAnimationFrame(frame);else finish();
    });
  }
})();

/* ---------- Small effects ---------- */
const roles=["living websites","smart AI products","real client results","future developers"];
let n=0;
if(!calm)setInterval(()=>{const el=$("#rotate");el.classList.add("out");setTimeout(()=>{el.textContent=roles[++n%roles.length];el.classList.remove("out")},350)},2600);
$("#track").innerHTML+=$("#track").innerHTML;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.05});
$$(".reveal").forEach(s=>io.observe(s));
$("#menu").onclick=()=>$("#menu").setAttribute("aria-expanded",$("#links").classList.toggle("open"));
$("#links").onclick=()=>$("#links").classList.remove("open");

/* ---------- Contact ---------- */
$("#form").onsubmit=e=>{
  e.preventDefault();const f=e.target,msg=`Hi Maria, I'm ${f.n.value}.\n\n${f.m.value}`;
  if(e.submitter.value==="wa")open("https://wa.me/923352374683?text="+encodeURIComponent(msg),"_blank");
  else location.href=`mailto:mariahussain021@gmail.com?subject=Project enquiry from ${encodeURIComponent(f.n.value)}&body=${encodeURIComponent(msg)}`;
};

/* ---------- Speaking assistant ---------- */
let history=[],muted=false,busy=false;
const chat=$("#chat"),log=$("#log"),q=$("#q"),synth=window.speechSynthesis;
const openChat=()=>{chat.hidden=false;q.focus()};
const quiet=()=>{synth&&synth.cancel();document.body.classList.remove("speaking")};
function speak(text){
  if(!synth||muted)return;quiet();
  const u=new SpeechSynthesisUtterance(text.replace(/[\u{1F300}-\u{1FAFF}*_#`]/gu,""));u.lang="en-US";u.rate=.95;
  u.onstart=()=>document.body.classList.add("speaking");u.onend=u.onerror=()=>document.body.classList.remove("speaking");
  synth.speak(u);
}
const add=(cls,text)=>{const p=document.createElement("p");p.className=cls;p.textContent=text;log.append(p);log.scrollTop=log.scrollHeight;return p};
async function send(message){
  if(!message||busy)return;busy=true;openChat();quiet();add("me",message);q.value="";const b=add("bot","✨ Thinking…");
  try{
    const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message,history})});
    const data=await r.json();if(!r.ok||!data.success)throw new Error(data.message);
    const reply=String(data.reply).replace(/\*\*/g,"");b.textContent=reply;speak(reply);
    history=[...history,{role:"user",content:message},{role:"assistant",content:data.reply}].slice(-12);
  }catch(err){console.error(err);b.textContent="⚠️ Sorry, I can't connect to the AI right now."}
  busy=false;log.scrollTop=log.scrollHeight;
}
$$("[data-open]").forEach(b=>b.onclick=openChat);
$$("[data-q]").forEach(b=>b.onclick=()=>send(b.dataset.q));
$("#close").onclick=()=>{chat.hidden=true;quiet()};
$("#mute").onclick=e=>{muted=!muted;e.target.textContent=muted?"🔇":"🔊";if(muted)quiet()};
$("#ask-form").onsubmit=e=>{e.preventDefault();send(q.value.trim())};

const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)$("#mic").hidden=true;else{
  const rec=new SR();rec.lang="en-US";
  rec.onresult=e=>send(e.results[0][0].transcript);
  rec.onend=rec.onerror=()=>$("#mic").classList.remove("on");
  $("#mic").onclick=()=>{quiet();try{rec.start();$("#mic").classList.add("on")}catch{rec.stop()}};
}

/* ---------- Ask: waveform aur typing demo ---------- */
$(".wave").innerHTML=Array.from({length:28},(_,i)=>`<i style="animation-delay:${-(i*37%90)/100}s"></i>`).join("");
const asks=["What projects has Maria built?","Maria ne AI mein kya kaam kiya hai?","How can I hire Maria?"];
if(calm)$("#demoq").textContent=asks[0];else{let a=0,c=0,back=false;(function type(){
  const s=asks[a];c+=back?-1:1;$("#demoq").textContent=s.slice(0,c);let ms=back?25:65;
  if(c===s.length){back=true;ms=1600}else if(c===0){back=false;a=(a+1)%asks.length}
  setTimeout(type,ms)})()}
/* ---------- Service cards: 3D tilt + roshni ---------- */
$$(".svc").forEach(el=>{el.onpointermove=e=>{if(calm||e.pointerType!=="mouse")return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.setProperty("--x",x*100+"%");el.style.setProperty("--y",y*100+"%");el.style.transform=`rotateY(${(x-.5)*12}deg) rotateX(${(.5-y)*12}deg)`};el.onpointerleave=()=>el.style.transform=""});
/* ---------- Journey: line scroll ke saath bharti hai ---------- */
const time=$("#time");
function journey(){const r=time.getBoundingClientRect(),mark=innerHeight*.75;time.style.setProperty("--fill",Math.max(0,Math.min(1,(mark-r.top)/r.height)));
  [...time.children].forEach(li=>li.classList.toggle("on",calm||li.getBoundingClientRect().top<mark))}
journey();addEventListener("scroll",journey,{passive:true});

;(()=>{const css=document.createElement("style");css.textContent=`.zoomable{cursor:zoom-in;transition:transform .25s,box-shadow .25s}.zoomable:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 18px 50px #3d7bff66}#zoom{position:fixed;inset:0;z-index:9999;display:none;place-items:center;background:#05061aee;cursor:zoom-out}#zoom.on{display:grid}#zoom>*{max-width:92vw;max-height:86vh;border-radius:14px;box-shadow:0 0 60px #7b4dff88}`;document.head.append(css);
const z=document.createElement("div");z.id="zoom";document.body.append(z);const close=()=>{z.className="";z.innerHTML=""};z.onclick=close;addEventListener("keydown",e=>e.key==="Escape"&&close());
const pick=t=>t.closest&&t.closest("img[src*='shots/'],video");
addEventListener("mouseover",e=>{const m=pick(e.target);m&&m.classList.add("zoomable")});
addEventListener("click",e=>{const m=pick(e.target);if(!m||z.contains(m))return;e.preventDefault();const c=m.cloneNode();c.removeAttribute("style");c.removeAttribute("class");if(c.tagName==="VIDEO"){c.muted=c.loop=c.autoplay=c.controls=true}z.append(c);z.className="on"},true)})();

;(()=>{const el=document.getElementById("typed");if(!el||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const w=["build web apps.","train ML models.","make RAG chatbots.","teach developers."];let i=0,n=w[0].length,del=true;(function tick(){n+=del?-1:1;el.textContent=w[i].slice(0,n);let t=del?35:75;if(!del&&n===w[i].length){del=true;t=1600}else if(del&&n===0){del=false;i=(i+1)%w.length;t=250}setTimeout(tick,t)})()})();

;(()=>{const g=document.querySelector(".giant");if(!g)return;const fit=()=>{g.style.fontSize="100px";const r=document.createRange();r.selectNodeContents(g);const w=r.getBoundingClientRect().width;if(w)g.style.fontSize=Math.min(100*g.parentElement.clientWidth*.94/w,g.parentElement.clientHeight*.46)+"px"};fit();addEventListener("resize",fit);document.fonts&&document.fonts.ready.then(fit)})();
