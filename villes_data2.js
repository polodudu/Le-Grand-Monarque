// Plans des villes, suite : l'Ouest, le Nord et le Centre (meme format que villes_data.js)
const PV={PI:Math.PI,
 gs:(x,y,a,b,s)=>Math.exp(-((x-a)**2+(y-b)**2)/(s*s)),
 li:(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},
 // ligne brisee y = f(x)
 co:l=>x=>{let i=0;while(i<l.length-2&&l[i+1][0]<x)i++;const a=l[i],b=l[i+1],f=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*f},
 re:(x,y,o)=>{const a=Math.abs(x-o.x)-o.l,b=Math.abs(y-o.y)-o.p;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(0,Math.max(a,b))},
 // reseau de rues secondaires dans un disque
 trame:(cx,cy,R,p1,p2,a,o={})=>{const L=[],c=Math.cos(a),s=Math.sin(a),h=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233+cx*3)*43758.5453;return v-Math.floor(v)-.5},M=(u,v)=>[cx+u*c-v*s,cy+u*s+v*c];
  for(const[d,k]of[[p1,0],[p2,1]])for(let i=-Math.floor(R/d);i<=R/d;i++){const e=i*d+h(i,k)*d*.35,m=Math.sqrt(Math.max(0,R*R-e*e));if(m<.35)continue;const w=h(i,k+5)*.22,q=[-m,-m*.33,m*.33,m].map((t,j)=>k?M(e+(j%3?w:0),t):M(t,e+(j%3?w:0)));L.push({p:q,l:o.l||.075,noir:o.noir})}return L},
 poly:(n,a,b,cx=0,cy=0,r=0)=>Array.from({length:n+1},(_,i)=>{const w=i/n*2*Math.PI+r;return[cx+Math.cos(w)*a,cy+Math.sin(w)*b]}),
 g0:[0,0,0,0],g1:[1,1,1,1]};
