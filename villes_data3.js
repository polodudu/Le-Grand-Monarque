// Plans des villes, fin : l'Atlantique, le Sud et les montagnes (meme format que villes_data.js)
Object.assign(VILLES,(()=>{const{PI,gs,li,co,re,trame,poly,g0,g1}=PV,cl=[1.12,1.04,.90],br=[1.24,.70,.54],MER=[.030,.048,.056];
const SUD={l:[.11,.17],p:[.12,.16],et:[2,3],mur:[[18,17],[18,17],[8,3]],toit:[25],pente:.38,coul:[[1.18,1.0,.74],[1.20,.88,.66],[1.12,1.06,.92],[1.15,.78,.62]]};
const OUEST={l:[.115,.17],p:[.12,.16],et:[2,3],mur:[[16,3],[16,3],[18,17]],toit:[25,0,25],pente:.45,coul:[[1.14,1.08,.96],[1.08,1.02,.92]]};
return{
/* ================================================================= NANTES */
nantes:{sous:'Ici, les éléphants sont en bois et les horaires en caoutchouc.',lim:3.35,niv:.09,mal:.20,herbe:.24,largeur:.115,entree:'gare',nArb:800,arb:[48,64,65,66],
 alt:(x,y)=>.19+.05*gs(x,y,-1,.9,1)+.02*Math.sin(x*1.8),
 eau:[{p:[[4.2,-.75],[2.2,-1.0],[.6,-1.12],[-1.0,-1.30],[-2.4,-1.32],[-4.2,-1.7]],l:.32},{p:[[2.2,-1.0],[1.0,-2.0],[-.8,-2.55],[-2.6,-2.45],[-4.2,-2.2]],l:.30},{p:poly(12,.40,.36,1.08,.12),l:.10}],
 places:[{x:-.42,y:.62,l:.17,p:.14,rond:1},{x:-1.12,y:.36,l:.13,p:.11},{x:-1.15,y:-1.78,l:.42,p:.12},{x:.92,y:.92,l:.12,p:.09}],parcs:[{x:2.02,y:.62,l:.28,p:.26,rond:1}],
 pts:{gare:{nom:'La gare',x:1.95,y:.05,t:'sortie',d:'Le tableau des départs affiche encore « Paris, à l’heure ». Personne n’a eu le cœur de l’éteindre.'},
  chateau:{nom:'Le château des ducs',x:.62,y:.12,t:'forge',h:.46,d:'Des murs de forteresse, un cœur de palais. Les ingénieurs y forgent des engrenages, et parfois des épées.'},
  cathedrale:{nom:'La cathédrale',x:.92,y:.90,t:'eglise',h:.5,d:'Toute blanche à l’intérieur. Deux fois brûlée, deux fois relevée. Elle commence à avoir l’habitude.'},
  royale:{nom:'Place Royale',x:-.42,y:.55,t:'boutique',d:'Une fontaine et des marchands autour. Les rivières de pierre y versent encore de l’eau, par politesse.'},
  passage:{nom:'Le passage Pommeraye',x:-.82,y:.12,t:'auberge',h:.26,d:'Trois étages de galeries sous une verrière. L’auberge est au milieu de l’escalier, c’est plus simple.'},
  graslin:{nom:'Le théâtre Graslin',x:-1.12,y:.38,t:'lieu',h:.3,d:'Huit colonnes et huit muses. Sept, en fait. La huitième est partie avec un baryton.'},
  machines:{nom:'Les Machines',x:-1.15,y:-1.76,t:'lieu',ev:'machine',h:.5,d:'Des nefs de fer où l’on construit des bêtes à manivelle. Le grand éléphant vous regarde arriver.'},
  grue:{nom:'La grue jaune',x:-2.25,y:-1.90,t:'lieu',h:.7,d:'La dernière géante du port. Elle ne soulève plus de navires, mais elle s’entraîne.'},
  plantes:{nom:'Le Jardin des plantes',x:2.02,y:.55,t:'parc',ev:'v_poussin',d:'Des camélias, des serres, et un poussin géant endormi sur la pelouse. Marchez doucement.'}},
 car:{b:[.35,-.42],p1:[-.55,-.80],p2:[-.75,-1.60],q:[1.30,-.55],n:[.30,.95]},
 liens:[['gare','q'],['q','b'],['b','chateau'],['chateau','n',[[.45,.6]]],['n','cathedrale'],['cathedrale','plantes',[[1.55,.85]]],['plantes','gare'],['n','royale'],['royale','passage'],['passage','graslin'],['graslin','royale'],['passage','p1'],['b','p1'],['p1','p2'],['p2','machines'],['machines','grue']],
 rues:[...trame(-.2,1.0,2.4,.62,.78,.12),{p:[[1.95,.05],[3.4,.2]]},{p:[[-2.6,-3.1],[0,-3.0],[2.4,-2.4],[3.3,-1.8]]},{p:[[.2,-1.6],[1.4,-1.35]]}],
 ponts:[[[-.58,-1.04],[-.68,-1.46],.13,3],[[1.62,-1.32],[1.30,-1.95],.12,3]],
 style:OUEST,zone:(x,y)=>y<-1.2&&y>-2.5&&x<.1?.12:Math.hypot(x,y)<2.6?.95:.5,bois:()=>.22,
 mons:[{ids:['ombre','archer'],v:['b','p1','b','q']},{ids:['loup','loup'],v:['p2','machines','grue','machines']},{ids:['korrigan','korrigan'],v:['n','royale','n','cathedrale']}],
 batir(A){const{B,T,F,hs}=A,w=[1.1,.82,.6];
  const P=poly(10,.27,.24,1.08,.12,.2);A.muraille(P,{h:.22,cl:[.86,.82,.80],trous:[[.80,.12,.09]]});P.slice(0,-1).forEach(([x,y],i)=>i%2==0&&A.tourR(x,y,.065,.28,{cl:[.86,.82,.8],toit:i%4?0:false,pointe:1.8}));A.bloc(1.16,.20,-.4,.26,.12,.26,{cl:[1.2,1.15,1.05],th:.16,t:27});A.bloc(1.02,.02,.7,.16,.09,.18,{cl:[1.2,1.15,1.05],th:.12,t:27,porte:0});
  A.eglise(1.22,.98,0,{s:.98,L:.42,H:.22,cl:[1.2,1.16,1.06],tours:[[-.25,.10,.11,.40,0,1],[-.25,-.10,.11,.40,0,1]],fronton:1});A.fontaine(-.42,.70,.10);A.statue(-.30,.66,0,.10);
  A.bloc(-1.12,.62,0,.34,.22,.20,{cl,f:[29,16,16,16],th:.07,t:0,plus(){for(let i=0;i<8;i++)B.cyl(-.14+i*.04,-.02,.13,.009,.008,.19,7,29,cl);B.boite(0,.17,.12,.32,.03,.05,29,cl);for(let i=0;i<7;i++)B.cyl(-.14+i*.045,.20,.12,.007,.003,.05,5,29,cl)}});
  A.bloc(-.84,.30,PI/2,.26,.18,.18,{cl,f:[24,16,16,16],porte:0,plus(){B.boite(0,.18,0,.22,.05,.10,28,[1,1,1],{g:g1});B.toit(0,.23,0,.22,.05,.11,T.uni,[.9,.55,.25],28);for(let i=B.C.length-4*12;i<B.C.length;i+=4)B.C[i+3]=.6}});
  // nefs des Machines, elephant
  for(let i=0;i<3;i++)A.pose(-1.52+i*.22,-2.04,0,()=>{B.boite(0,-.04,0,.20,.20,.28,28,[1,1,1],{faces:[28,17,28,17],g:[1,0,1,0]});B.toit(0,.16,0,.21,.10,.28,T.fer,[1.0,.95,.9],28)});A.occ(-1.30,-2.04,.70,.34);
  A.grand(-.92,-1.98,.4,.34,.18,()=>{for(const[a,b]of[[-.08,.05],[-.08,-.05],[.09,.05],[.09,-.05]]){B.cyl(a,-.02,b,.030,.034,.16,8,T.bois,w);B.boite(a,.05,b,.066,.010,.066,T.fer,[.8,.6,.4])}B.rocher(0,.10,0,.18,.17,3,w,{n:12,m:6,p:.4,irr:.06,pl:.62});B.boite(-.01,.26,0,.17,.07,.13,28,[1,.9,.8],{g:g1});B.toit(-.01,.33,0,.18,.05,.14,T.toile,[.6,.2,.16],T.bois);B.rocher(.20,.13,0,.075,.13,5,w,{n:9,m:5,p:.4,irr:.05});for(const s of[1,-1]){B.quad([.18,.26,s*.05],[.12,.25,s*.12],[.12,.13,s*.12],[.18,.14,s*.06],T.toile,[.75,.6,.45]);B.boite(.262,.20,s*.032,.010,.012,.008,T.uni,[1.8,1,.3],{g:g1});B.poutre([.25,.15,s*.03],[.33,.13,s*.04],.006,T.toile,[1.6,1.5,1.3])}let a=[.26,.18,0];for(let i=1;i<7;i++){const b=[.26+.05*Math.sin(i*.5),.18-i*.028,.01*Math.sin(i)];B.poutre(a,b,.020-.002*i,T.bois,w);a=b}},1.25);A.brasero(-.70,-1.78);
  // grue Titan
  A.grand(-2.42,-2.05,.5,.3,.3,()=>{const j=[1.9,1.35,.25],J=(a,b,r=.010)=>B.poutre(a,b,r,T.fer,j);for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){J([a*.10,-.03,b*.10],[a*.05,.55,b*.05],.013);J([a*.09,.05,b*.09],[-b*.07,.30,a*.07]);J([a*.075,.28,b*.075],[-b*.055,.52,a*.055])}B.boite(-.08,.55,0,.26,.09,.09,17,[1.5,1.05,.25]);for(const s of[1,-1]){J([-.20,.60,s*.03],[.62,.70,s*.015]);J([-.20,.70,s*.03],[.62,.72,s*.015])}for(let i=0;i<9;i++)J([-.15+i*.085,.605+i*.011,.03],[-.11+i*.085,.70,-.02],.005);J([0,.70,0],[0,.90,0]);J([0,.9,0],[.6,.72,0],.004);J([.52,.70,0],[.52,.30,0],.003);B.boite(.52,.26,0,.03,.04,.03,T.fer,j)});
  A.tourS(1.72,-.38,0,.13,.38,{cl:[1.3,1.25,1.15],plus(){A.B.cyl(0,.38,0,.055,.055,.07,10,22,[1.3,1.2,1.0]);A.dome(0,.45,0,.062,.07,T.ardoise,[1.4,.5,.3]);B.boite(0,.52,0,.02,.05,.02,T.uni,[1.6,1.1,.4],{g:g1})}});A.bloc(-.62,1.62,.3,.18,.18,.82,{m:28,cl:[.6,.65,.75],porte:0});
  A.bloc(2.0,-.22,0,.5,.14,.15,{cl,f:[28,16,16,16],th:.08,t:0,porte:0});for(let i=0;i<20;i++){const a=i*2.4,r=.14+.13*Math.sqrt(i/20);A.arbre(2.02+Math.cos(a)*r*1.1,.66+Math.sin(a)*r,64+i%3)}A.pose(2.10,.68,0,()=>{B.rocher(0,-.02,0,.08,.10,3,[1.9,1.6,.5],{n:10,m:5,p:.4,irr:.05});B.rocher(.06,.05,0,.04,.06,5,[1.9,1.6,.5],{n:8,m:4,p:.4,irr:.05});B.poutre([.10,.08,0],[.12,.075,0],.008,T.uni,[1.3,.5,.1])});A.bateau(.2,-1.15,.1,1.3);A.bateau(-1.9,-1.33,0,1.4);A.epave(2.3,.02,.4,2)}},

/* ================================================================= LA ROCHELLE */
rochelle:{sous:'Le port ferme à la nuit. Restez du bon côté de la chaîne.',de:'mer',lim:3.2,niv:.08,mal:.18,herbe:.20,largeur:.115,entree:'royale',nArb:500,arb:[48,64,65],cEau:MER,
 alt:(x,y)=>.17+.03*Math.sin(x*1.6),mer:(x,y)=>Math.min(y-co([[-4,-1.0],[-2.6,-1.35],[-1.4,-1.62],[-.4,-1.72],[.6,-1.75],[1.6,-1.5],[2.6,-1.9],[4,-1.7]])(x),re(x,y,{x:.06,y:-.62,l:.42,p:.36}),re(x,y,{x:.02,y:-1.4,l:.11,p:.6}),re(x,y,{x:.98,y:-.72,l:.26,p:.13}),re(x,y,{x:.6,y:-.72,l:.3,p:.035})),
 places:[{x:.06,y:-.08,l:.50,p:.09},{x:.62,y:.92,l:.12,p:.10},{x:-.80,y:.62,l:.17,p:.14}],parcs:[{x:-1.98,y:.10,l:.26,p:.72}],
 pts:{royale:{nom:'La porte Royale',x:1.72,y:1.42,t:'sortie',h:.34,d:'La sortie vers les terres. Le garde jure que l’océan le suit du regard.'},
  horloge:{nom:'La Grosse Horloge',x:.06,y:.05,t:'lieu',h:.5,d:'L’ancienne porte de la ville. Elle sonne les marées, les repas et les abordages.'},
  port:{nom:'Le Vieux-Port',x:-.42,y:-.10,t:'boutique',d:'Des filets, du sel, des caisses tombées d’un bateau. Personne ne précise lequel.'},
  nicolas:{nom:'La tour Saint-Nicolas',x:.52,y:-1.28,t:'maitre',h:.55,d:'Elle penche un peu, comme un vieux marin. Le maître d’armes y enseigne l’équilibre.'},
  chaine:{nom:'La tour de la Chaîne',x:-.42,y:-1.22,t:'lieu',ev:'v_chaine',h:.46,d:'Chaque soir, elle tend sa chaîne en travers du port. Chaque soir, la chaîne grogne.'},
  lanterne:{nom:'La tour de la Lanterne',x:-1.22,y:-1.20,t:'lieu',h:.75,d:'Un phare, une prison, et des centaines de graffitis de marins. Certains sont très impolis.'},
  mairie:{nom:'L’Hôtel de ville',x:.62,y:.90,t:'mairie',h:.4,d:'Un petit château fort au milieu des rues. Il a brûlé, on l’a refait, il s’en est vanté.'},
  cathedrale:{nom:'La cathédrale Saint-Louis',x:-.80,y:.62,t:'eglise',h:.4,d:'Jamais terminée, faute d’argent. Les ex-voto des marins, eux, tiennent toujours.'},
  auberge:{nom:'L’auberge des Arcades',x:.02,y:.72,t:'auberge',d:'Sous les arcades, à l’abri des averses. Le lit bouge un peu. C’est une habitude locale.'},
  charruyer:{nom:'Le parc Charruyer',x:-1.92,y:.10,t:'parc',d:'Une longue bande d’arbres sur les anciens remparts. Des ânes en pantalon y paissent encore.'}},
 car:{est:[.92,-.32],arc:[.32,.52],ouest:[-.92,-.55],nord:[.35,1.52]},
 liens:[['royale','nord'],['nord','mairie'],['mairie','arc'],['arc','horloge'],['arc','auberge'],['auberge','cathedrale'],['cathedrale','horloge',[[-.35,.3]]],['horloge','port'],['horloge','est',[[.6,-.12]]],['est','nicolas',[[1.38,-.5],[1.28,-1.05]]],['port','ouest'],['ouest','chaine'],['ouest','lanterne'],['ouest','charruyer'],['cathedrale','charruyer',[[-1.4,.5]]],['auberge','nord']],
 rues:[...trame(.1,1.2,2.4,.58,.72,.12),{p:[[1.72,1.42],[2.6,1.9],[3.4,2.0]],l:.13},{p:[[1.38,-.5],[2.4,-.4],[3.2,-.6]]}],
 style:OUEST,zone:(x,y)=>x<-1.6?.2:Math.hypot(x,y-.4)<2.5?.95:.5,bois:(x,y)=>x<-1.6?.7:.15,
 mons:[{ids:['ombre','archer'],v:['arc','horloge','arc','auberge']},{ids:['revenant','revenant'],v:['ouest','lanterne','ouest','chaine']},{ids:['loup','loup'],v:['nord','mairie','nord']}],
 batir(A){const{B,T,F,hs}=A;
  A.arc(.06,.18,0,.34,.30,.13,{cl,plus(){B.boite(0,.30,0,.16,.16,.13,29,cl,{faces:[23,29,23,29],g:[1,0,1,0]});for(const s of[1,-1])B.cyl(s*.13,.30,0,.045,.045,.10,8,29,cl,{haut:29});B.cyl(0,.46,0,.09,.05,.05,8,0);B.cyl(0,.51,0,.04,.035,.07,8,28,[1,1,1]);A.dome(0,.58,0,.045,.05,0);for(const s of[1,-1])A.dome(s*.13,.40,0,.048,.05,0)}});
  A.tourR(.30,-1.36,.13,.46,{cl,toit:false,n:14});A.pose(.30,-1.36,0,()=>{B.boite(.11,-.1,.06,.16,.46,.16,30,cl,{g:g0,haut:14});B.cyl(-.10,.0,-.08,.055,.05,.60,9,3,cl);B.cyl(-.10,.60,-.08,.07,0,.12,9,0)});
  A.tourR(-.24,-1.36,.12,.34,{cl,toit:false,n:14});A.pose(.03,-1.36,0,()=>{let a=[-.16,.13,0];for(let i=1;i<=10;i++){const u=i/10,b=[-.16+.34*u,.13-.09*Math.sin(u*PI),0];B.poutre(a,b,.007,T.fer,[1.1,.9,.8]);a=b}});
  A.tourR(-1.30,-1.42,.11,.36,{cl,toit:false,n:12});A.pose(-1.30,-1.42,0,()=>{B.cyl(0,.38,0,.085,.012,.52,8,29,cl);for(let i=0;i<8;i++)for(let j=0;j<4;j++){const a=i*PI/4,q=.082-j*.017;B.cyl(Math.cos(a)*q,.44+j*.10,Math.sin(a)*q,.008,0,.05,4,29,cl)}B.boite(.06,.42,.05,.035,.05,.035,T.uni,[1.8,1.1,.4],{g:g1})});A.muraille([[-1.18,-1.42],[-.38,-1.40]],{h:.14,cl});
  A.bloc(.62,1.14,0,.36,.15,.22,{cl,th:.12,t:0,f:[16,16,16,16]});A.muraille([[.40,1.00],[.40,1.24]],{h:.14,cl});A.tourS(.46,1.18,0,.10,.36,{cl,fl:.16});A.eglise(-.80,.90,PI/2,{s:.85,L:.40,H:.18,cl,tours:[[-.22,0,.14,.24,0,1]],fronton:1});
  A.arc(1.74,1.62,.4,.34,.26,.13,{cl});for(let i=0;i<7;i++)A.bateau(-.24+i*.10,-.86+(i%2)*.12+.02*i,1.4+.2*(i%3),.8);A.bateau(.98,-.72,0,.9);A.bateau(-.4,-2.25,.3,1.6);A.bateau(1.2,-2.3,2.6,1.4);for(const[a,b,g]of[[-.66,-.02,1],[-.52,.04,2],[-.80,-.12,3]])A.etal(a,b,.2,g);
  A.bloc(1.30,-1.32,0,.40,.20,.14,{m:28,cl:[.7,.9,1],porte:0});for(let i=0;i<34;i++)A.arbre(-1.98+.22*(hs(i,1)-.5)*2,-.55+i*.042,64+i%3);for(let i=0;i<3;i++)A.pose(-1.85,-.2+i*.17,i,()=>{const c=[.75,.62,.5];B.boite(0,.035,0,.055,.030,.022,T.toile,c);for(const a of[-.02,.02])for(const s of[1,-1])B.poutre([a,0,s*.008],[a,.04,s*.008],.004,T.toile,[.9,.3,.25]);B.poutre([.025,.055,0],[.045,.085,0],.008,T.toile,c);for(const s of[1,-1])B.poutre([.04,.085,s*.004],[.034,.11,s*.008],.003,T.toile,c)});A.brasero(.24,-.08);A.brasero(-.14,-.08)}},

/* ================================================================== BORDEAUX */
bordeaux:{sous:'Tout se négocie, sauf la température du rouge.',lim:3.4,niv:.09,mal:.18,herbe:.22,largeur:.12,entree:'pierre',nArb:800,arb:[48,64,65],cEau:[.060,.048,.034],
 alt:(x,y)=>.18+.02*Math.sin(x*1.5)*Math.sin(y),
 eau:[{p:[[2.2,4.2],[1.55,3.0],[1.05,1.9],[.92,.8],[1.05,-.3],[1.6,-1.4],[2.6,-2.2],[4.2,-2.6]],l:.58}],
 places:[{x:.40,y:.62,l:.14,p:.24},{x:-.10,y:1.58,l:.40,p:.20},{x:-1.02,y:-.10,l:.24,p:.16},{x:.62,y:-1.36,l:.12,p:.12},{x:-.62,y:.92,l:.13,p:.11}],parcs:[{x:-1.12,y:1.95,l:.34,p:.26,rond:1}],
 pts:{pierre:{nom:'Le pont de pierre',x:.62,y:-.62,t:'sortie',d:'Dix-sept arches, une par lettre du nom de l’Empereur. Il était modeste, à sa façon.'},
  bourse:{nom:'Place de la Bourse',x:.42,y:.58,t:'boutique',h:.34,d:'Une façade de théâtre devant un miroir d’eau. Les marchands y comptent leurs écus deux fois.'},
  quinconces:{nom:'Les Quinconces',x:-.10,y:1.55,t:'lieu',h:.6,d:'Une colonne, des chevaux de bronze, et de la place pour une armée. Justement, on la cherche.'},
  theatre:{nom:'Le Grand Théâtre',x:-.62,y:.90,t:'maitre',h:.34,d:'Douze statues surveillent l’entrée. Le maître d’armes règle ses duels comme des ballets.'},
  andre:{nom:'La cathédrale Saint-André',x:-1.00,y:-.12,t:'eglise',h:.5,d:'Deux flèches jumelles et une tour à l’écart. Elles ne se parlent plus depuis le quinzième siècle.'},
  cloche:{nom:'La Grosse Cloche',x:-.18,y:-.72,t:'lieu',ev:'v_cloche',h:.5,d:'Elle sonne six fois par an. Aujourd’hui, elle a déjà sonné neuf fois.'},
  michel:{nom:'La flèche Saint-Michel',x:.55,y:-1.34,t:'eglise',h:.9,d:'La plus haute flèche du Sud. Dessous, le marché aux puces vend des choses qui bougent encore.'},
  chais:{nom:'Les chais des Chartrons',x:.38,y:2.35,t:'mairie',ev:'chais',h:.3,d:'Des kilomètres de barriques au bord du fleuve. Les cavistes montent la garde avec des arbalètes.'},
  auberge:{nom:'L’auberge Saint-Pierre',x:.10,y:.12,t:'auberge',d:'Au cœur des vieilles rues. On vous sert un canelé, et on vous borde.'},
  jardin:{nom:'Le Jardin public',x:-1.12,y:1.85,t:'parc',d:'Un lac, un petit pont, des canards sans gêne. Ils réclament du pain avec insistance.'}},
 car:{victor:[-.55,-.45],cat:[-.42,.28],nord:[.32,1.85],sud:[-.55,-1.35]},
 liens:[['pierre','michel'],['pierre','cloche',[[.2,-.62]]],['pierre','bourse',[[.48,-.05]]],['bourse','auberge'],['auberge','cat'],['cat','theatre'],['theatre','quinconces',[[-.42,1.22]]],['bourse','quinconces',[[.42,1.12]]],['quinconces','nord'],['nord','chais'],['quinconces','jardin',[[-.7,1.75]]],['cat','andre',[[-.72,.05]]],['andre','victor'],['victor','cloche'],['cloche','sud'],['sud','michel',[[.0,-1.45]]]],
 rues:[...trame(-.9,0,2.5,.62,.8,.2),{p:[[1.95,-.55],[2.6,-.4],[3.4,.1]]},{p:[[2.0,1.2],[2.3,.2],[2.6,-.4],[3.3,-1.4]]},{p:[[1.9,1.9],[2.9,2.0]]}],
 ponts:[[[.80,-.62],[1.72,-.52],.13,8],[[.86,3.05],[1.98,2.85],.12,5]],
 style:{...OUEST,mur:[[16,3]],toit:[25,25,27],et:[2,4]},zone:(x,y)=>x>1.5?.5:Math.hypot(x,y)<2.8?.95:.5,bois:(x,y)=>x>1.6?.5:.15,
 mons:[{ids:['ombre','archer'],v:['cat','theatre','cat','andre']},{ids:['revenant','revenant'],v:['sud','cloche','sud','michel']},{ids:['korrigan','loup'],v:['nord','chais','nord','quinconces']}],
 batir(A){const{B,T,F,hs}=A;
  A.bloc(.14,.88,PI/2,.32,.16,.24,{cl,th:.12,t:27});A.bloc(.14,.42,PI/2,.24,.16,.24,{cl,th:.12,t:27});A.bloc(.16,.65,PI/2,.14,.14,.28,{cl,th:.14,t:27,f:[22,16,16,16]});A.pose(.50,.64,0,()=>{B.boite(0,-.02,0,.12,.026,.34,T.uni,[.10,.15,.19],{haut:T.uni,g:g1});for(let i=B.C.length-24;i<B.C.length;i+=4)B.C[i+3]=1});A.fontaine(.32,.62,.05);
  A.pose(-.10,1.72,0,()=>{B.boite(0,-.04,0,.22,.10,.16,29,cl);B.boite(0,.06,0,.10,.08,.10,29,cl);B.cyl(0,.14,0,.030,.024,.44,10,29,cl);B.boite(0,.58,0,.06,.02,.06,29,cl);B.cyl(0,.60,0,.010,.006,.10,6,T.fer,[.5,.9,.7]);for(const s of[1,-1]){B.tri([0,.68,0],[s*.05,.72,0],[s*.02,.64,0],[0,0],[1,0],[.5,1],T.fer,[.5,.9,.7]);for(let i=0;i<3;i++){B.poutre([s*(.14+i*.03),.02,.03*(i-1)],[s*(.18+i*.03),.10,.03*(i-1)],.012,T.fer,[.5,.8,.65]);B.poutre([s*(.18+i*.03),.10,.03*(i-1)],[s*(.215+i*.03),.12,.03*(i-1)],.009,T.fer,[.5,.8,.65])}}});A.occ(-.1,1.72,.5,.26);for(let i=0;i<16;i++){A.arbre(-.46+i*.048,1.40,64);A.arbre(-.46+i*.048,1.88,64)}
  A.bloc(-.62,1.16,0,.42,.28,.22,{cl,f:[29,16,16,16],th:.06,t:0,porte:0,plus(){for(let i=0;i<12;i++)B.cyl(-.19+i*.0345,-.02,.165,.009,.008,.21,7,29,cl);B.boite(0,.19,.15,.41,.03,.06,29,cl);for(let i=0;i<12;i++)B.cyl(-.19+i*.0345,.22,.165,.007,.003,.05,5,29,cl)}});
  A.eglise(-1.20,.14,0,{s:1.05,L:.50,H:.21,cl,tours:[[.04,.23,.09,.32,.26],[.04,-.23,.09,.32,.26]]});A.tourS(-.72,.22,.1,.11,.44,{cl,fl:.14,nf:8,plus(){B.boite(0,.58,0,.03,.05,.03,T.uni,[1.6,1.1,.35],{g:g1})}});
  // Grosse Cloche : porte entre deux tours
  for(const s of[1,-1])A.tourR(-.26+Math.cos(.5)*s*.13,-.56+Math.sin(.5)*s*.13,.06,.40,{cl,pointe:2.6});A.pose(-.26,-.56,.5,()=>{B.boite(0,.20,0,.18,.16,.09,29,cl,{faces:[23,29,23,29],g:[1,0,1,0],haut:14});B.cyl(0,.38,0,.055,.035,.07,8,T.fer,[1.3,1,.6]);for(const s of[1,-1])B.boite(s*.07,.36,0,.03,.12,.07,29,cl);B.boite(0,.48,0,.18,.03,.08,29,cl);B.toit(0,.51,0,.18,.08,.09,0,[1,1,1],29)});
  A.arc(.62,-.18,PI/2,.17,.30,.11,{cl,plus(){for(const s of[1,-1])B.cyl(s*.075,.10,0,.035,0,.42,8,0);B.toit(0,.30,0,.15,.12,.10,0,[1,1,1],29)}});
  A.eglise(.12,-1.20,.1,{s:.85,L:.42,H:.20,cl,tours:[[-.24,0,.12,.20,0,1]]});A.tourS(.66,-1.54,0,.13,.44,{cl,fl:.62,nf:8,t:29,ct:cl});for(const[a,b,g]of[[.44,-1.44,1],[.52,-1.24,2],[.72,-1.30,3]])A.etal(a,b,a*4,g);
  // chais : longs entrepots et barriques
  for(let i=0;i<4;i++)A.bloc(.18-i*.24,2.62+i*.02,PI/2+.1,.30,.17,.13,{cl:[1.05,.95,.82],m:3,f:[3,24,3,24],th:.09,t:25,porte:0});for(let i=0;i<16;i++)A.pose(.20+(i%6)*.055,2.44+(i/6|0)*.05,0,()=>B.cyl(0,0,0,.020,.020,.045,8,T.bois,[1.1,.75,.55],{haut:T.bois}));A.lampe(.35,2.42,.5,.9);
  // Cite du Vin : carafe doree
  A.pose(.62,3.0,0,()=>{let y=-.04;const q=[[.15,.17],[.17,.15],[.15,.11],[.11,.07],[.07,.055],[.055,.065]];q.forEach(([a,b],i)=>{B.cyl(0,y,0,a,b,.08,14,28,[1.3,1.05,.6]);y+=.08});B.cyl(0,y,0,.065,.02,.04,14,T.fer,[1.6,1.2,.6])});A.occ(.62,3.0,.36,.36);
  for(let i=0;i<20;i++){const a=i*2.4,r=.17+.16*Math.sqrt(i/20);A.arbre(-1.12+Math.cos(a)*r,2.0+Math.sin(a)*r*.7,64+i%3)}A.pose(-1.14,2.0,0,()=>B.cyl(0,-.004,0,.12,.12,.008,14,T.uni,[.06,.10,.12],{haut:T.uni}));A.bateau(1.02,1.2,1.5,1.6);A.bateau(.95,.2,1.6,1.4);A.bateau(1.25,2.4,1.1,1.5);A.epave(2.2,-.42,.2,1);A.vigne(2.7,1.1,6,7,.2);A.vigne(2.9,-.9,5,5,.1)}},

/* ================================================================== TOULOUSE */
toulouse:{sous:'Rose au coucher du soleil. Et le soleil se couche tout le temps.',lim:3.4,niv:.08,mal:.16,herbe:.24,largeur:.12,entree:'matabiau',nArb:900,arb:[48,64,65,80],
 alt:(x,y)=>.17+.10*li(2.4,3.4,x)+.02*Math.sin(x*1.4+y),
 eau:[{p:[[.5,-4.2],[-.15,-2.8],[-.85,-1.55],[-1.28,-.55],[-1.42,.35],[-1.95,1.25],[-3.0,1.95],[-4.2,2.2]],l:.46},{p:[[2.9,-4.2],[2.55,-1.8],[2.35,.0],[1.75,1.5],[.4,2.45],[-1.2,2.75],[-2.4,2.3],[-3.0,1.95]],l:.13}],
 places:[{x:.05,y:.22,l:.24,p:.17},{x:-.10,y:1.10,l:.20,p:.12},{x:1.12,y:-.72,l:.14,p:.10}],parcs:[{x:1.05,y:-1.85,l:.34,p:.34,rond:1},{x:-2.10,y:-.98,l:.32,p:.40}],
 pts:{matabiau:{nom:'La gare Matabiau',x:1.98,y:1.18,t:'sortie',d:'Le canal, un pont, la route. Le marchand de violettes est toujours là, avec trois violettes.'},
  capitole:{nom:'Le Capitole',x:.05,y:.20,t:'mairie',h:.32,ev:'v_violette',d:'Cent mètres de brique et de colonnes. On y chante, on y vote, et parfois on y fait les deux.'},
  sernin:{nom:'La basilique Saint-Sernin',x:-.10,y:1.08,t:'eglise',h:.7,d:'Un clocher à cinq étages, comme un gâteau de pèlerin. Les cloches ont l’accent.'},
  jacobins:{nom:'Les Jacobins',x:-.72,y:.40,t:'forge',h:.4,d:'Sous un palmier de pierre, la plus grande enclume du Sud. L’acoustique est excellente.'},
  neuf:{nom:'Le Pont Neuf',x:-.88,y:-.52,t:'boutique',d:'Le plus vieux pont de la ville, donc le Neuf. Des vendeurs occupent chaque arche.'},
  grave:{nom:'Le dôme de la Grave',x:-1.98,y:.10,t:'eglise',h:.5,d:'Un dôme de cuivre au bord du fleuve. C’était un hôpital. Les malades sont partis guéris, ou partis.'},
  etienne:{nom:'La cathédrale Saint-Étienne',x:1.10,y:-.70,t:'eglise',h:.4,d:'Deux églises mal recollées. L’architecte avait perdu la moitié du plan. On ne sait pas laquelle.'},
  carmes:{nom:'L’auberge des Carmes',x:.22,y:-.92,t:'auberge',d:'De la saucisse au mètre et des draps propres. Attention à ne pas confondre.'},
  rond:{nom:'Le Grand Rond',x:1.05,y:-1.68,t:'parc',d:'Un kiosque, des platanes, et un silence rare. Les promeneurs marchent en cercle, par tradition.'},
  avion:{nom:'L’avion-poulailler',x:-2.10,y:-1.02,t:'lieu',h:.4,d:'Un gros avion posé dans la prairie. Trois cents poules à bord. Les prioritaires caquettent devant.'}},
 car:{jean:[.92,.72],esq:[.18,-.35],sc:[-1.72,-.62],mat:[1.45,.95]},
 liens:[['matabiau','mat'],['mat','jean'],['jean','capitole',[[.5,.4]]],['capitole','sernin',[[-.12,.65]]],['capitole','jacobins'],['jacobins','neuf',[[-.85,-.1]]],['capitole','esq'],['esq','neuf'],['esq','carmes'],['esq','etienne',[[.7,-.45]]],['etienne','jean',[[1.15,.0]]],['etienne','rond'],['carmes','rond',[[.6,-1.45]]],['neuf','sc'],['sc','grave'],['sc','avion'],['sernin','mat',[[.6,1.35]]]],
 rues:[...trame(.4,.0,2.5,.62,.78,-.15),{p:[[1.98,1.18],[2.7,1.6],[3.3,1.9]]},{p:[[-1.72,-.62],[-2.6,-.4],[-3.4,-.3]]},{p:[[-1.98,.10],[-2.5,.5],[-3.2,.6]]},{p:[[-2.6,-.4],[-2.6,.4]]}],
 ponts:[[[-1.02,-.53],[-1.56,-.62],.13,4],[[1.72,1.06],[2.0,1.20],.13,1]],
 style:{l:[.115,.17],p:[.12,.16],et:[2,3],mur:[[16,3],[8,3],[18,17]],toit:[25],coul:[[1.26,.74,.56],[1.20,.66,.50],[1.28,.86,.68]],pente:.36,bout:.24},
 zone:(x,y)=>x<-1.6?.45:Math.hypot(x,y)<2.6?.95:.5,bois:(x,y)=>x<-1.6?.5:.2,
 mons:[{ids:['ombre','archer'],v:['esq','carmes','esq','capitole']},{ids:['loup','loup'],v:['sc','avion','sc','grave']},{ids:['korrigan','korrigan'],v:['jean','mat','jean','etienne']}],
 batir(A){const{B,T,F,hs}=A;
  A.bloc(.05,.52,0,.74,.18,.22,{cl:br,f:[16,16,16,16],th:.05,t:25,plus(){for(let i=0;i<8;i++)B.cyl(-.30+i*.086,.04,.095,.009,.009,.17,7,29,[1.3,1.25,1.15]);B.boite(0,.21,.09,.20,.05,.02,29,[1.3,1.25,1.15]);for(const s of[0,-.28,.28])B.tri([s-.09,.25,.10],[s+.09,.25,.10],[s,.31,.10],[0,1],[1,1],[.5,0],29,[1.3,1.25,1.15]);B.boite(0,.27,0,.06,.10,.06,29,br)}});
  A.eglise(-.12,1.42,0,{s:1.0,L:.58,H:.18,cl:br,toit:25,tours:[[-.31,0,.13,.20,0,1]],mur:29});A.pose(-.12,1.42,0,()=>{let y=.18;for(let i=0;i<5;i++){B.cyl(.10,y,0,.095-i*.013,.092-i*.013,.095,8,22,br);B.cyl(.10,y+.088,0,.102-i*.013,.102-i*.013,.010,8,29,[1.3,1.2,1.05]);y+=.097}B.cyl(.10,y,0,.036,0,.24,8,25,br)});
  A.bloc(-.72,.66,0,.52,.17,.28,{cl:br,f:[22,29,22,29],th:.10,t:25,pig:29});A.tourS(-.42,.78,0,.10,.48,{cl:br,cren:1});A.vapeurs(-.86,.58,.32,[.28,.24,.22],1.4);A.brasero(-.62,.42);
  A.pose(-2.02,.34,0,()=>{B.boite(0,-.06,0,.40,.22,.16,16,br,{faces:[16,16,16,16],g:[1,0,0,1]});B.cyl(0,.12,0,.11,.11,.14,12,16,br);A.dome(0,.26,0,.125,.15,T.ardoise,[.65,1.15,.95],14);B.cyl(0,.41,0,.03,.03,.05,8,28);B.cyl(0,.46,0,.035,0,.06,8,0,[.65,1.1,.9])});A.occ(-2.02,.34,.46,.26);
  A.eglise(1.36,-.48,0,{s:.92,L:.46,H:.22,cl:br,toit:25,tours:[[-.27,.10,.13,.36,0,1]]});for(let i=0;i<8;i++)A.pose(-1.06-i*.065,-.545-i*.011,0,()=>{});for(const[a,b,g]of[[-.74,-.60,1],[-.82,-.38,2],[-.98,-.40,3]])A.etal(a,b,1+a,g);
  // avion
  A.grand(-2.16,-.74,.35,.95,.30,()=>{const w=[1.55,1.55,1.6];const n=10,p=[];for(let i=0;i<=n;i++){const u=i/n;p.push([-.42+.86*u,.075*Math.min(1,Math.sqrt(Math.max(0,Math.sin(PI*Math.min(1,.06+u*1.02))))*1.1),.10+(u<.2?(.2-u)*.16:0)])}for(let i=0;i<n;i++){const[a,r,h]=p[i],[b,q,k]=p[i+1];for(let j=0;j<10;j++){const w0=j/10*2*PI,w1=(j+1)/10*2*PI,P=(x,R,y,w)=>[x,y+Math.sin(w)*R,Math.cos(w)*R];B.quad(P(a,r,h,w0),P(b,q,k,w0),P(b,q,k,w1),P(a,r,h,w1),17,w)}}for(const s of[1,-1]){B.quad([.12,.09,s*.05],[-.06,.09,s*.05],[-.26,.10,s*.52],[-.16,.10,s*.52],17,w);B.quad([-.34,.14,s*.02],[-.42,.14,s*.02],[-.47,.15,s*.18],[-.42,.15,s*.18],17,w);B.cyl(-.02,.045,s*.24,.028,.028,.001,8,17,w);B.dans(-.05,.055,s*.24,0,1,()=>B.boite(0,0,0,.10,.045,.045,T.fer,[1.2,1.2,1.3]))}B.quad([-.28,.16,0],[-.42,.16,0],[-.47,.36,0],[-.40,.36,0],T.uni,[.9,.25,.15],1);for(let i=0;i<14;i++)for(const s of[1,-1])B.boite(-.22+i*.036,.115,s*.072,.012,.012,.006,T.uni,[1.3,.75,.25],{g:g1})});for(let i=0;i<14;i++)A.pose(-2.35+hs(i,1)*.5,-1.22+hs(i,2)*.25,i,()=>{B.boite(0,.008,0,.016,.014,.012,T.toile,[1.5,i%3?1.4:.7,i%3?1.2:.4]);B.boite(.010,.018,0,.007,.010,.007,T.toile,[1.5,.5,.3])});
  A.pose(1.05,-1.92,0,()=>{B.cyl(0,-.03,0,.08,.08,.05,8,29,cl,{haut:14});for(let i=0;i<8;i++){const a=i*PI/4;B.poutre([Math.cos(a)*.07,.02,Math.sin(a)*.07],[Math.cos(a)*.07,.12,Math.sin(a)*.07],.003,T.fer)}A.dome(0,.12,0,.09,.05,0)});for(let i=0;i<22;i++){const a=i/22*2*PI;A.arbre(1.05+Math.cos(a)*.30,-1.85+Math.sin(a)*.30,64)}
  A.bateau(-1.2,-.9,1.9,1.2);A.bateau(-1.38,.5,1.6,1.2);A.bateau(2.05,.8,2.0,1.1);A.bloc(2.25,1.42,-.9,.42,.14,.16,{cl:[1.2,1.05,.85],th:.08,t:0,horl:1});A.epave(2.4,1.38,.6,2)}},

/* ================================================================== MARSEILLE */
marseille:{sous:'La barricade tient. Le Tribun aussi, malheureusement.',de:'mer',lim:3.4,niv:.08,mal:.20,herbe:.14,quai:.7,largeur:.115,entree:'charles',nArb:900,arb:[16,32,48,64,0],cEau:MER,
 alt:(x,y)=>.17+1.05*gs(x,y,.05,-2.05,.62)+.22*gs(x,y,-.62,.95,.6)+.24*li(1.4,3.3,x)+.16*li(1.5,3.2,y)+(x<-2.4?.16*gs(x,y,-2.95,-.75,.35):0),
 mer:(x,y)=>Math.max(Math.min(x-co([[-4,-1.7],[-2.4,-1.75],[-1.4,-1.62],[-.6,-1.52],[.5,-1.62],[1.4,-1.75],[2.6,-2.3],[4,-2.9]])(y),re(x,y,{x:-.50,y:-.02,l:.95,p:.21})),.30-Math.hypot((x+2.95)*.85,y+.75)),
 places:[{x:.62,y:.0,l:.12,p:.24},{x:-1.18,y:1.30,l:.14,p:.17},{x:1.12,y:.42,l:.10,p:.09}],parcs:[{x:2.35,y:1.42,l:.26,p:.20}],
 pts:{charles:{nom:'L’escalier Saint-Charles',x:1.32,y:1.72,t:'sortie',h:.3,d:'Cent quatre marches et des lions de pierre. La route part d’en haut. Évidemment.'},
  port:{nom:'Le Vieux-Port',x:.60,y:.02,t:'boutique',d:'Le marché aux poissons du matin, du soir, et de la nuit. Le poisson ne sait plus où se mettre.'},
  barricade:{nom:'Les barricades de la Canebière',x:1.12,y:.40,t:'mairie',ev:'tribun',d:'Des tramways renversés, des chaises, un piano. Au sommet, le Tribun parle. Il n’a pas arrêté.'},
  panier:{nom:'Le Panier',x:-.42,y:.72,t:'auberge',d:'Des ruelles en escalier, du linge aux fenêtres. On vous loge, à condition de saluer tout le monde.'},
  major:{nom:'La Major',x:-1.18,y:1.18,t:'eglise',h:.46,d:'Une cathédrale à rayures face à la mer. Les marins l’appellent le pyjama. Avec respect.'},
  jean:{nom:'Le fort Saint-Jean',x:-1.18,y:.42,t:'forge',h:.4,d:'La forge du port, derrière ses murs roses. On y répare les ancres et les réputations.'},
  victor:{nom:'L’abbaye Saint-Victor',x:-.62,y:-.62,t:'eglise',h:.34,d:'Plus forteresse qu’église. Dans la crypte, la Vierge noire écoute sans juger.'},
  garde:{nom:'Notre-Dame de la Garde',x:.05,y:-1.80,t:'eglise',h:.9,ev:'v_sardine',d:'La Bonne Mère, tout en haut. De là, on voit la mer, les îles, et la sardine.'},
  longchamp:{nom:'Le palais Longchamp',x:2.30,y:1.15,t:'parc',d:'Un château d’eau qui se prend pour Versailles. Les bassins sont pleins, et quelqu’un s’y baigne.'}},
 car:{ne:[.55,.55],se:[.55,-.52],pal:[.82,-1.15],can:[1.72,.72],joli:[-.72,1.52],plage:[-.95,-1.35]},
 liens:[['charles','can',[[1.6,1.2]]],['can','barricade'],['barricade','port'],['port','ne'],['port','se'],['ne','panier',[[.1,.62]]],['ne','barricade'],['panier','major',[[-.8,.95]]],['panier','jean',[[-.85,.45]]],['major','joli'],['joli','charles',[[.3,1.75]]],['se','victor',[[0,-.48]]],['se','pal'],['pal','garde',[[.62,-1.55]]],['victor','plage'],['plage','garde',[[-.55,-1.72]]],['can','longchamp']],
 rues:[...trame(1.0,-.1,2.3,.6,.76,.25),{p:[[1.32,1.72],[1.6,2.6],[1.5,3.4]]},{p:[[-.72,1.52],[-.9,2.4],[-1.0,3.2]]}],
 style:{...SUD,et:[2,4]},zone:(x,y)=>Math.hypot(x-.05,y+2.05)<.62?.12:x<-2?0:.92,bois:(x,y)=>Math.hypot(x-.05,y+2.05)<.7?.8:y>2.4||x>2.6?.45:.12,
 mons:[{ids:['ombre','archer'],v:['can','longchamp','can','charles']},{ids:['revenant','revenant'],v:['plage','victor','plage','garde']},{ids:['ombre','loup'],v:['ne','panier','ne']}],
 batir(A){const{B,T,F,hs}=A,ro=[1.18,.92,.74];
  // la Bonne Mere
  A.grand(.05,-2.05,PI/2,.62,.34,()=>{const ray=(x,y,z,l,h,p)=>{const n=6;for(let i=0;i<n;i++)B.boite(x,y+h*i/n,z,l,h/n+.001,p,29,i%2?[.62,.55,.52]:[1.3,1.24,1.12],{haut:29})};B.boite(0,-.14,0,.62,.20,.34,3,cl);ray(.06,.06,0,.36,.20,.16);B.toit(.06,.26,0,.36,.07,.16,0);A.B.cyl(.18,.24,0,.075,.075,.09,10,22,cl);A.dome(.18,.33,0,.08,.07,T.ardoise,[.7,1,.9]);ray(-.19,.06,0,.13,.42,.13);B.boite(-.19,.48,0,.10,.10,.10,22,cl,{g:g1,haut:29});B.cyl(-.19,.58,0,.045,.04,.05,8,29,cl);const o=[1.7,1.15,.35];B.cyl(-.19,.63,0,.034,.018,.12,8,T.uni,o);B.cyl(-.19,.74,0,.014,.014,.028,8,T.uni,o,{haut:T.uni});B.poutre([-.19,.70,0],[-.19,.73,.045],.007,T.uni,o);for(let i=B.C.length-4*(48+48+24+18);i<B.C.length;i+=4)B.C[i+3]=1},1.15);A.lampe(.05,-1.95,.7,1);
  A.muraille([[-1.42,.28],[-1.42,.66],[-1.10,.70],[-.98,.40],[-1.05,.26],[-1.42,.28]],{h:.18,cl:ro,trous:[[-1.05,.45,.10]]});A.tourS(-1.36,.34,0,.13,.46,{cl:ro,cren:1,m:3});A.tourR(-1.36,.64,.07,.30,{cl:ro,toit:false});A.brasero(-1.22,.50);A.vapeurs(-1.25,.58,.2,[.2,.18,.18],1.5);A.muraille([[-1.42,-.34],[-1.10,-.30],[-.95,-.52],[-1.2,-.72],[-1.42,-.60],[-1.42,-.34]],{h:.18,cl:ro});A.tourR(-1.40,-.36,.08,.28,{cl:ro,toit:false});
  // la Major a rayures
  A.grand(-1.22,1.52,-PI/2,.60,.34,()=>{const ray=(x,y,z,l,h,p,n=6)=>{for(let i=0;i<n;i++)B.boite(x,y+h*i/n,z,l,h/n+.001,p,29,i%2?[.66,.60,.58]:[1.3,1.22,1.08],{haut:29})};ray(0,-.05,0,.50,.25,.20);B.toit(0,.20,0,.5,.05,.20,25);for(const s of[1,-1]){ray(.22,-.05,s*.13,.10,.36,.10,8);A.dome(.22,.31,s*.13,.055,.07,0)}ray(-.12,.20,0,.16,.08,.16,2);A.dome(-.12,.28,0,.10,.12,0);for(const s of[1,-1])A.dome(-.12,.20,s*.15,.06,.07,0);B.boite(.252,-.02,0,.01,.18,.10,24,cl,{g:g0})});A.lampe(-1.2,1.2,.5,.9);
  A.bloc(-.70,-.88,0,.36,.20,.24,{cl,m:3,f:[24,3,8,3],plus(){for(let i=0;i<6;i++)B.boite(-.15+i*.06,.24,.09,.034,.03,.02,3,cl)}});A.tourS(-.52,-.80,0,.12,.36,{cl,m:3,ha:[30,30,30,30],cren:1});
  // barricades, tramways
  A.barricade(1.25,.52,1.0,.34,3);A.barricade(1.02,.56,.5,.30,8);A.barricade(1.30,.34,2.0,.26,12);for(const[x,y,r]of[[1.20,.62,.4],[1.36,.44,1.5]])A.pose(x,y,r,()=>{B.boite(0,.0,0,.20,.07,.05,28,[.9,1,1.1],{g:[1,0,1,0]});B.boite(0,.07,0,.20,.012,.052,T.fer,[1.2,1.2,1.25])});A.pose(1.14,.56,0,()=>{B.poutre([0,.0,0],[0,.24,0],.004,T.bois);B.tri([0,.24,0],[0,.16,0],[.10,.20,.01],[0,0],[0,1],[1,.5],T.toile,[.75,.12,.10])});A.brasero(1.0,.28);A.brasero(1.24,.26);
  for(let i=0;i<14;i++)A.bateau(-1.1+i*.11,(i%2?.10:-.14),PI/2+(i%2?0:PI)+.1*hs(i,2),.75);for(let i=0;i<4;i++)A.etal(.66,-.16+i*.10,PI/2,i);A.roue(.52,.36,.3,.16);
  // chateau d'If
  A.pose(-2.95,-.75,0,()=>{B.rocher(0,-.16,0,.30,.20,5,[1.2,1.1,1],{p:.3,n:14});B.boite(0,.0,0,.26,.16,.22,3,ro,{haut:14,faces:[8,3,8,3],g:g1})},1,.02);for(const[a,b]of[[-3.08,-.66],[-2.82,-.66],[-2.95,-.88]])A.tourR(a,b,.055,.22,{cl:ro,toit:false});
  // Longchamp : colonnade et cascade
  A.pose(2.35,1.72,0,()=>{for(let i=0;i<13;i++){const a=PI*(i/12),x=Math.cos(a)*.34,z=-Math.sin(a)*.12;B.cyl(x,-.02,z,.010,.009,.16,6,29,cl);if(i){const b=PI*((i-1)/12);B.poutre([x,.15,z],[Math.cos(b)*.34,.15,-Math.sin(b)*.12],.012,29,cl)}}B.boite(0,-.04,-.10,.14,.34,.10,29,cl,{faces:[24,29,29,29],g:g0});B.toit(0,.30,-.10,.14,.05,.10,25,[1,1,1],29);for(const s of[1,-1])B.boite(s*.38,-.04,-.02,.14,.24,.16,16,cl,{faces:[16,16,16,16],g:g1,haut:14});for(let i=0;i<4;i++)B.boite(0,.06-i*.03,.0+i*.045,.12+i*.03,.004,.05,T.uni,[.16,.24,.27],{haut:T.uni,g:g1})});A.occ(2.35,1.68,.95,.34);
  A.bloc(1.32,2.02,0,.52,.20,.24,{cl,f:[28,16,16,16],th:.08,t:0,porte:0});A.pose(1.32,1.84,0,()=>{for(let i=0;i<7;i++)B.boite(0,-.03+i*.012,-i*.02,.22,.02,.024,29,cl)});A.bateau(-2.3,.6,.4,1.7);A.bateau(-2.4,-1.8,1.2,1.5);for(let i=0;i<7;i++)A.palmier(.74,-.28+i*.02-(i*.30>.6?-.0:0)+(i>2?.35:0)+i*.03)}},

/* ================================================================== NICE */
nice:{sous:'Mer calme, transats libres. Le requin est en supplément.',de:'mer',lim:3.3,niv:.08,mal:.13,herbe:.22,quai:0,largeur:.115,entree:'var',nArb:1100,arb:[16,32,48,64,0],cEau:[.024,.062,.082],
 alt:(x,y)=>.17+.62*gs(x,y,1.22,-.72,.40)+.50*li(1.2,3.2,y)+.22*gs(x,y,.7,1.9,.6)+.5*gs(x,y,2.6,-.4,.6),
 mer:(x,y)=>Math.min(y-co([[-4,-2.0],[-2.6,-1.55],[-1.2,-1.28],[.2,-1.22],[.9,-1.32],[1.25,-1.52],[1.62,-1.45],[2.1,-1.75],[3,-1.7],[4,-1.4]])(x),re(x,y,{x:1.78,y:-.92,l:.13,p:.46})),
 sable:(x,y)=>x<.9?li(.34,.18,y-co([[-4,-2.0],[-2.6,-1.55],[-1.2,-1.28],[.2,-1.22],[.9,-1.32]])(x)):0,cSable:[.40,.38,.35],
 places:[{x:.02,y:-.22,l:.20,p:.18},{x:.72,y:-.52,l:.09,p:.07}],parcs:[{x:.30,y:.20,l:.12,p:.30},{x:-1.72,y:.95,l:.18,p:.13}],
 pts:{var:{nom:'La route du Var',x:-2.55,y:-.85,t:'sortie',d:'La route longe la mer vers l’ouest. Un panneau conseille la crème solaire et les prières.'},
  promenade:{nom:'La Promenade des Anglais',x:-.85,y:-.98,t:'lieu',ev:'v_transat',d:'Sept kilomètres de chaises bleues tournées vers le large. Elles sont toutes réservées. Par qui ?'},
  palace:{nom:'Le palace au dôme rose',x:-1.55,y:-1.02,t:'auberge',h:.4,d:'Un hôtel immense, un dôme rose, un portier impeccable. Il n’a pas remarqué la fin du monde.'},
  massena:{nom:'La place Masséna',x:.02,y:-.24,t:'boutique',h:.26,d:'Des façades rouges, un damier noir et blanc, et des statues assises sur des mâts. Elles vous évaluent.'},
  vieux:{nom:'Le Vieux-Nice',x:.72,y:-.55,t:'eglise',h:.42,d:'La cathédrale se cache derrière les étals. Suivez l’odeur de socca, puis tournez à l’encens.'},
  colline:{nom:'La colline du Château',x:1.18,y:-.86,t:'maitre',h:.36,d:'Il n’y a plus de château, mais il y a la vue. Le maître d’armes profite des deux.'},
  port:{nom:'Le port Lympia',x:1.52,y:-.38,t:'mairie',d:'Des barques de bois peint, et le vieux loup de mer. Il connaît toutes les traversées, même les ratées.'},
  russe:{nom:'La cathédrale aux bulbes',x:-1.72,y:.62,t:'eglise',h:.5,d:'Six bulbes d’or et d’émail sous les palmiers. On l’a construite pour un tsar qui avait froid.'},
  cimiez:{nom:'Les arènes de Cimiez',x:.62,y:1.72,t:'parc',d:'Des oliviers millénaires et un petit amphithéâtre. Les gladiateurs sont partis à la plage.'}},
 car:{gare:[-.55,.62],qu:[.35,-.98],o:[-1.62,-.25],n:[.25,.78],g:[1.15,-.18]},
 liens:[['var','palace',[[-2.1,-1.08]]],['palace','promenade'],['promenade','qu'],['qu','vieux'],['promenade','massena',[[-.4,-.62]]],['massena','vieux'],['massena','n',[[.10,.3]]],['n','gare'],['gare','o',[[-1.15,.2]]],['o','palace'],['o','russe'],['russe','gare'],['massena','gare',[[-.35,.2]]],['vieux','g'],['g','port'],['g','colline',[[1.32,-.48]]],['n','cimiez',[[.35,1.3]]],['qu','colline',[[.85,-1.12]]]],
 rues:[...trame(-.7,.4,2.4,.6,.74,.05),{p:[[-2.55,-.85],[-3.4,-1.1]],l:.13},{p:[[1.52,-.38],[2.1,-.05],[3.0,.2]]}],
 style:SUD,zone:(x,y)=>x<1&&y<-.92||x<-1.2&&y<-1.12+.35*(x+1.2)*.9||Math.hypot(x-1.22,y+.72)<.46?0:y>1.9?.25:x>2?.35:.93,bois:(x,y)=>Math.hypot(x-1.22,y+.72)<.5?.9:y>1.6||x>2?.6:.12,
 mons:[{ids:['revenant','loup'],v:['o','palace','o','gare']},{ids:['ombre','archer'],v:['n','massena','n','cimiez']},{ids:['korrigan','korrigan'],v:['g','port','g','vieux']}],
 batir(A){const{B,T,F,hs}=A,rg=[1.22,.56,.42],bl=[1.35,1.32,1.24];
  A.bloc(-1.55,-.74,0,.50,.22,.32,{cl:bl,th:.07,t:27,plus(){B.cyl(.20,-.05,.08,.075,.075,.42,12,16,bl);A.dome(.20,.37,.08,.085,.10,T.toile,[1.35,.62,.62]);B.cyl(.20,.46,.08,.012,0,.07,6,T.uni,[1.6,1.1,.4]);B.boite(-.05,.34,.10,.18,.04,.01,T.uni,[1.6,.45,.35],{g:g1})}});
  for(let i=0;i<26;i++){const x=-2.35+i*.105;if(Math.abs(x+.85)>.08&&x<.6)A.palmier(x,co([[-4,-2.0],[-2.6,-1.55],[-1.2,-1.28],[.2,-1.22],[.9,-1.32]])(x)+.24,.2+.05*hs(i,2))}for(let i=0;i<30;i++){const x=-2.2+i*.095;A.pose(x,co([[-4,-2.0],[-2.6,-1.55],[-1.2,-1.28],[.2,-1.22],[.9,-1.32]])(x)+.10,.2,()=>{B.boite(0,.006,0,.016,.004,.04,T.toile,[.35,.6,1.2]);if(i%4==0){B.poutre([.02,0,0],[.02,.06,0],.0018,T.bois);B.cyl(.02,.052,0,.030,0,.016,8,T.toile,i%8?[1.4,1.35,1.2]:[.4,.65,1.2])}})}
  for(const[x,y,r,l]of[[-.32,-.18,PI/2,.26],[.34,-.18,-PI/2,.26],[-.14,.12,0,.20],[.20,.10,0,.14]])A.bloc(x,y,r,l,.12,.22,{cl:rg,f:[16,16,16,16],th:.05,t:25});for(let i=0;i<6;i++)A.pose(-.12+(i%3)*.13,-.32+(i/3|0)*.17,i,()=>{B.poutre([0,0,0],[0,.24,0],.004,T.fer,[1,1,1]);B.boite(0,.24,0,.020,.018,.020,T.uni,[[1.3,.6,.9],[.5,1,1.3],[1.3,1.1,.5]][i%3],{g:g1});B.boite(0,.258,0,.012,.014,.012,T.uni,[[1.3,.6,.9],[.5,1,1.3],[1.3,1.1,.5]][i%3],{g:g1})});
  A.eglise(.70,-.32,PI/2,{s:.62,L:.36,H:.18,cl:[1.25,.95,.70],toit:25,transept:false,tours:[[-.02,.17,.11,.44,.06]]});A.pose(.70,-.32,0,()=>{B.cyl(0,.12,-.08,.06,.06,.06,10,29,[1.25,1,.7]);A.dome(0,.18,-.08,.066,.07,T.toile,[.5,1.0,.75])});for(const[a,b,g]of[[.56,-.66,1],[.68,-.70,2],[.86,-.66,3],[.90,-.52,4]])A.etal(a,b,a*5,g);
  // colline : ruines et cascade
  A.tourR(1.32,-.72,.08,.16,{cl,toit:false});A.muraille([[1.08,-.62],[1.30,-.60],[1.42,-.74]],{h:.07,cl});A.pose(1.10,-.70,0,()=>{for(let i=0;i<8;i++)B.boite(0,.16-i*.030,.02+i*.012,.05+i*.006,.032,.006,T.uni,[.32,.42,.46],{g:g1});B.rocher(0,-.06,-.04,.10,.26,4,cl,{n:9})});
  A.grand(-1.72,.92,0,.36,.30,()=>{const m=[1.2,.62,.46];B.boite(0,-.05,0,.26,.24,.20,22,m,{faces:[22,22,22,22],g:g1});const bu=(x,z,y,r,c)=>{B.cyl(x,y,z,r*.62,r*.62,r*1.3,8,29,m);const Y=y+r*1.3;B.cyl(x,Y,z,r*.62,r,r*.5,10,T.fer,c);B.cyl(x,Y+r*.5,z,r,r*.55,r*.7,10,T.fer,c);B.cyl(x,Y+r*1.2,z,r*.55,0,r*.7,10,T.fer,c);B.poutre([x,Y+r*1.8,z],[x,Y+r*2.5,z],.003,T.uni,[1.6,1.1,.35])};const c=[[1.7,1.2,.35],[.5,1.0,.7],[.45,.75,1.2]];bu(0,0,.20,.085,c[0]);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b],i)=>bu(a*.10,b*.075,.17,.045,c[1+i%2]));B.tourS;B.boite(0,-.05,.13,.10,.22,.08,24,m,{g:g0});bu(0,.13,.16,.04,c[0])});for(let i=0;i<6;i++)A.palmier(-1.95+i*.09,1.16);
  A.pose(.66,2.02,0,()=>{for(let i=0;i<22;i++){const a=i/22*2*PI;if(i%7==3)continue;for(let j=0;j<3;j++){const r=.14+j*.035;B.dans(Math.cos(a)*r,-.03,Math.sin(a)*r*.8,-a+PI/2,1,()=>B.boite(0,0,0,r*.27,.04+j*.028+(j==2?.03*hs(i,1):0),.034,3,cl))}}});A.occ(.66,2.02,.5,.42);for(let i=0;i<18;i++)A.arbre(.2+(i%6)*.13,2.36+(i/6|0)*.12,48);
  for(let i=0;i<8;i++)A.bateau(1.78+(i%2?.05:-.05),-1.25+i*.11,i%2?0:PI,.7);for(const s of[-1,1])A.bloc(1.78+s*.27,-.80,PI/2,.4,.12,.22,{cl:s>0?[1.25,.95,.55]:rg,th:.05,t:25});A.tourR(1.98,-1.50,.035,.22,{cl:bl,pointe:1.2,ct:[1.4,.4,.3]});A.bateau(-.4,-2.0,.2,1.6);A.bateau(-2.0,-2.4,2.8,1.4);
  for(let i=0;i<12;i++)A.palmier(.24+(i%2)*.12,-.05+i*.045);A.pose(-1.0,-2.0,0,()=>{B.tri([-.06,0,0],[.05,0,0],[-.03,.11,0],[0,1],[1,1],[.5,0],T.fer,[.7,.7,.8])},1,0)}},

