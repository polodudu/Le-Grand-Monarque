// Cartes des villes en 3D. Une seule ville est construite a la fois, puis detruite quand on la quitte.
// Les plans sont dans villes_data.js. Expose : Ville.entre, sort, aller, maj, montre, k, pret
const Ville=(()=>{
let E=4,N=512;const HM=2.4,PI=Math.PI;
let K,V=null,pret=false,charge=null,attente=null,surTap=null;
// tuiles ajoutees dans ville_atlas.jpg (8 rangees)
const F={calc:16,enduit:17,enduitf:18,alsace:19,boutique:20,porte:21,gothique:22,rosace:23,portail:24,canal:25,platel:26,ardoisel:27,halles:28,taille:29,archere:30,vantail:31};
const hyp=Math.hypot,lis=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const segD=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return hyp(x-a[0]-dx*t,y-a[1]-dy*t)};
const ligD=(x,y,p)=>{let d=9;for(let i=1;i<p.length;i++)d=Math.min(d,segD(x,y,p[i-1],p[i]));return d};
const long=p=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return L};
const surL=(p,L,d)=>{const t=L[L.length-1];d=Math.max(0,Math.min(t-1e-4,d));let i=0;while(i<p.length-2&&L[i+1]<=d)i++;const f=(d-L[i])/((L[i+1]-L[i])||1),a=p[i],b=p[i+1]||a;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])]};
// lisse une ligne brisee (Chaikin), les bouts ne bougent pas
const doux=(p,n=2)=>{for(;n--&&p.length>2;){const q=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];if(i)q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]);if(i<p.length-2)q.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p[p.length-1]);p=q}return p};

/* ---------- shaders : ceux de la carte, avec le brouillard et les lueurs d'une ville ---------- */
let COM,FBAT,FARB,VARB,FSOL,VMO;
function shaders(){if(COM)return;
 const c=K.COMMUN,i0=c.indexOf('float mal(vec2 p)'),i1=c.indexOf('vec3 etal('),i2=c.indexOf('vec3 voile(');
 COM='\n#define TAILLE 1024.\n#define BIAIS .0035\n'+c.slice(0,i0).replace(/\/\/[^\n]*$/,'')+`
uniform sampler2D uM1,uM2;uniform float uEt;uniform float uMal,uBas_,uLim;uniform vec4 uVert;uniform vec3 uTeB;
float mal(vec2 p){return clamp(uMal+(texture2D(uBruit,p*.21+.31).r-.5)*.35,0.,1.);}
vec4 brouillard(vec3 w,vec3 V,float m){float s=0.,l=0.;for(int i=0;i<3;i++){float k=float(i),h=uBas_+.03+.075*k;float dh=h-w.y;if(dh<=0.)continue;vec2 p=w.xz+V.xz/max(V.y,.22)*dh;
  float n=texture2D(uBruit,p*(.26-.03*k)+vec2(uT*.0062,uT*(.0024-.0031*k))+k*.37).r*.62+texture2D(uBruit,p*.9+vec2(-uT*.0092,uT*.0055)+k*.19).g*.38;float a=smoothstep(.46-.10*m,.80,n)*(.46+.2*m)*smoothstep(0.,.05,dh);l=mix(l,n,a);s=1.-(1.-s)*(1.-a);}
 vec3 c=mix(vec3(.085,.076,.088),vec3(.045,.040,.045),m)*(.62+.75*l)*uTeB;c+=vec3(.05,.24,.05)*uVert.w*exp(-distance(w.xz,uVert.xz)*1.3);return vec4(c,s*.80);}
`+c.slice(i1,i2)+`
vec3 voile(vec3 c,vec3 w){float d=distance(w,uCam);vec4 b=brouillard(w,normalize(uCam-w),mal(w.xz));c=mix(c,b.rgb,b.a);float f=smoothstep(uBr.x*1.1,uBr.y*.9,d)*.75;float n=texture2D(uBruit,w.xz*.16+uT*.003).r-.5;float e=smoothstep(uLim*.86,uLim*1.10,length(w.xz)+n*.7);return mix(c,BRUME,1.-(1.-f)*(1.-e));}
vec3 lueurs(vec3 w){vec2 u=w.xz/uEt+.5;float h=texture2D(uM2,u).a*2.4,b=texture2D(uM1,u).b;vec3 c=vec3(1.,.46,.15)*b*b*1.5*exp(-max(0.,w.y-h)*5.5)*(.93+.07*sin(uT*5.+w.x*9.+w.z*7.));float d=distance(w,uVert.xyz);c+=vec3(.45,.70,.55)*uFlash*uVert.w*exp(-d*.55);c+=vec3(.14,.62,.12)*uVert.w*(.6*exp(-d*d*2.2)+.12*exp(-d*1.1))*(.9+.1*sin(uT*1.3));return c;}
`;
 FBAT=K.FS_BAT.replace('float ec=smoothstep(.10,.55,t.r-t.b)*vC.a;float uni=step(.75,vU.x)*step(vU.y,.25)*vC.a;','float ch=smoothstep(.30,.55,t.r-t.b);float ec=ch*vC.a;float un0=step(.75,vU.x)*step(.5,vU.y)*step(vU.y,.625),uni=un0*vC.a;t=mix(t,vec3(.030,.036,.048),ch*(1.-vC.a));');
 FBAT=FBAT.replace('void main(){','uniform vec4 uCib;void main(){if(uCib.w>.5){vec3 D=uCib.xyz-uCam;float t=dot(vW-uCam,D)/dot(D,D);if(t<.93){float e=length(vW-uCam-D*t),R=.10+.16*t;if(e<R&&fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5)>smoothstep(R*.55,R,e)*.9+.10)discard;}}');
 FBAT=FBAT.replace('c*=mix(.86,.62,mal(vW.xz));','c*=mix(1.02,.70,mal(vW.xz));');
 VARB=K.VS_ARB.replace('float s=','float s=uTa*').replace('uniform float uRang;','uniform float uRang,uTa;');FARB=K.FS_ARB.replace('mix(.76,.22,m)','mix(.95,.40,m)');
 VMO=K.VS_MO.replace('#ifdef MARCHE',`#ifdef HOMME
 float z0=p.z+12.2,j=smoothstep(11.5,.5,z0)*(1.-smoothstep(2.6,3.6,abs(p.x))),q=uPa+(co>0.?0.:3.1416);p.y-=j*sin(q)*2.1;p.z+=j*max(0.,cos(q))*1.1;p.x+=(z0/23.)*sin(uPa)*.30;p.z=p.z+12.2+(1.-j)*.22*sin(uPa*2.);p.y-=smoothstep(10.,23.,z0)*.55;
#endif
#ifdef MARCHE`);
 FSOL=`uniform sampler2D uPav;varying vec3 vW,vN;
void main(){vec2 uv=vW.xz/uEt+.5;vec4 a=texture2D(uM1,uv),b=texture2D(uM2,uv);float g=texture2D(uBruit,vW.xz*.9).r-.5,g2=texture2D(uBruit,vW.xz*3.7).g-.5,g3=texture2D(uBruit,vW.xz*13.).g-.5;
 float se=(a.r-.5)*.5,sr=(a.g-.5)*.5+g2*.014,sp=(b.r-.5)*.5;float eau=smoothstep(.004,-.004,se),rue=smoothstep(.006,-.010,sr),pl=smoothstep(.004,-.006,sp);
 vec3 n=normalize(vN),V=uCam-vW;float d=length(V);V/=d;
 vec3 te=mix(vec3(.080,.066,.052),vec3(.150,.126,.096),.5+g+g2*.7),he=mix(vec3(.040,.058,.026),vec3(.095,.108,.048),.5+g+g3*.8);vec3 c=mix(te,he,clamp(uHe+b.g*1.4+g*1.6+g2*.6,0.,1.)*(1.-b.b));c=mix(c,uSab*(1.+g*.5+g3*.25),b.b);
 float pente=1.-smoothstep(.62,.86,n.y);c=mix(c,vec3(.150,.136,.118)*(1.+g2*1.1+g3*.9),pente*(1.-rue));
 vec3 pa=texture2D(uPav,vW.xz*4.2).rgb,pb=texture2D(uPav,vW.zx*3.6).rgb;c=mix(c,mix(pa*vec3(.92,.85,.76),c*.62,b.b*.85)*(.95+g*.6),rue*.95);c=mix(c,pb*vec3(.80,.74,.66)*(.95+g*.5),pl);
 c*=1.+g3*.35;c*=mix(.30,1.,a.a);
 float ber=smoothstep(.055,.01,abs(se-.012))*(1.-eau);c=mix(c,pb*vec3(.42,.38,.33),ber*uQuai);
 float s=max(dot(n,uSol),0.)*ombre(vW+vec3(0.,.004,0.))*mix(1.,.45,nuage(vW.xz));vec3 l=vec3(1.,.76,.52)*2.5*s+vec3(.56,.60,.70)*.62;c*=l;
 // paves mouilles : reflet du couchant
 {vec3 q=normalize(vec3(g3*.25,1.,g2*.25));float k=pow(max(dot(reflect(-V,q),normalize(vec3(uSol.x,uSol.y*.7,uSol.z))),0.),22.);c+=vec3(1.,.66,.42)*k*.20*s*(rue+pl)*(.4+pa.r);}
 if(eau>.01){vec2 p=vW.xz*1.6;vec2 q1=p*.8+vec2(uT*.010,uT*.006),q2=p*2.7-vec2(uT*.016,uT*.005);float e=.01;
  #define VA(o) (texture2D(uBruit,q1+o*.8).b*1.2+texture2D(uBruit,q2+o*2.7).b*.6)
  float h0=VA(vec2(0.)),hx=VA(vec2(e,0.)),hz=VA(vec2(0.,e));vec3 m=normalize(vec3((h0-hx)*3.2,1.,(h0-hz)*3.2));float fr=.04+.96*pow(1.-max(dot(m,V),0.),5.);vec3 r=reflect(-V,m);float so=max(dot(r,normalize(vec3(uSol.x,uSol.y*.62,uSol.z))),0.);
  vec3 ci=mix(vec3(.24,.19,.18),vec3(.10,.13,.19),clamp(r.y,0.,1.))+vec3(.8,.45,.24)*pow(so,5.)*.5;vec3 w=uCoE*(.7+.6*h0)+ci*fr*1.4+vec3(1.,.72,.5)*pow(so,80.)*.8;float ec=smoothstep(-.014,0.,se)*smoothstep(.45,.70,texture2D(uBruit,p*4.4+uT*.02).g);w+=vec3(.15,.16,.16)*ec;c=mix(c,w,eau);c+=vec3(.9,.42,.14)*a.b*a.b*eau*.45*(.5+h0);}
 float mm=mal(vW.xz);{float li=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(li)*vec3(.95,.87,.88),.18+.45*mm);c*=mix(.94,.55,mm);float r1=abs(texture2D(uBruit,vW.xz*.34+.13).r-.5);float cr=smoothstep(.0075,.0,r1)*smoothstep(.34,.62,mm+g*.5)*(1.-eau)*(1.-.55*max(rue,pl));c*=1.-smoothstep(.03,.0,r1)*.5*smoothstep(.3,.6,mm+g*.5)*(1.-eau);c+=vec3(1.1,.16,.025)*cr*(.65+.35*sin(uT*.9+vW.x*3.));}
 c+=lueurs(vW)*(.05+c*4.5)*(1.-.5*eau);
 gl_FragColor=vec4(etal(voile(c,vW)),1.);}`}