Object.assign(VILLES,(()=>{const{PI,gs,li,co,re,trame,poly,g0,g1}=PV,lj=(x,y,p)=>{let d=9;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t))}return d};
const PLU={mur:[[8,3],[18,17],[9,4]],toit:[0,0,27],coul:[[1.05,1,.94],[.98,.94,.88],[1.08,1.02,.92]],pente:.7,l:[.11,.17],p:[.12,.16],et:[1,3]};
return{
/* ============================================ CAMP DU DERNIER ROND-POINT */
camp:{sous:'Sortie obligatoire. Personne n’a trouvé laquelle.',de:'camp',lim:2.7,mal:.12,herbe:.55,largeur:.14,entree:'barriere',nArb:1500,arb:[48,64,65,80,16],
 alt:(x,y)=>.16+.10*Math.sin(x*1.3)*Math.sin(y*1.1+1)*li(.8,1.8,Math.hypot(x,y))+.09*li(.42,.18,Math.hypot(x,y)),
 places:[{x:0,y:0,l:.62,p:.62,rond:1}],
 pts:{barriere:{nom:'La barrière nord',x:.05,y:1.75,t:'sortie',d:'Une vieille barrière de péage. Le garde demande un ticket à tout le monde, par principe.'},
  giratoire:{nom:'Le rond-point',x:0,y:-.42,t:'mairie',ev:'v_camp',d:'Le cœur du camp. On y tient conseil en marchant, toujours dans le même sens.'},
  auberge:{nom:'La grande tente',x:-1.05,y:.30,t:'auberge',d:'Trente lits de camp et une soupe qui ne refroidit jamais. Personne ne demande pourquoi.'},
  boutique:{nom:'L’aire de repos',x:.98,y:.42,t:'boutique',d:'L’ancienne station-service. Il n’y a plus d’essence, mais il reste des chips.'},
  forge:{nom:'La forge des panneaux',x:.92,y:-.82,t:'forge',d:'Ici, on fait des boucliers avec des sens interdits. Ils marchent mieux que prévu.'},
  chapelle:{nom:'La chapelle du bord de route',x:-1.02,y:-1.05,t:'eglise',d:'Saint Christophe, patron des voyageurs, y fait des heures supplémentaires.'},
  verger:{nom:'Le verger',x:.10,y:-1.72,t:'parc',d:'Des pommiers plantés sur l’ancienne bretelle d’accès. Les pommes ont un léger goût de bitume.'}},
 car:{n:[.05,.62],o:[-.60,.05],e:[.60,.05],so:[-.45,-.62],se:[.42,-.62],est:[1.75,.0],bois:[-1.75,-.35]},
 liens:[['barriere','n'],['n','o',[[-.42,.44]]],['n','e',[[.44,.44]]],['o','so'],['e','se'],['so','giratoire'],['se','giratoire'],['o','auberge'],['e','boutique'],['se','forge'],['so','chapelle'],['giratoire','verger',[[.05,-1.1]]],['boutique','est'],['est','forge',[[1.5,-.6]]],['auberge','bois'],['bois','chapelle']],
 rues:[{p:[[.05,1.75],[.1,2.4],[-.1,3]]},{p:[[1.75,0],[3,-.1]]},{p:[[-1.75,-.35],[-3,-.2]]}],
 style:{...PLU,et:[1,1],toit:[2,2,25]},zone:(x,y)=>Math.hypot(x,y)>1.9?.5:0,bois:(x,y)=>li(1.6,2.4,Math.hypot(x,y))*.9,rangs:1,
 mons:[{ids:['loup','loup'],v:['bois','chapelle','bois']},{ids:['korrigan','korrigan'],v:['est','forge','est']}],
 batir(A){const{B,T,F,hs}=A,P=poly(44,1.52,1.42);P.forEach(([x,y],i)=>{if(i==44||Math.abs(x)<.18&&y>0||Math.abs(y)<.18||x>-.05&&x<.25&&y<0)return;A.pose(x,y,0,()=>{for(let j=0;j<5;j++){const a=(j-2)*.042,w=i/44*2*PI+PI/2;B.poutre([Math.cos(w)*a,-.04,-Math.sin(w)*a],[Math.cos(w)*a,.17+.04*hs(i,j),-Math.sin(w)*a],.013,T.bois,[.9,.82,.75])}});A.occ(x,y,.2,.1,i/44*2*PI+PI/2)});
  // le giratoire : ilot, menhir de panneaux et feu
  A.pose(0,.08,0,()=>{B.cyl(0,-.06,0,.36,.34,.10,20,29,[.9,.9,.86],{haut:T.chaume});B.poutre([0,0,0],[0,.62,0],.014,T.fer,[.8,.8,.85]);for(let i=0;i<9;i++)B.dans(0,.16+i*.05,0,i*1.9,1,()=>{B.boite(.08,0,0,.15,.036,.008,T.uni,[[.05,.12,.42],[.42,.05,.04],[.40,.36,.30]][i%3],{g:g1});B.boite(.08,.012,.005,.11,.010,.003,T.uni,[.8,.8,.75],{g:g1})});B.boite(0,.62,0,.06,.06,.06,T.uni,[1.5,.7,.2],{g:g1})});A.occ(0,.08,.7,.7);for(let i=0;i<4;i++){const a=i*PI/2+.7;A.brasero(Math.cos(a)*.45,.08+Math.sin(a)*.42)}
  const c=[[.72,.76,.86],[.80,.42,.34],[.84,.76,.58],[.55,.66,.50]];[[-1.18,.55,.15,.30,0],[-.88,.72,.08,.16,1],[-1.28,.10,.08,.16,2],[-.78,-.42,.07,.15,3],[-1.22,-.55,.07,.15,1],[.62,-1.08,.08,.16,2],[1.20,.12,.07,.14,3],[.52,.92,.08,.17,1],[-.35,1.02,.09,.18,0],[-.45,-1.25,.08,.16,2],[.62,.75,.06,.13,2]].forEach(e=>A.tente(e[0],e[1],e[2],e[3],c[e[4]]));
  A.bloc(1.10,.68,-.25,.34,.18,.13,{m:28,f:[20,17,17,17],th:0,porte:0,cl:[1.05,.9,.8]});A.pose(.86,.62,-.25,()=>{for(const q of[-.12,.12])B.poutre([q,0,0],[q,.18,0],.008,T.fer);B.boite(0,.18,0,.34,.03,.18,T.fer,[.9,.35,.28])});
  A.bloc(1.08,-1.0,.4,.24,.17,.11,{m:3,th:.09,t:2,f:[20,3,3,3],porte:0});A.vapeurs(1.10,-.95,.24,[.3,.28,.28],1.6);A.brasero(.80,-.95);for(let i=0;i<6;i++)A.pose(1.26+i*.03,-.80-i*.02,i,()=>{B.poutre([0,0,0],[0,.10,0],.004,T.fer);B.cyl(0,.09,0,.03,.03,.004,8,T.uni,i%2?[.5,.05,.04]:[.05,.12,.45],{haut:T.uni})});
  A.eglise(-1.12,-1.22,PI/2,{s:.5,L:.34,transept:false,tours:[[-.05,0,.10,.30,.2]]});for(const s of[1,-1])A.tourS(.05+s*.24,1.52,0,.14,.34,{m:T.bois,ha:[7,7,7,7],f:[7,7,7,7],fl:.12,t:2,rf:.8});A.pose(.05,1.60,0,()=>{B.boite(-.05,.07,0,.34,.018,.018,T.uni,[.9,.2,.15],{g:g1})});
  for(let i=0;i<20;i++)A.arbre(-.55+(i%5)*.24+(i%2)*.05,-1.62-(i/5|0)*.22-(i%5==2?.3:0),[64,65,80][i%3]);for(let i=0;i<9;i++)A.epave(.18*(i%2)-.05,2.0+i*.11,1.5+hs(i,3)*.5,i);A.barricade(1.62,-.18,1.5,.26,3);A.barricade(-1.62,-.1,1.6,.26,8)}},

/* ============================================================ BROCELIANDE */
broceliande:{sous:'Le sentier fait trois virages. Il en rend quatre.',de:'foret',lim:3.2,niv:.10,mal:.22,brume:.14,herbe:.75,quai:0,largeur:.075,entree:'oree',nArb:3200,arb:[48,64,65,66,0,16,80],tArb:5.2,teinteB:[.9,1.06,1],cEau:[.025,.042,.045],
 alt:(x,y)=>.24+.22*gs(x,y,-1.6,1.6,1)+.18*gs(x,y,1.9,1.4,1.1)+.07*Math.sin(x*1.9)*Math.sin(y*1.6+1),
 eau:[{p:[[1.15,-.55],[1.75,-.40]],l:.75},{p:[[1.75,-.4],[2.6,-.9],[4.2,-1.2]],l:.10},{p:[[1.1,-.6],[.4,-1.2],[-.6,-1.4],[-1.8,-1.2],[-4.2,-1.6]],l:.08}],
 places:[{x:-1.62,y:1.18,l:.22,p:.18,rond:1}],
 pts:{oree:{nom:'L’orée',x:.10,y:-2.30,t:'sortie',d:'Le dernier panneau indique « Forêt » dans toutes les directions. Il n’a pas tort.'},
  cabane:{nom:'La cabane du sabotier',x:-1.10,y:-1.72,t:'auberge',d:'Un lit de fougères et un feu doux. Le sabotier ne parle qu’aux hêtres, mais il prépare trois bols.'},
  fontaine:{nom:'La fontaine de Barenton',x:-1.62,y:1.10,t:'lieu',ev:'v_fontaine',d:'L’eau bout sans être chaude. Versez-en sur la pierre, et il pleut. Ne versez rien.'},
  miroir:{nom:'Le miroir aux fées',x:.82,y:-.28,t:'lieu',d:'Un étang si calme qu’on y voit le ciel d’hier. Un arbre d’or se dresse sur la rive.'},
  hetre:{nom:'Le hêtre du voyageur',x:-.72,y:.02,t:'parc',d:'Un arbre immense, assis plutôt que planté. Il tend ses branches comme on tend une main.'},
  tombeau:{nom:'Le tombeau de Merlin',x:.58,y:1.62,t:'eglise',d:'Deux pierres et un houx. On y laisse des vœux sur des papiers pliés. Certains reçoivent une réponse.'},
  val:{nom:'Le Val sans retour',x:1.98,y:.62,t:'lieu',ev:'v_val',d:'Une fée y enfermait les amants infidèles. Il y a encore beaucoup de monde.'},
  souche:{nom:'La souche du Sanglier',x:-.05,y:.82,t:'donjon',h:.5,d:'Une souche grande comme une maison, creusée de tunnels. La terre tremble quand il ronfle.'}},
 car:{patte:[0,-1.2],nord:[-.55,1.75],est:[1.45,1.28],ouest:[-2.1,-.15]},
 liens:[['oree','patte'],['patte','cabane'],['patte','hetre'],['patte','miroir'],['hetre','souche'],['miroir','souche',[[.5,.3]]],['miroir','val',[[1.5,.25]]],['val','est'],['est','tombeau'],['tombeau','souche'],['tombeau','nord'],['nord','fontaine'],['fontaine','ouest'],['ouest','hetre'],['ouest','cabane']],
 rues:[{p:[[.1,-2.3],[0,-3.6]]},{p:[[-2.1,-.15],[-3.6,-.3]],noir:1}],
 style:{...PLU,et:[1,1],toit:[2]},zone:()=>0,rangs:0,bois:()=>.95,
 mons:[{ids:['korrigan','korrigan'],v:['ouest','fontaine','nord','fontaine']},{ids:['loup','loup'],v:['est','val','est','tombeau']},{ids:['revenant','loup'],v:['hetre','ouest','hetre']}],
 batir(A){const{B,T,F,hs}=A;
  // la souche geante, creuse
  A.grand(-.05,1.10,0,.62,.5,()=>{const cl=[.85,.72,.60];B.rocher(0,-.1,0,.36,.42,11,cl,{p:.22,n:18,m:5,irr:.35});for(let i=0;i<9;i++){const a=i*.7,c=Math.cos(a),s=Math.sin(a);B.poutre([c*.22,.10,s*.22],[c*.42,.02,s*.40],.045,T.brule,[1.5,1.2,1]);B.poutre([c*.42,.02,s*.40],[c*.62,-.05,s*.56],.026,T.brule,[1.5,1.2,1]);if(i%2)B.poutre([c*.26,.25,s*.24],[c*.34,.62+.1*hs(i,2),s*.30],.030,T.brule,[1.5,1.2,1])}for(let i=0;i<9;i++){const a=i/9*PI,b=(i+1)/9*PI;B.tri([0,0,.385],[Math.cos(a)*.11,Math.sin(a)*.17,.375],[Math.cos(b)*.11,Math.sin(b)*.17,.375],[.5,1],[0,0],[1,0],T.uni,[.02,.012,.008],1)}for(const s of[1,-1])B.boite(s*.03,.09,.39,.018,.010,.004,T.uni,[1.9,.7,.1],{g:g1})});A.brasero(.22,.74);A.brasero(-.30,.74);
  // le hetre assis
  A.grand(-.82,.26,0,.36,.3,()=>{let a=[0,-.05,0];const c=[1.4,1.2,1];B.poutre([0,-.05,0],[.04,.34,0],.07,T.brule,c);for(let i=0;i<11;i++){const w=i*2.4,q=[.04+Math.cos(w)*.30,.42+.20*hs(i,4),Math.sin(w)*.26];B.poutre([.04,.30,0],q,.022,T.brule,c);}});{const X=-.82,Y=.26,z=A.h(X,Y);for(let i=0;i<44;i++){const w=i*2.4,r=.34*Math.sqrt(hs(i,8));A.arbres.push(X+Math.cos(w)*r,z+.24+.34*Math.sqrt(Math.max(0,1-r*r/.13))*(.35+.65*hs(i,9)),-(Y+Math.sin(w)*r),[48,64,80][i%3]+(i*7%3))}}
  for(let i=0;i<14;i++){const w=i*2.4,r=.10+.16*Math.sqrt(i/14);A.arbres.push(-.80+Math.cos(w)*r,A.h(-.8,.26)+.36+.12*hs(i,8),-.26+Math.sin(w)*r,64+i%3)}
  // l'arbre d'or
  A.pose(1.02,-.02,0,()=>{const c=[1.5,1.0,.30];B.poutre([0,-.02,0],[0,.20,0],.010,T.uni,c);for(let i=0;i<10;i++){const w=i*2.4,y=.14+i*.012,q=[Math.cos(w)*.10,y+.12,Math.sin(w)*.10];B.poutre([0,y,0],q,.005,T.uni,c);B.poutre(q,[q[0]*1.5,q[1]+.05,q[2]*1.5],.003,T.uni,c)}for(let i=B.C.length-4*18*21;i<B.C.length;i+=4)B.C[i+3]=1});A.lampe(1.02,-.02,.55,1);for(let i=0;i<7;i++)A.pose(1.02+.15*Math.cos(i*.9),-.02+.13*Math.sin(i*.9),i,()=>B.rocher(0,-.02,0,.02,.09,i,[.5,.5,.5],{n:5,m:3,p:.5}));
  A.pose(-1.62,1.32,0,()=>{B.cyl(0,-.04,0,.10,.10,.07,12,3,[.95,1,.92]);B.cyl(0,.026,0,.082,.082,.006,12,T.uni,[.10,.30,.34],{haut:T.uni});for(let i=B.C.length-4*12*9;i<B.C.length;i+=4)B.C[i+3]=1;B.rocher(.17,-.03,-.02,.10,.12,3,[1.1,1.12,1.05],{p:.3})});A.occ(-1.6,1.32,.5,.3);A.lampe(-1.62,1.3,.4,.7);
  A.menhir(.46,1.78,.22,3);A.menhir(.70,1.80,.17,8);A.menhir(.58,1.92,.12,5);for(let i=0;i<9;i++){const a=i/9*2*PI;A.menhir(1.98+Math.cos(a)*.34,.92+Math.sin(a)*.24,.14+.08*hs(i,3),i+20)}
  A.maison(-1.22,-1.52,.3,.20,.15,71,{n:1,mur:[[9,4]],toit:[2],lum:1,rdc:21});A.brasero(-.94,-1.62);A.vapeurs(-1.2,-1.5,.26,[.5,.48,.46],1.2);
  for(let i=0;i<16;i++){const a=hs(i,1)*6.28,r=1.1+2*hs(i,2);A.roc(Math.cos(a)*r,Math.sin(a)*r,.08+.10*hs(i,3),.10+.12*hs(i,4),i+3,[.85,.98,.82])}A.epave(.1,-2.75,1.4,2)}},

/* ================================================================== ROUEN */
rouen:{sous:'Prenez un ticket. Nous servons le numéro 4.',lim:3.4,niv:.08,mal:.42,brume:.08,herbe:.15,largeur:.11,entree:'pont',nArb:500,arb:[48,64,96,97],
 alt:(x,y)=>.18+.34*li(1.4,3.2,y)+.06*gs(x,y,.9,.6,1),
 eau:[{p:[[-4.2,-2.5],[-2.6,-2.0],[-1.2,-1.72],[.8,-1.62],[2.3,-1.95],[4.2,-1.4]],l:.46}],
 places:[{x:-.28,y:-.62,l:.17,p:.18},{x:-1.18,y:.02,l:.24,p:.18},{x:-1.95,y:1.02,l:.30,p:.16},{x:.98,y:.30,l:.16,p:.10}],parcs:[{x:1.55,y:.62,l:.24,p:.20,rond:1}],
 pts:{pont:{nom:'Le pont Corneille',x:.15,y:-1.32,t:'sortie',d:'L’entrée de la ville, sur la Seine. Une file d’attente commence ici. Personne ne sait pour quoi.'},
  cathedrale:{nom:'La cathédrale',x:-.28,y:-.62,t:'eglise',h:.5,d:'Sa flèche de fonte est la plus haute de France. La foudre la connaît par son prénom.'},
  horloge:{nom:'Le Gros-Horloge',x:-.72,y:-.22,t:'lieu',ev:'v_horloge',h:.5,d:'Une rue passe sous le cadran. L’aiguille unique indique l’heure, et parfois quelqu’un.'},
  marche:{nom:'Le Vieux-Marché',x:-1.18,y:-.02,t:'boutique',d:'Des étals serrés entre les colombages. On y vend surtout des timbres et des stylos qui fuient.'},
  prefecture:{nom:'La Préfecture Maudite',x:-1.95,y:.98,t:'donjon',h:.9,d:'Une tour noire, mille fenêtres, un seul guichet ouvert. Dame Paperasse vous a déjà mis en attente.'},
  stouen:{nom:'L’abbatiale Saint-Ouen',x:.98,y:.28,t:'eglise',h:.5,d:'Plus lumineuse qu’une cathédrale, et beaucoup moins de monde. C’est ce qu’on appelle un bon plan.'},
  maclou:{nom:'L’aître Saint-Maclou',x:1.02,y:-.55,t:'lieu',d:'Une cour de bois sculptée de crânes. C’était un cimetière. Ça l’est redevenu.'},
  tour:{nom:'La tour Jeanne-d’Arc',x:-.10,y:1.42,t:'lieu',h:.5,d:'Le dernier donjon du château. Du haut, on voit la file d’attente en entier. C’est décourageant.'},
  jardin:{nom:'Jardin de l’Hôtel de ville',x:1.55,y:.60,t:'parc',d:'Des buis taillés en forme de formulaires. Le jardinier dit que ce n’est pas lui.'}},
 car:{c1:[.15,-.88],c2:[-.45,.42],c3:[.42,.0],c4:[-1.35,.52],c5:[.55,1.02]},
 liens:[['pont','c1'],['c1','cathedrale'],['c1','maclou'],['cathedrale','horloge'],['horloge','marche'],['marche','c4'],['c4','prefecture'],['c4','c2'],['c2','horloge'],['c2','c3'],['c3','c1'],['c3','stouen'],['stouen','maclou'],['stouen','jardin'],['c2','tour'],['tour','c5'],['c5','stouen'],['tour','prefecture',[[-1.0,1.45]]]],
 rues:[...trame(0,.4,2.9,.62,.8,.25),{p:[[.15,-1.32],[.2,-2.1],[.3,-3.5]],l:.13},{p:[[-3.2,-1.3],[-1.5,-1.25],[.15,-1.30],[1.5,-1.35],[3.2,-1.15]],l:.12},{p:[[-3,-2.6],[0,-2.3],[3,-2.5]]},{p:[[-2.4,-3.1],[0,-2.9],[2.4,-3.1]]}],
 ponts:[[[.17,-1.44],[.19,-1.90],.14,4],[[-1.70,-1.60],[-1.75,-2.08],.12,3]],
 style:{...PLU,et:[2,4],eh:.066,mur:[[9,4],[9,4],[19,19],[8,3]],coul:[[1.02,.96,.88],[.92,.84,.74],[1.05,.90,.72]],pente:.8,pignon:.35,encorb:1},
 zone:(x,y)=>Math.hypot(x,y)<2.6?.96:.6,bois:()=>.25,
 mons:[{ids:['ombre','archer'],v:['c3','stouen','c3','c2']},{ids:['revenant','revenant'],v:['maclou','c1','maclou','stouen']},{ids:['ombre','ombre'],v:['c4','marche','c4','prefecture']},{ids:['gargouille','gargouille'],v:['tour','c5','tour']}],
 batir(A){const{B,T,F,hs}=A;A.eglise(.12,-.42,0,{s:1.05,L:.52,H:.21,cl:[1.05,1.02,.98],tours:[[-.27,.12,.12,.38,.10],[-.27,-.12,.12,.44,0,1]],fronton:1});A.pose(.12,-.42,0,()=>{B.boite(.10,.2,0,.12,.20,.12,22,[1.05,1.02,.98],{g:g1});B.cyl(.10,.40,0,.075,.055,.14,8,22,[.5,.55,.55]);B.cyl(.10,.54,0,.058,.004,.62,8,T.fer,[.75,1.0,.9]);for(let i=0;i<4;i++){const a=i*PI/2+.78;B.cyl(.10+Math.cos(a)*.075,.40,Math.sin(a)*.075,.014,0,.26,5,T.fer,[.7,.95,.85])}},1.05);
  // Gros-Horloge : arche sur la rue, cadran dore
  A.arc(-.58,-.31,-.60,.30,.36,.10,{cl:[1.05,.98,.86],plus(){B.toit(0,.36,0,.30,.11,.11,0,[1,1,1],16);for(const z of[.056,-.056]){B.dans(0,.25,z,z>0?0:PI,1,()=>{B.cyl(0,0,0,.001,.001,.001,3,T.uni);const n=20;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI;B.tri([0,.02,.002],[Math.cos(a)*.085,.02+Math.sin(a)*.085,.002],[Math.cos(b)*.085,.02+Math.sin(b)*.085,.002],[.5,.5],[.5+.5*Math.cos(a),.5+.5*Math.sin(a)],[.5+.5*Math.cos(b),.5+.5*Math.sin(b)],23,[1.3,1.1,.5],1)}B.poutre([0,.02,.006],[.03,.085,.006],.005,T.uni,[.05,.03,.02])})}}});A.tourS(-.70,-.02,-.6,.12,.52,{fl:.16,horl:1});
  // la Prefecture : tour noire
  A.grand(-1.98,1.40,0,.66,.52,()=>{const c=[.85,.80,.88];for(let i=0;i<5;i++)B.boite(0,i*.22-.08,0,.50-i*.055,.22+(i?0:.08),.40-i*.045,13,c,{faces:[13,13,13,13],g:[1,1,1,1],haut:5});for(let i=0;i<5;i++)B.boite(0,i*.22+.135,0,.54-i*.055,.020,.44-i*.045,5,c);B.cyl(0,1.02,0,.20,.0,.46,4,0,[.5,.48,.55]);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])B.tour(a*.27,b*.21,.052,.62,{mur:5,cl:c,vert:1,pointe:4,ct:[.5,.5,.58]});B.boite(0,-.05,.21,.13,.20,.02,24,c,{g:g0});B.boite(0,.18,.216,.20,.045,.01,T.uni,[1.3,.12,.05],{g:g1});for(let i=0;i<60;i++){const a=i*2.4,y=.1+i*.017,q=.36-y*.12;B.dans(Math.cos(a)*q,y,Math.sin(a)*q,a*1.7,1,()=>B.boite(0,0,0,.022,.030,.001,T.toile,[1.6,1.55,1.4]))}});A.lampe(-1.95,1.05,.7,.7);A.brasero(-1.78,1.08);A.brasero(-2.12,1.08);A.vapeurs(-1.98,1.4,1.3,[.10,.14,.10],3);
  A.eglise(1.02,.62,PI,{s:1.0,L:.50,H:.21,cl:[1.1,1.06,.98],tours:[[-.27,.11,.10,.36,.22],[-.27,-.11,.10,.36,.22]]});A.pose(1.02,.62,0,()=>{B.boite(-.08,.22,0,.12,.26,.12,22,[1.1,1.06,.98],{g:g1,haut:T.pave});for(let i=0;i<8;i++){const a=i*PI/4;B.cyl(-.08+Math.cos(a)*.055,.48,Math.sin(a)*.055,.010,0,.06,4,29)}});
  A.eglise(.70,-.86,0,{s:.55,L:.36,H:.18,transept:false,tours:[[.0,0,.12,.34,.36]]});for(const[a,b,r,l]of[[1.22,-.40,0,.32],[1.24,-.72,0,.32],[1.40,-.56,PI/2,.2]])A.bloc(a,b,r,l,.08,.11,{m:19,th:.07,t:0,pig:4,porte:0});for(let i=0;i<9;i++)A.pose(1.18+(i%3)*.06,-.52-(i/3|0)*.045,0,()=>{B.poutre([0,0,0],[0,.05,0],.002,T.bois);B.boite(0,.045,0,.012,.014,.012,T.toile,[1.4,1.35,1.2])});
  A.tourR(-.08,1.66,.12,.40,{cl:[1.05,1,.92],pointe:2.6});for(const[a,b,g]of[[-1.34,.12,1],[-1.05,.14,2],[-1.36,-.10,3],[-1.0,-.12,4]])A.etal(a,b,a,g);A.pose(-1.20,.12,.4,()=>{B.toit(0,.03,0,.20,.17,.16,0,[.9,.95,1],19);B.cyl(.12,0,0,.004,.004,.24,4,T.bois)});
  A.bateau(-.9,-1.72,.1,1.4);A.bateau(1.2,-1.72,-.1,1.4);for(let i=0;i<9;i++)A.pose(.12-i*.10,-1.14+.03*(i%2),0,()=>{B.poutre([0,0,0],[0,.045,0],.003,T.fer);B.poutre([0,.04,0],[-.10,.04,0],.0016,T.uni,[.6,.1,.08])});for(let i=0;i<14;i++)A.arbre(1.40+(i%5)*.10,.72+(i/5|0)*.09,48)}},