/* ================================================================== CORSE */
corse:{sous:'On vous regarde depuis un moment. Restez poli.',de:'montagne',lim:3.2,niv:.06,mal:.14,herbe:.36,quai:0,largeur:.085,entree:'route',nArb:2200,arb:[16,32,48,64,80,0],tArb:3.8,cEau:[.022,.060,.076],
 alt(x,y){const d=this.mer(x,y);return .10+.52*li(.02,.16,d)+.62*gs(x,y,1.9,2.2,1.0)+.45*gs(x,y,-1.7,2.3,.9)+.05*Math.sin(x*3)*Math.sin(y*2.6)-.44*gs(x,y,1.05,-.05,.26)},
 mer:(x,y)=>Math.max(y-co([[-4,.7],[-2.4,.85],[-1.2,.55],[0,.42],[.8,.35],[1.3,-.2]])(x),.0+Math.min(x-1.30-.30*Math.sin(y*1.9+.4)*li(-.5,-1.2,y)-.10*Math.sin(y*5.3)*li(-.4,-.7,y),y+co([[1.2,1.2],[1.6,1.75],[2.1,1.45],[2.6,1.8],[4,2.0]])(x)+.05*Math.sin(x*9)),(1-Math.hypot((x+.15)/1.62,(y+.72)/.48))*.48),
 places:[{x:-.12,y:-.66,l:.14,p:.08},{x:-1.18,y:-.70,l:.12,p:.09}],
 pts:{route:{nom:'La route du maquis',x:2.15,y:.72,t:'sortie',d:'La montagne sent le thym et la méfiance. Le bateau pour le continent part quand il part.'},
  marine:{nom:'La marine',x:1.08,y:-.05,t:'boutique',d:'Un petit port au fond du goulet. On y vend du fromage. On vous prévient, il a du caractère.'},
  porte:{nom:'La porte de Gênes',x:.92,y:-.72,t:'lieu',h:.4,d:'Un pont-levis, un tournant, un autre tournant. L’armée de l’ombre s’y est arrêtée. Définitivement.'},
  haute:{nom:'La ville haute',x:-.12,y:-.66,t:'mairie',ev:'corse',h:.3,d:'Des maisons au bord du vide. Un vieil homme taille un bâton et ne lève pas les yeux.'},
  forge:{nom:'La forge du Bastion',x:.42,y:-.82,t:'forge',h:.4,d:'La plus belle lame du Sud se fait ici. Le forgeron ne la vend qu’aux gens qu’il aime. Essayez.'},
  dominique:{nom:'L’église Saint-Dominique',x:-1.12,y:-.68,t:'eglise',h:.5,d:'Un clocher blanc à huit côtés, planté sur la falaise. Le vent y chante en polyphonie.'},
  auberge:{nom:'L’auberge du goulet',x:.45,y:.62,t:'auberge',d:'Figatelle, vin rouge et silence confortable. On ne vous pose aucune question. On sait déjà.'},
  tour:{nom:'La tour génoise',x:-1.45,y:1.20,t:'lieu',h:.42,ev:'v_vendetta',d:'Une tour ronde, seule face à la mer. Elle a vu venir tout le monde, sauf les touristes.'},
  maquis:{nom:'Le maquis',x:.95,y:1.62,t:'parc',d:'Du myrte, du ciste, des cochons en liberté. Si un buisson tousse, faites comme si de rien n’était.'}},
 car:{col:[1.55,.42],esc:[-.62,-.72],n:[-.45,.92]},
 liens:[['route','col'],['col','marine'],['marine','porte',[[1.22,-.4]]],['porte','forge'],['forge','haute'],['haute','esc'],['esc','dominique'],['col','auberge',[[1.1,.62]]],['marine','auberge',[[.85,.42]]],['auberge','n'],['n','tour'],['n','maquis',[[.2,1.4]]],['maquis','col',[[1.5,1.2]]]],
 rues:[{p:[[2.15,.72],[2.7,.9],[3.4,.8]]},{p:[[-.9,-.82],[-.3,-.84],[.42,-.82]],l:.05},{p:[[-.9,-.56],[-.3,-.54],[.3,-.60]],l:.05},{p:[[-1.45,1.2],[-2.2,1.6],[-3.2,1.7]],noir:1}],
 style:{...SUD,l:[.09,.13],p:[.09,.12],et:[2,4],eh:.062,coul:[[1.2,1.08,.88],[1.18,.95,.70],[1.1,1.04,.94]],mur:[[18,17],[8,3]]},rangs:1,
 zone:(x,y)=>y<-.4&&x<.8?.97:y<1?.7:.15,bois:(x,y)=>y<-.3&&x<1.2?.05:.6,
 mons:[{ids:['ombre','archer'],v:['n','tour','n','auberge']},{ids:['loup','loup'],v:['maquis','col','maquis','n']},{ids:['revenant','ombre'],v:['esc','dominique','esc']}],
 batir(A){const{B,T,F,hs}=A,c=[1.22,1.10,.90];
  const P=[[.98,-.50],[1.06,-.72],[1.0,-.98],[.62,-1.08],[-.1,-1.13],[-.8,-1.08],[-1.35,-.92],[-1.60,-.72],[-1.38,-.50],[-.8,-.34],[-.1,-.30],[.6,-.36],[.98,-.50]];A.muraille(P,{h:.13,cl:c,trous:[[1.05,-.70,.11]]});for(const i of[2,4,6,7,9,11])A.tourR(P[i][0],P[i][1],.07,.20,{cl:c,toit:false});
  A.arc(1.04,-.70,PI/2,.26,.30,.13,{cl:c});for(const[a,b]of[[1.02,-.54],[1.02,-.87]])A.tourR(a,b,.085,.32,{cl:c,toit:false,n:14});
  A.eglise(-1.18,-.88,0,{s:.55,L:.44,H:.18,cl:c,toit:25,transept:false,tours:[[.05,.17,.14,.34,.10]]});A.eglise(-.10,-.90,0,{s:.42,L:.34,H:.18,cl:c,toit:25,transept:false,tours:[[-.05,.15,.13,.42,.10]]});
  A.bloc(.44,-1.0,0,.26,.12,.14,{cl:c,m:3,f:[24,3,8,3],th:.05,t:25,porte:0});A.vapeurs(.50,-1.0,.24,[.2,.18,.18],1.6);A.brasero(.55,-.88);A.brasero(.30,-.90);A.muraille(poly(8,.13,.11,-1.45,1.42,.2),{h:.02,cl:c});A.tourR(-1.45,1.44,.11,.30,{cl:c,toit:false,n:14});
  // escalier taille dans la falaise
  A.pose(-.62,-1.18,0,()=>{for(let i=0;i<22;i++)B.boite(-.30+i*.028,-.42+i*.022,.05,.032,.022,.05,3,[1.3,1.25,1.1])},1,.2);
  for(let i=0;i<8;i++)A.bateau(.15+i*.11,.10+(i%2)*.10-.02*i,.2+(i%3),.8);A.bateau(-1.2,.02,.1,1.5);A.bateau(-.4,-1.9,.3,1.6);for(let i=0;i<9;i++){const a=i*.7;A.pose(-1.9+i*.42,-1.62-.28*hs(i,2),a,()=>B.rocher(0,-.14,0,.08+.07*hs(i,3),.18+.2*hs(i,4),i+9,[1.25,1.2,1.05],{n:8,m:4}))}
  for(let i=0;i<5;i++)A.pose(1.05+i*.09,1.72+.10*hs(i,1),i*2,()=>{B.rocher(0,.01,0,.035,.045,i,[.55,.42,.38],{n:8,m:4,p:.4,irr:.1,pl:.6});B.boite(.036,.022,0,.018,.018,.018,T.toile,[.75,.5,.42])});A.epave(2.4,.85,.3,1);for(let i=0;i<14;i++)A.roc(2.2+hs(i,1)*1-.6,1.4+hs(i,2)*1.4,.07+.08*hs(i,3),.12+.14*hs(i,4),i,[1.1,1,.9])}},