const M=(vs,fs,o={},u={})=>new THREE.ShaderMaterial({uniforms:Object.assign({},K.G,V.u,u),vertexShader:vs,fragmentShader:COM+K.OMBRE+fs,...o});

/* ---------- le plan : hauteurs, distances a l'eau et aux rues, places occupees ---------- */
function plan(P){const alt=(x,y)=>{let h=P.alt(x,y);for(const e of P.eau||[]){const d=ligD(x,y,e.p)-e.l/2;h=Math.min(h,(P.niv||0)-.05+.55*Math.max(0,d)*(e.r||1)+.055*lis(-.01,.085,d))}if(P.mer){const d=P.mer(x,y);if(d<0)h=Math.min(h,(P.niv||0)-.05)}return Math.max(0,h)};
 const n=E>4.5?385:257,Hh=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)Hh[j*n+i]=alt(i/(n-1)*2*E-E,E-j/(n-1)*2*E);
 const haut=(x,y)=>{const u=Math.max(0,Math.min(n-1.001,(x+E)/(2*E)*(n-1))),v=Math.max(0,Math.min(n-1.001,(E-y)/(2*E)*(n-1))),i=u|0,j=v|0,a=u-i,b=v-j,k=j*n+i;return(Hh[k]*(1-a)+Hh[k+1]*a)*(1-b)+(Hh[k+n]*(1-a)+Hh[k+n+1]*a)*b};
 const de=(x,y)=>{let d=9;for(const e of P.eau||[])d=Math.min(d,ligD(x,y,e.p)-e.l/2);if(P.mer)d=Math.min(d,P.mer(x,y));return d};
 const el=(o,x,y)=>{const c=Math.cos(o.a||0),s=Math.sin(o.a||0),X=(x-o.x)*c+(y-o.y)*s,Y=-(x-o.x)*s+(y-o.y)*c;if(o.rond)return(hyp(X/o.l,Y/o.p)-1)*Math.min(o.l,o.p);const a=Math.abs(X)-o.l,b=Math.abs(Y)-o.p;return hyp(Math.max(a,0),Math.max(b,0))+Math.min(0,Math.max(a,b))};
 const dp=(x,y)=>{let d=9;for(const o of P.places||[])d=Math.min(d,el(o,x,y));return d},dv=(x,y)=>{let d=9;for(const o of P.parcs||[])d=Math.min(d,el(o,x,y));return d};
 return{haut,Hh,n,de,dp,dv,el}}
function terrain(pl){const n=pl.n,P=new Float32Array(n*n*3),Q=new Float32Array(n*n*3),I=new Uint32Array((n-1)*(n-1)*6),p=2*E/(n-1);let k=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*n+i,h=pl.Hh[q];P[q*3]=i*p-E;P[q*3+1]=h;P[q*3+2]=j*p-E;const a=pl.Hh[j*n+Math.max(0,i-1)]-pl.Hh[j*n+Math.min(n-1,i+1)],b=pl.Hh[Math.max(0,j-1)*n+i]-pl.Hh[Math.min(n-1,j+1)*n+i],l=hyp(a,2*p,b);Q[q*3]=a/l;Q[q*3+1]=2*p/l;Q[q*3+2]=b/l;if(i<n-1&&j<n-1){I[k++]=q;I[k++]=q+n;I[k++]=q+1;I[k++]=q+1;I[k++]=q+n;I[k++]=q+n+1}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));g.setIndex(new THREE.BufferAttribute(I,1));return g}