/* ============================================================= CATACOMBES */
cata:{sous:'Six millions d’habitants. Très calmes.',de:'crypte',lim:3.0,niv:.02,mal:.40,brume:.06,herbe:0,quai:0,largeur:.20,entree:'escalier',nArb:0,cSable:[.085,.075,.066],rangs:0,
 sable:()=>.65,eau:[{p:[[1.35,.92],[1.95,1.05]],l:.50}],
 alt(x,y){let d=9;const S=this.salles;for(const[a,b,r]of S)d=Math.min(d,Math.hypot(x-a,y-b)-r);for(const p of this.gal)d=Math.min(d,lj(x,y,p)-.15);const n=.05*Math.sin(x*7)*Math.sin(y*6)+.04*Math.sin(x*13+y*9);return .08+.62*li(.0,.16,d+n*.35)+n*li(.1,.2,d)},
 salles:[[0,-2.05,.34],[-1.35,-1.05,.36],[1.25,-1.0,.34],[0,-.35,.40],[-1.55,.62,.36],[1.55,.72,.52],[0,1.35,.42],[-.95,1.95,.24]],
 gal:[[[0,-2.05],[-.1,-1.4],[0,-.35]],[[-.1,-1.4],[-1.35,-1.05]],[[-.05,-1.3],[1.25,-1.0]],[[-1.35,-1.05],[-1.75,-.2],[-1.55,.62]],[[0,-.35],[-.8,.2],[-1.55,.62]],[[0,-.35],[.1,.5],[0,1.35]],[[1.25,-1.0],[1.7,-.2],[1.55,.45]],[[0,1.35],[.8,1.5],[1.3,1.0]],[[-1.55,.62],[-1.4,1.5],[-.95,1.95]],[[-.95,1.95],[-.4,1.85],[0,1.35]]],
 pts:{escalier:{nom:'Le grand escalier',x:0,y:-2.02,t:'sortie',d:'Cent trente marches vers la surface. Le tourniquet marche encore, et refuse toujours les pièces.'},
  ossuaire:{nom:'L’ossuaire',x:-1.32,y:-1.05,t:'lieu',ev:'v_ossuaire',d:'Des murs d’os rangés avec un soin suspect. Quelqu’un les trie par taille la nuit.'},
  chapelle:{nom:'La crypte aux cierges',x:1.25,y:-1.02,t:'eglise',d:'Un autel taillé dans le calcaire. Ici, le silence répond quand on lui parle.'},
  rotonde:{nom:'La rotonde des tibias',x:0,y:-.35,t:'lieu',d:'Un énorme tonneau d’os soutient le plafond. L’architecte avait un humour discutable.'},
  marche:{nom:'Le marché aux lampes',x:-1.55,y:.60,t:'boutique',d:'Des contrebandiers y vendent de l’huile, des cordes et des plans tous différents.'},
  lac:{nom:'Le lac noir',x:1.30,y:.48,t:'parc',d:'Une eau parfaitement immobile. Quelque chose respire dessous, très lentement.'},
  bureau:{nom:'Le bureau du Président',x:0,y:1.35,t:'mairie',ev:'president',d:'Une table, un drapeau, une lampe à huile. Il corrige un discours que personne n’a demandé.'}},
 car:{c1:[-.1,-1.38],c2:[-1.72,-.2],c3:[1.68,-.2],c4:[-.95,1.95],c5:[.08,.5],c6:[.78,1.42]},
 liens:[['escalier','c1'],['c1','ossuaire'],['c1','chapelle'],['c1','rotonde'],['ossuaire','c2'],['c2','marche'],['rotonde','marche',[[-.8,.2]]],['rotonde','c5'],['c5','bureau'],['chapelle','c3'],['c3','lac'],['lac','c6',[[1.0,.95]]],['c6','bureau'],['marche','c4',[[-1.4,1.5]]],['c4','bureau',[[-.4,1.85]]]].map(l=>[l[0],l[1],l[2],{l:.10,noir:1}]),
 style:{...PLU},zone:()=>0,
 mons:[{ids:['revenant','revenant'],v:['c2','marche','c2','ossuaire']},{ids:['revenant','revenant'],v:['c5','rotonde','c5','bureau']},{ids:['ombre','archer'],v:['c3','lac','c6','lac']}],
 batir(A){const{B,T,F,hs}=A,os=[1.55,1.42,1.12];
  // murs d'os le long des galeries, torches
  this.gal.forEach((p,k)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(b[1]-a[1],b[0]-a[0]),n=Math.floor(L/.13);for(let j=0;j<=n;j++)for(const s of[1,-1]){const u=(j+.5)/(n+1),x=a[0]+(b[0]-a[0])*u-Math.sin(r)*s*.165,y=a[1]+(b[1]-a[1])*u+Math.cos(r)*s*.165;if(this.salles.some(q=>Math.hypot(x-q[0],y-q[1])<q[2]))continue;const H=.12+.07*hs(k*9+j,s+3);B.dans(x,A.h(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u)-.02,-y,r,1,()=>{B.boite(0,0,0,.13,H,.045,T.toile,[.75,.68,.54]);for(let q=0;q<5;q++)for(let w=0;w<2;w++)B.boite(-.05+q*.025,H*(.35+w*.42),-s*-.024,.016,.017,.008,T.toile,os)});if((j+k)%5==2&&s>0){A.feux.push([x+Math.sin(r)*.05,y-Math.cos(r)*.05,.17,.05]);A.lampe(x+Math.sin(r)*.07,y-Math.cos(r)*.07,.55,1.1)}}}});
  this.salles.forEach(([x,y,r],k)=>{for(let i=0;i<7;i++){const a=i*.9+k;if(i%3==0){const X=x+Math.cos(a)*r*.86,Y=y+Math.sin(a)*r*.86;A.brasero(X,Y)}}});
  // arches et piliers
  for(const[x,y]of[[-.22,-.18],[.22,-.18],[-.22,-.55],[.22,-.55]])A.pose(x,y,0,()=>{B.cyl(0,-.03,0,.05,.045,.62,9,3,[1.1,1.02,.9]);B.cyl(0,.52,0,.045,.10,.08,9,3,[1.1,1.02,.9])});
  A.pose(0,-.18,0,()=>{B.cyl(0,-.02,0,.085,.13,.14,14,T.toile,os);B.cyl(0,.12,0,.13,.13,.14,14,T.toile,[1.3,1.18,.95]);B.cyl(0,.26,0,.13,.085,.12,14,T.toile,os,{haut:T.toile});for(let i=0;i<42;i++){const a=i/14*2*PI+(i/14|0)*.2;B.dans(Math.cos(a)*.128,.13+(i/14|0)*.05,Math.sin(a)*.128,-a+PI/2,1,()=>{B.boite(0,0,0,.026,.028,.02,T.toile,[1.7,1.6,1.3]);for(const s of[1,-1])B.boite(s*.006,.012,.011,.006,.007,.002,T.uni,[.02,.01,.01],{g:g1})})}});
  A.pose(1.25,-.80,0,()=>{B.boite(0,-.02,0,.20,.10,.08,3,[1.2,1.15,1.05]);B.boite(0,.08,-.03,.012,.14,.012,T.bois);B.boite(0,.16,-.03,.07,.012,.012,T.bois);for(let i=0;i<12;i++){B.cyl(-.09+i*.016,.08,.02*(i%2),.004,.004,.025+.02*hs(i,3),5,T.toile,[1.5,1.4,1.2]);B.boite(-.09+i*.016,.115+.01*(i%2),.02*(i%2),.005,.009,.005,T.uni,[1.8,1,.3],{g:g1})}});A.lampe(1.25,-.85,.5,1.2);
  for(const[a,b,g]of[[-1.72,.78,1],[-1.40,.80,2],[-1.78,.52,3]])A.etal(a,b,a,g);
  A.pose(0,1.55,0,()=>{B.boite(0,-.01,0,.24,.07,.10,T.bois,[1.1,.8,.6]);B.boite(.05,.06,0,.05,.004,.04,T.toile,[1.6,1.55,1.4]);B.cyl(-.07,.06,0,.010,.014,.03,6,T.uni,[1.8,1.1,.3]);for(let i=B.C.length-4*36;i<B.C.length;i+=4)B.C[i+3]=1;B.boite(0,.0,-.11,.09,.18,.03,T.toile,[.55,.12,.1]);B.poutre([.20,0,-.06],[.20,.30,-.06],.004,T.bois);for(let i=0;i<3;i++)B.boite(.225+i*.030,.20,-.06,.030,.08,.003,T.toile,[[.12,.18,.55],[1.4,1.4,1.4],[.75,.12,.12]][i])});A.lampe(0,1.5,.6,1.3);
  A.pose(0,-2.22,0,()=>{for(let i=0;i<10;i++)B.boite(0,-.03+i*.06,-i*.035,.24,.06,.05,3,[1.1,1.05,.95]);B.boite(0,.60,-.38,.22,.24,.02,T.uni,[.30,.34,.42],{g:g1})});for(let i=0;i<24;i++){const q=this.salles[i%8],a=hs(i,5)*6.28,r=q[2]*(.7+.25*hs(i,6));A.pose(q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r,a,()=>{B.poutre([-.03,.004,0],[.03,.006,.01],.004,T.toile,os);if(i%3==0)B.boite(.0,.0,.03,.024,.024,.024,T.toile,os)})}}},