/* ================================================================== LYON */
lyon:{sous:'Au giratoire, prenez la quatrième sortie. Puis recommencez.',lim:3.5,niv:.08,mal:.18,herbe:.20,largeur:.115,entree:'partdieu',nArb:1200,arb:[48,64,65,16],
 alt:(x,y)=>.17+.78*li(-.95,-1.75,x)*li(-2.2,-.6,y)*li(2.4,1.2,y)+.55*li(1.7,3.0,y)*li(1.25,.75,x)*li(-1.4,-.6,x)+.3*li(-1.6,-3,x),
 eau:[{p:[[-1.9,4.2],[-1.35,2.9],[-.78,1.9],[-.66,.9],[-.66,-.1],[-.98,-1.0],[-.80,-2.1],[.12,-3.2],[.3,-4.2]],l:.22},{p:[[1.5,4.2],[1.55,2.7],[1.22,1.4],[1.12,.2],[1.05,-1.2],[.62,-2.4],[.2,-3.25]],l:.36}],
 places:[{x:.20,y:-.52,l:.30,p:.19},{x:.40,y:1.55,l:.18,p:.11},{x:-.98,y:.22,l:.09,p:.10},{x:.25,y:.52,l:.09,p:.13}],parcs:[{x:2.42,y:2.42,l:.52,p:.40,rond:1}],
 pts:{partdieu:{nom:'La gare de la Part-Dieu',x:2.55,y:-.05,t:'sortie',h:.4,d:'Une tour en forme de crayon et des quais vides. Quelqu’un attend encore sa correspondance.'},
  bellecour:{nom:'La place Bellecour',x:.20,y:-.52,t:'mairie',ev:'ministre',d:'Une place immense, un cavalier de bronze. Autour, la Ministre a fait tracer son plus beau giratoire.'},
  jean:{nom:'La cathédrale Saint-Jean',x:-.98,y:.20,t:'eglise',h:.42,d:'Une horloge astronomique y sonne l’heure depuis des siècles. Le coq a gardé sa voix.'},
  fourviere:{nom:'La basilique de Fourvière',x:-1.88,y:.55,t:'eglise',h:.62,d:'Un éléphant blanc couché sur la colline. C’est ainsi que les gens d’ici disent « je t’aime ».'},
  romain:{nom:'Le théâtre antique',x:-2.05,y:-.28,t:'maitre',d:'Deux mille ans de gradins. Le maître d’armes corrige vos feintes depuis le dernier rang.'},
  terreaux:{nom:'La place des Terreaux',x:.40,y:1.55,t:'lieu',ev:'v_bouchon',h:.4,d:'Une fontaine à quatre chevaux, l’Hôtel de ville, et une dispute très ancienne sur la quenelle.'},
  bouchon:{nom:'Le bouchon des Canuts',x:.12,y:2.35,t:'auberge',d:'Tablier de sapeur et pot de rouge. On y dort sur des ballots de soie, ce qui aide.'},
  cordeliers:{nom:'La rue Mercière',x:.25,y:.50,t:'boutique',d:'Des enseignes serrées et des vitrines pleines. Le marchand emballe tout, même les mauvaises nouvelles.'},
  tete:{nom:'Le parc de la Tête d’Or',x:2.35,y:2.18,t:'parc',d:'Un lac, des serres, des daims. On cherche toujours la tête d’or. Les daims savent, et se taisent.'}},
 car:{qo:[-1.05,-.45],mont:[-1.42,.05],p1:[1.75,-.25],opera:[1.75,1.35],pra:[.62,.10],pente:[.15,1.95]},
 liens:[['partdieu','p1'],['p1','bellecour',[[1.12,-.42]]],['bellecour','pra'],['pra','cordeliers'],['cordeliers','terreaux',[[.32,1.0]]],['bellecour','qo',[[-.7,-.5]]],['qo','jean'],['jean','mont'],['qo','romain',[[-1.55,-.55]]],['mont','fourviere',[[-1.62,.30]]],['romain','fourviere',[[-2.2,.15]]],['terreaux','pente'],['pente','bouchon'],['terreaux','opera',[[1.15,1.48]]],['opera','tete',[[2.05,1.75]]],['opera','p1',[[1.82,.5]]]],
 rues:[...trame(2.3,-.3,1.9,.58,.72,.04),...trame(.2,0,1.9,.5,.62,.06),...trame(.1,2.6,1.0,.45,.6,.3),{p:[[2.55,-.05],[3.5,0]],l:.13},{p:[[-1.05,-.45],[-1.3,-1.4],[-1.2,-2.4]]},{p:[[-1.88,.55],[-2.6,1.0],[-3.2,1.1]]},{p:[[-2.05,-.28],[-2.8,-.6],[-3.4,-.6]]}],
 ponts:[[[.92,-.47],[1.36,-.38],.13,4],[[-.55,-.51],[-.99,-.48],.12,2],[[1.0,1.50],[1.48,1.42],.13,4],[[-.52,.55],[-.86,.52],.10,2]],
 style:{l:[.115,.17],p:[.13,.17],et:[3,5],eh:.062,mur:[[16,3],[18,17],[18,17]],toit:[25,25,1],coul:[[1.18,1.0,.78],[1.16,.82,.64],[1.10,1.04,.92],[1.14,.90,.80]],pente:.34,bout:.22},
 zone:(x,y)=>x<-1.35?(y<1.4&&y>-.9?.12:.4):x>1.8&&y>1.8?0:.94,bois:(x,y)=>x<-1.1?.65:.12,
 mons:[{ids:['ombre','archer'],v:['p1','opera','p1','partdieu']},{ids:['korrigan','korrigan'],v:['mont','jean','mont','fourviere']},{ids:['ombre','ombre'],v:['pra','cordeliers','pra','bellecour']}],
 batir(A){const{B,T,F,hs}=A,bl=[1.34,1.30,1.20];
  A.grand(-1.92,.86,0,.62,.30,()=>{B.boite(0,-.10,0,.54,.34,.20,29,bl,{faces:[22,29,22,29],g:g1,haut:14});B.toit(0,.24,0,.54,.06,.20,0,[1,1.05,1.05],29);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){B.cyl(a*.25,-.10,b*.115,.062,.056,.52,8,29,bl);B.cyl(a*.25,.42,b*.115,.074,.074,.04,8,29,bl);B.cyl(a*.25,.46,b*.115,.062,.062,.05,8,22,bl,{haut:14});}B.boite(.0,.30,0,.02,.10,.02,T.uni,[1.7,1.15,.35],{g:g1})},1.15);A.lampe(-1.92,.70,.6,1);
  // tour de fer de Fourviere
  A.pose(-2.35,1.05,0,()=>{for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){B.poutre([a*.07,-.03,b*.07],[a*.012,.62,b*.012],.006,T.fer);for(let j=0;j<4;j++){const r=.065-j*.014,q=.065-(j+1)*.014,y=.02+j*.14;B.poutre([a*r,y,b*r],[-b*q,y+.14,a*q],.003,T.fer)}}B.poutre([0,.6,0],[0,.80,0],.004,T.fer)});A.occ(-2.35,1.05,.2,.2);
  A.pose(-2.12,-.02,.0,()=>{for(let j=0;j<6;j++)for(let i=0;i<14;i++){const a=PI*(i+.5)/14,r=.10+j*.030;B.dans(Math.cos(a)*r,-.05,-Math.sin(a)*r+.02,a+PI/2,1,()=>B.boite(0,0,0,r*.235,.04+j*.024,.030,3,cl))}B.boite(0,-.04,.10,.30,.05,.03,3,cl);for(let i=0;i<4;i++)B.cyl(-.12+i*.08,.0,.10,.008,.007,.05+.07*hs(i,2),6,29,bl)});A.occ(-2.12,.02,.62,.40);
  A.eglise(-.98,.52,PI/2,{s:.82,L:.44,H:.20,cl,toit:25,tours:[[-.24,.10,.10,.30,0,1],[-.24,-.10,.10,.30,0,1]],fronton:1});
  A.pose(.20,-.42,.0,()=>{B.boite(0,-.03,0,.10,.13,.06,29,bl);const c=[.55,.78,.66];B.boite(0,.14,0,.075,.035,.028,T.fer,c);for(const a of[-.028,.028])for(const s of[1,-1])B.poutre([a,.10,s*.009],[a*1.2,.15,s*.009],.005,T.fer,c);B.poutre([.035,.16,0],[.055,.205,0],.010,T.fer,c);B.cyl(0,.17,0,.012,.010,.05,6,T.fer,c);B.cyl(0,.22,0,.008,.008,.018,6,T.fer,c)});A.occ(.2,-.42,.12,.1);A.pose(.20,-.52,0,()=>{for(let i=0;i<28;i++){const a=i/28*2*PI;B.boite(Math.cos(a)*.26,-.002,Math.sin(a)*.16,.020,.006,.010,T.uni,i%2?[1.1,1.1,1.0]:[.9,.12,.08],{g:g1})}});for(const[x,y]of[[-.05,-.40],[.46,-.40],[.46,-.66],[-.05,-.66]])A.pose(x,y,0,()=>{B.poutre([0,0,0],[0,.09,0],.003,T.fer);B.dans(0,.09,0,0,1,()=>B.boite(0,0,0,.04,.04,.004,T.uni,[.05,.14,.5],{g:g1}))});
  A.epave(.0,-.46,.6,2);A.epave(.36,-.62,2.0,0);A.bloc(.60,1.82,.0,.34,.24,.24,{cl,th:.12,t:27});A.tourS(.60,1.72,0,.09,.42,{cl,horl:1,fl:.10});A.pose(.92,1.78,0,()=>{B.boite(0,-.05,0,.22,.25,.20,16,cl,{faces:[16,16,16,16],g:g1});const n=10;for(let i=0;i<n;i++){const a=i/n*PI,b=(i+1)/n*PI,p=q=>[Math.cos(q)*.10,.20+Math.sin(q)*.12];const u=p(a),w=p(b);B.quad([u[0],u[1],.10],[u[0],u[1],-.10],[w[0],w[1],-.10],[w[0],w[1],.10],28,[.5,.6,.7],1)}});A.occ(.92,1.78,.26,.24);A.fontaine(.32,1.62,.07);
  A.pose(2.78,.18,0,()=>{B.cyl(0,-.05,0,.10,.10,.90,14,16,[1.15,.72,.56]);B.cyl(0,.85,0,.10,.0,.18,4,28,[.8,.9,1])});A.occ(2.78,.18,.24,.24);A.bloc(2.55,.22,0,.26,.13,.18,{cl:[.9,.92,.95],m:28,porte:0});
  for(let i=0;i<38;i++){const a=i*2.4,r=.16+.34*Math.sqrt(i/38);A.arbre(2.42+Math.cos(a)*r,2.44+Math.sin(a)*r*.78,[48,64,65][i%3])}A.pose(2.48,2.44,0,()=>B.cyl(0,-.004,0,.15,.15,.008,14,T.uni,[.05,.10,.11],{haut:T.uni}));A.bateau(1.12,.7,1.5,1.4);A.bateau(-.64,-.05,1.5,1.2);
  A.pose(.12,-2.62,.3,()=>{B.boite(0,-.03,0,.30,.10,.16,28,[.8,.95,1.1],{g:g1});for(let i=0;i<6;i++)B.poutre([-.2+i*.08,.02,.1],[-.12+i*.08,.24-.03*i,-.05],.008,T.fer,[1.2,1.25,1.35]);B.tri([-.2,.2,-.1],[.24,.1,.12],[.0,.32,.0],[0,0],[1,0],[.5,1],T.fer,[1.2,1.25,1.4])});A.occ(.12,-2.62,.5,.3);A.epave(2.9,-.08,.1,1)}},