/* ---------- boite a outils des batisseurs ---------- */
function atelier(P,pl){const B=K.Bati(8);B.nu=true;const T=K.T,h=pl.haut,NO=Math.round(E*100),O=new Uint8Array(NO*NO),lampes=[],feux=[],fumees=[],arbres=[],hs=K.hash;
 const cel=(x,y,f)=>{const i=(x+E)*50|0,j=(y+E)*50|0;if(i>=0&&j>=0&&i<NO&&j<NO)return f(j*NO+i)};
 const rect=(x,y,r,l,p,f)=>{const c=Math.cos(r),s=Math.sin(r),n=Math.ceil(l/.018),m=Math.ceil(p/.018);for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const a=(i/n-.5)*l,b=(j/m-.5)*p;if(f(x+a*c-b*s,y+a*s+b*c)===false)return false}return true};
 const rues=P.rues_;let pre=null;
 // rues rangees par cases : on ne mesure que les plus proches
 const CA=.25,NC=Math.ceil(2*E/CA),cas=Array.from({length:NC*NC},()=>[]);for(const r of rues)for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],m=.27+r.l/2,q=v=>Math.max(0,Math.min(NC-1,(v+E)/CA|0)),s=[a,b,r.l/2];for(let y=q(Math.min(a[1],b[1])-m);y<=q(Math.max(a[1],b[1])+m);y++)for(let x=q(Math.min(a[0],b[0])-m);x<=q(Math.max(a[0],b[0])+m);x++)cas[y*NC+x].push(s)}
 const dRue=(x,y)=>{let d=9;const i=(x+E)/CA|0,j=(y+E)/CA|0;if(i<0||j<0||i>=NC||j>=NC)return d;for(const s of cas[j*NC+i])d=Math.min(d,segD(x,y,s[0],s[1])-s[2]);return d};
 const A={B,T,F,P,h,hs,lampes,feux,fumees,arbres,pl,dRue,
  occ:(x,y,l,p,r=0)=>rect(x,y,r,l,p,(a,b)=>{cel(a,b,q=>{O[q]=1})}),
  libre:(x,y,l,p,r=0,bord=0)=>rect(x,y,r,l,p,(a,b)=>!(cel(a,b,q=>O[q])||hyp(a,b)>P.lim*1.06||pl.de(a,b)<.035||dRue(a,b)<bord||pl.dp(a,b)<.01||pl.dv(a,b)<.01)),
  // pose un modele : x,y sur le plan, angle dans le sens trigonometrique, la facade regarde vers angle - 90 degres
  pose(x,y,r,f,s=1,dh=0){B.dans(x,h(x,y)+dh,-y,r,s,f)},
  bas(x,y,l,p,r){let m=9;rect(x,y,r,l,p,(a,b)=>{m=Math.min(m,h(a,b))});return m},
  plein:(x,y)=>cel(x,y,q=>O[q])||0,ponts:[],
  lampe(x,y,r=.42,f=.9){lampes.push([x,y,r,f])},
  reverbere(x,y,H=.13){A.pose(x,y,0,()=>{B.poutre([0,0,0],[0,H,0],.0028,T.fer,[.5,.5,.55]);B.boite(0,H,0,.014,.020,.014,T.uni,[1.6,.78,.26],{g:[1,1,1,1]});B.cyl(0,H+.020,0,.013,0,.012,4,T.fer,[.5,.5,.55])});A.lampe(x,y)},
  arbre(x,y,t=null){const q=t==null?(P.arb||[48,50,64,66,80])[hs(x*991|0,y*887|0)*(P.arb||[1,1,1,1,1]).length|0]:t;arbres.push(x,h(x,y),-y,q+(hs(x*71|0,y*73|0)*3|0))},
  statue(x,y,r=0,H=.10,c=[.55,.72,.62]){A.pose(x,y,r,()=>{B.boite(0,-.03,0,.05,.065,.05,T.pierre,[.95,.92,.88],{u:.3,v:.4});B.cyl(0,.035,0,.014,.008,H*.62,6,T.fer,c);B.cyl(0,.035+H*.58,0,.009,.010,H*.2,6,T.fer,c);B.cyl(0,.035+H*.80,0,.006,.005,H*.18,6,T.fer,c);B.poutre([0,.035+H*.7,0],[.024,.035+H*.95,0],.003,T.fer,c)});A.occ(x,y,.08,.08)},
  fontaine(x,y,r=.09){A.pose(x,y,0,()=>{B.cyl(0,-.03,0,r,r,.055,12,F.taille,[1,.97,.92]);B.cyl(0,.022,0,r*.88,r*.88,.001,12,T.uni,[.05,.09,.11],{haut:T.pave});B.cyl(0,.02,0,r*.15,r*.10,.075,8,F.taille);B.cyl(0,.09,0,r*.18,r*.45,.018,10,F.taille,[.8,.8,.8],{haut:T.pave})});A.occ(x,y,r*2.2,r*2.2)},
  etal(x,y,r,g=1){const c=[[.86,.26,.20],[.30,.45,.62],[.80,.66,.34],[.36,.55,.34]][g%4];A.pose(x,y,r,()=>{for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])B.poutre([a*.038,0,b*.024],[a*.038,b<0?.072:.058,b*.024],.002,T.bois);B.boite(0,.018,.004,.074,.010,.040,T.bois);B.quad([-.045,.055,.036],[.045,.055,.036],[.045,.076,-.030],[-.045,.076,-.030],T.toile,c);for(let i=0;i<4;i++)B.boite(-.027+i*.018,.028,.006,.011,.008,.016,T.toile,[[.7,.3,.15],[.6,.55,.2],[.3,.5,.2],[.8,.7,.5]][(i+g)%4])});A.occ(x,y,.1,.08,r)},
  bateau(x,y,r,s=1){B.dans(x,(P.niv||0)-.046,-y,r,s,()=>{for(const q of[1,-1]){const z=q*.020;B.quad([-.06,-.01,z*.6],[.045,-.01,z*.6],[.055,.020,z],[-.065,.020,z],T.bois,[.7,.62,.55]);B.quad([.045,-.01,z*.6],[.085,.006,0],[.090,.026,0],[.055,.020,z],T.bois,[.7,.62,.55])}B.quad([-.06,.006,.016],[.05,.006,.016],[.05,.006,-.016],[-.06,.006,-.016],T.bois,[.5,.44,.4]);B.quad([-.065,.020,-.02],[-.065,.020,.02],[-.06,-.01,.012],[-.06,-.01,-.012],T.bois,[.6,.5,.45])})},
  epave(x,y,r,g=0){const c=[[.62,.34,.26],[.40,.44,.5],[.6,.55,.42],[.35,.42,.36]][g%4];A.pose(x,y,r,()=>{B.boite(0,.006,0,.062,.017,.028,T.fer,c);B.boite(-.004,.023,0,.034,.013,.025,T.fer,c.map(v=>v*.6));for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])B.boite(a*.02,0,b*.013,.012,.010,.004,T.brule,[.6,.6,.6])});A.occ(x,y,.07,.04,r)},
  barricade(x,y,r,l=.2,g=0){A.pose(x,y,r,()=>{for(let i=0;i<l/.022;i++){const a=(i+.5)*.022-l/2;B.poutre([a,-.01,.016],[a+.018*(hs(g+i,1)-.5),.05+.03*hs(g+i,2),-.014],.0045,T.bois,[.7,.62,.56])}for(let i=0;i<3;i++)B.boite((hs(g,i)-.5)*l,0,.012*(i-1),.035,.03,.028,T.bois,[.8,.7,.6])});A.occ(x,y,l,.06,r)},
  brasero(x,y){A.pose(x,y,0,()=>{B.cyl(0,.028,0,.010,.017,.020,7,T.fer,[.5,.45,.45]);for(let i=0;i<3;i++){const a=i*2.09;B.poutre([Math.cos(a)*.016,0,Math.sin(a)*.016],[0,.036,0],.0018,T.fer)}});feux.push([x,y,.075,.062]);A.lampe(x,y,.55,1.15)},
  // muraille qui suit le relief
  muraille(p,o={}){const H=o.h||.20,ep=o.ep||.035,t=o.mur||F.archere,cl=o.cl||[.95,.92,.88],pas=.13;const L=long(p),n=Math.max(1,Math.round(L[L.length-1]/pas));let av=surL(p,L,0);for(let i=0;i<n;i++){const b=surL(p,L,(i+1)/n*L[L.length-1]),mx=(av[0]+b[0])/2,my=(av[1]+b[1])/2,l=hyp(b[0]-av[0],b[1]-av[1])+.008,r=Math.atan2(b[1]-av[1],b[0]-av[0]);if(!(o.trous||[]).some(q=>hyp(q[0]-mx,q[1]-my)<(q[2]||.10))){const y=Math.min(h(av[0],av[1]),h(b[0],b[1]),h(mx,my)),Y=Math.max(h(av[0],av[1]),h(b[0],b[1]));B.dans(mx,y-.05,-my,r,1,()=>{const T_=H+.05+(Y-y)*.6;B.boite(0,0,0,l,T_,ep,i%3?T.pierre:t,cl,{haut:T.pave,u:.9});const m=Math.round(l/.026);for(let q=0;q<m;q+=2)for(const s of[1,-1])B.boite((q+.5-m/2)*l/m,T_,s*ep*.36,l/m,.016,ep*.26,T.pierre,cl)});A.occ(mx,my,l,ep+.03,r)}av=b}},
  tourR(x,y,r,H,o={}){const b=A.bas(x,y,r*2,r*2,0);B.dans(x,b-.05,-y,o.a||0,1,()=>B.tour(0,0,r,H+.05,{toit:o.toit,cl:o.cl||[.98,.94,.9],mur:o.mur,ct:o.ct,pointe:o.pointe,n:o.n||12,lum:o.lum,y:0}));A.occ(x,y,r*2.4,r*2.4)},
  pont(a,b,l,o={}){const L=hyp(b[0]-a[0],b[1]-a[1]),r=Math.atan2(b[1]-a[1],b[0]-a[0]),n=o.arches||Math.max(2,Math.round(L/.24)),ha=h(...a),hb=h(...b),hm=Math.max(ha,hb,(P.niv||0)+.05)+(o.b||.02),cl=o.cl||[.95,.92,.86],t=o.mur||T.pierre;A.ponts.push({a,b,l,ha,hb,hm,L});const y0=(P.niv||0)-.07;B.dans((a[0]+b[0])/2,0,-(a[1]+b[1])/2,r,1,()=>{const m=n*6;let av=null;for(let i=0;i<=m;i++){const u=i/m,x=(u-.5)*L,k=(u*n)%1,yy=ha+(hb-ha)*u+(hm-(ha+(hb-ha)*u))*Math.sin(PI*u),ar=(i==m?0:Math.sin(PI*k))*(yy-y0-.028),bas=y0+Math.max(0,ar);if(av){for(const s of[1,-1]){const z=s*l/2,q=[[av[0],av[2],z],[x,bas,z],[x,yy+.018,z],[av[0],av[1]+.018,z]];s>0?B.quad(...q,t,cl,0,.5,.6):B.quad(q[1],q[0],q[3],q[2],t,cl,0,.5,.6)}B.quad([av[0],av[1],l/2],[x,yy,l/2],[x,yy,-l/2],[av[0],av[1],-l/2],T.pave,[1,.96,.9]);B.quad([x,bas,l/2],[av[0],av[2],l/2],[av[0],av[2],-l/2],[x,bas,-l/2],t,cl.map(v=>v*.5))}av=[x,yy,bas]}});return hm},
  ruban(p,l,H,t,cl){for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];B.dans((a[0]+b[0])/2,h((a[0]+b[0])/2,(a[1]+b[1])/2),-(a[1]+b[1])/2,Math.atan2(b[1]-a[1],b[0]-a[0]),1,()=>B.boite(0,-.03,0,hyp(b[0]-a[0],b[1]-a[1]),H+.03,l,t,cl))}},
  // immeuble de rue : rez-de-chaussee, etages, toit
  maison(x,y,r,l,p,g,st={}){const s={...P.style,...st},a=hs(g,1),b=hs(g,2),c=hs(g,3),d=hs(g,4),et=st.n||s.et[0]+Math.floor(a*(s.et[1]-s.et[0]+1)),eh=s.eh||.066,h0=A.bas(x,y,l,p,r),hm=h(x,y),so=hm-h0+.03,mu=s.mur[b*s.mur.length|0],[fa,co]=mu,k=(s.coul||[[1,.97,.92]])[c*(s.coul||[0]).length|0],q=.84+.22*d,cl=k.map(v=>v*q),lu=(i)=>hs(g,20+i)<(s.lum==null?.52:s.lum)?1:0;const to=s.toit[hs(g,5)*s.toit.length|0],pi=hs(g,6)<(s.pignon||0),Hr=(pi?l:p)*(s.pente||.55)*(.85+.3*hs(g,7)),bo=st.bout!=null?st.bout:hs(g,8)<(s.bout||.2);
   B.dans(x,h0-.03,-y,r,1,()=>{let yy=0;if(st.ruine||s.ruine&&hs(g,9)<s.ruine){const e=.012,m=(i,X,Z,lx,lz)=>{const n=4;for(let j=0;j<n;j++){const hh=(so+eh*et)*(.25+.85*hs(g*5+i,j));B.boite(X+(lx?(j+.5)/n*lx-lx/2:0),0,Z+(lz?(j+.5)/n*lz-lz/2:0),lx?lx/n:e,hh,lz?lz/n:e,j%2?co:T.brule,cl.map(v=>v*.75),{g:[0,0,0,0]})}};m(1,0,p/2,l,0);m(2,0,-p/2,l,0);m(3,-l/2,0,0,p);m(4,l/2,0,0,p);for(let j=0;j<3;j++)B.poutre([-l*.4+j*l*.3,so,-p*.45],[-l*.25+j*l*.3,so+eh*(.8+hs(g,j+30)),p*.35],.004,T.brule,[.7,.6,.6]);return}
    B.boite(0,yy,0,l,so+eh*.98,p,co,cl,{faces:[bo?F.boutique:s.rdc!=null?s.rdc:F.porte,co,co,co],g:[bo?1:lu(0),0,0,0],haut:co});yy+=so+eh*.98;const av=s.encorb?.010:0;for(let i=1;i<et;i++){const L=l+(av?av*i*.8:0),Q=p+(av?av*i:0);B.boite(0,yy,0,L,eh,Q,co,cl,{faces:[fa,hs(g,40+i)<.5?fa:co,fa,co],g:[lu(i),lu(i+5),lu(i+9),0],haut:T.bois});yy+=eh}
    const L=l+(av?av*et*.7:0),Q=p+(av?av*(et-1):0),ct=[.92+.42*a,.92+.36*a,.92+.32*a].map((q,i)=>q*(s.ct?s.ct[i]:1));if(pi)B.dans(0,yy,0,PI/2,1,()=>B.toit(0,0,0,Q,Hr,L,to,ct,s.pignonT||co));else B.toit(0,yy,0,L,Hr,Q,to,ct,s.pignonT||co);
    if(a>.25)B.boite((c>.5?1:-1)*l*.32,yy,-p*.12,.020,Hr+.030,.024,s.chem||T.pierre,[.72,.66,.6]);if(hs(g,11)<.10)fumees.push([x,y,hm+so+et*eh+Hr])});
   if(bo){const c_=Math.sin(r),e_=-Math.cos(r);A.lampe(x+c_*(p/2+.05),y+e_*(p/2+.05),.24,.62)}},
  // nef, clocher, chevet : sert a toutes les eglises
  eglise(x,y,r,o={}){const s=o.s||1,m=o.mur||F.taille,cl=o.cl||[1,.97,.92],to=o.toit||T.ardoise,L=o.L||.42,l=o.l||.17,H=o.H||.17,g1={g:[1,1,1,1]};A.pose(x,y,r,()=>{const w=(a,b,c,d,e,f,go)=>{const n=Math.max(1,Math.round(d/.085));for(let i=0;i<n;i++)B.boite(a+(i+.5-n/2)*d/n,b,c,d/n,e,f,m,cl,{faces:[go||F.gothique,m,go||F.gothique,m],g:[1,0,1,0]});for(let i=0;i<=n;i++)for(const q of[1,-1])B.boite(a+(i-n/2)*d/n,b,c+q*(f/2+.006),.012,e*.88,.016,m,cl.map(v=>v*.9),{g:[0,0,0,0]})};
     w(0,-.05,0,L,H*.62+.05,l*1.55);for(const q of[1,-1])B.quad([-L/2,H*.62,q*l*.79],[L/2,H*.62,q*l*.79],[L/2,H*.80,q*l*.5],[-L/2,H*.80,q*l*.5],to,[.85,.85,.85]);w(0,H*.62,0,L,H*.55,l);B.toit(0,H*1.17,0,L,l*.62,l,to,[.95,.95,.95],m);
     if(o.transept!==false){B.boite(L*.18,-.05,0,l*.95,H*1.12+.05,l*2.35,m,cl,{faces:[F.gothique,m,F.gothique,m],g:[1,0,1,0]});B.dans(L*.18,H*1.12,0,PI/2,1,()=>B.toit(0,0,0,l*2.35,l*.58,l*.95,to,[.9,.9,.9],m))}
     B.cyl(L/2,-.05,0,l*.52,l*.52,H*1.05+.05,9,F.gothique,cl);B.cyl(L/2,H*1.05,0,l*.58,0,l*.62,9,to);for(let i=0;i<B.C.length;i++);
     (o.tours||[[-L/2-.02,0,.115,.34,.34]]).forEach(([a,b,e,h1,h2,plat])=>{B.boite(a,-.05,b,e,h1*.45+.05,e,m,cl,{faces:[m,m,m,b?m:F.portail],g:[0,0,0,0]});B.boite(a,h1*.45,b,e*.96,h1*.55,e*.96,m,cl,{faces:[F.gothique,F.gothique,F.gothique,b?F.gothique:F.rosace],g:[0,0,0,1],haut:T.pave});for(const[i,j]of[[1,1],[1,-1],[-1,1],[-1,-1]]){B.cyl(a+i*e*.5,-.05,b+j*e*.5,e*.10,e*.08,h1+.07,5,m,cl);B.cyl(a+i*e*.5,h1+.02,b+j*e*.5,e*.10,0,e*.55,5,o.fl||m,cl)}if(!plat){B.cyl(a,h1,b,e*.46,0,h2,8,o.fl||m,cl.map(v=>v*.94));B.poutre([a,h1+h2-.01,b],[a,h1+h2+.035,b],.0022,T.fer);B.poutre([a,h1+h2+.02,b-.009],[a,h1+h2+.02,b+.009],.0018,T.fer)}});
     if(o.fronton)B.boite(-L/2-.008,-.05,0,.03,H*1.2+.05,l*1.5,m,cl,{faces:[m,m,m,F.portail],g:[0,0,0,0]})},s);A.occ(x,y,(L+.26)*s,l*2.5*s,r);const c=Math.cos(r),q=Math.sin(r),dd=(L/2+.16)*s;A.lampe(x-c*dd,y-q*dd,.45,.9)}
  ,
  grand(x,y,r,l,p,f,s=1){A.pose(x,y,r,f,s);A.occ(x,y,l*s,p*s,r)},
  // batiment simple : murs, toit a deux pans, porte
  bloc(x,y,r,l,p,H,o={}){const m=o.m==null?16:o.m,cl=o.cl||[1.08,1.02,.92],n=Math.max(1,Math.round(l/.16));A.grand(x,y,r,l+.02,p+.02,()=>{const q=Math.max(1,Math.round(H/.16));for(let j=0;j<q;j++)for(let i=0;i<n;i++)B.boite((i+.5-n/2)*l/n,j?H*j/q:-.08,0,l/n,H/q+(j?0:.08),p,m,cl,{faces:o.f||[m,m,m,m],g:[hs(i*3+j,x*97|0)<.6?1:0,i==n-1?1:0,hs(i+j,7)<.5?1:0,i==0?1:0],haut:T.pave});if(o.th)B.toit(0,H,0,l,o.th,p,o.t==null?27:o.t,o.ct||[1,1,1],o.pig==null?29:o.pig);if(o.porte!==0)B.boite(0,-.04,p/2+.006,Math.min(.10,l*.3),Math.min(.17,H*.8),.012,o.porte||24,cl,{g:[0,0,0,0]});o.plus?.()})},
  // tour carree, avec horloge ou fleche
  tourS(x,y,r,e,H,o={}){const m=o.m==null?29:o.m,cl=o.cl||[1.08,1.02,.92];A.grand(x,y,r,e*1.15,e*1.15,()=>{B.boite(0,-.08,0,e,H*.62+.08,e,m,cl,{faces:o.f||[m,m,m,m],g:[1,1,1,1]});B.boite(0,H*.62,0,e*.94,H*.38,e*.94,m,cl,{faces:o.ha||[22,22,22,22],g:[1,1,1,1],haut:T.pave});B.boite(0,H*.60,0,e*1.08,.016,e*1.08,m,cl);if(o.horl)for(let q=0;q<4;q++)B.dans(0,H*.50,0,q*PI/2,1,()=>B.quad([-e*.3,0,e*.505],[e*.3,0,e*.505],[e*.3,e*.6,e*.505],[-e*.3,e*.6,e*.505],F.rosace,[1.2,1.1,.8],1));if(o.fl)B.cyl(0,H,0,e*(o.rf||.62),o.bf||0,o.fl,o.nf||4,o.t==null?T.ardoise:o.t,o.ct||[1,1,1]);if(o.cren)for(let i=0;i<4;i++)for(const s of[1,-1]){B.boite((i-1.5)*e*.27,H,s*e*.44,e*.15,.022,e*.1,m,cl);B.boite(s*e*.44,H,(i-1.5)*e*.27,e*.1,.022,e*.15,m,cl)}o.plus?.()})},
  dome(x,y,z,r,h,t,cl,n=12){const k=6;for(let i=0;i<k;i++){const a=i/k*PI/2,b=(i+1)/k*PI/2;B.cyl(x,y+Math.sin(a)*h,z,r*Math.cos(a),r*Math.max(.02,Math.cos(b)),h*(Math.sin(b)-Math.sin(a)),n,t,cl)}},
  colonne(x,y,H=.3,c=[1.05,1,.9],or=1){A.pose(x,y,0,()=>{B.boite(0,-.04,0,.07,.09,.07,29,c);B.cyl(0,.05,0,.018,.015,H,8,29,c);B.boite(0,.05+H,0,.045,.014,.045,29,c);B.cyl(0,.064+H,0,.010,.004,.05,6,T.uni,or?[1.5,1.05,.35]:[.5,.7,.6]);for(const s of[1,-1])B.tri([0,.10+H,0],[s*.035,.125+H,0],[s*.012,.08+H,0],[0,0],[1,0],[.5,1],T.uni,[1.4,1,.35],1)});A.occ(x,y,.08,.08)},
  roc(x,y,r,h,g=1,cl=[1,.96,.9],o={}){A.pose(x,y,g,()=>B.rocher(0,-.06,0,r,h+.06,g,cl,{n:9,m:5,...o}));if(!o.libre)A.occ(x,y,r*1.6,r*1.6)},
  menhir(x,y,h=.16,g=1){A.pose(x,y,g,()=>B.rocher(0,-.02,0,h*.20,h,g,[1.15,1.17,1.1],{n:7,m:4,p:.3,pl:.6,irr:.22}));A.occ(x,y,.06,.06)},
  tente(x,y,r=.06,h=.13,c=[.8,.3,.25]){A.pose(x,y,0,()=>{B.cyl(0,-.01,0,r,r*.97,h*.4,9,T.toile,c);B.cyl(0,h*.38,0,r*1.13,0,h*.62,9,T.toile,c);B.poutre([0,h,0],[0,h*1.35,0],.0022,T.bois);B.tri([0,h*1.33,0],[0,h*1.16,0],[r*.8,h*1.24,.004],[0,0],[0,1],[1,.5],T.toile,[.7,.15,.12])});A.occ(x,y,r*2.3,r*2.3)},
  palmier(x,y,h=.22){const g=x*731+y*337|0;A.pose(x,y,g,()=>{let a=[0,-.01,0];for(let i=1;i<=4;i++){const b=[.012*Math.sin(i*.8),h*i/4,0];B.poutre(a,b,.0065-.0008*i,T.bois,[.9,.8,.65]);a=b}for(let i=0;i<9;i++){const w=i*.698,c=Math.cos(w),s=Math.sin(w),m=[a[0]+c*.05,a[1]+.022,s*.05],e=[a[0]+c*.10,a[1]-.022,s*.10],p=[-s*.012,0,c*.012];B.quad([a[0]-p[0]*.4,a[1],-p[2]*.4],[a[0]+p[0]*.4,a[1],p[2]*.4],[m[0]+p[0],m[1],m[2]+p[2]],[m[0]-p[0],m[1],m[2]-p[2]],T.chaume,[.28,.48,.20]);B.tri([m[0]-p[0],m[1],m[2]-p[2]],[m[0]+p[0],m[1],m[2]+p[2]],e,[0,1],[1,1],[.5,0],T.chaume,[.24,.42,.18])}})},
  vigne(x,y,nx,ny,a=0,c=[.42,.58,.28]){const co=Math.cos(a),si=Math.sin(a);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const u=(i-nx/2)*.105,w=(j-ny/2)*.12,X=x+u*co-w*si,Y=y+u*si+w*co;if(hyp(X,Y)<P.lim&&A.libre(X,Y,.05,.02,a,.02))A.pose(X,Y,a,()=>{B.poutre([0,0,0],[0,.036,0],.002,T.bois);B.boite(0,.012,0,.085,.024,.016,T.chaume,c)})}},
  sapinN(x,y,h=.3){A.pose(x,y,0,()=>{B.poutre([0,0,0],[0,.06,0],.010,T.bois);for(let i=0;i<4;i++)B.cyl(0,.04+i*h*.22,0,h*.30*(1-i*.2),.01,h*.34,8,T.chaume,[.55,.62,.62])})},
  // bouche de grotte dans un rocher
  grotte(x,y,r=0,s=1,cl=[1,.96,.9],lu=[1.3,.45,.12]){A.pose(x,y,r,()=>{B.rocher(0,-.1,-.16,.34,.42,7,cl,{p:.42,n:14,irr:.35});for(const q of[1,-1])B.rocher(q*.17,-.08,.10,.10,.24,q+4,cl,{p:.5,n:8});B.rocher(0,.13,.07,.17,.13,9,cl,{p:.6,n:9});const n=9;for(let i=0;i<n;i++){const a=i/n*PI,b=(i+1)/n*PI;B.tri([0,0,.165],[Math.cos(a)*.10,Math.sin(a)*.15,.165],[Math.cos(b)*.10,Math.sin(b)*.15,.165],[.5,1],[0,0],[1,0],T.uni,[.012,.008,.010],1)}for(let i=0;i<5;i++)B.poutre([-.07+i*.035,.15,.17],[-.07+i*.035,.10+.02*(i%2),.17],.006,T.roche,cl);B.boite(0,.012,.168,.10,.004,.004,T.uni,lu,{g:[1,1,1,1]})},s);A.occ(x+Math.sin(-r)*-.1*s,y+.12*s,.7*s,.6*s,r);const c=Math.sin(r),d=-Math.cos(r);A.brasero(x+c*.30*s+d*.17*s,y+d*.30*s-c*.17*s);A.brasero(x+c*.30*s-d*.17*s,y+d*.30*s+c*.17*s)},
  // arc de triomphe, porte de ville
  arc(x,y,r,l,H,p,o={}){const cl=o.cl||[1.1,1.04,.94],m=o.m||29;A.pose(x,y,r,()=>{const e=l*.32;for(const s of[1,-1])B.boite(s*(l-e)/2,-.06,0,e,H*.66+.06,p,m,cl,{faces:o.f||[m,m,m,m],g:[1,1,1,1]});const n=8,w=l-2*e;for(let i=0;i<n;i++){const a=(i+.5)/n*2-1,h0=H*.44+Math.sqrt(Math.max(0,1-a*a))*w*.42;B.boite(a*w/2,h0,0,w/n,H*.66-h0+.001,p,m,cl)}B.boite(0,H*.66,0,l*1.04,H*.05,p*1.08,m,cl);B.boite(0,H*.71,0,l*.98,H*.29,p*.98,m,cl,{haut:T.pave});o.plus?.()});const c=Math.cos(r),s=Math.sin(r);for(const q of[1,-1])A.occ(x+c*q*l*.36,y+s*q*l*.36,l*.32,p,r)},
  roue(x,y,r,R){A.grand(x,y,r,R*1.2,.2,()=>{const n=16;for(const z of[-.025,.025]){for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,p=q=>[Math.cos(q)*R,R*1.12+Math.sin(q)*R,z];B.poutre(p(a),p(b),.006,T.fer,[1.1,1,1]);if(i%2==0)B.poutre([0,R*1.12,z],p(a),.003,T.fer,[1,1,1])}for(const s of[1,-1])B.poutre([s*R*.5,-.02,z*3],[0,R*1.12,z],.010,T.fer)}for(let i=0;i<n;i+=2){const a=i/n*2*PI;B.boite(Math.cos(a)*R,R*1.10+Math.sin(a)*R-.02,0,.035,.035,.04,T.uni,[[1.3,.5,.15],[.4,.9,.5]][i/2%2],{g:[1,1,1,1]})}})},
  // citadelle : bastions en etoile
  etoile(x,y,R,n,H,o={}){const p=[];for(let i=0;i<n*2;i++){const a=i/n*PI+(o.a||0),q=i%2?R*.72:R;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}p.push(p[0]);A.muraille(p,{h:H,cl:o.cl,mur:3,trous:o.trous,ep:.05});return p},
  vapeurs(x,y,z,c=[.4,.38,.38],s=1){A.fumees.push([x,y,h(x,y)+z,c,s])}
 };return A}