/* ================================================================== LILLE */
lille:{sous:'La braderie est ouverte. Elle l’est toujours.',lim:3.3,niv:.09,mal:.20,herbe:.22,largeur:.12,entree:'gare',nArb:900,arb:[48,64,65,80],
 alt:(x,y)=>.18+.02*Math.sin(x*1.4)*Math.sin(y),
 eau:[{p:[[-1.2,4.2],[-1.35,2.4],[-1.42,1.2],[-1.5,0],[-1.9,-1.4],[-2.6,-4.2]],l:.16},{p:poly(14,.92,.86,-2.35,1.02),l:.12}],
 places:[{x:0,y:-.08,l:.30,p:.20,a:.2},{x:.55,y:.42,l:.14,p:.10},{x:.62,y:-1.62,l:.16,p:.16,rond:1},{x:-.52,y:-1.0,l:.24,p:.14}],parcs:[{x:-1.02,y:.10,l:.22,p:.34,rond:1}],
 pts:{gare:{nom:'Gare Lille-Flandres',x:1.45,y:-.05,t:'sortie',h:.36,d:'Plus aucun train, mais les annonces continuent. « Retard indéterminé. » C’est honnête.'},
  place:{nom:'La Grand’Place',x:0,y:-.10,t:'boutique',ev:'braderie',d:'La déesse tient toujours sa mèche. Autour, la braderie dure, et les moules aussi.'},
  opera:{nom:'L’Opéra et le beffroi',x:.55,y:.40,t:'lieu',h:.6,d:'Un opéra sans chanteurs, un beffroi sans horloger. Ensemble, ils font assez de bruit.'},
  treille:{nom:'La Treille',x:-.18,y:.92,t:'eglise',h:.42,d:'Sa façade de marbre laisse passer la lumière orange du soir. On jurerait qu’elle respire.'},
  vieux:{nom:'L’estaminet du Vieux-Lille',x:-.62,y:.66,t:'auberge',d:'Des briques, du houblon, une carbonade. On y dort bien, surtout après la carbonade.'},
  citadelle:{nom:'La Citadelle',x:-1.62,y:.95,t:'forge',h:.32,d:'L’étoile de Vauban. Les forgerons y travaillent dos au mur, il y en a dix.'},
  beffroi:{nom:'Le beffroi de l’Hôtel de ville',x:.98,y:-1.18,t:'mairie',h:.9,ev:'v_geants',d:'Cent quatre mètres de brique et de béton. À son pied, les géants attendent leur défilé.'},
  porte:{nom:'La porte de Paris',x:.62,y:-1.80,t:'sortie',h:.34,d:'Un arc de triomphe pour une victoire oubliée. La route du sud part juste en dessous.'},
  musee:{nom:'Le palais des Beaux-Arts',x:-.52,y:-1.02,t:'lieu',h:.34,d:'Les tableaux ont été décrochés à temps. Les gardiens surveillent les clous.'}},
 car:{c1:[.78,-.02],c2:[.28,-.72],c3:[-.45,.12],c4:[.12,1.55],c5:[-1.02,.62]},
 liens:[['gare','c1'],['c1','place'],['c1','opera'],['opera','place'],['place','c3'],['c3','vieux'],['vieux','treille'],['treille','opera',[[.2,.72]]],['treille','c4'],['c4','c5',[[-.6,1.35]]],['c5','vieux'],['c5','citadelle'],['place','c2'],['c2','musee'],['c2','beffroi'],['beffroi','porte'],['musee','c3',[[-.62,-.35]]]],
 rues:[...trame(.4,-.2,2.8,.6,.75,.2),{p:[[.62,-1.8],[.6,-3.4]],l:.13},{p:[[1.45,-.05],[3.4,.1]]}],
 ponts:[[[-1.24,.75],[-1.62,.88],.11,2]],
 style:{l:[.11,.16],p:[.13,.17],et:[2,4],eh:.066,mur:[[16,3],[18,17],[16,3]],toit:[1,26,0],coul:[[1.18,.66,.50],[1.12,.92,.72],[1.10,.60,.46]],pente:.6,pignon:.55,bout:.3},
 zone:(x,y)=>Math.hypot(x+2.35,y-1.02)<1.05?0:x<-1.6?.35:.95,bois:(x,y)=>x<-1.3?.8:.12,
 mons:[{ids:['ombre','archer'],v:['c2','beffroi','c2','musee']},{ids:['korrigan','korrigan'],v:['c4','treille','c4','c5']},{ids:['loup','loup'],v:['citadelle','c5','citadelle']}],
 batir(A){const{B,T,F,hs}=A,br=[1.22,.68,.52],pi=[1.12,1.02,.88];
  A.etoile(-2.35,1.02,.66,5,.13,{cl:br,a:.0,trous:[[-1.70,1.02,.14]]});for(let i=0;i<5;i++){const a=i/5*2*PI+.63;A.bloc(-2.35+Math.cos(a)*.30,1.02+Math.sin(a)*.28,a+PI/2,.24,.09,.10,{cl:br,th:.06,t:0,porte:0})}A.brasero(-1.82,1.12);A.brasero(-1.82,.86);A.vapeurs(-2.35,1.02,.2,[.3,.28,.28],2);
  // Grand'Place : colonne, Vieille Bourse
  A.colonne(-.10,.02,.24,[1,1,1],0);A.bloc(.30,.12,.2,.22,.22,.20,{cl:[1.2,.80,.58],th:.10,t:0,plus(){B.cyl(0,.28,0,.022,.022,.08,8,29,pi);B.cyl(0,.36,0,.030,0,.08,8,0)}});A.bloc(-.18,.27,.2,.30,.14,.26,{cl:pi,th:.12,t:0,plus(){B.boite(0,.26,.05,.16,.16,.04,16,pi,{g:g1})}});for(const[a,b,g]of[[-.24,-.16,1],[.12,-.22,2],[-.30,.0,3],[.20,-.10,4],[-.05,-.24,5]])A.etal(a,b,a*3,g);
  A.bloc(.40,.58,.2,.26,.22,.20,{cl:pi,th:.09,t:0,f:[22,16,16,16]});A.tourS(.80,.62,.2,.13,.60,{cl:br,fl:.16,bf:.02,horl:1,plus(){B.cyl(0,.76,0,.02,.02,.05,6,T.uni,[1.5,.9,.3])}});
  A.eglise(-.20,1.20,PI/2,{s:.85,L:.42,H:.22,cl:pi,tours:[[-.25,.10,.09,.30,.0,1],[-.25,-.10,.09,.30,.0,1]],fronton:1});
  // beffroi, immense
  A.bloc(1.35,-1.10,0,.50,.18,.22,{cl:br,th:.12,t:26});A.grand(1.02,-.92,0,.2,.2,()=>{B.boite(0,-.08,0,.18,.66,.18,16,br,{faces:[16,16,16,16],g:g1});B.boite(0,.58,0,.155,.26,.155,22,br,{g:g1});B.boite(0,.83,0,.19,.03,.19,29,pi);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])B.cyl(a*.075,.84,b*.075,.020,0,.12,6,0);B.cyl(0,.86,0,.07,.06,.14,8,22,pi);B.cyl(0,1.0,0,.075,0,.20,8,0);B.boite(0,1.02,0,.03,.03,.03,T.uni,[1.7,1.0,.3],{g:g1})});
  // geants de fete
  for(const[x,y,c]of[[.78,-1.05,[.7,.2,.2]],[.70,-1.20,[.2,.35,.6]]])A.pose(x,y,.2,()=>{B.cyl(0,-.01,0,.045,.025,.13,9,T.toile,c);B.cyl(0,.12,0,.028,.034,.08,9,T.toile,[c[0]*1.2,c[1]*1.2,c[2]]);B.cyl(0,.20,0,.020,.022,.045,9,T.toile,[1.3,1,.8]);B.cyl(0,.245,0,.028,.0,.05,9,T.toile,[.9,.75,.3]);for(const s of[1,-1])B.boite(s*.008,.222,.020,.006,.006,.003,T.uni,[.05,.03,.02],{g:g1})});
  A.arc(.62,-1.62,0,.30,.34,.12,{cl:pi,plus(){B.boite(0,.34,0,.10,.07,.06,29,pi);B.cyl(0,.41,0,.018,.006,.07,6,29,pi)}});A.bloc(1.62,.16,PI/2,.42,.20,.18,{cl:pi,f:[28,16,16,16],th:.10,t:0,porte:0});A.bloc(-.52,-1.28,0,.52,.20,.24,{cl:pi,th:.09,t:0,f:[22,16,16,16]});for(const s of[1,-1])A.pose(-.52+s*.22,-1.28,0,()=>B.cyl(0,.24,0,.10,.03,.14,4,27));
  A.roue(-1.02,.30,.3,.17);for(let i=0;i<18;i++){const a=i*2.4,r=.12+.2*Math.sqrt(i/18);if(Math.hypot(Math.cos(a)*r,Math.sin(a)*r*1.4-.2)>.14)A.arbre(-1.02+Math.cos(a)*r*.8,.10+Math.sin(a)*r*1.4,64+i%3)}A.epave(1.75,-.12,.4,1);A.barricade(1.62,-.12,1.5,.2,3)}},