/* ================================================================== PIC DU DAHU */
alpes:{vise:.5,sous:'Penchez à gauche. Toujours à gauche.',de:'montagne',lim:3.3,niv:.10,mal:.12,brume:.10,herbe:.42,quai:0,largeur:.075,entree:'vallee',nArb:2300,arb:[0,1,16,17,32,33],tArb:4.2,cSable:[.52,.55,.62],cEau:[.022,.060,.075],teinteB:[1.2,1.25,1.4],
 alt:(x,y)=>{const m=1.95*Math.exp(-Math.pow(Math.hypot((x-.35)*1.0,(y-1.35)*1.05)/.72,1.25))+1.35*Math.exp(-Math.pow(Math.hypot(x+1.75,y-1.95)/.72,1.3))+1.15*Math.exp(-Math.pow(Math.hypot(x-2.35,y-1.25)/.75,1.3)),r=Math.min(1,m*1.6);return .16+m+r*(.07*Math.sin(x*7+y*3)*Math.sin(y*6-x*2)+.045*Math.sin(x*15+1)*Math.sin(y*13))+.05*Math.sin(x*1.7)*Math.sin(y*1.4)},
 sable(x,y){return li(.62,1.0,this.alt(x,y)+.06*Math.sin(x*9)*Math.sin(y*8))},
 eau:[{p:[[-1.35,-.72],[-.75,-.58]],l:.62},{p:[[-1.5,-.8],[-2.2,-1.5],[-2.3,-2.6],[-2.6,-4.2]],l:.12},{p:[[-.6,-.45],[-.2,.25],[-.35,.75]],l:.07}],
 pts:{vallee:{nom:'La route de la vallée',x:.55,y:-2.35,t:'sortie',d:'Le chasse-neige est garé depuis deux hivers. Il attend des instructions.'},
  village:{nom:'Le village des Marmottes',x:.35,y:-1.35,t:'boutique',d:'Des chalets, du reblochon et des skis d’avant la guerre. Tout se loue, même la marmotte.'},
  chapelle:{nom:'La chapelle baroque',x:-.35,y:-1.65,t:'eglise',d:'Un clocher à bulbe et des anges très joufflus. Ils ont tous l’air de sortir de la fondue.'},
  lac:{nom:'Le lac gelé',x:-.42,y:-.95,t:'lieu',ev:'v_lac',d:'Une glace bleue, épaisse, transparente. Dessous, quelque chose fait la planche.'},
  refuge:{nom:'Le refuge',x:1.15,y:.12,t:'auberge',h:.3,d:'Douze couchettes, un poêle, un gardien qui parle en degrés. Il annonce moins douze, avec fierté.'},
  tele:{nom:'Le télésiège',x:1.55,y:-.75,t:'lieu',h:.4,d:'Les sièges se balancent tout seuls dans le vent. Sur l’un d’eux, un skieur dort depuis 2027.'},
  alpage:{nom:'L’alpage',x:-1.75,y:.28,t:'parc',d:'Des vaches imperturbables. Elles ont vu passer Hannibal, le Tour de France et l’armée de l’ombre.'},
  grotte:{nom:'La tanière du Dahu',x:.12,y:.62,t:'donjon',h:.62,d:'Un sentier qui tourne toujours dans le même sens. Au bout, une cloche sonne, et personne ne l’agite.'}},
 car:{pont:[.75,-.62],lacet:[.62,.22],ouest:[-1.62,-.12],bas:[1.45,-1.55]},
 liens:[['vallee','village',[[.62,-1.8]]],['village','chapelle'],['chapelle','lac',[[-.25,-1.25]]],['village','pont',[[.65,-1.0]]],['lac','pont',[[.2,-.62]]],['pont','lacet',[[.55,-.2]]],['lacet','grotte'],['lacet','refuge'],['refuge','tele',[[1.6,-.2]]],['tele','bas'],['bas','village'],['lac','ouest',[[-.6,-1.1],[-1.5,-1.18],[-1.9,-.7]]],['ouest','alpage'],['tele','pont']],
 rues:[{p:[[.55,-2.35],[.4,-3.5]]},{p:[[1.45,-1.55],[2.4,-1.8],[3.2,-1.7]]},{p:[[.35,-1.35],[.0,-2.0],[.2,-2.4]],noir:1}],
 style:{l:[.14,.20],p:[.13,.17],et:[2,2],mur:[[9,7],[18,7]],rdc:21,toit:[2,2,0],ct:[1.55,1.65,1.8],coul:[[1.05,.86,.70],[1,.8,.64]],pente:.42,pignon:.6,pignonT:7,lum:.7},
 zone:(x,y)=>y<-1.0&&Math.hypot(x-.35,y+1.5)<1.2?.8:.04,bois:(x,y)=>y>.9?.08:.75,
 mons:[{ids:['loup','loup'],v:['bas','tele','bas']},{ids:['loup','loup'],v:['ouest','lac','ouest','alpage']},{ids:['gargouille','gargouille'],v:['lacet','refuge','lacet','grotte']}],
 batir(A){const{B,T,F,hs}=A;A.grotte(.10,.86,0,1.05,[1.0,1.02,1.1],[1.5,.7,.2]);
  A.pose(.10,.78,0,()=>{B.poutre([-.16,0,.02],[-.16,.30,.02],.010,T.bois);B.poutre([-.16,.29,.02],[-.02,.33,.04],.008,T.bois);B.cyl(-.03,.22,.04,.04,.018,.07,10,T.fer,[1.7,1.2,.45])});
  A.bloc(1.20,.36,.2,.32,.18,.20,{cl:[1,.95,.9],m:3,f:[8,3,8,3],th:.10,t:0,ct:[1.6,1.7,1.85],porte:21});A.vapeurs(1.28,.36,.34,[.55,.55,.58],1.4);A.eglise(-.42,-1.90,.3,{s:.6,L:.36,transept:false,cl:[1.3,1.22,1.05],tours:[[-.05,.14,.10,.38,.04]]});A.pose(-.42,-1.90,.3,()=>{B.cyl(-.05,.40,.14,.03,.055,.03,10,T.fer,[.6,.75,.7]);B.cyl(-.05,.43,.14,.055,.0,.10,10,T.fer,[.6,.75,.7])},.6);
  // telesiege
  const L=[[1.62,-.92],[1.88,-.35],[2.06,.25],[2.22,.78]],H=.36;L.forEach(([x,y],i)=>A.pose(x,y,1.25,()=>{B.poutre([0,-.03,0],[0,H,0],.012,T.fer,[1.1,1.1,1.2]);B.poutre([0,H,-.09],[0,H,.09],.008,T.fer,[1.1,1.1,1.2])}));for(let i=1;i<4;i++)for(const s of[1,-1]){const p=k=>[L[k][0]+s*.085,A.h(L[k][0],L[k][1])+H,-L[k][1]+s*.028],a=p(i-1),b=p(i);B.poutre(a,b,.002,T.fer);for(let j=1;j<4;j++){const u=j/4,q=a.map((v,k)=>v+(b[k]-v)*u);B.poutre(q,[q[0],q[1]-.08,q[2]],.0015,T.fer);B.boite(q[0],q[1]-.105,q[2],.055,.006,.022,T.bois,[1,.7,.5]);B.boite(q[0],q[1]-.105,q[2]-.012,.055,.035,.004,T.uni,[.8,.16,.10],{g:g1});if(i==2&&j==2&&s>0)B.boite(q[0],q[1]-.098,q[2],.016,.035,.014,T.uni,[.2,.4,1],{g:g1})}}
  A.bloc(1.52,-1.02,.3,.20,.14,.13,{m:7,cl:[1,.8,.65],th:.06,t:2,ct:[1.6,1.7,1.9]});for(let i=0;i<9;i++)A.pose(-1.95+hs(i,1)*.55,.42+hs(i,2)*.32,i*1.3,()=>{const c=i%3?[1.3,1.0,.75]:[1.5,1.45,1.4];B.boite(0,.022,0,.058,.030,.026,T.toile,c);for(const a of[-.02,.02])for(const s of[1,-1])B.poutre([a,0,s*.009],[a,.03,s*.009],.004,T.toile,c);B.boite(.038,.034,0,.020,.018,.016,T.toile,c)});A.bloc(-2.05,.05,.3,.22,.15,.10,{m:7,cl:[1,.8,.62],th:.09,t:2,ct:[1.5,1.6,1.75],porte:0});
  A.pose(-1.05,-.65,0,()=>{B.cyl(0,0,0,.05,.05,.004,9,T.uni,[.02,.05,.07],{haut:T.uni});for(let i=0;i<9;i++){const a=i*.9,r=.10+.18*hs(i,1);B.dans(Math.cos(a)*r,0,Math.sin(a)*r,a,1,()=>B.boite(0,0,0,.14,.010,.09,T.uni,[.30,.44,.52],{haut:T.uni,g:g1}))}},1,.0);
  for(let i=0;i<40;i++){const a=hs(i,1)*6.28,r=.8+2.2*hs(i,2),x=Math.cos(a)*r,y=Math.sin(a)*r;if(y>-.4&&A.libre(x,y,.1,.1,0,.05))A.roc(x,y,.05+.07*hs(i,3),.09+.13*hs(i,4),i,[1.05,1.08,1.15])}A.epave(.45,-2.7,1.5,1);for(let i=0;i<12;i++){const x=-.1+hs(i,5)*1.1,y=-2.1+hs(i,6)*.9;if(A.libre(x,y,.08,.08,0,.02))A.sapinN(x,y,.26+.1*hs(i,7))}},
 vie(V,t,fe,nu){const s=t*.001;for(let i=0;i<36;i++){const f=(s*.07+i*.137)%1,x=((i*.731)%1-.5)*6+.3*Math.sin(s*.5+i),y=((i*.379)%1-.5)*6;fe.met(x+f*.5,V.haut(x,y)+1.1*(1-f),-y,.020,.75,.8,.9,Math.sin(f*Math.PI)*.8,i&3,0)}}},

