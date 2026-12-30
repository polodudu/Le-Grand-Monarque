// Partie a plusieurs : un appareil heberge (il garde la partie et lance les des), les autres affichent et envoient leurs choix.
// Roles : hote, joueur (son telephone), ecran (tablette qui montre la carte).
const Salle=(()=>{
const DIST=['route','donjon','sortir','porte','choix','suite','visiter','repos','cible','jouer','finir','manger','achat','arme','equiper','apprendre','oublier','lu','tenter','vrai','entrerv','quitterv','visiterv','marche','prier','rumeur','fouiller'];
const LETTRES='BCDFGHJKLMNPQRSTVWXZ',possible=!window.claude&&!!window.crypto?.subtle&&typeof Reseau!='undefined';
const moi=lire('moi',null)||'j'+Math.random().toString(36).slice(2,10);ecrire('moi',moi);
let role=null,code='',R=null,v=0,ss='',jo={},heros=[],force=null,etat='',vue=0,dernierHote=0,gardeS=null,photos={},demande={},morceaux={},attente=[],timer=0,pings=0,edH='',edDem=0,publicX=null,etaitTv=false,verrou=null;
const nom=()=>lire('nom','')||'Joueur';
const empreinte=s=>{if(!s)return'';let h=5381;for(let i=0;i<s.length;i+=7)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)+s.length.toString(36)};
const sansPhoto=h=>{const{photo,ia,src,pour,...r}=h;return{...r,ph:empreinte(photo)}};
const heroOK=h=>h&&typeof h=='object'&&CL[h.cl]&&OR[h.or]&&typeof h.nom=='string';
const nettoie=h=>{const n=neuf(h.cl,String(h.nom).slice(0,16)||'Inconnu',h.or,h.sx=='f'?'f':'m',String(h.id).replace(/[^a-z0-9]/gi,'').slice(0,24)||undefined),b=(x,m)=>clamp(Math.floor(+x)||0,0,m);return Object.assign(n,{lvl:Math.max(1,b(h.lvl,20)),xp:b(h.xp,2000),arm:b(h.arm,4),armr:b(h.armr,4),arms:(Array.isArray(h.arms)?h.arms:[]).filter(k=>ARME[k]),comp:(Array.isArray(h.comp)?h.comp:[]).filter(k=>COMP[k]).slice(0,2),eq:ARME[h.eq]?h.eq:null,vis:Array.isArray(h.vis)?h.vis.slice(0,4).map(Number):undefined,ph:String(h.ph||'').slice(0,20)})};
/* ---- envoi, en morceaux si le message est gros ---- */
function envoie(m){if(!R)return;m.de=moi;const s=JSON.stringify(m);if(s.length<48000)return R.envoie(m);const g=Math.random().toString(36).slice(2,9),n=Math.ceil(s.length/45000);for(let x=0;x<n;x++)R.envoie({t:'m',de:moi,g,n,x,d:s.slice(x*45000,(x+1)*45000)})}
function recu(m){if(!R||!m||m.de==moi)return;if(m.t=='m'){if(m.n>60)return;const p=morceaux[m.g]||(morceaux[m.g]={l:[],n:0});if(p.l[m.x]==null){p.l[m.x]=m.d;p.n++}if(p.n==m.n){delete morceaux[m.g];try{recu(JSON.parse(p.l.join('')))}catch(e){}}return}
 try{role=='hote'?recuHote(m):recuInvite(m)}catch(e){console.warn('message',m.t,e)}}
const petite=async h=>{try{const i=await image(h.photo),c=document.createElement('canvas');c.width=330;c.height=440;c.getContext('2d').drawImage(i,0,0,330,440);return c.toDataURL('image/jpeg',.74)}catch(e){return null}};
async function envoiePhoto(h){const p=await petite(h);if(p)envoie({t:'ph',k:empreinte(h.photo),d:p})}
/* ---- hote ---- */
const presents=()=>Object.entries(jo).filter(([,j])=>Date.now()-j.vu<26000).map(([id])=>id);
function publie(){if(role!='hote')return;clearTimeout(timer);timer=0;const e=S?(['recit'].includes(ecran)?'recit':ecranJeu()):publicX?'fin':'salon';
 envoie({t:'e',ss,v:++v,e,S:S?{...S,journal:[],party:S.party.map(sansPhoto)}:null,x:publicX?{j:publicX.j,p:publicX.p.map(sansPhoto)}:null,o:occupe,j:Object.fromEntries(Object.entries(jo).map(([k,j])=>[k,{nom:j.nom,role:j.role,la:Date.now()-j.vu<26000}])),h:S?null:heros.map(sansPhoto),vd:vd?{...vd,r:0}:0,ed:edH,vit:REG.vit||'normal'})}
function diffuse(x){if(role!='hote')return;if(x?.p)publicX=x;else if(S)publicX=null;if(!S?.f&&attente.length&&S){attente.splice(0).forEach(ajoute)}if(!timer)timer=setTimeout(publie,50)}
function ajoute(h){if(S.party.some(p=>p.id==h.id)||S.party.length>=RG.max)return;h.pv=pvmax(h);h.en=enmax(h);h.garde=0;S.party.push(h);annonce(`${h.nom} rejoint l’équipe`)}
function recuHote(m){const j=jo[m.de];
 if(m.t=='salut'){const neufJ=!j;jo[m.de]={nom:propre(String(m.nom||'Joueur')).slice(0,16),role:m.role=='ecran'?'ecran':'joueur',vu:Date.now()};
  if(m.role!='ecran'){const l=(m.heros||[]).filter(heroOK).slice(0,RG.max).map(h=>({...nettoie(h),jo:m.de}));if(S){for(const h of l){const p=S.party.find(x=>x.id==h.id);if(p)p.jo=m.de;else if(S.f)attente.push(h);else ajoute(h)}}else heros=[...heros.filter(h=>h.jo!=m.de),...l].slice(0,RG.max);for(const h of l)if(h.ph&&!photos[h.ph])envoie({t:'ph?',k:h.ph});poseP()}
  if(neufJ)annonce(`${jo[m.de].nom} ${m.role=='ecran'?'affiche la partie':'est là'}`);if(ecran=='salon')aller('salon');else diffuse();return}
 if(!j)return envoie({t:'qui',a:m.de});j.vu=Date.now();
 if(m.t=='la')return;if(m.t=='e?')return publie();if(m.t=='ed?')return envoie({t:'ed',k:edH,d:EDIT});
 if(m.t=='ph?'){const h=[...(S?.party||[]),...heros,...(publicX?.p||[])].find(h=>h.photo&&empreinte(h.photo)==m.k);if(h)envoiePhoto(h);else if(photos[m.k])envoie({t:'ph',k:m.k,d:photos[m.k]});return}
 if(m.t=='ph'){if(IMG_OK.test(m.d)&&m.d.length<140000){photos[String(m.k)]=m.d;poseP();if(ecran!='creer')ecran=='salon'?aller('salon'):JEU.includes(ecran)&&!occupe?aller(ecran):diffuse()}return}
 if(m.t=='part'){delete jo[m.de];heros=heros.filter(h=>h.jo!=m.de);annonce(j.nom+' est parti');return ecran=='salon'?aller('salon'):diffuse()}
 if(m.t=='a'&&DIST.includes(m.a)&&S){if(PRIVE.includes(ecran))return envoie({t:'mot',a:m.de,d:'L’hôte est dans un menu. Un instant…'});if(ecran=='recit')return;
  const x=typeof m.x=='string'?m.x.slice(0,240):undefined;if(m.a=='vrai'){const h=vd&&S.party.find(x=>x.id==vd.h);if(!h||!(h.jo==m.de||!h.jo||!la(h.jo)))return;return ACT.vrai(x)}if(['jouer','cible'].includes(m.a)||m.a=='tenter'&&S.f){const h=S.f&&S.party[S.f.t];if(!h||!(h.jo==m.de||!h.jo||!la(h.jo)))return}
  muet=true;try{ACT[m.a](x||undefined)}finally{muet=false}diffuse()}}
// photos recues : posees sur les heros correspondants
function poseP(){for(const h of[...heros,...(S?.party||[])])if(!h.photo&&h.ph&&photos[h.ph])h.photo=photos[h.ph]}
const la=id=>id==moi||(role=='hote'?presents().includes(id):!!jo[id]?.la);
/* ---- invite ---- */
function recuInvite(m){
 if(m.t=='p'){dernierHote=Date.now();if(m.ss!=ss||m.v>v){envoie({t:'e?'})}return}
 if(m.t=='qui'&&m.a==moi){edDem=0;return salut()}if(m.t=='mot'&&m.a==moi)return annonce(propre(String(m.d)));
 if(m.t=='ph'){if(IMG_OK.test(m.d)&&m.d.length<140000){photos[String(m.k)]=m.d;poseI();if(JEU.includes(ecran)||ecran=='fin'||ecran=='salon')aller(ecran,publicX)}return}
 if(m.t=='ph?'){const h=mesHeros().find(h=>h.photo&&empreinte(h.photo)==m.k);if(h)envoiePhoto(h);return}
 if(m.t=='ed'){edDem=0;if(m.k!=edH){edH=String(m.k);appliquerEdit(m.d);if(Carte.ready||Carte.pret){ecrire('editinvite',{k:edH,d:EDIT});location.reload()}else if(S)aller(ecran)}return}
 if(m.t=='ev'){if(vue!=1)return;if(m.k=='de')deVu(String(m.h),STAT[m.s]?m.s:'for',+m.dd||10,+m.n||1,+m.m||0);else if(m.k=='sec')setTimeout(()=>secoueVu(m.s=='i'?'i':'h',+m.n||0),170);else if(m.k=='ar'&&m.a&&Array.isArray(m.a.t)&&window.Arene)Arene.joue(m.a);else if(m.k=='va'&&LIEU[m.a]&&LIEU[m.b]&&Carte.ready&&!$('#monde').hidden){const f=$('#feuille');if(f)f.innerHTML=`<h3>En route</h3><p>Vers ${LIEU[m.b].nom}.</p>`;Carte.aller(m.a,m.b)}else if(m.k=='vva'&&Array.isArray(m.c)&&S?.vil&&Ville.k==S.vil.k&&!$('#monde').hidden)Ville.aller(m.c.map(String),role=='ecran');return}
 if(m.t!='e')return;dernierHote=Date.now();if(m.ss==ss&&m.v<=v)return;ss=m.ss;v=m.v;jo=propre(m.j||{});if(m.vit)REG.vit=m.vit;
 if(m.ed!=edH&&!edDem){edDem=1;setTimeout(()=>edDem=0,8000);envoie({t:'ed?'});if(!m.ed){edH='';appliquerEdit({})}}
 const N=m.S?propre(m.S):null;if(N){N.party=(N.party||[]).filter(heroOK);if(!N.party.length||!LIEU[N.node])return;if(N.vil&&(!aVille(N.vil.k)||!N.vils?.[N.vil.k]))N.vil=null}S=N;occupe=!!m.o;heros=(propre(m.h)||[]).filter(heroOK);publicX=m.x?propre(m.x):null;poseI();vd=m.vd?propre(m.vd):null;setTimeout(montreDe);
 if(publicX&&m.e=='fin'){for(const h of publicX.p||[]){const x=H.find(y=>y.id==h.id);if(x){const n=nettoie(h);Object.assign(x,{lvl:n.lvl,xp:n.xp,arm:n.arm,armr:n.armr,eq:n.eq,arms:n.arms,comp:n.comp})}}}
 const f=fenR;if($('#fen').classList.contains('on')&&f){try{f()}catch(e){fermer()}}
 if(['persos','creer','equipe','galerie','reglages','menu'].includes(ecran)&&vue==1&&!(ecran=='menu'&&!S))return;vue=1;const e=['recit','fin','salon',...JEU].includes(m.e)?m.e:'salon';if(e=='recit'&&etat=='recitvu')return aller(ecranJeu());if(e!='recit')etat='';if(e==ecran&&e=='recit')return;aller(e,publicX)}
function poseI(){for(const h of[...(S?.party||[]),...heros,...(publicX?.p||[])]){if(!h.ph)continue;const m=H.find(x=>x.id==h.id&&x.photo&&empreinte(x.photo)==h.ph);h.photo=m?m.photo:photos[h.ph]||null;if(!h.photo&&!(demande[h.ph]>Date.now()-9000)){demande[h.ph]=Date.now();envoie({t:'ph?',k:h.ph})}}}
const mesHeros=()=>(lire('mesheros',[])).map(id=>H.find(h=>h.id==id)).filter(Boolean);
const salut=()=>envoie({t:'salut',nom:nom(),role,heros:role=='joueur'?mesHeros().map(sansPhoto):[]});
/* ---- ouvrir, rejoindre, quitter ---- */
function connecte(r,c){quitte(true);role=r;code=c;ss=r=='hote'?Math.random().toString(36).slice(2,8):'';v=0;jo={};heros=[];photos={};publicX=null;vue=0;dernierHote=Date.now();document.body.classList.toggle('tv',r=='ecran');
 if(r!='hote'){gardeS=S;S=null}else{edH=Object.keys(EDIT).length?empreinte(JSON.stringify(EDIT)):'';if(S)for(const h of S.party)h.jo=h.jo||moi}
 ecrire('salle',{role:r,code:c,t:Date.now()});R=new Reseau(c,recu,(ok,n)=>{etat=etat=='recitvu'?etat:ok?'':'co';if(n&&ok){role=='hote'?publie():salut()}if(ecran=='salon')aller('salon')});
 clearInterval(pings);pings=setInterval(()=>{if(role=='hote'){envoie({t:'p',ss,v});if(Object.keys(jo).length&&etaitTv!=tv()){etaitTv=tv();if(!occupe&&S&&JEU.includes(ecran))aller(ecran);else diffuse()}}else{envoie({t:'la'});const abs=Date.now()-dernierHote>22000;$('#perdu').hidden=!abs;if(abs)salut()}},6000);
 if(r=='ecran')veiller();return true}
function quitte(muet_){if(!R)return;if(role!='hote')envoie({t:'part'});const r=R;setTimeout(()=>r.ferme(),600);R=null;clearInterval(pings);if(role!='hote'){S=gardeS;gardeS=null;vd=null;montreDe();appliquerEdit(lire('edit',null));occupe=false}else if(S)S.party.forEach(h=>delete h.jo);role=null;code='';edH='';voirCarte=false;document.body.classList.remove('tv');$('#perdu').hidden=true;$('#de').className='';ecrire('salle',null);ecrire('editinvite',null);verrou?.release?.().catch(()=>{});verrou=null;if(!muet_)aller('salon')}
async function veiller(){try{verrou=await navigator.wakeLock?.request('screen')}catch(e){}}
const tv=()=>role=='ecran'?false:role=='hote'?Object.values(jo).some(j=>j.role=='ecran'&&Date.now()-j.vu<26000):Object.values(jo).some(j=>j.role=='ecran'&&j.la);
document.addEventListener('visibilitychange',()=>{if(document.hidden||!R)return;R.reveille();if(role=='ecran')veiller();if(role!='hote')setTimeout(()=>envoie({t:'e?'}),900)});
// reprise apres rechargement de la page
function reveil(){const h=location.hash.slice(1).toUpperCase(),s=lire('salle',null);if(!possible||['COMBAT','VILLES'].includes(h))return false;if(s&&Date.now()-s.t<12*36e5&&(!/^[A-Z]{4}$/.test(h)||h==s.code)){const e=lire('editinvite',null);connecte(s.role,s.code);if(e&&s.role!='hote'){appliquerEdit(e.d);edH=e.k}s.role=='hote'?aller(S?ecranJeu():'salon'):aller('salon');return true}
 if(/^[BCDFGHJKLMNPQRSTVWXZ]{4}$/.test(h)){invitation=h;aller('salon');return true}return false}
let invitation='';
// sur la tablette, le bouton de menu n'apparait que quelques secondes apres un toucher
let cache=0;document.addEventListener('pointerdown',()=>{if(role!='ecran')return;document.body.classList.add('touche');clearTimeout(cache);cache=setTimeout(()=>document.body.classList.remove('touche'),4000)});addEventListener('resize',()=>{if(role=='ecran'&&Carte.pret&&!$('#monde').hidden)setTimeout(()=>Carte.tout(true),300)});
const api={DIST,moi,possible,reveil,connecte,quitte,diffuse,tv,la,
 get role(){return role},get code(){return code},get invite(){return role=='joueur'||role=='ecran'},get heros(){return heros},set heros(l){heros=l},get jo(){return jo},get ok(){return!!R?.connecte()},get invitation(){return invitation},set invitation(x){invitation=x},
 get force(){return force},set force(x){force=x},
 manette:()=>role=='joueur'||role=='hote'?tv()||(REG.manette&&role=='joueur'):false,
 aMoi:h=>!role||!h.jo||h.jo==moi,
 monTour:h=>{if(!role||!h)return true;if(role=='ecran')return false;if(h.jo==moi||role=='hote'&&force==h.id)return true;return !h.jo||!la(h.jo)},
 joueur:h=>h.jo==moi?nom():jo[h.jo]?.nom||'un ami',
 nomDe:h=>role&&h.jo&&h.jo!=moi&&jo[h.jo]?', '+esc(jo[h.jo].nom):'',
 ev(m){if(role=='hote'){if(timer)publie();envoie({t:'ev',...m})}},
 agir(a,x){if(!R)return;envoie({t:'a',a,x:x||undefined})},recitVu(){etat='recitvu'},
 nouvCode:()=>Array.from({length:4},()=>LETTRES[Math.floor(Math.random()*LETTRES.length)]).join(''),
 majEdit(){if(role!='hote')return;edH=Object.keys(EDIT).length?empreinte(JSON.stringify(EDIT)):'';diffuse()},
 lien:()=>location.href.split('#')[0]+'#'+code,salut};
return api})();

