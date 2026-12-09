const $ = id => document.getElementById(id);
const sections = ["hero","hub","letters","cake","garden","finale"];
function show(id){
  sections.forEach(s=>$(s).classList.toggle("hidden",s!==id));
  window.scrollTo({top:0,behavior:"smooth"});
  if(id==="finale") confettiBurst(window.innerWidth/2,window.innerHeight/2,45);
}
$("enterBtn").addEventListener("click",()=>{burstAt(window.innerWidth/2,window.innerHeight*.43,55);setTimeout(()=>show("hub"),350);});
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.open)));
document.querySelectorAll("[data-back]").forEach(b=>b.addEventListener("click",()=>show("hub")));
$("againBtn").addEventListener("click",()=>show("hub"));

const letters=[
["A little birthday wish","Today is all about you.","Happy Birthday, my love. Today the world gets to celebrate the beautiful person you are, but I hope you know that I feel lucky to celebrate you every single day. I wish you a year filled with soft mornings, happy surprises, brave dreams and countless reasons to smile. You deserve all the beautiful things life can offer."],
["The way you make me feel","You make ordinary days magical.","Somehow, even the simplest moments feel special when you are part of them. A little conversation, a random laugh, or just knowing you are there can turn an ordinary day into my favourite memory. You bring a kind of happiness into my life that is difficult to explain, but impossible not to feel."],
["One of a kind","There is nobody quite like you.","Your heart, your smile, your little habits, your way of seeing the world — all the things that make you you are precious to me. Please never feel that you have to become someone else to be loved. You are already wonderful, exactly as you are, and I hope you always see even a little of what I see in you."],
["Your smile","Please keep that smile forever.","If I could wish one thing for you, it would be that life gives you a million reasons to smile. I hope the hard days become lighter, your worries become smaller, and your happiest moments become more frequent. And when you forget how amazing you are, I hope I can remind you."],
["My favourite person","You have a special place in my heart.","There are many people in this world, but you have a place in my heart that belongs only to you. It is made of little memories, silly jokes, meaningful talks and all the moments that made me care about you more. No fancy words can fully explain how much you mean to me."],
["A thousand little things","I love the little things about you.","I love the details that might seem small to everyone else: the way you talk when you are excited, the expressions on your face, your laughter, your kindness and all your tiny quirks. Those little things are not little to me. They are pieces of the person who makes my world brighter."],
["Your dreams","May every dream find its way to you.","I hope you never stop dreaming big. May you find the courage to chase what makes your heart feel alive, the strength to keep going when things get difficult, and the right people to cheer you on. I will always want to see you grow, shine and become everything you hope to be."],
["A gentle reminder","You are more than enough.","On days when you doubt yourself, remember that your worth is not measured by achievements, appearance, mistakes or anybody else's opinion. You are valuable simply because you are you. Be gentle with yourself, give yourself the same kindness you give others, and never forget how deserving you are of love."],
["Our memories","I keep the little moments close.","Some memories are like tiny treasures. They may look ordinary from the outside, but they mean so much because they are connected to you. I hope we keep making more of them: laughing over silly things, sharing stories, celebrating wins and finding happiness in the smallest moments."],
["When life gets busy","I hope you always feel supported.","Life will not always be perfect, and not every day will go according to plan. But I hope you never feel that you have to face everything alone. You deserve patience, understanding, respect and a safe place to be yourself. I want to be someone who adds peace and encouragement to your life."],
["Your beautiful heart","Your kindness is a quiet superpower.","The way you care, the way you notice things and the way you make people feel seen are beautiful parts of you. Please protect that soft heart, but never think it makes you weak. Kindness takes courage, and the world needs more of the warmth you carry."],
["A wish for this year","More joy, more adventures, more you.","May this new chapter bring spontaneous laughter, beautiful places, exciting opportunities, peaceful nights and unforgettable experiences. May you surprise yourself with how much you can do. I hope this year feels like a fresh page full of colour, hope and lovely possibilities."],
["If I could wrap up a gift","I would give you all the happiness.","If happiness could be wrapped in a box, I would fill it to the top for you. I would add confidence for your difficult days, peace for your busy thoughts, courage for your big decisions and laughter for every ordinary afternoon. Since I cannot wrap all of that, I am sending this wish with all my heart."],
["A promise from my heart","I will keep choosing kindness.","You deserve love that listens, respects, encourages and makes room for you to grow. I hope the people around you always treat your feelings with care. And I promise to keep learning how to show up with honesty, patience and kindness, because your happiness and peace matter."],
["The last page, not the last wish","This little universe is always yours.","Fifteen pages can never hold everything I want to say. So let this be a reminder you can return to whenever you need it: you are loved, you are appreciated, and your presence makes life more beautiful. Happy Birthday once again, my sweetest girl. Keep shining, today and always. ♡"]
];
let pageIndex=0,startX=0,startY=0;
const sheet=$("letterSheet");
function drawLetter(){
 const l=letters[pageIndex];
 $("letterKicker").textContent=l[0];$("letterTitle").textContent=l[1];$("letterText").textContent=l[2];
 $("letterNumber").textContent=String(pageIndex+1).padStart(2,"0");
 $("paperNumber").textContent=String(pageIndex+1).padStart(2,"0")+" / 15";
 $("progressBar").style.width=((pageIndex+1)/15*100)+"%";
 $("prevLetter").disabled=pageIndex===0;$("nextLetter").textContent=pageIndex===14?"♡":"→";
}
function turnPage(dir){
 let n=pageIndex+dir;if(n<0||n>=15){if(dir>0&&pageIndex===14)show("finale");return}
 sheet.classList.add(dir>0?"turn-next":"turn-prev");
 setTimeout(()=>{pageIndex=n;drawLetter();sheet.classList.remove("turn-next","turn-prev");},220);
}
$("prevLetter").addEventListener("click",()=>turnPage(-1));
$("nextLetter").addEventListener("click",()=>turnPage(1));
sheet.addEventListener("touchstart",e=>{startX=e.changedTouches[0].screenX;startY=e.changedTouches[0].screenY},{passive:true});
sheet.addEventListener("touchend",e=>{let dx=e.changedTouches[0].screenX-startX,dy=e.changedTouches[0].screenY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))turnPage(dx<0?1:-1)},{passive:true});
sheet.addEventListener("click",e=>{let r=sheet.getBoundingClientRect(),x=e.clientX-r.left;if(x>r.width*.78)turnPage(1);else if(x<r.width*.22)turnPage(-1)});
drawLetter();