/* ================================================================== GEVAUDAN */
gevaudan:{sous:'Les moutons sont en grève. Le loup aussi. Pas Elle.',de:'foret',lim:3.2,niv:.08,mal:.34,brume:.16,herbe:.60,quai:0,largeur:.08,entree:'foirail',nArb:2600,arb:[0,16,32,96,97,48],tArb:4.6,cEau:[.022,.034,.040],
 alt:(x,y)=>.18+.55*gs(x,y,.35,1.35,.8)+.34*gs(x,y,-1.9,1.2,.8)+.3*gs(x,y,2.2,-.2,.7)+.05*Math.sin(x*2.1)*Math.sin(y*1.9),
 eau:[{p:[[-4.2,-.6],[-2.6,-.75],[-1.3,-.35],[-.4,-.55],[.8,-.9],[1.8,-1.6],[4.2,-2.2]],l:.10}],places:[{x:.05,y:-1.62,l:.18,p:.13}],
 pts:{foirail:{nom:'Le foirail',x:.62,y:-2.25,t:'sortie',d:'La place des foires. Un écriteau demande de rentrer avant la nuit. La nuit dure depuis un an.'},
  bourg:{nom:'Le bourg de granit',x:.05,y:-1.62,t:'boutique',ev:'v_statue',d:'Des maisons trapues, des volets fermés. On vous sert par une lucarne, et on vous rend la monnaie vite.'},
  auberge:{nom:'L’auberge du Loup blanc',x:-.75,y:-1.35,t:'auberge',d:'De l’aligot, un feu, trois verrous. L’aubergiste dort avec sa poêle.'},
  chapelle:{nom:'La chapelle du col',x:-1.62,y:.55,t:'eglise',d:'C’est ici qu’un chasseur fit bénir ses balles. Il en reste l’empreinte sur l’autel.'},
  croix:{nom:'La croix des bergers',x:1.32,y:-.42,t:'lieu',d:'Une croix de pierre au carrefour. Des fleurs fraîches, chaque matin. Personne n’a vu qui les apporte.'},
  gorges:{nom:'Le chaos de granit',x:1.88,y:.72,t:'parc',d:'Des rochers ronds comme des œufs. Entre deux, une touffe de poil roux, longue comme le bras.'},
  taniere:{nom:'La tanière',x:.30,y:.72,t:'donjon',h:.62,d:'Des os, une odeur de fauve, un souffle lent. Elle sait que vous êtes là depuis le foirail.'}},
 car:{pont:[-.25,-.78],lande:[-.55,.18],est:[1.22,.55],sommet:[-.55,1.32]},
 liens:[['foirail','bourg'],['bourg','auberge'],['bourg','pont'],['auberge','pont'],['pont','lande',[[-.32,-.3]]],['lande','chapelle'],['lande','taniere'],['chapelle','sommet'],['sommet','taniere'],['taniere','est'],['est','gorges'],['est','croix'],['croix','foirail',[[1.35,-1.4]]],['croix','bourg',[[.6,-.95]]]],
 rues:[{p:[[.62,-2.25],[.8,-3.4]]},{p:[[-1.62,.55],[-3.2,.7]],noir:1}],ponts:[[[-.27,-.70],[-.31,-.40],.10,1]],
 style:{l:[.13,.18],p:[.12,.16],et:[1,2],mur:[[8,3]],toit:[0,0,2],coul:[[.90,.88,.86],[.8,.78,.78]],pente:.62,lum:.35,bout:.05},
 zone:(x,y)=>y<-.95&&Math.hypot(x,y+1.6)<1.1?.8:.05,bois:(x,y)=>Math.hypot(x,y)>1.9?.95:.40,
 mons:[{ids:['loup','loup'],v:['est','croix','est','gorges']},{ids:['loup','loup'],v:['lande','chapelle','lande','pont']},{ids:['revenant','loup'],v:['sommet','taniere','sommet']}],
 batir(A){const{B,T,F,hs}=A,gr=[.92,.90,.88];A.grotte(.30,.98,0,1.1,gr,[1.6,.15,.05]);for(let i=0;i<26;i++){const x=.05+.55*hs(i,1),y=.50+.22*hs(i,2);A.pose(x,y,i*2,()=>{B.poutre([-.03,.004,0],[.03,.007,.008],.0035,T.toile,[1.5,1.4,1.15]);if(i%6==0)B.boite(0,0,.02,.022,.022,.022,T.toile,[1.5,1.4,1.15])})}
  for(let i=0;i<9;i++)A.pose(.0+i*.075,.54-.05*Math.sin(i),0,()=>{B.poutre([0,-.01,0],[.01,.13+.05*hs(i,3),0],.005,T.brule);if(i%2)B.boite(.01,.15+.05*hs(i,3),0,.020,.022,.020,T.toile,[1.4,1.3,1.1])});
  // la Bete de bronze sur son socle
  A.pose(.05,-1.46,0,()=>{B.boite(0,-.03,0,.16,.09,.08,3,gr);const c=[.55,.62,.55];B.boite(0,.10,0,.10,.045,.034,T.fer,c);B.poutre([.04,.13,0],[.075,.165,0],.018,T.fer,c);B.boite(.09,.155,0,.045,.022,.024,T.fer,c);for(const a of[-.04,.035])for(const s of[1,-1])B.poutre([a,.06,s*.012],[a,.11,s*.012],.007,T.fer,c);B.poutre([-.05,.13,0],[-.10,.17,0],.007,T.fer,c);for(const s of[1,-1])B.boite(.105,.170,s*.008,.005,.005,.004,T.uni,[1.7,.15,.05],{g:g1})});A.occ(.05,-1.46,.2,.12);
  A.eglise(-.42,-1.85,.1,{s:.62,L:.38,transept:false,cl:gr,tours:[[-.02,0,.13,.34,.16]]});A.eglise(-1.78,.78,.2,{s:.45,L:.36,transept:false,cl:gr,tours:[[-.06,0,.09,.26,.10]]});A.pose(1.32,-.28,0,()=>{B.boite(0,-.03,0,.09,.06,.09,3,gr);B.boite(0,.03,0,.024,.22,.024,3,gr);B.boite(0,.17,0,.13,.024,.024,3,gr)});
  for(let i=0;i<16;i++){const a=i*2.4,r=.10+.36*Math.sqrt(i/16);if(Math.hypot(Math.cos(a)*r,Math.sin(a)*r-.0)>.12)A.roc(1.95+Math.cos(a)*r,.95+Math.sin(a)*r*.8,.08+.09*hs(i,3),.12+.14*hs(i,4),i+4,[1.05,1.02,.98],{p:.35,irr:.18})}
  for(let i=0;i<14;i++)A.pose(-.95+hs(i,1)*.6,.05+hs(i,2)*.28,i,()=>{B.rocher(0,.008,0,.020,.028,i,[1.7,1.65,1.55],{n:7,m:3,p:.4,irr:.1});B.boite(.022,.018,0,.010,.011,.010,T.toile,[.5,.45,.42]);if(i==3){B.poutre([-.02,0,.03],[-.02,.10,.03],.002,T.bois);B.boite(-.02,.08,.03,.05,.030,.003,T.toile,[1.5,1.45,1.3])}});for(let i=0;i<9;i++)A.menhir(-1.0+hs(i,5)*.5-.6,-.05-hs(i,6)*.2+1.6*(i%2),.07+.05*hs(i,7),i+3);A.epave(.85,-2.7,1.4,3);A.barricade(.42,-2.05,.5,.28,6)}},

