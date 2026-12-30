// Visite libre des villes, depuis l'edition : on regarde les 25 cartes sans toucher a la partie en cours.
// Les textes changes ici sont ranges dans EDIT.VILLE = {ville:{sous, pts:{point:{nom,d}}}}.
var Visite=(()=>{
const TOUS=Object.keys(VILLES),ORI={};for(const k of TOUS){const P=VILLES[k];ORI[k]={sous:P.sous,pts:Object.fromEntries(Object.entries(P.pts).map(([n,q])=>[n,{nom:q.nom,d:q.d}]))}}
const poseTextes=()=>{for(const k of TOUS){const e=EDIT.VILLE?.[k],P=VILLES[k];P.sous=e?.sous||ORI[k].sous;for(const n in ORI[k].pts)Object.assign(P.pts[n],ORI[k].pts[n],e?.pts?.[n]||{})}};
const av=appliquerEdit;appliquerEdit=e=>{av(e);poseTextes()};poseTextes();
const TYPE={boutique:'Boutique',auberge:'Auberge, pour dormir',forge:'Forge',maitre:'Maître d’armes',eglise:'Lieu de prière',mairie:'Rumeurs à écouter',parc:'Buissons à fouiller',donjon:'Donjon',sortie:'Entrée et sortie de la ville'};
let k=null,sel=null,bas=false,monstres=true,texte=false,nu=false,charge=false;
const nom=x=>LIEU[x]?.nom||x,change=x=>!!EDIT.VILLE?.[x],P=()=>VILLES[k];
const bande=m=>m.nom||nomBande(m.ids.map(x=>MO[x]?x:'ombre'));
const mons=()=>P().mons.map(m=>({ids:m.ids.map(x=>MO[x]?x:'ombre'),ko:monstres?0:1,n:m.v[0],s:m.v[1%m.v.length],nom:bande(m),corps:m.corps}));
const loin=()=>{const p=Carte.kit().pawn;p.visible=false;p.position.set(99,-9,99);if(Ville.v)Ville.v.ici=null};
function ferme(){if(!k)return;k=null;sel=null;texte=nu=false;document.body.classList.remove('arrive','nu_');$('#monde .arr')?.remove();Ville.sort();if(Carte.ready){Carte.kit().pawn.visible=true;Carte.hide();if(S&&LIEU[S.node])Carte.voir(S.node,6);else Carte.tout()}}
EC.visite=()=>{if(Salle.invite)return tete('Les villes','edition')+'<div class="defile"><p class="parch">Quittez d’abord la partie de votre ami pour visiter les villes.</p></div>';
 if(!k)return tete('Les villes','edition')+`<div class="defile"><p style="margin-bottom:14px">Touchez une ville pour vous y promener. Votre partie en cours ne bouge pas.</p><div class="vlist">${TOUS.map(x=>`<button class="vcar" data-a="vis:va,${x}"><img src="img/v_${x}.webp" alt="" loading="lazy" decoding="async"><span>${esc(nom(x))}</span>${change(x)?'<em>modifié</em>':''}</button>`).join('')}</div></div>`;
 return `<div class="hud"><button class="rond" data-a="vis:liste" aria-label="Toutes les villes">☰</button><button class="rond" data-a="vis:suiv,-1" aria-label="Ville précédente">‹</button><button class="inf" data-a="vis:tout">${esc(nom(k))}</button><button class="rond" data-a="vis:suiv,1" aria-label="Ville suivante">›</button></div><div class="zoom"><button class="rond" data-a="zoom:.7" aria-label="Zoomer">+</button><button class="rond" data-a="zoom:1.4" aria-label="Dézoomer">−</button><button class="rond" data-a="vis:tourne" aria-label="Tourner autour">↻</button><button class="rond" data-a="vis:tout" aria-label="Voir toute la ville">◎</button></div><div class="feuille" id="feuille"></div>`};
APRES.visite=()=>{if(!k)return;const v=vueEl.firstChild;v.style.pointerEvents='none';[...v.children].forEach(c=>c.style.pointerEvents=c.className=='hud'?'none':'auto');panneau();if(Ville.k!=k&&!charge)entre()};
function panneau(){const f=$('#feuille');if(!f||!k)return;const q=P().pts[sel],id=q?sel:null,ev=q?.ev&&EV[q.ev],ch=(i,l,v,long)=>`<div><label class="l" for="${i}">${l}</label>${long?`<textarea id="${i}" rows="3">${esc(v)}</textarea>`:`<input type="text" id="${i}" value="${esc(v)}">`}</div>`;
 document.body.classList.toggle('nu_',nu);
 let h;if(nu)h='<button class="b s" data-a="vis:nu" style="width:100%">Remettre les noms</button>';
 else{h=`<button class="poignee" data-a="vis:plie"><h3>${esc(q?q.nom:nom(k))}</h3><span>${bas?'Ouvrir':'Voir la carte'}</span></button>`;
  if(!bas){if(texte)h+=`<div class="col">${id?ch('vnom','Nom de l’endroit',q.nom)+ch('vd','Description',q.d,1):ch('vsous','Phrase d’arrivée',P().sous,1)}<div class="deux"><button class="b s" data-a="vis:orig">Texte d’origine</button><button class="b v" data-a="vis:texte">Terminé</button></div></div>`;
   else{const l=P().mons.filter(m=>m.v.includes(id)).map(bande);
    h+=`<p>${esc(q?q.d:P().sous)}</p>${q?`<p class="ici_">${[TYPE[q.t],ev&&'Rencontre : '+esc(ev.t),l.length&&'Monstres qui passent ici : '+esc(l.join(', '))].filter(Boolean).join('<br>')}</p>`:''}
    <div class="suite" style="margin-top:12px">${id?'<button data-a="vis:tout">Vue d’ensemble</button>':''}${Object.entries(P().pts).map(([n,x])=>`<button class="${n==id?'on':''}" data-a="vis:pt,${n}">${esc(x.nom)}</button>`).join('')}</div>
    <div class="deux"><button class="b s" data-a="vis:texte">Modifier le texte</button>${q?'<button class="b s" data-a="vis:voix">Écouter</button>':'<button class="b s" data-a="vis:nu">Cacher les noms</button>'}${ev?'<button class="b s" data-a="vis:ev">Modifier la rencontre</button>':''}<button class="b s" data-a="vis:mons">${monstres?'Cacher':'Montrer'} les monstres</button></div>`}}}
 const y=f.querySelector('.suite')?.scrollLeft||0;f.innerHTML=h;const s=f.querySelector('.suite');if(s){s.scrollLeft=y;const o=s.querySelector('.on');if(o)s.scrollLeft=o.offsetLeft-s.offsetLeft-40}
 f.onchange=e=>{const x=e.target;if(['vnom','vd','vsous'].includes(x.id))garde(x.id,x.value.trim())};Carte.bas=large()?0:f.offsetHeight}
function garde(i,v){const E=copie(EDIT),c=(E.VILLE??={})[k]??={},o=ORI[k];
 const met=(ob,cle,val,ori)=>{if(!val||val==ori)delete ob[cle];else ob[cle]=val};
 if(i=='vsous')met(c,'sous',v,o.sous);else{const p=(c.pts??={})[sel]??={},cle=i=='vnom'?'nom':'d';met(p,cle,v,o.pts[sel][cle]);if(!Object.keys(p).length)delete c.pts[sel]}
 if(c.pts&&!Object.keys(c.pts).length)delete c.pts;if(!Object.keys(c).length)delete E.VILLE[k];if(!Object.keys(E.VILLE).length)delete E.VILLE;
 appliquerEdit(E);if(!ecrire('edit',Object.keys(EDIT).length?EDIT:null))annonce('Plus de place sur cet appareil.');Salle.majEdit();
 const b=Ville.v?.pins?.[sel];if(b)b.lastChild.textContent=P().pts[sel].nom}
function touche(n){if(!k)return;sel=n;bas=false;texte=false;panneau();if(Ville.v)Ville.v.sel=n;Ville.voir(n,2.6)}
async function entre(){const c=k,el=$('#monde'),t0=performance.now();charge=true;document.body.classList.add('arrive');el.querySelector('.arr')?.remove();
 const v=document.createElement('div');v.className='arr';v.innerHTML=`<img src="img/v_${c}.webp" alt=""><div><h2>${esc(nom(c))}</h2><p>${esc(VILLES[c].sous)}</p><b></b></div>`;el.append(v);v.firstChild.onerror=e=>e.target.remove();
 let ok=false;try{await image(`img/v_${c}.webp`).catch(()=>{});await attendre(300);Ville.sort();if(!Carte.ready)Carte.init(el,tapF);Carte.show();ok=await Ville.entre(c,VILLES[c].entree,mons(),touche);if(ok&&k==c){loin();ensemble();Object.assign(Carte.vue,Carte.cible,{d:Carte.cible.d*1.25});await attendre(Math.max(0,1500-(performance.now()-t0)))}}catch(e){console.warn('visite',e)}
 charge=false;document.body.classList.remove('arrive');v.classList.add('part');setTimeout(()=>v.remove(),800);if(!ok&&k==c){annonce('La carte 3D ne peut pas s’afficher ici.');k=null;Ville.sort();aller('visite')}}
function ensemble(){Carte.tout();if(innerWidth<innerHeight&&P().vue1)Object.assign(Carte.cible,P().vue1)}
const F={va(x){if(!VILLES[x]||charge)return;k=x;sel=null;texte=nu=false;bas=false;aller('visite')},
 liste(){ferme();aller('visite')},suiv(d){F.va(TOUS[(TOUS.indexOf(k)+ +d+TOUS.length)%TOUS.length])},
 pt(n){touche(n)},tout(){sel=null;texte=false;if(Ville.v)Ville.v.sel=null;panneau();ensemble()},
 tourne(){Carte.cible.a+=Math.PI/4},plie(){bas=!bas;panneau()},nu(){nu=!nu;panneau()},texte(){document.activeElement?.blur();texte=!texte;panneau()},
 orig(){document.activeElement?.blur();if(sel){garde('vnom','');garde('vd','')}else garde('vsous','');panneau()},
 mons(){monstres=!monstres;Ville.maj(null,mons(),null);loin();if(Ville.v)Ville.v.sel=sel;panneau()},
 async voix(){const q=P().pts[sel];if(q&&!await Son.lire(q.d)&&k)annonce('Pas de voix ici : elle est coupée dans les réglages, ou le texte a été modifié.')},
 ev(){const e=P().pts[sel]?.ev;if(!EV[e])return;Editeur.F.col('EV');Editeur.F.ouvre(e)}};
ACT.vis=a=>{const[f,...x]=String(a).split(',');F[f]?.(...x)};
const parLien=()=>{const d={'#villes':'visite','#combat':'duel'}[location.hash.toLowerCase()];if(d&&ecran!=d&&!occupe)aller(d)};setTimeout(parLien,50);addEventListener('hashchange',parLien);
return{ferme,get k(){return k}}})();