// Candle interactions
const candles=[...document.querySelectorAll(".candle")];
candles.forEach(c=>c.addEventListener("click",()=>{c.classList.toggle("lit");burstAt(innerWidth/2,innerHeight*.57,7)}));
$("lightAll").addEventListener("click",()=>{candles.forEach(c=>c.classList.add("lit"));$("cakeMessage").textContent="Three little flames, three little wishes. Make yours come true. ♡"});
$("blowCandles").addEventListener("click",()=>{
 candles.forEach(c=>c.classList.remove("lit"));
 $("cakeMessage").textContent="Wish sent to the stars! May it come true, my love. ✨";
 confettiBurst(innerWidth/2,innerHeight*.55,65);
 setTimeout(()=>{if(!$("cake").classList.contains("hidden"))$("cakeMessage").textContent="Your wish is safe with the universe. Happy Birthday! ♡"},2400);
});

// Rose garden
document.querySelectorAll(".rose").forEach(r=>r.addEventListener("click",()=>{
 $("roseMessage").textContent=r.dataset.note;burstAt(innerWidth/2,innerHeight*.65,16);r.querySelector(".bloom").animate([{transform:"scale(.7) rotate(-20deg)"},{transform:"scale(1.3) rotate(12deg)"},{transform:"scale(1)"}],{duration:550,easing:"ease-out"});
}));
$("bloomAll").addEventListener("click",()=>{document.querySelectorAll(".rose .bloom").forEach((b,i)=>setTimeout(()=>b.animate([{scale:.5},{scale:1.4},{scale:1}],{duration:700}),i*110));$("roseMessage").textContent="Every rose in this garden blooms just for you. ♡";confettiBurst(innerWidth/2,innerHeight*.65,45)});

// Floating ambient particles and petals
let effectsOn=true;
function particle(){
 if(!effectsOn)return;
 const el=document.createElement("span");el.className="float-particle";el.textContent=["✧","♡","·","✦","❀"][Math.floor(Math.random()*5)];
 el.style.left=Math.random()*100+"vw";el.style.fontSize=(8+Math.random()*18)+"px";el.style.animationDuration=(9+Math.random()*13)+"s";el.style.setProperty("--drift",(Math.random()*180-90)+"px");
 $("particles").appendChild(el);setTimeout(()=>el.remove(),23000);
}
function petal(){
 if(!effectsOn)return;
 const el=document.createElement("span");el.className="petal";el.textContent=["✿","❀","♡"][Math.floor(Math.random()*3)];
 el.style.left=Math.random()*100+"vw";el.style.fontSize=(11+Math.random()*16)+"px";el.style.animationDuration=(9+Math.random()*10)+"s";el.style.setProperty("--drift",(Math.random()*240-120)+"px");
 document.body.appendChild(el);setTimeout(()=>el.remove(),20000);
}
setInterval(particle,260);setInterval(petal,850);
$("fxBtn").addEventListener("click",()=>{effectsOn=!effectsOn;$("fxBtn").innerHTML=effectsOn?'✧ <span>Effects on</span>':'✧ <span>Effects off</span>';if(!effectsOn){$("particles").innerHTML="";document.querySelectorAll(".petal").forEach(p=>p.remove())}});
function burstAt(x,y,n=24){
 for(let i=0;i<n;i++){let b=document.createElement("span");b.className="burst";b.textContent=["♡","✦","✧","♥"][Math.floor(Math.random()*4)];b.style.left=x+"px";b.style.top=y+"px";let a=Math.PI*2*i/n,d=35+Math.random()*100;b.style.setProperty("--x",Math.cos(a)*d+"px");b.style.setProperty("--y",Math.sin(a)*d+"px");document.body.appendChild(b);setTimeout(()=>b.remove(),1000)}
}
function confettiBurst(x,y,n){burstAt(x,y,n)}