/* ---------- maisons le long des rues, puis derriere, puis arbres ---------- */
function bordRues(A){const P=A.P,s=P.style,hs=K.hash;let g=1;const pas=(x,y,r,l,p)=>{if(P.zone&&!(hs(g,90)<P.zone(x,y)))return false;if(!A.libre(x,y,l*.94,p*.94,r,-.012))return false;A.occ(x,y,l,p,r);A.maison(x,y,r,l,p,g,P.styleEn?.(x,y,g)||{});return true};
 for(const r of P.rues_){if(r.nu)continue;const L=long(r.p),t=L[L.length-1];for(const c of[1,-1])for(let rang=0;rang<(P.rangs||2);rang++){let d=.05;while(d<t-.04){g++;const l=s.l[0]+(s.l[1]-s.l[0])*hs(g,50),p=s.p[0]+(s.p[1]-s.p[0])*hs(g,51),[x,y,a]=surL(r.p,L,d+l/2),e=r.l/2+p/2+.004+rang*(s.p[1]+.075)+(rang?.03*hs(g,52):0),X=x-Math.sin(a)*e*c,Y=y+Math.cos(a)*e*c;if(pas(X,Y,c>0?a:a+PI,l,p))d+=l+(hs(g,53)<(s.jeu||.06)?.05:.002);else d+=.035}}}
 A.nb=g;
 // lampadaires
 for(const r of P.rues_){if(r.nu||r.noir)continue;const L=long(r.p),t=L[L.length-1];for(let d=.22,i=0;d<t-.1;d+=.52,i++){const[x,y,a]=surL(r.p,L,d),c=i%2?1:-1,e=r.l/2-.006;const X=x-Math.sin(a)*e*c,Y=y+Math.cos(a)*e*c;if(A.pl.de(X,Y)>.02&&hyp(X,Y)<P.lim)A.reverbere(X,Y)}}
 // jardins et bois : des arbres la ou rien n'est construit
 const n=P.nArb??900,pp=Object.values(P.pts);for(let i=0;i<n;i++){const a=hs(i,60)*6.2832,q=Math.sqrt(hs(i,61))*P.lim*1.18,x=Math.cos(a)*q,y=Math.sin(a)*q,k=P.bois?P.bois(x,y):.4;if(hs(i,62)>k||A.pl.de(x,y)<.05||A.dRue(x,y)<.03||A.pl.dp(x,y)<.02)continue;if(!A.occ_(x,y)&&!pp.some(q=>hyp(q.x-x,(q.y-y)*(q.y>y?.55:1))<.19))A.arbre(x,y)}}