/* ================================================================== LASCAUX */
lascaux:{sous:'Dix-sept mille ans de peinture. Toujours pas sèche.',de:'crypte',lim:3.0,niv:.10,mal:.14,brume:.12,herbe:.62,quai:0,largeur:.08,entree:'gabarre',nArb:2200,arb:[48,64,65,66,80,81],tArb:4.6,cEau:[.030,.052,.046],
 alt:(x,y)=>.20+.92*li(.25,.62,y-.12*Math.sin(x*2.3)-.08*Math.sin(x*5))*li(3.2,.8,Math.abs(x-.1))+.05*Math.sin(x*2)*Math.sin(y*1.8),
 eau:[{p:[[-4.2,-.9],[-2.6,-1.15],[-1.5,-.75],[-.4,-.95],[.7,-1.35],[1.8,-.95],[3.0,-1.2],[4.2,-.9]],l:.30}],places:[{x:-1.15,y:-1.62,l:.15,p:.11}],
 pts:{gabarre:{nom:'L’embarcadère des gabarres',x:.35,y:-1.78,t:'sortie',d:'Des bateaux plats attendent sur la rivière. Le batelier accepte les écus et les noix.'},
  village:{nom:'Le village troglodyte',x:-1.35,y:.02,t:'auberge',h:.4,d:'Des maisons collées sous la falaise. Le toit, c’est la montagne. On n’a jamais eu de fuite.'},
  grotte:{nom:'La grotte des Anciens',x:.20,y:.02,t:'lieu',ev:'ermites',h:.6,d:'L’entrée est étroite, puis la nuit s’ouvre. Des aurochs courent sur les murs depuis toujours.'},
  marche:{nom:'Le marché aux noix',x:-1.15,y:-1.62,t:'boutique',d:'Noix, truffes, confits. Une dame vous vend une pierre taillée « d’époque ». Laquelle, elle ne dit pas.'},
  chateau:{nom:'Le château perché',x:1.55,y:.05,t:'mairie',h:.6,d:'Un nid d’aigle au-dessus de la rivière. Le châtelain tient les comptes de la vallée depuis douze siècles.'},
  abri:{nom:'L’abri du mammouth',x:2.05,y:-.48,t:'lieu',ev:'v_mammouth',h:.4,d:'Une statue de mammouth, grandeur nature. On jurerait qu’hier elle regardait de l’autre côté.'},
  chapelle:{nom:'La chapelle du bac',x:-2.05,y:-.45,t:'eglise',d:'Une chapelle ronde aux murs peints. Quelqu’un a ajouté un petit cheval dans un coin.'},
  noyers:{nom:'La noyeraie',x:1.45,y:-1.85,t:'parc',d:'Des rangs de noyers bien droits. Les écureuils patrouillent par deux, avec un air officiel.'}},
 car:{pont:[-.28,-1.45],n:[-.30,-.42],e:[1.05,-.42]},
 liens:[['gabarre','pont'],['pont','marche'],['pont','n'],['n','grotte'],['n','village',[[-.85,-.22]]],['village','chapelle'],['n','e'],['e','grotte'],['e','chateau'],['chateau','abri'],['e','abri',[[1.6,-.55]]],['gabarre','noyers']],
 rues:[{p:[[.35,-1.78],[.3,-3.2]]},{p:[[1.45,-1.85],[2.6,-2.0],[3.2,-2]]},{p:[[-1.15,-1.62],[-2.2,-1.8],[-3.1,-1.6]]}],ponts:[[[-.27,-1.18],[-.28,-.70],.11,3]],
 style:{l:[.12,.17],p:[.12,.16],et:[1,2],mur:[[8,3],[9,4]],toit:[1,1,2],coul:[[1.2,1.05,.80],[1.1,.96,.74]],pente:.85},
 zone:(x,y)=>y<-1.2&&x<.2?.7:y<-.1&&x<0?.35:.06,bois:(x,y)=>y>.55?.95:.4,
 mons:[{ids:['loup','loup'],v:['e','abri','e','chateau']},{ids:['korrigan','korrigan'],v:['n','village','n','pont']},{ids:['revenant','loup'],v:['chapelle','village','chapelle']}],
 batir(A){const{B,T,F,hs}=A,oc=[1.22,1.06,.80];A.grotte(.20,.28,0,1.15,oc,[1.6,.85,.3]);A.lampe(.2,.1,.6,1.1);
  // maisons sous la falaise
  for(let i=0;i<7;i++){const x=-1.82+i*.155;A.bloc(x,.26+.02*(i%2),.05*(i-3),.145,.12,.18+.10*hs(i,2),{cl:oc,m:i%3?8:9,f:i%3?[8,3,3,3]:[9,4,4,4],th:.03,t:1,porte:21})}
  // chevaux et aurochs peints sur la paroi
  A.pose(.78,.30,0,()=>{B.boite(0,.0,0,.62,.50,.06,12,oc,{haut:12});const p=(x,y,s,c)=>{const q=(a,b,w,h)=>B.quad([x+a*s,y+b*s,.034],[x+(a+w)*s,y+b*s,.034],[x+(a+w*.95)*s,y+(b+h)*s,.034],[x+(a+w*.05)*s,y+(b+h)*s,.034],T.uni,c,1);q(-.5,.3,1,.4);q(.42,.5,.3,.32);q(-.45,0,.10,.34);q(-.22,.02,.10,.3);q(.18,0,.10,.34);q(.36,.02,.10,.3);q(.60,.8,.05,.24);q(-.62,.55,.16,.07)};p(-.14,.22,.17,[.30,.06,.02]);p(.13,.10,.14,[.06,.03,.02]);p(.12,.32,.11,[.36,.14,.03])});A.occ(.78,.30,.66,.12);A.brasero(.55,.14);A.brasero(1.02,.14);
  A.pose(1.60,.44,0,()=>{},1);A.muraille([[1.30,.72],[1.92,.74]],{h:.12,cl:oc});A.bloc(1.60,.86,0,.30,.20,.40,{cl:oc,m:3,f:[8,8,3,8],th:.14,t:0});for(const[a,b,h]of[[1.36,.80,.44],[1.86,.84,.50]])A.tourR(a,b,.075,h,{cl:oc,pointe:2.6});
  // mammouth
  A.grand(2.10,-.20,-.5,.40,.24,()=>{const c=[.75,.52,.38];for(const[a,b]of[[-.08,.05],[-.08,-.05],[.08,.05],[.08,-.05]])B.cyl(a,-.02,b,.032,.036,.13,8,T.toile,c);B.rocher(0,.06,0,.17,.20,3,c,{n:12,m:6,p:.42,irr:.12,pl:.65});B.rocher(.15,.13,0,.085,.17,6,c,{n:10,m:5,p:.45,irr:.1});for(const s of[1,-1]){let a=[.20,.12,s*.03];for(let i=1;i<7;i++){const b=[.20+.12*Math.sin(i*.42),.12-.05*Math.sin(i*.55)+.012*i,s*(.03+.018*Math.sin(i*.6))];B.poutre(a,b,.012-.0014*i,T.toile,[1.7,1.6,1.35]);a=b}B.boite(.215,.20,s*.030,.008,.009,.006,T.uni,[1.6,.7,.1],{g:g1})}let a=[.23,.16,0];for(let i=1;i<6;i++){const b=[.23+.03*Math.sin(i*.7),.16-i*.028,0];B.poutre(a,b,.020-.002*i,T.toile,c);a=b}},1.35);
  A.pose(-2.22,-.28,0,()=>{B.cyl(0,-.05,0,.10,.10,.20,12,8,oc);B.cyl(0,.15,0,.125,0,.12,12,1)});A.occ(-2.22,-.28,.26,.26);for(let i=0;i<4;i++)A.bateau(.1+i*.22,-1.24-.05*i,-.2,1.1);A.pose(.36,-1.58,0,()=>{B.boite(0,.0,-.05,.06,.012,.26,T.bois)});for(const[a,b,g]of[[-1.28,-1.55,1],[-1.02,-1.56,2],[-1.20,-1.76,3]])A.etal(a,b,a,g);for(let i=0;i<5;i++)for(let j=0;j<5;j++)A.arbre(1.30+i*.17,-2.05-j*.15,64);A.epave(.5,-2.4,1.4,0)}},