/* ---------- l'ecran « A plusieurs » ---------- */
const qr=t=>{try{const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:4,margin:3,scalable:true})}catch(e){return''}};
EC.salon=()=>{const R=Salle,t=tete('À plusieurs');
 if(!R.possible)return t+`<div class="defile col" style="gap:16px"><div class="parch"><h3 style="font-size:28px">Dans la version GitHub</h3><p style="margin-top:8px">Jouer chacun sur son téléphone, et afficher la carte sur une tablette, demande une connexion que Claude bloque ici. Ces deux modes marchent dans la version du jeu installée sur GitHub.</p><p style="margin-top:8px">Ici, vous pouvez jouer à plusieurs en vous passant le téléphone ou la tablette.</p></div></div>`;
 if(!R.role)return t+`<div class="defile col" style="gap:16px"><div class="parch"><label class="l" for="monnom">Votre prénom</label><input type="text" id="monnom" maxlength="16" value="${esc(lire('nom',''))}" placeholder="Paul"></div>
 <div class="parch"><h3 style="font-size:28px">Créer</h3><p style="margin:6px 0 12px">Cet appareil garde la partie. Vos amis et votre tablette la rejoignent avec un code.</p><button class="b" style="width:100%" data-a="heberger">${S?'Ouvrir ma partie en cours':'Créer une partie'}</button></div>
 <div class="parch"><h3 style="font-size:28px">Rejoindre</h3><label class="l" for="lecodeR" style="margin-top:8px">Code à 4 lettres</label><input type="text" id="lecodeR" maxlength="4" autocomplete="off" autocapitalize="characters" value="${Salle.invitation}" placeholder="ABCD" style="text-transform:uppercase;letter-spacing:.3em;text-align:center;font-weight:700;font-size:26px"><div class="deux" style="margin-top:12px"><button class="b" data-a="rejoindre:joueur"><span>Je joue<small>sur ce téléphone</small></span></button><button class="b s" data-a="rejoindre:ecran"><span>J’affiche la carte<small>sur cette tablette</small></span></button></div></div></div>`;
 const co=R.ok?'':'<p class="parch"><b>Connexion en cours…</b> Vérifiez que cet appareil a Internet.</p>',gens=Object.entries(R.jo);
 if(R.role=='hote'){const l=S?S.party:R.heros,qui=h=>`<select data-own="${h.id}" aria-label="Qui joue ${esc(h.nom)}">${[[R.moi,(lire('nom','')||'Moi')+' (cet appareil)'],...gens.filter(([,j])=>j.role!='ecran').map(([k,j])=>[k,j.nom])].map(([k,n])=>`<option value="${k}" ${h.jo==k?'selected':''}>${esc(n)}</option>`).join('')}</select>`;
  return t+`<div class="defile col" style="gap:16px">${co}<div class="parch code"><div><p>Code de la partie</p><b>${R.code}</b><p>Sur l’autre appareil : ouvrir le jeu, « À plusieurs », puis taper ce code. Ou scanner l’image avec l’appareil photo.</p><button class="b s" data-a="lien">Copier le lien</button></div><div class="qr">${qr(R.lien())}</div></div>
  <div class="parch"><h3 style="font-size:26px">Appareils</h3>${gens.length?gens.map(([k,j])=>`<p>${R.la(k)?'🟢':'⚪'} <b>${esc(j.nom)}</b>, ${j.role=='ecran'?'affiche la carte':'joue'}</p>`).join(''):'<p>Personne pour l’instant.</p>'}</div>
  <div class="parch"><h3 style="font-size:26px">Héros (${l.length}/${RG.max})</h3>${l.map(h=>`<div class="lh">${vignette(h)}<b>${esc(h.nom)}</b>${qui(h)}</div>`).join('')||'<p>Choisissez les vôtres, ceux de vos amis arriveront tout seuls.</p>'}${S?'':'<button class="b s" style="width:100%;margin-top:10px" data-a="aller:equipe">Choisir mes héros</button>'}</div>
  <button class="b v" data-a="${S?'reprendre':'partir'}" ${l.length?'':'disabled'}>${S?'Reprendre la partie':'Partir à l’aventure'}</button><button class="b s" data-a="quitter">Fermer la partie aux autres</button></div>`}
 return t+`<div class="defile col" style="gap:16px">${co}<div class="parch"><h3 style="font-size:28px">Partie ${R.code}</h3><p style="margin-top:6px">${R.role=='ecran'?'Cet écran affichera seulement la carte et les combats, sans rien par-dessus. Les fiches et les actions restent sur les téléphones. Pour revoir le menu, touchez l’écran.':S?'La partie est en cours.':'Dès que l’hôte lance l’aventure, elle s’ouvre ici.'}</p>${R.role=='ecran'?'<button class="b s" style="width:100%;margin-top:10px" data-a="plein">Plein écran</button>':`<button class="b s" style="width:100%;margin-top:10px" data-a="aller:equipe">Choisir mes héros</button>`}</div>
 ${R.heros.length?`<div class="parch"><h3 style="font-size:26px">Héros</h3>${R.heros.map(h=>`<div class="lh">${vignette(h)}<b>${esc(h.nom)}</b><span>${esc(R.joueur(h))}</span></div>`).join('')}</div>`:''}${S?'<button class="b v" data-a="reprendre">Entrer dans la partie</button>':''}
 ${R.role=='joueur'?`<label class="parch coche"><input type="checkbox" id="optman" ${REG.manette?'checked':''}> Toujours afficher ma fiche de combat plutôt que la carte</label>`:''}<button class="b s" data-a="quitter">Quitter cette partie</button></div>`};