/* ---------- la scene d'une ville ---------- */
const icone={boutique:'M5 9h14l-1 11H6L5 9Zm3 0V7a4 4 0 0 1 8 0v2',auberge:'M3 18V7m0 7h18v4m0-4v-2a3 3 0 0 0-3-3h-7v5M7 11.5h.01',forge:'M4 8h13a4 4 0 0 1-4 4h-1v3l3 4H7l2-4v-3a5 5 0 0 1-5-4Z',maitre:'M5 4l12 12m-2 3 4-4M5 4v3m0-3h3m11 0L7 16m2 3-4-4M19 4v3m0-3h-3',eglise:'M12 3v18M7 8h10',mairie:'M4 20V10l8-6 8 6v10M4 20h16M9 20v-5h6v5',parc:'M12 21v-6m0 0c-5 0-7-3-6-6 0-4 3-6 6-6s6 2 6 6c1 3-1 6-6 6Z',donjon:'M4 20V5h3v3h3V5h4v3h3V5h3v15H4Zm6 0v-5h4v5',sortie:'M4 12h13m-5-6 6 6-6 6',lieu:'M12 3l2.6 5.6 6 .7-4.500 4.200 1.300 6-5.400-3-5.400 3 1.300-6-4.500-4.200 6-.7L12 3Z',mo:'M5 10c0-4 3-7 7-7s7 3 7 7c0 3-1 4-2 5v3h-3v2h-4v-2H7v-3c-1-1-2-2-2-5Zm4.500 1h.01M14.500 11h.01'};
const svgI=t=>`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icone[t]||icone.lieu}"/></svg>`;
function construit(k,P,mons){const G=K.G;E=P.E||4;N=P.N||512;G.uFlash.value=0;V={k,P,lim:P.lim,u:null,mo:[],pins:{},sel:null,dots:null,fini:false};const pl=plan(P);
 const V4=(a,b,c,d)=>({value:new THREE.Vector4(a,b,c,d)}),V3=a=>({value:new THREE.Vector3(...a)});
 // rues : les liaisons entre lieux, plus les rues sans but
 const pos=n=>P.pts[n]?[P.pts[n].x,P.pts[n].y]:P.car[n];P.liens_={};P.rues_=[];
 for(const[a,b,via,o]of P.liens){const p=doux([pos(a),...(via||[]),pos(b)]);P.liens_[a+'>'+b]=p;P.liens_[b+'>'+a]=[...p].reverse();if(!o?.cache)P.rues_.push({p,l:o?.l||P.largeur||.12,...o})}
 for(const r of P.rues||[])P.rues_.push({l:P.largeur||.12,...r,p:doux(r.p)});for(const r of P.rues_){const X=r.p.map(q=>q[0]),Y=r.p.map(q=>q[1]);r.b=[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]}
 const A=atelier(P,pl);A.occ_=(x,y)=>!A.libre(x,y,.02,.02,0,-9);
 V.haut=pl.haut;V.sol=(x,y)=>{let h=pl.haut(x,y);for(const p of A.ponts){const dx=(p.b[0]-p.a[0])/p.L,dy=(p.b[1]-p.a[1])/p.L,u=((x-p.a[0])*dx+(y-p.a[1])*dy)/p.L,e=Math.abs((x-p.a[0])*dy-(y-p.a[1])*dx);if(u>0&&u<1&&e<p.l*.75){const b=p.ha+(p.hb-p.ha)*u;h=Math.max(h,b+(p.hm-b)*Math.sin(PI*u))}}return h};V.sc=new THREE.Scene();V.scO=new THREE.Scene();for(const p of P.ponts||[])A.pont(p[0],p[1],p[2]||P.largeur||.12,{arches:p[3],...p[4]});P.batir(A);bordRues(A);P.apres?.(A);
 for(const n in P.pts){const q=P.pts[n];if(!q.nuit)A.lampe(q.x,q.y,.5,.55)}
 // cartes de distances et de lumiere
 const a1=new Uint8Array(N*N*4),a2=new Uint8Array(N*N*4),oc=new Float32Array(N*N),li=new Float32Array(N*N),pas=2*E/N,en=d=>Math.max(0,Math.min(255,Math.round((.5+d*2)*255)));
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*pas-E,y=E-(j+.5)*pas;oc[j*N+i]=A.plein(x,y)&&pl.dp(x,y)>0&&pl.dv(x,y)>0&&hyp(x,y)<P.lim?1:0}
 {const fl=(s,d,dx,dy,r)=>{for(let a=0;a<N;a++){let t=0;for(let b=-r;b<=r;b++)t+=s[(dy?Math.max(0,Math.min(N-1,b))*N+a:a*N+Math.max(0,Math.min(N-1,b)))];for(let b=0;b<N;b++){d[dy?b*N+a:a*N+b]=t/(2*r+1);const p=Math.min(N-1,b+r+1),q=Math.max(0,b-r);t+=s[dy?p*N+a:a*N+p]-s[dy?q*N+a:a*N+q]}}};const t=new Float32Array(N*N);for(let n=0;n<2;n++){fl(oc,t,1,0,3);fl(t,oc,0,1,3)}}
 for(const[x,y,r,f]of A.lampes){const i0=Math.max(0,(x-r+E)/pas|0),i1=Math.min(N-1,(x+r+E)/pas|0),j0=Math.max(0,(E-y-r)/pas|0),j1=Math.min(N-1,(E-y+r)/pas|0);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=hyp((i+.5)*pas-E-x,E-(j+.5)*pas-y)/r;if(d<1)li[j*N+i]+=f*(1-d)*(1-d)}}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*pas-E,y=E-(j+.5)*pas,q=(j*N+i)*4;a1[q]=en(pl.de(x,y));a1[q+1]=en(A.dRue(x,y));a1[q+2]=Math.min(255,Math.min(1,li[q/4]*.75*(P.lum||.9))*255);a1[q+3]=255*(1-.72*Math.min(1,oc[q/4]));a2[q]=en(pl.dp(x,y));a2[q+1]=255*lis(.05,-.05,pl.dv(x,y));a2[q+2]=255*(P.sable?P.sable(x,y):0);a2[q+3]=Math.min(255,pl.haut(x,y)/HM*255)}
 const dt=d=>{const t=new THREE.DataTexture(d,N,N);t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t},t1=dt(a1),t2=dt(a2);
 const vert=P.vert||[0,0,0];V.u={uCib:V4(0,0,0,0),uM1:{value:t1},uEt:{value:2*E},uM2:{value:t2},uMal:{value:P.mal==null?.25:P.mal},uBas_:{value:P.brume==null?.02:P.brume},uLim:{value:P.lim},uVert:V4(vert[0],pl.haut(vert[0],vert[1])+.25+(vert[3]||0),-vert[1],vert[2]),uTeB:V3(P.teinteB||[1,1,1]),uAtlas:{value:V.tA=K.tex('ville_atlas.jpg',true,{anisotropy:4})}};
 const pv=V.pv=K.tex('ville_pave.jpg',true,{anisotropy:4});pv.wrapS=pv.wrapT=THREE.RepeatWrapping;
 V.jeter=[t1,t2,V.tA,pv];if(P.nuit!==0)V.sc.background=new THREE.Color().setRGB(...K.etalJS([.022,.016,.024]),THREE.SRGBColorSpace);
 V.sc.add(new THREE.HemisphereLight('#c8d2e6','#3a3030',1.3));{const s=new THREE.DirectionalLight('#ffc78a',3);s.position.set(...K.SOL);V.sc.add(s)}
 const mesh=(g,m)=>{const q=new THREE.Mesh(g,m);q.frustumCulled=false;V.sc.add(q);V.jeter.push(g,m);return q};
 mesh(terrain(pl),M('varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}','uniform float uHe,uQuai;uniform vec3 uSab,uCoE;'+FSOL,{},{uPav:{value:pv},uHe:{value:P.herbe==null?.25:P.herbe},uQuai:{value:P.quai==null?1:P.quai},uSab:V3(P.cSable||[.30,.26,.20]),uCoE:V3(P.cEau||[.030,.042,.040])}));
 const g=K.geo(A.B);V.tri=A.B.P.length/9;mesh(g,M(K.VS_BAT,FBAT,{side:2}));{const m=new THREE.ShaderMaterial({vertexShader:K.VS_OMB,fragmentShader:K.FS_OMB,side:2}),q=new THREE.Mesh(g,m);q.frustumCulled=false;V.scO.add(q);V.jeter.push(m)}
 // arbres
 {const n=A.arbres.length/4,p=new Float32Array(n*4),t=new Float32Array(n);for(let i=0;i<n;i++){p[i*4]=A.arbres[i*4];p[i*4+1]=A.arbres[i*4+1];p[i*4+2]=A.arbres[i*4+2];t[i]=A.arbres[i*4+3]}const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('iP',new THREE.InstancedBufferAttribute(p,4));g.setAttribute('iT',new THREE.InstancedBufferAttribute(t,1));g.instanceCount=n;mesh(g,M(VARB,FARB,{alphaToCoverage:true},{uTa:{value:P.tArb||4.3}}))}
 V.nu=K.nappe(P.nappe||170,false,V.sc,M);V.fe=K.nappe(P.nappe||170,true,V.sc,M);V.jeter.push(V.nu.g,V.fe.g);V.A=A;
 // creatures : un ou deux corps par bande
 (mons||[]).forEach((m,i)=>creature(m,i));
 V.vols=(P.vols||[]).slice(0,K.niveau>1?2:9).map((d,i)=>{const w=K.dra,u={};for(const q of['uCe','uTe','uOe'])u[q]={value:new THREE.Vector3()};for(const q of['uPh','uBat','uRa','uEc','uGu','uBas'])u[q]={value:0};u.uEc.value=d[4];u.uRa.value=d[3];u.uTe.value.set(.34,.30,.36);u.uOe.value.set(4,.25,.08);u.uCe.value.set(d[0],d[2],-d[1]);u.uDc=w.m.material.uniforms.uDc;u.uDn=w.m.material.uniforms.uDn;mesh(w.m.geometry,M(K.VS_DRA,K.FS_DRA,{side:2},u));V.jeter.splice(V.jeter.indexOf(w.m.geometry),1);return u});
 // etiquettes
 for(const n in P.pts){const q=P.pts[n],b=document.createElement('button');b.className='pin vil';b.dataset.t=q.t;b.style.visibility='hidden';b.innerHTML=`<i>${svgI(q.t)}</i><span></span>`;b.lastChild.textContent=q.nom;b.setAttribute('aria-label',q.nom);b.onclick=()=>surTap?.(n);K.box.append(b);V.pins[n]=b}
 V.pos=pos;{const v=V;V.fin=()=>{for(const n in v.pins)v.pins[n].remove();for(const m of v.mo)m.et.remove();v.jeter.forEach(o=>o.dispose?.())}}
 V.depart={x:0,y:0,d:5,a:0};V.vie=vie;V.apres=apres;V.tout=tout;return V}
