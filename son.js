// Musique et voix off. Les voix sont des fichiers prets a l'avance (regroupes dans voix/, table dans voix.js) ; un texte modifie est lu par la voix du telephone.
const Son=(()=>{
const o=REG.son=Object.assign({mus:55,voix:1,app:'auto'},REG.son);let ctx=null,gm,gv,piste='',elem={},src=null,jeton=0,fini=null,pret=false,der='',derLieu=null;const tampon=new Map();
const cle=t=>{let a=5381,b=52711;for(let i=0;i<t.length;i++){const k=t.charCodeAt(i);a=(a*33^k)>>>0;b=(b*31+k)>>>0}return a.toString(36)+b.toString(36)};
const LISTE=new Map((window.VOIX||'').split(' ').map(x=>x.split(':'))),paquets={};
const paquet=n=>paquets[n]=paquets[n]||fetch(`voix/w${n}.mp3`).then(r=>{if(!r.ok)throw Error('voix '+r.status);return r.arrayBuffer()}).catch(e=>{delete paquets[n];throw e});
// dans une partie a plusieurs, un seul appareil parle : la tablette si elle est la, sinon l'hote
const ici=()=>o.app=='oui'||o.app!='non'&&(!Salle.role||(Salle.role=='ecran'||Salle.role=='hote'&&!Salle.tv()));
function ouvre(){if(ctx){if(ctx.state!='running')ctx.resume().catch(()=>{});return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 ctx=new A();gm=ctx.createGain();gv=ctx.createGain();gm.gain.value=0;gv.gain.value=1.25;gm.connect(ctx.destination);gv.connect(ctx.destination);ctx.resume().catch(()=>{});pret=true;const p=piste;piste='';joue(p)}
const niveau=()=>ici()?Math.pow(o.mus/100,1.5)*(src?.32:1)*.95:0;
const dose=(s=.6)=>{if(ctx)gm.gain.setTargetAtTime(niveau(),ctx.currentTime,s/3)};
function joue(k){if(k==piste)return;const av=elem[piste];piste=k;if(!pret||!k)return;if(av){av.g.gain.setTargetAtTime(0,ctx.currentTime,.7);const a=av;setTimeout(()=>{if(elem[piste]!=a)a.a.pause()},3200)}
 if(!ici()||!o.mus)return;let e=elem[k];if(!e){const a=new Audio(`musique/${k}.mp3`);a.loop=true;a.preload='auto';const g=ctx.createGain();g.gain.value=0;ctx.createMediaElementSource(a).connect(g);g.connect(gm);e=elem[k]={a,g}}
 if(e.a.paused){if(k!='route')e.a.currentTime=0;e.a.play().catch(()=>{if(piste==k)piste=''})}e.g.gain.setTargetAtTime(1,ctx.currentTime,.8);dose()}
const relance=()=>{const p=piste;if(!ctx)return;if(!ici()||!o.mus){for(const k in elem)elem[k].a.pause();piste='';dose(.1);attend=p||attend;return}piste='';joue(p||attend||'route');dose()};let attend='';
function stop(){jeton++;try{src?.stop()}catch(e){}src=null;try{speechSynthesis?.cancel()}catch(e){}fini?.(false);fini=null;dose(1.2)}
async function fichier(k){if(tampon.has(k))return tampon.get(k);const[n,a,l]=LISTE.get(k).split('.').map(Number),d=(await paquet(n)).slice(a,a+l),b=await new Promise((x,y)=>ctx.decodeAudioData(d,x,y));tampon.set(k,b);if(tampon.size>5)tampon.delete(tampon.keys().next().value);return b}
const charge=t=>{const k=cle(t);if(pret&&o.voix&&ici()&&LISTE.has(k))fichier(k).catch(()=>{})};
function machine(t){return new Promise(r=>{const S_=window.speechSynthesis;if(!S_)return r(false);const V=S_.getVoices().filter(v=>/^fr/i.test(v.lang)),v=V.find(v=>/thomas|nicolas|paul|henri|claude|jacques|male/i.test(v.name))||V[0];if(!v)return r(false);const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.pitch=.35;u.rate=.86;u.onend=()=>r(true);u.onerror=()=>r(false);S_.speak(u);setTimeout(()=>r(true),3000+t.length*110)})}
// renvoie true quand le texte a ete lu jusqu'au bout, false s'il a ete coupe ou ne peut pas etre lu
async function lire(t,secours=true){stop();if(!pret||!o.voix||!ici()||!t||document.hidden)return false;const j=jeton,k=cle(t);if(!LISTE.has(k)){if(!secours)return false;src={stop(){}};dose(.4);const r=await machine(t);if(j==jeton){src=null;dose(1.2)}return r&&j==jeton}
 try{const b=await fichier(k);if(j!=jeton)return false;const s=ctx.createBufferSource();s.buffer=b;s.connect(gv);src=s;dose(.4);const ok=await new Promise(r=>{fini=r;s.onended=()=>r(true);s.start()});if(j==jeton){src=null;fini=null;dose(1.2)}return ok&&j==jeton}catch(e){console.warn('voix',e);src=null;return false}}
// appele a chaque changement d'ecran : bonne musique, et lecture du texte nouveau
function suis(){const e=ecran,f=e=='combat'&&S?.f,boss=f&&f.en.some(x=>['monarque','corvolan'].includes(x.k));const m=f&&!f.fin?boss?'monarque':'combat':['menu','recit'].includes(e)?'monarque':'route';attend=m;joue(m);
 if(e=='recit')return;let t='',sec=true;if(e=='ev'&&S?.ev)t=S.ev.res||(S.ev.k?EV[S.ev.k].x:S.ev.x);else if(f){sec=false;t=f.dit||'';if(!LISTE.has(cle(t))){const i=t.indexOf(' !');t=i>0?t.slice(0,i+2):t}if(!LISTE.has(cle(t)))return}
 else if(e=='carte'&&S?.vil&&!occupe){const c=S.vil.k+'>'+S.vil.p,q=VILLES[S.vil.k].pts[S.vil.p];if(derLieu===c)return;derLieu=c;if(suis['v'+c])return;suis['v'+c]=1;t=q?q.d:'';if(!t)return}
 else if(e=='carte'&&S&&!occupe){if(derLieu===S.node)return;derLieu=S.node;t=S.faits[S.node]?'':LIEU[S.node].d;if(!t)return}
 else if(e=='fin')t='La France est libre. Le portail se referme avec un bruit de modem. Le Grand Monarque, privé de couronne, demande si quelqu’un a le Wi-Fi. Personne ne répond. Quelque part, une ampoule clignote.';
 else if(PRIVE.includes(e)){if(der){der='';stop()}return}
 if(!t){if(e!='carte'&&der){der='';stop()}return}if(t==der)return;der=t;lire(t,sec)}
const geste=()=>{const n=!pret;ouvre();if(n)suis()};for(const e of['pointerup','touchend','click','keydown'])document.addEventListener(e,geste,{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden){stop();ctx.suspend().catch(()=>{});for(const k in elem)elem[k].a.pause()}else{ctx.resume().catch(()=>{});relance()}});
function regle(k,v){o[k]=v;REG.son=o;ecrire('reg',REG);if(k=='voix'&&!v)stop();if(k=='app'&&!ici())stop();k=='mus'&&piste&&v?dose(.2):relance()}
return{lire,stop,suis,charge,regle,cle,o,ici,relance,get parle(){return pret&&!!o.voix&&ici()},get pret(){return pret},get piste(){return piste},get ctx(){return ctx},oublie(){der='';derLieu=null}}})();