// Soft ambient tone, only after explicit tap
let audioCtx=null,osc=null,gain=null,musicOn=false;
$("musicBtn").addEventListener("click",()=>{
 if(!musicOn){try{audioCtx=new(window.AudioContext||window.webkitAudioContext)();gain=audioCtx.createGain();gain.gain.value=.018;gain.connect(audioCtx.destination);osc=audioCtx.createOscillator();osc.type="sine";osc.frequency.value=261.63;osc.connect(gain);osc.start();musicOn=true;$("musicBtn").innerHTML="♫ <span>Music on</span>"}catch(e){$("musicBtn").innerHTML="♫ <span>Unavailable</span>"}}
 else{try{osc.stop();audioCtx.close()}catch(e){}musicOn=false;$("musicBtn").innerHTML="♫ <span>Music off</span>"}
});

// Three.js animated cloud kingdom wallpaper: layered pastel clouds, stars and a floating heart.
(function initThree(){
 if(!window.THREE)return;
 const canvas=$("sky"),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0xf1cbe6,.018);
 const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);camera.position.set(0,0,19);
 scene.add(new THREE.AmbientLight(0xffffff,1.8));
 const pinkLight=new THREE.PointLight(0xff9dcc,2.2,45);pinkLight.position.set(-5,5,8);scene.add(pinkLight);
 const lilacLight=new THREE.PointLight(0xc4a8ff,1.6,40);lilacLight.position.set(7,-4,5);scene.add(lilacLight);
 // layered cloud puffs, soft spheres with translucent pastel materials
 const cloudGroup=new THREE.Group();scene.add(cloudGroup);
 const cloudMatters=[0xffffff,0xffd9ee,0xdccafa,0xffc9e4].map(c=>new THREE.MeshStandardMaterial({color:c,transparent:true,opacity:.19,roughness:1,metalness:0}));
 for(let i=0;i<34;i++){
   const g=new THREE.SphereGeometry(1,18,14),m=new THREE.Mesh(g,cloudMatters[i%cloudMatters.length]),o=new THREE.Mesh(g,m);
   const s=.65+Math.random()*2.0;o.scale.set(s*1.7,s*.58,s*.45);o.position.set((Math.random()-.5)*34,(Math.random()-.5)*19,-4-Math.random()*13);o.userData={speed:.08+Math.random()*.17,baseY:o.position.y,phase:Math.random()*6};cloudGroup.add(o);
 }
 // star field
 const starGeo=new THREE.BufferGeometry(),starCount=1100,positions=new Float32Array(starCount*3);
 for(let i=0;i<starCount;i++){positions[i*3]=(Math.random()-.5)*42;positions[i*3+1]=(Math.random()-.5)*25;positions[i*3+2]=-Math.random()*25}
 starGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:.075,transparent:true,opacity:.9,sizeAttenuation:true}));scene.add(stars);
 // distant glowing cloud layers as additive sprites
 const glowGroup=new THREE.Group();scene.add(glowGroup);
 for(let i=0;i<12;i++){const mat=new THREE.SpriteMaterial({color:[0xffc4e2,0xe2c9ff,0xffffff][i%3],transparent:true,opacity:.12,blending:THREE.AdditiveBlending});const sp=new THREE.Sprite(mat);sp.position.set((Math.random()-.5)*26,(Math.random()-.5)*15,-8-Math.random()*8);sp.scale.set(5+Math.random()*7,2+Math.random()*4,1);glowGroup.add(sp)}
 let mouseX=0,mouseY=0,clock=new THREE.Clock();
 addEventListener("pointermove",e=>{mouseX=(e.clientX/innerWidth-.5)*2;mouseY=(e.clientY/innerHeight-.5)*2},{passive:true});
 addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
 function animate(){
   requestAnimationFrame(animate);let t=clock.getElapsedTime();
   cloudGroup.children.forEach((o,i)=>{o.position.x+=o.userData.speed*.003;if(o.position.x>22)o.position.x=-22;o.position.y=o.userData.baseY+Math.sin(t*.22+o.userData.phase)*.18});
   stars.material.opacity=.65+Math.sin(t*1.6)*.18;
   glowGroup.children.forEach((s,i)=>{s.material.opacity=.08+(.06*Math.sin(t*.5+i));s.position.y+=Math.sin(t*.15+i)*.0007});
   camera.position.x+=(mouseX*.65-camera.position.x)*.015;camera.position.y+=(-mouseY*.35-camera.position.y)*.015;camera.lookAt(0,0,0);
   renderer.render(scene,camera);
 }
 animate();
})();