const DEF={loup:['MARCHE',.034],ombre:['HOMME',.0142],archer:['HOMME',.0142,'ombre'],revenant:['HOMME',.0138],korrigan:['HOMME',.0105],bete:['MARCHE',.040],sanglier:['MARCHE',.036],colosse:['GEANT',.040],esprit:['SPECTRE',.022]};
function geant(x,y,z,s){const r=K.roi();if(!r)return null;const u={};for(const k in r.material.uniforms)u[k]=r.material.uniforms[k];u.uO={value:new THREE.Vector3(x,z,-y)};u.uAl={value:.9};const g=r.geometry.clone();g.scale(s,s,1);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:r.material.vertexShader,fragmentShader:r.material.fragmentShader,transparent:true,depthWrite:false,side:2}));m.frustumCulled=false;m.renderOrder=3.4;V.sc.add(m);V.jeter.push(m.material,g);return m}
function eclair(t,fe,a,b,g){const n=22;let p=[...a];for(let i=1;i<=n;i++){const f=i/n,j=i<n?.10:0,h=q=>K.hash(g+i*7,q)-.5;const q=[a[0]+(b[0]-a[0])*f+h(1)*j*2.4,a[1]+(b[1]-a[1])*f+h(2)*j,a[2]+(b[2]-a[2])*f+h(3)*j*2.4];for(let k=0;k<3;k++)fe.met(p[0]+(q[0]-p[0])*k/3,p[1]+(q[1]-p[1])*k/3,p[2]+(q[2]-p[2])*k/3,.075,.8,1.1,.9,.95,k,i);p=q}}
function creature(m,i){const o={i,n:m.n,s:m.s,ko:m.ko,ids:m.ids,corps:[],t0:-9e9,ch:null};const oe=['korrigan'].includes(m.ids[0])?[4.5,2.1,.2]:[4.6,.22,.08];
 (m.corps||(K.niveau?m.ids.slice(0,1):m.ids.slice(0,2))).forEach((k,j)=>{const MO_=typeof MO!='undefined'&&MO[k];if(!DEF[k]&&k!='gargouille')k=DEF[MO_?.mod]?MO_.mod:'ombre';
  if(k=='gargouille'){const d=K.dra,u={};for(const q of['uCe','uTe','uOe'])u[q]={value:new THREE.Vector3()};for(const q of['uPh','uBat','uRa','uEc','uGu','uBas'])u[q]={value:0};u.uEc.value=.024;u.uTe.value.set(.62,.62,.66);u.uOe.value.set(...oe);u.uDc=d.m.material.uniforms.uDc;u.uDn=d.m.material.uniforms.uDn;const q=new THREE.Mesh(d.m.geometry,M(K.VS_DRA,K.FS_DRA,{side:2},u));q.frustumCulled=false;V.sc.add(q);V.jeter.push(q.material);o.corps.push({m:q,u,vol:1,j});return}
  const[df,s,g]=DEF[k],nm=g||k,sp=df=='SPECTRE',u={uP:{value:new THREE.Vector3(0,-9,0)},uA:{value:0},uS:{value:s},uPa:{value:0},uBa:{value:0},uOe:{value:new THREE.Vector3(...oe)},uAl:{value:1}};if(!sp){K.tx[nm]=K.tx[nm]||[K.tex(`mo_${nm}.webp`,true,{anisotropy:4}),K.tex(`mo_${nm}_n.webp`)];u.uDc={value:K.tx[nm][0]};u.uDn={value:K.tx[nm][1]}}
  const q=new THREE.Mesh(K.g_(nm),M('#define '+df+' 1\n'+VMO,'\n#define FISS '+(nm=='colosse'?'1.':'0.')+'\n'+(sp?K.FS_SP:K.FS_MO.replace('texture2D(uDc,vU).rgb;','texture2D(uDc,vU).rgb*'+(nm=='loup'?'.20':nm=='colosse'?'.7':'.42')+';').replace('*.30;','*.14;')),{side:2,transparent:sp},u));q.frustumCulled=false;V.sc.add(q);V.jeter.push(q.material);let om=null;if(!sp){om=new THREE.Mesh(q.geometry,new THREE.ShaderMaterial({uniforms:u,defines:{[df]:1},vertexShader:VMO,fragmentShader:K.FS_OMB,side:2}));om.frustumCulled=false;V.scO.add(om);V.jeter.push(om.material)}o.corps.push({m:q,om,u,s,df,j})});
 const e=document.createElement('span');e.className='pin vil bande';e.style.visibility='hidden';e.innerHTML=`<i>${svgI('mo')}</i><span></span>`;e.lastChild.textContent=m.nom||'';K.box.append(e);o.et=e;V.mo.push(o)}