APRES.salon=()=>{const n=$('#monnom');if(n)n.oninput=e=>ecrire('nom',propre(e.target.value).trim());document.querySelectorAll('[data-own]').forEach(s=>s.onchange=()=>{const h=(S?S.party:Salle.heros).find(h=>h.id==s.dataset.own);if(h){h.jo=s.value;sauver();Salle.diffuse()}});const m=$('#optman');if(m)m.onchange=()=>{REG.manette=m.checked;ecrire('reg',REG)}};
Object.assign(ACT,{
 heberger(){Salle.connecte('hote',Salle.nouvCode());aller('salon')},
 rejoindre(r){const c=$('#lecodeR').value.trim().toUpperCase();if(!/^[A-Z]{4}$/.test(c))return annonce('Le code a 4 lettres.');Salle.invitation='';history.replaceState(null,'',location.pathname);sel=(lire('mesheros',[])).filter(trouve);Salle.connecte(r,c);aller(r=='joueur'&&!sel.length?'equipe':'salon')},
 quitter(){Salle.quitte()},
 mesheros(){if(Salle.role=='hote'){const l=sel.map(i=>{const{src,ia,pour,...h}=trouve(i);return{...copie({...h,photo:null}),photo:h.photo,jo:Salle.moi}});Salle.heros=[...l,...Salle.heros.filter(h=>h.jo!=Salle.moi)].slice(0,RG.max)}else{ecrire('mesheros',sel);Salle.salut()}aller('salon')},
 partir(){if(!Salle.heros.length||S)return;commencer(Salle.heros);Salle.heros=[]},
 lien(){const l=Salle.role?Salle.lien():location.href.split('#')[0];navigator.clipboard?.writeText(l).then(()=>annonce('Lien copié')).catch(()=>fen(`<h2>Lien du jeu</h2><p style="overflow-wrap:anywhere">${esc(l)}</p><button class="b" style="width:100%;margin-top:12px" data-a="fermer">Fermer</button>`))},
 plein(){document.documentElement.requestFullscreen?.().catch(()=>annonce('Le plein écran n’est pas permis ici. Ajoutez le jeu à l’écran d’accueil.'))}});
const finRecit0=ACT.finrecit;ACT.finrecit=()=>{if(Salle.invite)Salle.recitVu();finRecit0()};