/* ================================================================== REIMS */
reims:{sous:'La ville pétille. Ce n’est pas forcément bon signe.',lim:3.3,niv:.08,mal:.30,herbe:.28,largeur:.12,entree:'mars',nArb:700,arb:[48,64,65,80],
 alt:(x,y)=>.18+.26*gs(x,y,2.4,-1.9,1.1)+.03*Math.sin(x*1.5),
 eau:[{p:[[-2.2,4.2],[-2.0,2.2],[-1.85,.4],[-1.4,-1.2],[-.6,-2.4],[-.2,-4.2]],l:.20}],
 places:[{x:-.42,y:.0,l:.16,p:.22},{x:-1.08,y:.45,l:.11,p:.42},{x:.28,y:.72,l:.17,p:.15,rond:1},{x:1.62,y:-1.02,l:.22,p:.14}],parcs:[{x:-.95,y:1.62,l:.46,p:.20}],
 pts:{mars:{nom:'La porte de Mars',x:-.35,y:1.72,t:'sortie',h:.34,d:'Un arc romain de dix-huit siècles. Il en a vu d’autres, et il tient à ce que ça se sache.'},
  cathedrale:{nom:'La cathédrale du sacre',x:-.42,y:.02,t:'eglise',h:.5,d:'Trente rois y ont reçu leur couronne. L’ange de la façade sourit encore, mais moins franchement.'},
  erlon:{nom:'Place d’Erlon',x:-1.08,y:.35,t:'auberge',d:'Une rangée de terrasses et une Victoire dorée. On y dort au-dessus des caves, bercé par les bulles.'},
  royale:{nom:'Place Royale',x:.28,y:.70,t:'mairie',d:'Une place parfaite, avec sa statue au milieu. On vient y lire les nouvelles et s’en plaindre.'},
  halles:{nom:'Les halles du Boulingrin',x:.42,y:1.55,t:'boutique',h:.3,d:'Une immense voûte de béton. On y vend des biscuits roses capables d’arrêter une flèche.'},
  remi:{nom:'La basilique Saint-Remi',x:.98,y:-1.80,t:'eglise',h:.46,d:'Plus ancienne, plus sombre, plus longue. Même les pas y parlent à voix basse.'},
  caves:{nom:'Les caves de champagne',x:1.62,y:-1.00,t:'lieu',ev:'caves',h:.3,d:'Des escaliers qui descendent dans la craie. Tout en bas, des millions de bouteilles vous écoutent.'},
  vignes:{nom:'Les vignes de la colline',x:2.35,y:-1.72,t:'parc',d:'Les premiers rangs commencent aux portes de la ville. Le raisin a mûri en décembre, par défi.'}},
 car:{c1:[-.20,1.05],c2:[.52,-.12],c3:[.48,-.95],c4:[-1.02,-.35],c5:[1.38,.35]},
 liens:[['mars','c1'],['c1','royale'],['c1','erlon'],['royale','c2'],['c2','cathedrale',[[.2,.42]]],['cathedrale','erlon'],['erlon','c4'],['c4','cathedrale'],['c4','c3',[[-.3,-.8]]],['c2','c3'],['c3','remi'],['c3','caves'],['caves','remi'],['caves','vignes'],['caves','c5'],['c5','royale'],['halles','royale'],['halles','mars']],
 rues:[...trame(.2,.1,2.8,.64,.8,.15),{p:[[-.35,1.72],[-.5,3.5]],l:.13}],ponts:[[[-1.70,-.05],[-2.0,.02],.12,2],[[-.85,-1.72],[-1.12,-1.95],.12,2]],
 style:{l:[.12,.18],p:[.13,.17],et:[2,4],mur:[[16,3],[18,17]],toit:[0,27,27],coul:[[1.12,1.05,.92],[1.06,1,.9],[1.14,.98,.82]],pente:.6},
 zone:(x,y)=>x>1.9&&y<-1.2?0:x<-2?.5:.95,bois:(x,y)=>x>1.8&&y<-1.1?.05:.2,
 mons:[{ids:['revenant','revenant'],v:['c3','remi','c3','c4']},{ids:['ombre','ombre'],v:['c5','caves','c5','royale']},{ids:['gargouille','gargouille'],v:['c2','cathedrale','c2']}],
 batir(A){const{B,T,F,hs}=A,cl=[1.12,1.06,.94];
  A.eglise(.02,-.02,0,{s:1.18,L:.54,H:.22,cl,tours:[[-.27,.105,.115,.44,0,1],[-.27,-.105,.115,.44,0,1]],fronton:1});A.pose(.02,-.02,0,()=>{for(const s of[1,-1])for(let i=0;i<4;i++){const a=i*PI/2+.78;B.cyl(-.27+Math.cos(a)*.062,.44,s*.105+Math.sin(a)*.062,.016,.012,.10,5,29,cl)}B.boite(-.335,.30,0,.02,.12,.24,22,cl,{g:g1});B.boite(.42,.36,0,.012,.06,.012,T.uni,[1.7,1.2,.4],{g:g1})},1.18);
  A.arc(-.35,1.92,0,.44,.30,.12,{cl:[1.0,.94,.82]});A.colonne(-1.08,.72,.30);for(let i=0;i<6;i++){A.etal(-1.17,.18+i*.11-(i>2?-.18:0),PI/2,i)}A.statue(.28,.82,0,.13);
  A.pose(.48,1.88,0,()=>{const n=12;for(let i=0;i<n;i++){const a=i/n*PI,b=(i+1)/n*PI,p=q=>[Math.cos(q)*.24,.02+Math.sin(q)*.30];const u=p(a),w=p(b);B.quad([u[0],u[1],.22],[u[0],u[1],-.22],[w[0],w[1],-.22],[w[0],w[1],.22],29,[1.05,1,.95]);for(const z of[.22,-.22])B.tri([0,.02,z],[u[0],u[1],z],[w[0],w[1],z],[.5,.9],[.5+Math.cos(a)*.5,.9-Math.sin(a)*.8],[.5+Math.cos(b)*.5,.9-Math.sin(b)*.8],28,[1,1,1],1)}});A.occ(.48,1.88,.54,.5);A.lampe(.45,1.55,.5,.8);
  A.eglise(1.20,-2.08,0,{s:1.0,L:.66,H:.20,cl,tours:[[-.36,.10,.085,.32,.20],[-.36,-.10,.085,.32,.20]]});
  // maison de champagne : chateau et entree des caves
  A.bloc(1.62,-.70,0,.46,.17,.20,{cl,th:.12,t:27});for(const s of[1,-1])A.tourR(1.62+s*.27,-.72,.06,.30,{cl,pointe:2.6});for(let i=0;i<7;i++)A.pose(1.98+(i%3)*.05,-.98+(i/3|0)*.06,0,()=>{B.cyl(0,0,0,.020,.020,.05,8,T.bois,[1,.8,.6],{haut:T.bois})});A.pose(1.40,-.90,.2,()=>{B.cyl(0,0,0,.035,.035,.14,10,T.uni,[.03,.10,.05]);B.cyl(0,.14,0,.035,.012,.06,10,T.uni,[.03,.10,.05]);B.cyl(0,.20,0,.012,.014,.06,8,T.uni,[1.1,.8,.25],{haut:T.uni});for(let i=B.C.length-4*(10*6+10*6+8*9);i<B.C.length;i+=4)B.C[i+3]=1;B.boite(0,.05,.034,.05,.05,.003,T.toile,[1.4,1.35,1.1])});A.lampe(1.62,-.95,.6,.9);
  A.vigne(2.42,-2.12,10,6,.2);A.vigne(2.62,-1.30,7,5,-.1);A.vigne(1.9,-2.6,8,4,.1);A.pose(2.62,-1.72,0,()=>{B.cyl(0,-.03,0,.07,.05,.18,9,3,cl);B.cyl(0,.15,0,.06,0,.08,9,0);for(let i=0;i<4;i++){const a=i*PI/2+.4;B.poutre([0,.16,.06],[Math.cos(a)*.16,.16+Math.sin(a)*.16,.065],.004,T.bois);B.quad([Math.cos(a)*.05,.16+Math.sin(a)*.05,.066],[Math.cos(a)*.15,.16+Math.sin(a)*.15,.066],[Math.cos(a+.3)*.15,.16+Math.sin(a+.3)*.15,.066],[Math.cos(a+.6)*.05,.16+Math.sin(a+.6)*.05,.066],T.toile,[.9,.85,.75])}});for(let i=0;i<20;i++)A.arbre(-1.32+(i%10)*.085,1.55+(i/10|0)*.16,64);A.epave(-.45,2.3,1.5,1)}},