function ou(o,t){// place d'une bande : en marche vers un nouveau carrefour, ou va-et-vient dans la rue
 if(o.ch){const f=(t-o.t0)/2200;if(f<1){const L=o.L,[x,y,a]=surL(o.ch,L,L[L.length-1]*lis(0,1,f));return[x,y,a,1]}o.ch=null}
 const p=V.P.liens_[o.n+'>'+o.s];if(!p){const q=V.pos(o.n);return[q[0],q[1],0,0]}const L=long(p),am=Math.min(.42,L[L.length-1]*.45),v=.055,c=(t*.001*v+o.i*.13)%(2*am),av=c<am,[x,y,a]=surL(p,L,(av?c:2*am-c)+.06);return[x,y,av?a:a+PI,1]}
function vie(t){const P=V.P,vue=Carte.vue,s=t*.001,nu=V.nu,fe=V.fe,A=V.A,le=K.niveau,hs=K.hash,gr=1+.75*K.pas01(3.2,9,vue.d);nu.debut();fe.debut();
 for(const o of V.mo){const vis=!o.ko,[x,y,a]=ou(o,t);o.x=x;o.y=y;o.corps.forEach(c=>{c.m.visible=vis;if(c.om)c.om.visible=vis;if(!vis)return;
   if(c.vol){const r=.24+.10*c.j,u=c.u;u.uRa.value=r;u.uEc.value=.020*(gr*.6+.4);u.uCe.value.set(x,V.haut(x,y)+.34+.12*c.j+.03*Math.sin(s+c.j*2),-y);u.uPh.value=-(s*.62)+c.j*2.6+o.i;u.uBat.value=s*7.4+c.j;return}
   const de=c.j?.10*gr:0,X=x-Math.sin(a)*(c.j?.045:-.03)*gr-Math.cos(a)*de,Y=y+Math.cos(a)*(c.j?.045:-.03)*gr-Math.sin(a)*de,h=V.sol(X,Y);c.u.uS.value=c.s*gr;c.u.uP.value.set(X,h+(c.df=='SPECTRE'?.05:0),-Y);c.u.uA.value=a+PI/2;c.u.uPa.value=c.df=='MARCHE'?s*5.2+c.j:c.df=='SPECTRE'?s*1.6:s*3.6+c.j*1.4+o.i;if(c.df=='SPECTRE'){c.u.uAl.value=.9;fe.met(X,h+.16,-Y,.5,.10,.62,.20,.42,1,0)}});}
 for(const[x,y,z,r]of A.feux)fe.met(x,V.haut(x,y)+z,-y,r*(1+.12*Math.sin(t*.011+x*9)),1,.55,.26,.9,(t/110+x*7|0)&3,0);
 for(const[x,y,h,c,sc_]of[...A.fumees.map(f=>[f[0],f[1],f[2]+.02,f[3]||[.40,.38,.38],f[4]||1])].slice(0,le?8:22))for(let i=0;i<3;i++){const f=(i/3+t*.00007+x)%1;nu.met(x+f*f*.16*sc_,h+f*.30*sc_,-y+f*.05,(.05+.15*f)*sc_,...c,.38*Math.min(1,f*6)*(1-f),i,i+f)}
 // mur de nuages autour de la ville
 const nb=le?20:46;for(let i=0;i<nb;i++){const w=i/nb*6.2832+s*.004*(i%2?1:-1),r=P.lim*(1.10+.14*hs(i,71)),d=hyp(Math.cos(w)*r-K.G.uCam.value.x,Math.sin(w)*r-K.G.uCam.value.z);const k=(.13+.12*hs(i,73));nu.met(Math.cos(w)*r,.10+.45*hs(i,72),Math.sin(w)*r,1.35+.9*hs(i,74),k,k*.86,k*.98,.62*K.pas01(.7,2.2,d),i%4,hs(i,75)*.8-.4)}
 // braises vertes ou rouges dans l'air
 for(let i=0;i<(le?8:20);i++){const f=(s*.05+hs(i,81))%1,w=hs(i,82)*6.28,r=Math.sqrt(hs(i,83))*P.lim*.9;const x=Math.cos(w)*r+.1*Math.sin(s*.4+i),z=Math.sin(w)*r,v=P.vert?[.3,1,.3]:[1,.42,.14];fe.met(x,V.haut(x,-z)+.05+f*.7,z,.016,...v,Math.sin(f*PI)*.9,i&3,i)}
 V.vols.forEach((u,i)=>{u.uPh.value=-(s*(.32+.05*(i%3)))+i*1.9;u.uBat.value=s*(5.6+.5*i)+i});
 // ce qui cache le groupe devient transparent
 {const p=K.pawn.position;V.u.uCib.value.set(p.x,p.y+.12,p.z,vue.d<4.2?1:0)}
 // chemin vers le lieu touche
 if(V.dots){const L=V.dots.L,T_=L[L.length-1];for(let d=.10+(s*.12)%.12;d<T_-.06;d+=.12){const[x,y]=surL(V.dots.p,L,d);fe.met(x,V.haut(x,y)+.035,-y,.050,1,.80,.36,.95,d*8&3,0)}}
 P.vie?.(V,t,fe,nu,{geant,eclair,G:K.G,hash:hs});nu.fin(true);fe.fin(false)}