/* ================================================================== PUY DES CENDRES */
puy:{vise:.45,sous:'Attention, sol chaud. Et ciel aussi.',de:'montagne',lim:3.2,niv:.06,mal:.52,brume:.04,herbe:.10,quai:0,largeur:.08,entree:'route',nArb:900,arb:[96,97,98,99,0],tArb:4.4,vert:null,cEau:[.8,.18,.03],teinteB:[1.2,.95,.9],
 alt(x,y){const r=Math.hypot(x-.15,(y-.85)*1.04),c=1.42*Math.exp(-Math.pow(r/.98,1.6)),k=r<.34?-.62*li(.34,.12,r):0;return .16+Math.max(0,c+k)+.52*gs(x,y,-2.0,1.5,.42)-.26*gs(x,y,-2.0,1.5,.16)+.46*gs(x,y,2.05,.9,.40)-.2*gs(x,y,2.05,.9,.15)+.36*gs(x,y,-1.7,-.6,.36)+li(.2,.9,c)*.05*Math.sin(Math.atan2(y-.85,x-.15)*14)+.03*Math.sin(x*3)*Math.sin(y*3)},
 pts:{route:{nom:'La route des cendres',x:.45,y:-2.30,t:'sortie',d:'Un panneau « chaussée déformée ». Dessous, quelqu’un a ajouté : « et de mauvaise humeur ».'},
  village:{nom:'Le village de lave',x:-.35,y:-1.55,t:'boutique',d:'Des maisons noires, taillées dans l’ancien volcan. Le marchand vend de l’eau fraîche au prix de l’or.'},
  eglise:{nom:'L’église de basalte',x:.65,y:-1.35,t:'eglise',d:'Noire dehors, dorée dedans. Les cierges s’y allument tout seuls, c’est pratique.'},
  thermes:{nom:'Les thermes',x:-1.35,y:-1.15,t:'parc',d:'Des bassins fumants où l’on oublie la guerre. Un curiste y est depuis mars. Il a la peau très douce.'},
  buron:{nom:'Le buron abandonné',x:1.65,y:-.45,t:'lieu',d:'Une cabane de berger. Sur la table, un saint-nectaire a pris le pouvoir.'},
  temple:{nom:'Le temple de Mercure',x:-.92,y:.42,t:'lieu',ev:'v_mercure',h:.34,d:'Les ruines d’un temple romain à flanc de volcan. Le dieu des voyageurs a laissé une adresse illisible.'},
  nid:{nom:'Le bord du cratère',x:.18,y:.32,t:'lieu',ev:'nid',h:.5,d:'La chaleur monte en vagues. Au fond, une lueur rouge respire. Autour, des os très bien nettoyés.'}},
 car:{bas:[.15,-.95],lac1:[.72,-.35],lac2:[-.25,-.12],est:[1.45,.35]},
 liens:[['route','village'],['route','eglise'],['village','eglise'],['village','thermes'],['village','bas'],['eglise','bas'],['bas','lac1'],['lac1','lac2'],['lac2','nid'],['lac2','temple'],['temple','thermes',[[-1.25,-.3]]],['lac1','est'],['est','buron'],['buron','eglise',[[1.3,-1.0]]]],
 rues:[{p:[[.45,-2.3],[.5,-3.4]]},{p:[[1.65,-.45],[3.2,-.7]],noir:1}],
 style:{l:[.12,.17],p:[.12,.16],et:[1,2],mur:[[13,5]],toit:[0,1],coul:[[.75,.72,.74]],pente:.55,lum:.6,ruine:.18},
 zone:(x,y)=>y<-.95&&Math.hypot(x,y+1.5)<1.1?.8:.0,bois:(x,y)=>y<0?.45:.10,
 mons:[{ids:['gargouille','gargouille'],v:['lac1','est','lac1','lac2']},{ids:['loup','loup'],v:['bas','village','bas']},{ids:['revenant','revenant'],v:['thermes','temple','thermes']}],
 batir(A){const{B,T,F,hs}=A,no=[.62,.58,.60],la=[1.05,.15,.02];
  // lac de lave et coulees
  A.pose(.15,.85,0,()=>{B.cyl(0,.02,0,.27,.24,.012,20,T.uni,la,{haut:T.uni});for(let i=B.C.length-4*20*9;i<B.C.length;i+=4)B.C[i+3]=1;for(let i=0;i<9;i++){const a=i*.7;B.rocher(Math.cos(a)*.15,.0,Math.sin(a)*.15,.04,.05,i,[.3,.25,.25],{n:6,m:3})}});A.lampe(.15,.85,.85,2.2);
  const coul=(p0,l)=>{
   // trace lisse et irregulier, large par endroits, avec des bords de croute sombre
   const p=[];for(let i=1;i<p0.length;i++){const z=k=>p0[Math.max(0,Math.min(p0.length-1,k))],[a,b,c,d]=[z(i-2),z(i-1),z(i),z(i+1)];for(let j=0;j<10;j++){const u=j/10,f=m=>.5*(2*b[m]+(c[m]-a[m])*u+(2*a[m]-5*b[m]+4*c[m]-d[m])*u*u+(3*b[m]-a[m]-3*c[m]+d[m])*u*u*u);p.push([f(0),f(1)])}}
   const N=p.length,nr=p.map((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(N-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/L,(b[0]-a[0])/L]}),lg=p.map((q,i)=>l*(.55+.5*Math.sin(i*.55)*Math.sin(i*.23+1)+.35*hs(i,4))*(1-.75*Math.max(0,i/N-.6)/.4)),dv=p.map((q,i)=>.035*Math.sin(i*.9)+.025*Math.sin(i*2.1));
   const P=(i,s,e,y)=>{const x=p[i][0]+nr[i][0]*(dv[i]+s*lg[i]*e),z=p[i][1]+nr[i][1]*(dv[i]+s*lg[i]*e);return[x,A.h(x,z)+y,-z]};
   for(let i=0;i<N-1;i++){const f=1-.7*i/N,c=[(.62+.30*hs(i,3))*f,(.075+.05*hs(i,7))*f,.012];
    B.quad(P(i,1,1.1,.006),P(i,-1,1.1,.006),P(i+1,-1,1.1,.006),P(i+1,1,1.1,.006),T.uni,[.030,.018,.018],0);
    B.quad(P(i,1,.55,.014),P(i,-1,.55,.014),P(i+1,-1,.55,.014),P(i+1,1,.55,.014),T.uni,c,1);if(i%9==4)A.lampe(p[i][0],p[i][1],.34,.8*f)}};coul([[.42,.72],[.72,.42],[1.02,.12],[1.18,-.35],[2.2,-1.1],[3.2,-1.6]],.055);coul([[-.12,1.05],[-.6,1.4],[-1.1,1.6],[-1.4,2.4]],.05);coul([[.35,1.1],[.7,1.6],[.9,2.4]],.045);
  A.eglise(.78,-1.62,.0,{s:.82,L:.40,H:.18,mur:5,cl:no,tours:[[-.22,.09,.09,.30,.22],[-.22,-.09,.09,.30,.22]]});A.pose(-.92,.62,.3,()=>{B.boite(0,-.06,0,.34,.08,.20,3,cl);for(let i=0;i<5;i++)for(const s of[1,-1])B.cyl(-.13+i*.065,.02,s*.07,.012,.010,.05+.13*hs(i,s+2),8,29,cl);B.boite(-.10,.17,.07,.12,.02,.03,29,cl)});A.occ(-.92,.62,.4,.26);
  A.pose(-1.38,-.92,0,()=>{for(let i=0;i<3;i++){B.boite(-.16+i*.16,-.03,0,.13,.05,.13,29,cl);B.boite(-.16+i*.16,.018,0,.105,.004,.105,T.uni,[.14,.34,.36],{haut:T.uni,g:g1})}B.boite(0,-.03,-.14,.46,.17,.09,16,no,{faces:[16,16,16,16],g:g1,haut:14})});A.occ(-1.38,-.95,.5,.34);A.vapeurs(-1.45,-.92,.06,[.6,.58,.56],1.6);A.vapeurs(-1.25,-.92,.06,[.6,.58,.56],1.6);
  A.bloc(1.72,-.25,.2,.20,.14,.09,{cl:no,m:5,th:.10,t:0,porte:21});for(let i=0;i<5;i++)A.vapeurs(.05+i*.06,.80+.05*(i%2),.35,[.20,.17,.17],7);for(let i=0;i<46;i++){const a=hs(i,1)*6.28,r=.5+2.6*hs(i,2),x=Math.cos(a)*r,y=Math.sin(a)*r;if(A.libre(x,y,.1,.1,0,.03))A.roc(x,y,.04+.08*hs(i,3),.08+.14*hs(i,4),i,[.42,.38,.40],{p:.7})}for(let i=0;i<14;i++)A.pose(.0+hs(i,5)*.4,.36+.1*hs(i,6),i,()=>{B.poutre([-.05,.0,0],[.05,.02,.02],.006,T.toile,[1.3,1.15,.95]);if(i%4==0)for(let j=0;j<4;j++)B.poutre([j*.02,0,0],[j*.02,.07,.03],.003,T.toile,[1.3,1.15,.95])});A.epave(.6,-2.6,1.4,3)},
 vie(V,t,fe){const s=t*.001,h=V.haut(.15,.85);for(let i=0;i<26;i++){const f=(s*.28+i/26)%1,w=i*2.4,r=.35*f;fe.met(.15+Math.cos(w)*r,h+.05+1.25*f-1.15*f*f,-.85+Math.sin(w)*r,.045*(1-f)+.012,1.2,.5,.12,(1-f)*.95,i&3,i)}for(let i=0;i<5;i++)fe.met(.15+.1*Math.cos(i*1.3),h+.10,-.85+.1*Math.sin(i*1.3),.42+.06*Math.sin(s*3+i),1,.35,.08,.40,(t/140+i|0)&3,0)}}
}})());