/* ================================================================== DIJON */
dijon:{sous:'Ici, tout monte au nez. Surtout l’ennemi.',lim:3.2,niv:.08,mal:.18,herbe:.28,largeur:.115,entree:'guillaume',nArb:900,arb:[48,64,65,80,16],
 alt:(x,y)=>.18+.30*li(-1.6,-3.2,x)+.05*gs(x,y,0,.4,1),
 eau:[{p:[[-4.2,-1.2],[-2.9,-1.5],[-2.1,-2.0],[-1.0,-2.35],[.6,-2.5],[2.2,-2.9],[3.2,-4.2]],l:.16},{p:[[-2.7,-1.62],[-2.35,-1.85]],l:.5}],
 places:[{x:.02,y:.0,l:.32,p:.15,rond:1},{x:-.12,y:1.42,l:.22,p:.16},{x:-1.62,y:.32,l:.14,p:.14},{x:.92,y:-.02,l:.10,p:.10}],parcs:[{x:-1.98,y:.62,l:.26,p:.22,rond:1}],
 pts:{guillaume:{nom:'La porte Guillaume',x:-1.50,y:.30,t:'sortie',h:.34,d:'Un arc de triomphe au bout de la rue. L’armée de l’ombre a essayé d’entrer. On l’a tartinée.'},
  ducs:{nom:'Le palais des Ducs',x:.02,y:.02,t:'mairie',h:.62,d:'Les ducs de Bourgogne vivaient mieux que les rois. Leur tour surveille encore toute la plaine.'},
  chouette:{nom:'Notre-Dame et la chouette',x:-.12,y:.80,t:'eglise',h:.46,ev:'v_chouette',d:'Trois rangs de fausses gargouilles, et une petite chouette usée par les caresses. De la main gauche.'},
  halles:{nom:'Les halles',x:-.12,y:1.38,t:'boutique',h:.28,d:'Du fer, du verre, et un mur entier de pots de moutarde. Certains sont numérotés.'},
  forges:{nom:'La grande forge',x:1.32,y:-.92,t:'forge',h:.4,d:'La meilleure forge du pays. On y trempe les lames dans le vinaigre, et elles en gardent un caractère.'},
  auberge:{nom:'Auberge du Bon Duc',x:.62,y:-.52,t:'auberge',d:'Des toits vernissés, des œufs en meurette, un lit immense. Le duc n’aurait pas fait mieux.'},
  benigne:{nom:'La cathédrale Saint-Bénigne',x:-1.30,y:-.55,t:'eglise',h:.5,d:'Une flèche fine comme une aiguille. Dessous, une rotonde plus vieille que le royaume.'},
  darcy:{nom:'Le jardin Darcy',x:-1.98,y:.55,t:'parc',d:'Un ours blanc de pierre garde l’entrée. Il a l’air calme. Il a toujours eu l’air calme.'},
  michel:{nom:'Église Saint-Michel',x:.92,y:-.02,t:'eglise',h:.5,d:'Gothique en bas, italienne en haut. Le chantier a duré assez longtemps pour changer d’avis.'}},
 car:{lib:[-.75,.18],sud:[-.30,-.80],est:[1.42,.55],nord:[.55,1.05]},
 liens:[['guillaume','lib'],['lib','ducs'],['lib','chouette',[[-.45,.6]]],['chouette','halles'],['halles','nord'],['nord','chouette'],['nord','est'],['est','michel'],['michel','ducs'],['ducs','auberge',[[.28,-.3]]],['auberge','forges'],['forges','est',[[1.65,-.2]]],['auberge','sud'],['sud','benigne'],['benigne','guillaume',[[-1.45,-.1]]],['sud','lib',[[-.55,-.3]]],['guillaume','darcy']],
 rues:[...trame(.1,.1,2.6,.6,.75,-.1),{p:[[-1.5,.3],[-2.4,.25],[-3.5,.6]],l:.13}],
 style:{l:[.115,.17],p:[.13,.17],et:[2,3],mur:[[16,3],[9,4],[8,3]],toit:[1,26,1,0],coul:[[1.10,1.02,.86],[1.04,.96,.84]],pente:.72,pignon:.2,bout:.28},
 zone:(x,y)=>Math.hypot(x,y)<2.5?.95:.45,bois:(x,y)=>x<-2.2?.7:.2,
 mons:[{ids:['ombre','archer'],v:['est','nord','est','michel']},{ids:['gargouille','gargouille'],v:['sud','benigne','sud']},{ids:['korrigan','korrigan'],v:['halles','nord','halles']}],
 batir(A){const{B,T,F,hs}=A,cl=[1.12,1.04,.88],ver=k=>[[1.4,.5,.3],[1.3,1.05,.35],[.35,.8,.45],[.35,.35,.4]][k%4];
  const toitV=(x,y,z,l,h,p)=>{const n=10,m=4;for(let i=0;i<n;i++)for(let j=0;j<m;j++)for(const s of[1,-1]){const a=x-l/2+i*l/n,b=a+l/n,u=j/m,w=(j+1)/m,c=ver((i+(s>0?j:-j)+40));const P=(q,t)=>[q,y+h*t+.004,z+s*p/2*(1-t)*1.02];s>0?B.quad(P(a,u),P(b,u),P(b,w),P(a,w),T.tuile,c):B.quad(P(b,u),P(a,u),P(a,w),P(b,w),T.tuile,c)}};
  A.bloc(.02,.40,0,.80,.20,.24,{cl,th:.12,t:27});for(const s of[1,-1])A.bloc(.02+s*.44,.24,PI/2,.34,.15,.22,{cl,th:.10,t:27,porte:0});A.tourS(-.06,.56,0,.13,.66,{cl,cren:1,m:29});
  A.eglise(-.02,.98,0,{s:.9,L:.40,H:.18,cl,tours:[[.06,0,.12,.36,.26]]});A.pose(-.02,.98,0,()=>{B.boite(-.24,-.05,0,.05,.42,.25,29,cl,{faces:[29,29,29,22],g:g1});for(let j=0;j<3;j++)for(let i=0;i<8;i++)B.poutre([-.265,.14+j*.09,-.11+i*.031],[-.300,.145+j*.09,-.11+i*.031],.005,29,cl);B.cyl(-.24,.37,.10,.03,0,.10,6,0)},.9);
  A.pose(-.10,1.66,0,()=>{B.boite(0,-.04,0,.48,.17,.26,28,[1,1,1],{faces:[28,28,28,28],g:g1});B.toit(0,.13,0,.48,.08,.26,0,[1.1,1.1,1.15],28);B.boite(0,.18,0,.34,.05,.07,28,[1,1,1],{g:g1})});A.occ(-.10,1.66,.54,.32);for(const[a,b,g]of[[-.30,1.42,1],[.10,1.40,2],[.02,1.52,3]])A.etal(a,b,0,g);
  // la grande forge : trois cheminees, feu
  A.bloc(1.42,-1.16,.1,.46,.22,.18,{cl:[.9,.82,.76],m:3,f:[8,3,8,3],th:.12,t:1,plus(){toitV(0,.18,0,.46,.12,.22)}});for(let i=0;i<3;i++){A.pose(1.26+i*.16,-1.30,0,()=>B.cyl(0,.0,0,.035,.024,.52,9,1,[.8,.6,.5]));A.vapeurs(1.26+i*.16,-1.30,.54,[.18,.16,.16],2)}A.brasero(1.20,-.96);A.brasero(1.52,-.94);A.lampe(1.34,-.96,.7,1.3);
  A.bloc(.66,-.72,0,.32,.18,.20,{cl,m:9,f:[9,4,9,4],th:.15,t:1,pig:4,plus(){toitV(0,.20,0,.32,.15,.18)}});
  A.eglise(-1.10,-.72,0,{s:.98,L:.48,H:.20,cl,tours:[[-.25,.10,.09,.26,.12],[-.25,-.10,.09,.26,.12]]});A.pose(-1.10,-.72,0,()=>{toitV(0,.235,0,.48,.11,.17);B.cyl(.08,.30,0,.032,.002,.62,8,0,[.9,1,.95])},.98);
  A.arc(-1.62,.32,PI/2,.28,.32,.12,{cl});A.eglise(1.10,-.02,0,{s:.8,L:.40,H:.18,cl,tours:[[-.22,.10,.09,.38,.10],[-.22,-.10,.09,.38,.10]]});
  A.pose(-1.98,.74,0,()=>{B.boite(0,-.03,0,.16,.07,.08,29,cl);const w=[1.6,1.6,1.65];B.boite(0,.07,0,.12,.045,.035,T.toile,w);B.poutre([.05,.10,0],[.09,.115,0],.018,T.toile,w);for(const a of[-.045,-.015,.02,.05])B.poutre([a,.04,0],[a+.01,.08,0],.009,T.toile,w)});A.fontaine(-2.05,.50,.06);for(let i=0;i<16;i++){const a=i*2.4,r=.14+.13*Math.sqrt(i/16);A.arbre(-1.98+Math.cos(a)*r*1.05,.66+Math.sin(a)*r*.85,64+i%3)}
  A.vigne(-2.7,.4,6,7,.3);A.epave(-2.3,.22,.2,1);A.barricade(-1.85,.30,1.6,.2,5)}}
}})());