// ce qui est derriere un grand monument (P.masque : x, y, rayon, hauteur) s'efface
const derr=(x,y,h)=>{const m=V.P.masque;if(!m)return false;const c=K.G.uCam.value,X=c.x,Y=-c.z,dx=x-X,dy=y-Y,u=((m[0]-X)*dx+(m[1]-Y)*dy)/(dx*dx+dy*dy);return u>0&&u<.97&&hyp(X+dx*u-m[0],Y+dy*u-m[1])<m[2]&&c.y+(h-c.y)*u<m[3]};
function apres(place){const d=Carte.vue.d,tv=document.body.classList.contains('tv');for(const n in V.pins){const q=V.P.pts[n],b=V.pins[n],ici=n==V.ici;b.classList.toggle('ici',ici);b.classList.toggle('va',n==V.sel);b.classList.toggle('pres',tv||d<4.6||n==V.sel);b.classList.toggle('derr',!ici&&derr(q.x,q.y,V.haut(q.x,q.y)+(q.h||.22)));const p=K.pawn;if(ici&&!V.marche&&hyp(p.position.x-q.x,-p.position.z-q.y)<.02)place(b,q.x,p.position.y+p.userData.sp.scale.y*.97+.05,q.y,1.15);else place(b,q.x,V.haut(q.x,q.y)+(q.h||.22),q.y,1.1)}
 for(const o of V.mo){if(o.ko||o.x==null){o.et.style.visibility='hidden';continue}place(o.et,o.x,V.haut(o.x,o.y)+.34+.10*Math.min(1,d/7),o.y,1.1);o.et.classList.toggle('pres',tv||d<3.4);o.et.classList.toggle('derr',derr(o.x,o.y,.4))}}
function tout(fixe,c,r){Carte.bas=fixe?50:Carte.bas;const l=V.lim,z=(r<1?l*1.62/r*.80:l*1.78)*(V.P.cadre||1);Object.assign(c,{x:0,y:fixe?-.32:-.30,d:Math.min(l*3.4,Math.max(l*1.7,z)),a:0})}

/* ---------- facade ---------- */
const chargeV=()=>charge=charge||(async()=>{K=Carte.kit();shaders();if(!window.CARTE_MONSTRES2)await K.deux(()=>K.script('ville_monstres.js'));await Promise.all(['ville_atlas.jpg','ville_pave.jpg'].map(s=>K.deux(()=>K.image1(s))))})().catch(e=>{charge=null;throw e});
const attend=async()=>{for(let i=0;i<900&&!Carte.pret;i++)await new Promise(r=>setTimeout(r,100));if(!Carte.pret)throw Error('carte')};
const pose=(x,y)=>K.pawn.position.set(x,V.sol(x,y),-y);
const itin=c=>{let p=[];for(let i=1;i<c.length;i++){const q=V.P.liens_[c[i-1]+'>'+c[i]];if(q)p=p.concat(p.length?q.slice(1):q)}return p};
return{long,ligD,get k(){return V?.k},get pret(){return pret},get v(){return V},
 // construit la ville si besoin et y pose le groupe
 async entre(k,n,mons,tap){surTap=tap;const jeton=attente={};await attend();await chargeV();if(attente!==jeton)return false;K=Carte.kit();if(V?.k!=k){if(V){Carte.quitte();V.fin();V=null}construit(k,VILLES[k],mons);pret=true}
  const q=V.pos(n)||V.pos(VILLES[k].entree);V.ici=n;pose(...q);{const e=K.box.clientWidth<K.box.clientHeight,f=e?.45:.6;V.depart={x:q[0]*f,y:q[1]*f-(e?.35:0),d:V.lim*(e?2.05:1.35),a:0,...(e&&V.P.vue1||{})}};if(Carte.autre!==V)Carte.entre(V);return true},
 sort(){attente=null;if(!V)return;Carte.quitte();const v=V;V=null;pret=false;v.fin()},
 maj(n,mons,sel){if(!V)return;V.ici=n;if(!V.marche){const q=V.pos(n);if(q)pose(...q)}mons.forEach((m,i)=>{const o=V.mo[i];if(!o)return;o.ko=m.ko;if(m.n!=o.n&&!m.ko){const p=V.P.liens_[o.n+'>'+m.n];if(p){o.ch=p;o.L=long(p);o.t0=performance.now()}}o.n=m.n;o.s=m.s});this.choix(sel)},
 choix(c){if(!V)return;V.sel=c?.length>1?c[c.length-1]:null;const p=c?.length>1?itin(c):null;V.dots=p?.length>1?{p,L:long(p)}:null},
 voir(n,d=2.6){const q=V?.pos(n);if(q)Object.assign(Carte.cible,{x:q[0],y:q[1],d:Math.min(Carte.cible.d,d)})},
 aller(c,tv){return new Promise(r=>{if(!V)return r();const p=itin(c);if(p.length<2)return r();const L=long(p),T_=L[L.length-1],du=Math.max(900,Math.min(4200,700+T_*1150)),v=V;let deb;V.marche=true;V.dots=null;V.sel=null;if(!tv)Carte.cible.d=Math.min(Carte.cible.d,2.7);
  const go=t=>{if(V!==v)return r();deb=deb||t;const u=window.FAST?1:Math.min(1,(t-deb)/du),[x,y]=surL(p,L,(u*u*(3-2*u))*T_);pose(x,y);if(!tv){Carte.cible.x=x;Carte.cible.y=y}if(u<1&&!document.hidden)requestAnimationFrame(go);else{pose(...p[p.length-1]);v.marche=false;r()}};requestAnimationFrame(go)})}}
})();
