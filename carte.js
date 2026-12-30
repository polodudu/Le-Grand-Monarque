// Carte de France en 3D (three.js). Expose : Carte.init, show, hide, maj, aller, voir, tout, zoom, dragon, xy, ready, bas
// Donnees cuites a l'avance : sol.jpg (couleur + lumiere), carte_aux.png, carte_relief.js, carte_dragon.js, carte_atlas.jpg, carte_sprites.webp
const Carte=(()=>{
const W=14,H=13,N=1025,PI=Math.PI;
let box,surTap,R,sc,scO,cam,camO,rtO,pawn,port,rayon,run=false,ready=false,pret=false,H0,chemins={},labels={},bourgs=[],draK=null,dernier=null,niveau=0;
let nu,fe,foudre,dra,corbeaux,bateaux=[],arbres,ruban,cible={x:0,y:0,d:11,a:0},vue={...cible},hv=0,t0=0,vv;
const G={}; // uniformes partages
const xy=k=>[(LIEU[k].lon-2.4)*.688,LIEU[k].lat-46.5],ll=(a,b)=>[(a-2.4)*.688,b-46.5];
const hash=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const borneN=(x,a,b)=>Math.max(a,Math.min(b,x)),pas01=(a,b,x)=>{x=borneN((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const calme=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// soleil : couchant au nord-ouest (meme direction que la lumiere cuite)
const AZ=305*PI/180,SOL=[Math.sin(AZ)*Math.cos(.62),Math.sin(.62),-Math.cos(AZ)*Math.cos(.62)];

/* ---------- chargement ---------- */
const script=s=>new Promise((r,x)=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=x;document.head.append(e)});
const image1=s=>new Promise((r,x)=>{const i=new Image();i.onload=()=>r(i);i.onerror=x;i.src=s});
const deux=f=>f().catch(()=>new Promise(r=>setTimeout(r,900)).then(f));
let charge;const charger=()=>charge=charge||Promise.all([deux(()=>script('carte_relief.js')),deux(()=>script('carte_dragon.js')),deux(()=>script('carte_monstres.js')),...['sol.jpg','carte_aux.png','carte_atlas.jpg','carte_sprites.webp','carte_dragon.jpg','carte_dragon_n.jpg'].map(s=>deux(()=>image1(s)))]).catch(e=>{charge=null;throw e});
if(typeof window!='undefined')window.addEventListener('load',()=>setTimeout(()=>charger().catch(()=>{}),2500));
const octets=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
function lireHauteurs(D){const s=D.h,n=N*N,q=new Int16Array(n);H0=new Float32Array(n);const c=i=>{const k=s.charCodeAt(i);return k>92?k-36:k-35};let i=0,p=0,z=0;
 for(;p<n;p++){let e=0;if(z)z--;else{const k=s.charCodeAt(i);if(k==126){z=c(i+1)*90+c(i+2)-1;i+=3}else if(k==33){e=c(i+1)*90+c(i+2)-4000;i+=3}else{e=c(i)-44;i++}}
  const x=p%N,a=x?q[p-1]:0,b=p>=N?q[p-N]:0,d=x&&p>=N?q[p-N-1]:0,mx=a>b?a:b,mn=a>b?b:a;q[p]=e+(d>=mx?mn:d<=mn?mx:a+b-d);H0[p]=q[p]*D.pas}}
function haut(x,y){if(!H0)return 0;const u=borneN((x+W/2)/W*(N-1),0,N-1.001),v=borneN((H/2-y)/H*(N-1),0,N-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*N+i;return(H0[k]*(1-a)+H0[k+1]*a)*(1-b)+(H0[k+N]*(1-a)+H0[k+N+1]*a)*b}

/* ---------- terrain : triangulation adaptative (beaucoup de triangles en montagne, peu en plaine) ---------- */
function erreurs(){const t=N-1,nt=t*t*2-2,np=nt-t*t,E=new Float32Array(N*N);
 for(let i=nt-1;i>=0;i--){let id=i+2,ax=0,ay=0,bx=0,by=0,cx=0,cy=0;if(id&1)bx=by=cx=t;else ax=ay=cy=t;
  while((id>>=1)>1){const mx=ax+bx>>1,my=ay+by>>1;if(id&1){bx=ax;by=ay;ax=cx;ay=cy}else{ax=bx;ay=by;bx=cx;by=cy}cx=mx;cy=my}
  const mx=ax+bx>>1,my=ay+by>>1,m=my*N+mx,X=mx/t*2-1,Y=my/t*2-1,p=X*X*1.55+Y*Y*1.35;let e=Math.abs((H0[ay*N+ax]+H0[by*N+bx])/2-H0[m])*(p<1?1:Math.max(.12,1-(p-1)*1.6));
  if(e<E[m])e=E[m];if(i<np){const l=E[(ay+cy>>1)*N+(ax+cx>>1)],r=E[(by+cy>>1)*N+(bx+cx>>1)];if(l>e)e=l;if(r>e)e=r}E[m]=e}
 return E}
function terrain(max){const E=erreurs(),t=N-1;let tol=.0032,ix,V,T;
 for(let essai=0;essai<7;essai++){T=0;const cnt=(ax,ay,bx,by,cx,cy)=>{const mx=ax+bx>>1,my=ay+by>>1;if(Math.abs(ax-cx)+Math.abs(ay-cy)>1&&E[my*N+mx]>tol){cnt(cx,cy,ax,ay,mx,my);cnt(bx,by,cx,cy,mx,my)}else T++};cnt(0,0,t,t,t,0);cnt(t,t,0,0,0,t);if(T<=max)break;tol*=Math.min(1.8,Math.sqrt(T/max)*1.06)}
 const id=new Int32Array(N*N),I=new Uint32Array(T*3),P=[];let n=0,k=0;const s=(x,y)=>{const q=y*N+x;if(!id[q]){id[q]=++n;P.push(x/t*W-W/2,H0[q],y/t*H-H/2)}return id[q]-1};
 const go=(ax,ay,bx,by,cx,cy)=>{const mx=ax+bx>>1,my=ay+by>>1;if(Math.abs(ax-cx)+Math.abs(ay-cy)>1&&E[my*N+mx]>tol){go(cx,cy,ax,ay,mx,my);go(bx,by,cx,cy,mx,my)}else{I[k++]=s(ax,ay);I[k++]=s(bx,by);I[k++]=s(cx,cy)}};go(0,0,t,t,t,0);go(t,t,0,0,0,t);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setIndex(new THREE.BufferAttribute(I,1));API.tri=T;return g}

/* ---------- bruit repetable, en texture ---------- */
function bruitTex(){const n=256,d=new Uint8Array(n*n*4),pl=(f,s,o)=>{const a=new Float32Array(n*n);let am=1,tt=0;for(;o--;f*=2,am*=.55){tt+=am;for(let j=0;j<n;j++){const v=j/n*f,y=v|0,b=v-y,w=b*b*(3-2*b);for(let i=0;i<n;i++){const u=i/n*f,x=u|0,c=u-x,q=c*c*(3-2*c),X=(x+1)%f,Y=(y+1)%f;a[j*n+i]+=am*((hash(x+s,y)*(1-q)+hash(X+s,y)*q)*(1-w)+(hash(x+s,Y)*(1-q)+hash(X+s,Y)*q)*w)}}}return a.map(v=>v/tt)};
 const c=[pl(4,900,5),pl(16,1900,4),pl(8,2900,4)];for(let i=0;i<n*n;i++){d[i*4]=borneN((c[0][i]-.5)*1.7+.5,0,1)*255;d[i*4+1]=borneN((c[1][i]-.5)*1.7+.5,0,1)*255;d[i*4+2]=c[2][i]*255;d[i*4+3]=255}
 const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}

/* ---------- morceaux de shader communs ---------- */
const COMMUN=`
uniform float uT,uFlash;uniform vec3 uCam,uParis,uPuy,uSol;uniform vec4 uFeu;uniform vec2 uBr;uniform sampler2D uBruit,uOmb;uniform mat4 uMO;
const vec3 BRUME=vec3(.022,.016,.024);
// emprise du demon : 1 a Paris, 0 aux frontieres, avec des bords dechires
float mal(vec2 p){float d=distance(p,uParis.xz);float n=texture2D(uBruit,p*.11+.31).r-.5;return smoothstep(3.3,.45,d+n*1.9);}
// nappes de brouillard au ras du sol, posees a plusieurs hauteurs et decalees selon le regard
vec4 brouillard(vec3 w,vec3 V,float m){float s=0.,l=0.;for(int i=0;i<3;i++){float h=.035+.075*float(i)+m*.05*float(i);float dh=h-w.y;if(dh<=0.)continue;vec2 p=w.xz+V.xz/max(V.y,.22)*dh;float k=float(i);
  float n=texture2D(uBruit,p*(.155-.02*k)+vec2(uT*.0042,uT*(.0016-.0021*k))+k*.37).r*.62+texture2D(uBruit,p*.52+vec2(-uT*.0062,uT*.0035)+k*.19).g*.38;
  float a=smoothstep(.50-.15*m,.80-.12*m,n)*(.40+.26*m)*smoothstep(0.,.04,dh);l=mix(l,n,a);s=1.-(1.-s)*(1.-a);}
 vec3 c=mix(vec3(.066,.056,.070),vec3(.030,.027,.030),m)*(.62+.75*l);c+=vec3(.05,.20,.03)*exp(-distance(w.xz,uParis.xz)*1.7);c+=vec3(.55,.70,.60)*uFlash*exp(-distance(w,uParis)*1.2)*.8;return vec4(c,s*.92);}
vec3 etal(vec3 x){x*=1.12;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);x=clamp(x,0.,1.);float l=dot(x,vec3(.3,.59,.11));x=mix(vec3(l),x,.94);x=mix(x,x*vec3(.92,1.,1.10),1.-smoothstep(0.,.35,l));return pow(x,vec3(1./2.2));}
float nuage(vec2 p){float n=texture2D(uBruit,p*.048+vec2(uT*.0030,uT*.0011)).r*.7+texture2D(uBruit,p*.13+vec2(uT*.0042,-uT*.0008)).r*.3;return smoothstep(.34,.62,n);}
vec3 voile(vec3 c,vec3 w){float d=distance(w,uCam);{vec4 b=brouillard(w,normalize(uCam-w),mal(w.xz));c=mix(c,b.rgb,b.a);}float f=smoothstep(uBr.x,uBr.y,d)*.92;vec2 e=vec2(abs(w.x)/6.95,abs(w.z)/6.45);float n=texture2D(uBruit,w.xz*.09+uT*.002).r-.5;float b=smoothstep(.76,.985,max(e.x,e.y)+n*.16);return mix(c,BRUME,1.-(1.-f)*(1.-b));}
vec3 lueurs(vec3 w){vec3 c=vec3(0.);float d=distance(w,uParis+vec3(0.,.25,0.));c+=vec3(.16,.50,.07)*(.34*exp(-d*d*5.5)+.05*exp(-d*1.8))*(.9+.1*sin(uT*1.3));c+=vec3(.55,.75,.62)*uFlash*exp(-d*2.0);d=distance(w,uPuy);c+=vec3(1.,.27,.05)*.30*exp(-d*d*38.)*(.85+.15*sin(uT*2.1));d=distance(w,uFeu.xyz);c+=vec3(1.,.40,.09)*uFeu.w*exp(-d*d*11.);return c;}`;
const OMBRE=`
float ombre(vec3 w){vec3 q=(uMO*vec4(w,1.)).xyz*.5+.5;if(q.x<.01||q.y<.01||q.x>.99||q.y>.99||q.z>1.)return 1.;float s=0.;const float t=1./TAILLE;float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)*6.28;mat2 m=mat2(cos(r),sin(r),-sin(r),cos(r));
 for(int i=0;i<6;i++){float a=float(i)*2.4;vec2 o=m*vec2(cos(a),sin(a))*sqrt((float(i)+.5)/6.)*2.1*t;s+=step(q.z-BIAIS,texture2D(uOmb,q.xy+o).r);}
 vec2 b=smoothstep(vec2(.5),vec2(.44),abs(q.xy-.5));return mix(1.,s/6.,b.x*b.y);}`;
const mat=(vs,fs,o={},u={})=>new THREE.ShaderMaterial({uniforms:Object.assign({},G,u),vertexShader:vs,fragmentShader:'#define TAILLE 1024.\n#define BIAIS .0035\n'+COMMUN+OMBRE+fs,...o});

/* ---------- sol, mer et fleuves (un seul maillage) ---------- */
const VS_SOL=`varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const FS_SOL=`uniform sampler2D uSolT,uAux;varying vec3 vW;
void main(){vec2 uv=vec2(vW.x/14.+.5,.5-vW.z/13.);vec3 a=texture2D(uAux,uv).rgb;float sd=(a.r-.5)*.32,sr=(a.g-.5)*.05;vec3 c=texture2D(uSolT,uv).rgb;
 vec3 V=uCam-vW;float d=length(V);V/=d;float mer=smoothstep(.0025,-.0025,sd),eau=max(mer,smoothstep(-.0004,.0016,sr)*step(-.02,sd));
 float pr=smoothstep(9.,2.2,d);
 if(eau<.99){float g=texture2D(uBruit,vW.xz*2.3).g-.5,g2=texture2D(uBruit,vW.xz*7.9).g-.5,g3=texture2D(uBruit,vW.xz*24.).g-.5;c*=1.+(1.-eau)*(pr*(g*.35+g2*.45)+smoothstep(4.5,1.6,d)*g3*.75);float gy=texture2D(uBruit,vec2((vW.x-vW.z)*1.7,vW.y*7.)).g-.5;c*=1.+(1.-eau)*gy*1.1*smoothstep(.10,.30,vW.y)*smoothstep(8.,2.5,d);}
 if(eau>.01){vec2 p=vW.xz;float e=.012;vec2 q1=p*.62+vec2(uT*.006,uT*.004),q2=p*1.9-vec2(uT*.010,uT*.003),q3=p*6.1+vec2(-uT*.012,uT*.02);
  #define VAG(o) (texture2D(uBruit,q1+o*.62).b*1.5+texture2D(uBruit,q2+o*1.9).b*.55+texture2D(uBruit,q3+o*6.1).b*.16*pr)
  float h0=VAG(vec2(0.)),hx=VAG(vec2(e,0.)),hz=VAG(vec2(0.,e));float at=mix(.35,1.,mer)*7./(1.+d*.42);vec3 n=normalize(vec3((h0-hx)*at,1.,(h0-hz)*at));
  float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 r=reflect(-V,n);float so=max(dot(r,normalize(vec3(uSol.x,uSol.y*.62,uSol.z))),0.);
  vec3 ciel=mix(vec3(.20,.17,.17),vec3(.10,.13,.19),clamp(r.y,0.,1.));ciel+=vec3(.75,.42,.22)*pow(so,5.)*.40;
  vec3 m=c*(.82+.5*(h0-1.1))+ciel*fr*1.25+vec3(1.,.72,.50)*(pow(so,90.)*.75*smoothstep(16.,5.,d)+pow(so,18.)*.06);
  float k=-sd,nz=texture2D(uBruit,p*3.1+uT*.01).g,nl=texture2D(uBruit,p*.8).r;
  float ph=k*62.+uT*.55+nz*2.6+nl*5.;float ec=smoothstep(.80,1.,sin(ph))*smoothstep(.050,.006,k)*smoothstep(.32,.62,nz)*.55+smoothstep(.0085,.0,k)*smoothstep(.25,.6,nz)*.62;
  float mo=smoothstep(.72,.90,texture2D(uBruit,p*2.2+vec2(uT*.012,0.)).b)*.035*smoothstep(9.,4.,d);
  m+=vec3(.50,.52,.53)*(ec+mo)*mer;c=mix(c,m,eau);}
 float nb=nuage(vW.xz);c*=mix(vec3(1.),vec3(.52,.56,.66),nb*.85);
 c*=mix(vec3(.36,.40,.50),vec3(1.),ombre(vW));
 // terre maudite : cendre, veines noires, crevasses ardentes pres de Paris
 float mm=mal(vW.xz);{float t=1.-.85*eau;float li=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(li)*vec3(.92,.84,.86),.30+.60*mm);c*=mix(.64,.17,mm)*(1.-.34*eau);
  float r1=abs(texture2D(uBruit,vW.xz*.16+.13).r-.5),r2=abs(texture2D(uBruit,vW.xz*.41+.57).g-.5);float ve=smoothstep(.030,.0,r1)*.8+smoothstep(.022,.0,r2)*.5;c*=1.-t*clamp(ve,0.,1.)*(.32+.5*mm)*smoothstep(.02,.35,mm+.10);
  float cr=smoothstep(.0085,.0,r1)+smoothstep(.0060,.0,r2)*.8;float pu=.65+.35*sin(uT*.9+vW.x*3.+vW.z*2.);c+=vec3(1.25,.17,.025)*cr*t*smoothstep(.30,.75,mm)*pu;}
 c+=lueurs(vW)*(.35+c*5.5)*(1.-.4*eau);
 float br=a.b*smoothstep(.30,.72,texture2D(uBruit,vW.xz*.23+vec2(uT*.004,-uT*.002)).r*.65+texture2D(uBruit,vW.xz*.9+vec2(-uT*.006,0.)).g*.35);c=mix(c,vec3(.20,.205,.225),clamp(br*.30,0.,.35));
 gl_FragColor=vec4(etal(voile(c,vW)),1.);}`;

/* ---------- constructions : tout est fusionne dans un seul maillage ---------- */
// tuiles de carte_atlas.jpg
const T={ardoise:0,tuile:1,chaume:2,pierre:3,colombage:4,noire:5,brule:6,bois:7,fpierre:8,fcolomb:9,fer:10,toile:11,roche:12,fnoire:13,pave:14,uni:15};
function Bati(RAN=4){const P=[],Nn=[],U=[],C=[],pile=[[0,0,0,0,1]];
 const tr=(x,y,z)=>{for(let i=pile.length-1;i>=0;i--){const[a,b,c,r,s]=pile[i],co=Math.cos(r),si=Math.sin(r);x*=s;y*=s;z*=s;const X=x*co+z*si,Z=-x*si+z*co;x=X+a;y+=b;z=Z+c}return[x,y,z]};
 const tri=(a,b,c,ua,ub,uc,t,cl,g=0,nn)=>{const A=tr(...a),B=tr(...b),D=tr(...c),e=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],f=[D[0]-A[0],D[1]-A[1],D[2]-A[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);
  [[A,ua,a],[B,ub,b],[D,uc,c]].forEach(([p,u,q])=>{P.push(...p);if(nn){const o=tr(0,0,0),w=tr(...nn[[a,b,c].indexOf(q)]),m=[w[0]-o[0],w[1]-o[1],w[2]-o[2]],l=Math.hypot(...m)||1;Nn.push(m[0]/l,m[1]/l,m[2]/l)}else Nn.push(...n);U.push((t%4+.03+.94*u[0])/4,1-((t>>2)+.03+.94*u[1])/RAN);const o=q[3]==null?1:q[3];C.push(cl[0]*o,cl[1]*o,cl[2]*o,g)})};
 const quad=(a,b,c,d,t,cl=[1,1,1],g=0,u=1,v=1)=>{tri(a,b,c,[0,v],[u,v],[u,0],t,cl,g);tri(a,c,d,[0,v],[u,0],[0,0],t,cl,g)};
 const o={P,Nn,U,C,quad,tri,
 dans(x,y,z,r,s,f){pile.push([x,y,z,r,s]);f();pile.pop()},
 boite(x,y,z,l,h,p,t,cl=[1,1,1],o={}){const a=x-l/2,b=x+l/2,c=z-p/2,d=z+p/2,e=y+h,B=.52,tt=o.faces||[t,t,t,t],g=i=>o.g?o.g[i]:(tt[i]==8||tt[i]==9||tt[i]==13)?1:0,U_=o.u||1,V_=o.v||1;
  quad([a,y,d,B],[b,y,d,B],[b,e,d],[a,e,d],tt[0],cl,g(0),U_,V_);quad([b,y,d,B],[b,y,c,B],[b,e,c],[b,e,d],tt[1],cl,g(1),U_,V_);quad([b,y,c,B],[a,y,c,B],[a,e,c],[b,e,c],tt[2],cl,g(2),U_,V_);quad([a,y,c,B],[a,y,d,B],[a,e,d],[a,e,c],tt[3],cl,g(3),U_,V_);quad([a,e,d],[b,e,d],[b,e,c],[a,e,c],o.haut==null?t:o.haut,cl,0,U_,V_)},
 cyl(x,y,z,r0,r1,h,n,t,cl=[1,1,1],o={}){const g=t==8||t==9||t==13?1:0;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,m=k=>{k=k/n*2;return k>1?2-k:k},p=(q,r,yy,ao)=>[x+Math.cos(q)*r,yy,z+Math.sin(q)*r,ao],ua=m(i),ub=m(i+1);
   if(r1>1e-4){tri(p(b,r0,y,.55),p(a,r0,y,.55),p(a,r1,y+h,1),[ub,1],[ua,1],[ua,0],t,cl,g);tri(p(b,r0,y,.55),p(a,r1,y+h,1),p(b,r1,y+h,1),[ub,1],[ua,0],[ub,0],t,cl,g);if(o.haut!=null)tri(p(b,r1,y+h),p(a,r1,y+h),[x,y+h,z],[.1,.1],[.9,.1],[.5,.9],o.haut,cl)}
   else tri(p(b,r0,y,.8),p(a,r0,y,.8),[x,y+h,z],[ub,1],[ua,1],[(ua+ub)/2,0],t,cl,g)}},
 toit(x,y,z,l,h,p,t,cl=[1,1,1],mur=T.colombage){const d=.13*p,a=x-l/2-d*.6,b=x+l/2+d*.6,e=y-h*.22,f=z+p/2+d,g=z-p/2-d,k=y+h;quad([a,e,f,.8],[b,e,f,.8],[b,k,z],[a,k,z],t,cl);quad([b,e,g,.8],[a,e,g,.8],[a,k,z],[b,k,z],t,cl);const A=x-l/2,B=x+l/2;tri([B,y,z+p/2],[B,y,z-p/2],[B,k*.985+y*.015,z],[0,1],[1,1],[.5,.2],mur,[.9,.9,.9]);tri([A,y,z-p/2],[A,y,z+p/2],[A,k*.985+y*.015,z],[0,1],[1,1],[.5,.2],mur,[.9,.9,.9]);
  if(!o.nu)tri([b,e,f],[b,e,g],[b,k,z],[.1,.9],[.9,.9],[.5,.1],T.bois,[.4,.4,.4]);if(!o.nu)tri([a,e,g],[a,e,f],[a,k,z],[.1,.9],[.9,.9],[.5,.1],T.bois,[.4,.4,.4])},
 poutre(a,b,r,t=T.fer,cl=[1,1,1]){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d);d.forEach((v,i)=>d[i]=v/l);const h=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],u=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]],m=Math.hypot(...u);u.forEach((v,i)=>u[i]=v/m);const w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],q=(p,i)=>{const c=Math.cos(i*2.0944)*r,s=Math.sin(i*2.0944)*r;return[p[0]+u[0]*c+w[0]*s,p[1]+u[1]*c+w[1]*s,p[2]+u[2]*c+w[2]*s]};for(let i=0;i<3;i++)quad(q(a,i),q(a,i+1),q(b,i+1),q(b,i),t,cl)},
 rocher(x,y,z,r,h,gr,cl=[1,1,1],o={}){const n=o.n||12,m=o.m||6,pt=[];for(let j=0;j<=m;j++){const L=[],k=j/m;for(let i=0;i<=n;i++){const a=(i%n)/n*2*PI,b=1+(hash(i%n+gr*31,j+gr)-.5)*(o.irr||.5),c=Math.pow(1-k,o.p||.62)*(1+.10*Math.sin(a*3+gr))*b;L.push([x+Math.cos(a)*r*c,y+h*(k+(j&&j<m?(hash(i%n+gr*7,j+99)-.5)*.16:0)),z+Math.sin(a)*r*c*(o.pl||1),.5+.5*k])}pt.push(L)}
  const no=pt.map((L,j)=>L.map((_,i)=>{const i0=(i+n-1)%n,i1=(i+1)%n,A=pt[j][i0],B=pt[j][i1],C=pt[Math.max(0,j-1)][i%n],D=pt[Math.min(m,j+1)][i%n],e=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],f=[D[0]-C[0],D[1]-C[1],D[2]-C[2]],k=[f[1]*e[2]-f[2]*e[1],f[2]*e[0]-f[0]*e[2],f[0]*e[1]-f[1]*e[0]];return j==m?[0,1,0]:k}));
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const u=i%2,a=pt[j][i+1],b=pt[j][i],c=pt[j+1][i],d=pt[j+1][i+1];const A=no[j][i+1],B_=no[j][i],C_=no[j+1][i],D_=no[j+1][i+1];tri(a,b,c,[u,j%2],[1-u,j%2],[1-u,1-j%2],T.roche,cl,0,[A,B_,C_]);tri(a,c,d,[u,j%2],[1-u,1-j%2],[u,1-j%2],T.roche,cl,0,[A,C_,D_])}},
 maison(x,z,r,s,g=1,st={}){const h1=hash(g,5),h2=hash(g,6),h3=hash(g,7),l=(.052+.022*h1)*s,p=(.036+.008*h2)*s,h=(.030+.020*h3)*s,to=st.toit!=null?st.toit:[T.ardoise,T.ardoise,T.tuile,T.chaume][h2*4|0],mu=st.mur!=null?st.mur:h1>.45?T.colombage:T.pierre,fe=mu==T.pierre?T.fpierre:mu==T.noire?T.fnoire:mu==T.brule?T.brule:T.fcolomb,k=.78+.3*h3,cl=[k,k*.97,k*.93],a=hash(g,8),b=hash(g,9);
  o.dans(x,st.y||0,z,r,1,()=>{if(st.ruine){const e=.0055*s,H=(i,k)=>h*(.35+1.15*hash(g*3+i,k)),W_=(x1,z1,x2,z2,i)=>{const q=4,dx=(x2-x1)/q,dz=(z2-z1)/q;for(let j=0;j<q;j++){const hh=H(i*5+j,11);if(hh<h*.5&&j)continue;o.boite(x1+dx*(j+.5),0,z1+dz*(j+.5),Math.abs(dx)||e,hh,Math.abs(dz)||e,mu,cl)}};W_(-l/2,p/2,l/2,p/2,1);W_(-l/2,-p/2,l/2,-p/2,2);W_(-l/2,-p/2,-l/2,p/2,3);W_(l/2,-p/2,l/2,p/2,4);
   for(let j=0;j<3;j++)o.poutre([-l*.45+j*l*.35,h*.25,-p*.45],[-l*.3+j*l*.3,h*(.9+.7*hash(g,j+20)),p*.35],.0021*s,T.brule,[.6,.6,.6]);if(h1>.6)o.boite(0,0,0,l*.5,h*.14,p*.5,T.brule,[2.2,1.,.5]);return}
   o.boite(0,0,0,l,h,p,mu,cl,{faces:[a>.45?fe:mu,mu,b>.55?fe:mu,a>.7?fe:mu]});if(0){o.boite(l*.3,h,0,l*.4,h*.7*h2,p,mu,[.6,.6,.6]);o.poutre([-l*.5,h,-p*.4],[l*.2,h*1.7,p*.1],.0022*s,T.brule);o.poutre([-l*.2,h*.6,p*.5],[l*.1,h*1.8,-p*.2],.0022*s,T.brule);return}
   const k2=.72+.3*h1;o.toit(0,h,0,l,p*(.72+.3*h2),p,to,to==T.ardoise?[k2*1.02,k2*.97,k2*.90]:[k2,k2,k2],mu);if(h3>.35)o.boite(l*.27,h,-p*.15,.0085*s,p*.95,.0085*s,T.pierre,[.55,.52,.5])})},
 tour(x,z,r,h,st={}){const mu=st.mur!=null?st.mur:T.pierre,cl=st.cl||[.9,.88,.85],y=st.y||0,n=st.n||10;o.cyl(x,y,z,r*1.12,r,h,n,mu,cl);o.cyl(x,y+h,z,r*1.0,r*1.2,r*.35,n,mu,cl);o.cyl(x,y+h+r*.35,z,r*1.2,r*1.2,r*.28,n,mu,cl,{haut:T.pave});
  if(st.toit!==false)o.cyl(x,y+h+r*.63,z,r*1.34,0,r*(st.pointe||2.6),n,st.toit==null?T.ardoise:st.toit,st.ct||[.86,.81,.76]);else for(let i=0;i<n;i+=2){const a=(i+.5)/n*2*PI;o.boite(x+Math.cos(a)*r*1.08,y+h+r*.63,z+Math.sin(a)*r*1.08,r*.34,r*.32,r*.34,mu,cl)}
  if(st.lum!==false)for(const a of[.6,2.7,4.6]){const c=Math.cos(a),s=Math.sin(a),e=r*1.10;o.dans(x+c*e,y+h*.68,z+s*e,-a+PI/2,1,()=>quad([-r*.16,0,0],[r*.16,0,0],[r*.16,r*.5,0],[-r*.16,r*.5,0],T.uni,st.vert?[.25,.9,.15]:[.95,.50,.17],1))}},
 mur(a,b,h,e,t=T.pierre,cl=[.85,.83,.8],y=0){const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),r=Math.atan2(-dz,dx),n=Math.max(1,Math.round(l/.09));o.dans((a[0]+b[0])/2,y,(a[1]+b[1])/2,r,1,()=>{for(let i=0;i<n;i++)o.boite((i+.5-n/2)*l/n,0,0,l/n,h,e,t,cl);const m=Math.round(l/.018);for(let i=0;i<m;i+=2)o.boite((i+.5-m/2)*l/m,h,e*.32,l/m,h*.16,e*.34,t,cl)})},
 enceinte(n,r,h,rt,st={}){const p=[];for(let i=0;i<n;i++){const a=i/n*2*PI+(st.a||.3),q=r*(1+(hash(i,st.g||3)-.5)*.16);p.push([Math.cos(a)*q,Math.sin(a)*q*(st.pl||.86)])}p.forEach((q,i)=>{o.mur(q,p[(i+1)%n],h,.012,st.mur,st.cl,st.y);o.tour(q[0],q[1],rt,h*1.45,{...st,lum:i%2==0})})},
 eglise(x,z,r,s,st={}){const m=st.mur||T.pierre,f=m==T.noire?T.fnoire:T.fpierre;o.dans(x,st.y||0,z,r,s,()=>{o.boite(0,0,0,.10,.05,.042,m,[.9,.9,.9],{faces:[f,m,f,m]});o.toit(0,.05,0,.10,.04,.042,T.ardoise,[.9,.85,.8],m);o.boite(-.062,0,0,.032,.105,.032,m,[.9,.9,.9],{faces:[m,m,m,f]});o.cyl(-.062,.105,0,.026,0,.085,4,T.ardoise,[.86,.81,.76]);o.cyl(.05,0,0,.021,.021,.045,8,m,[.85,.85,.85]);o.cyl(.05,.045,0,.024,0,.028,8,T.ardoise)})}};
 return o}
const anneau=(n,r,g,f)=>{for(let i=0;i<n;i++){const a=i/n*2*PI+hash(i,g)*.5,q=r*(.86+.3*hash(i,g+1));f(Math.cos(a)*q,Math.sin(a)*q,-a+PI/2+(hash(i,g+2)-.5)*.5,i+g*13)}};
function modele(B,k,t){const M={
 village(){anneau(6,.055,2,(x,z,r,g)=>B.maison(x,z,r,.85,g));anneau(11,.125,3,(x,z,r,g)=>B.maison(x,z,r,.8,g));B.eglise(.0,.0,.5,.95);if(k=='lyon'){anneau(12,.185,4,(x,z,r,g)=>B.maison(x,z,r,.78,g,{toit:T.tuile}));B.tour(.12,.10,.016,.10);B.tour(-.13,.06,.016,.09)}if(k=='dijon')B.enceinte(8,.175,.032,.015);if(k=='bordeaux')anneau(8,.18,5,(x,z,r,g)=>B.maison(x,z,r,.8,g,{mur:T.pierre,toit:T.tuile}));
  if(k=='quimper'){for(const x of[-.05,.05])B.boite(x,0,.19,.014,.010,.11,T.bois)}if(k=='reims'){B.dans(0,0,0,0,1,()=>B.eglise(.02,-.02,1.9,1.5))}},
 chateau(){
  if(k=='msm'){B.rocher(0,-.02,0,.165,.17,3,[.95,.92,.9],{p:.55,n:16,irr:.28});B.enceinte(9,.165,.026,.013,{g:4,pl:.95});[[13,.128,.045,.72],[10,.092,.088,.66],[7,.062,.125,.6]].forEach(([n,r,y,s],i)=>anneau(n,r,20+i,(x,z,a,g)=>B.maison(x,z,a,s,g,{y,toit:T.ardoise,mur:T.pierre})));B.cyl(0,.12,0,.050,.045,.05,9,T.pierre,[.9,.88,.85]);B.dans(0,.165,0,.6,1,()=>{B.boite(0,0,0,.085,.045,.036,T.pierre,[1,1,1],{faces:[8,3,8,3]});B.toit(0,.045,0,.085,.032,.036,T.ardoise);B.boite(-.005,.03,0,.03,.075,.03,T.pierre,[1,1,1],{faces:[8,8,8,8]});B.cyl(-.005,.105,0,.022,0,.13,6,T.ardoise,[.9,.86,.82])});return}
  if(k=='carcassonne'){B.enceinte(15,.20,.030,.0145,{toit:T.ardoise,g:5});B.enceinte(11,.150,.050,.0165,{g:6});B.dans(.02,0,-.01,0,1,()=>{B.boite(0,0,0,.09,.07,.07,T.noire,[1.1,1.05,1],{faces:[13,13,5,5]});for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])B.tour(x*.045,z*.036,.015,.095)});anneau(9,.105,7,(x,z,r,g)=>B.maison(x,z,r,.62,g,{toit:T.tuile}));return}
  if(k=='corse'){B.rocher(0,-.03,0,.20,.10,8,[1.1,1,.92],{p:.35,n:15,irr:.3});B.enceinte(6,.115,.05,.022,{y:.055,toit:false,g:9,cl:[1,.92,.82]});B.dans(0,.06,0,.4,1,()=>{B.boite(0,0,0,.08,.08,.06,T.pierre,[1,.92,.82],{faces:[8,3,8,3]});B.tour(.03,-.01,.024,.14,{toit:false,cl:[1,.92,.82]})});anneau(6,.075,10,(x,z,r,g)=>B.maison(x,z,r,.6,g,{y:.055,toit:T.tuile,mur:T.pierre}));return}
  const br=k=='toulouse',cl=br?[1.02,.70,.56]:[.95,.9,.82];B.enceinte(br?9:7,.165,.036,.017,{cl,toit:br?T.tuile:T.ardoise,g:11});B.dans(0,0,0,.25,1,()=>{B.boite(0,0,0,.075,.075,.06,T.pierre,cl,{faces:[8,3,8,3]});B.toit(0,.075,0,.075,.035,.06,br?T.tuile:T.ardoise,[1,1,1],T.pierre);B.tour(.045,.03,.018,.125,{cl});B.tour(-.045,-.03,.016,.10,{cl})});anneau(11,.115,12,(x,z,r,g)=>B.maison(x,z,r,.7,g,{toit:br||hash(g,3)>.4?T.tuile:T.ardoise}));
  if(k=='marseille')for(let i=0;i<16;i++){const a=.5+i*.14;B.poutre([Math.cos(a)*.205,0,Math.sin(a)*.18],[Math.cos(a+.1)*.215,.034,Math.sin(a-.12)*.19],.004,T.bois)}},
 tour(){const cl=[.62,.60,.66];B.enceinte(7,.15,.034,.016,{mur:T.noire,cl,vert:true,g:14,ct:[.5,.5,.6]});B.cyl(0,0,0,.062,.050,.055,8,T.noire,cl);B.cyl(0,.055,0,.046,.038,.10,8,T.fnoire,cl);B.cyl(0,.155,0,.038,.036,.08,8,T.noire,cl);B.cyl(0,.235,0,.036,.052,.02,8,T.noire,cl);B.cyl(0,.255,0,.052,.052,.012,8,T.noire,cl);B.cyl(0,.267,0,.046,0,.115,8,T.ardoise,[.52,.50,.52]);for(let i=0;i<4;i++){const a=i*PI/2+.4;B.cyl(Math.cos(a)*.05,.20,Math.sin(a)*.05,.010,.013,.055,6,T.noire,cl);B.cyl(Math.cos(a)*.05,.255,Math.sin(a)*.05,.017,0,.055,6,T.ardoise,[.52,.50,.52])}anneau(9,.105,15,(x,z,r,g)=>B.maison(x,z,r,.75,g,{toit:T.ardoise,mur:T.noire}))},
 camp(){const te=(x,z,r,h,c)=>{B.cyl(x,0,z,r,r*.96,h*.32,8,T.toile,c);B.cyl(x,h*.32,z,r*1.12,0,h*.68,8,T.toile,c);B.poutre([x,h,z],[x,h*1.35,z],.0018,T.bois);B.tri([x,h*1.35,z],[x,h*1.2,z],[x+r*.9,h*1.27,z+.004],[0,0],[0,1],[1,.5],T.toile,[.75,.2,.16])};te(-.085,-.055,.042,.085,[.72,.76,.86]);te(.075,-.075,.050,.105,[.86,.55,.46]);te(.105,.045,.036,.075,[.86,.80,.66]);te(-.035,.105,.038,.075,[.62,.72,.58]);te(-.125,.05,.034,.07,[.84,.78,.68]);
  for(let i=0;i<46;i++){const a=i/46*2*PI;if(Math.abs(a-1.2)<.18||Math.abs(a-4.3)<.18)continue;const r=.172+.004*hash(i,3);B.poutre([Math.cos(a)*r,-.01,Math.sin(a)*r],[Math.cos(a)*r*1.02,.030+.008*hash(i,4),Math.sin(a)*r*1.02],.0052,T.bois,[.9,.85,.8])}for(const a of[1.0,1.42])B.dans(Math.cos(a)*.178,0,Math.sin(a)*.178,-a,1,()=>{B.boite(0,.05,0,.026,.016,.026,T.bois);for(const[x,z]of[[1,1],[1,-1],[-1,1],[-1,-1]])B.poutre([x*.012,0,z*.012],[x*.010,.066,z*.010],.002,T.bois);B.cyl(0,.076,0,.022,0,.022,4,T.chaume)});
  B.cyl(0,0,0,.030,.028,.007,12,T.pave,[.8,.8,.8],{haut:T.pave});for(let i=0;i<5;i++){const a=i*1.257;B.poutre([Math.cos(a)*.014,.006,Math.sin(a)*.014],[0,.026,0],.0028,T.brule)}for(let i=0;i<4;i++){const a=i*1.6+.5;B.boite(Math.cos(a)*.055,0,Math.sin(a)*.055,.02,.010,.010,T.bois)}},
 menhir(){for(let i=0;i<11;i++){const a=i/11*2*PI,h=.055+.045*hash(i,8);B.dans(Math.cos(a)*.125,-.008,Math.sin(a)*.125,-a+(hash(i,9)-.5)*.5,1,()=>B.rocher(0,0,0,.016,h,i+40,[1.15,1.15,1.15],{n:6,m:4,p:.30,pl:.6,irr:.22}))}for(let i=0;i<3;i++){const a=i*2.1+.4;B.dans(Math.cos(a)*.055,0,Math.sin(a)*.055,-a,1,()=>{B.boite(0,0,-.02,.014,.062,.011,T.roche,[1.2,1.2,1.2]);B.boite(0,0,.02,.014,.062,.011,T.roche,[1.2,1.2,1.2]);B.boite(0,.062,0,.019,.012,.062,T.roche,[1.3,1.3,1.3])})}B.cyl(0,0,0,.024,.020,.014,8,T.roche,[1.1,1.1,1.1],{haut:T.roche});B.cyl(0,.0145,0,.013,.013,.0015,8,T.uni,[.25,.95,.22],{haut:T.uni})},
 grotte(){const cl=k=='alpes'?[.92,.96,1.06]:[1.0,.96,.92];B.rocher(-.02,-.03,-.055,.13,.20,5+k.length,cl,{n:14,m:8,p:.75,irr:.42});B.rocher(.09,-.03,-.03,.085,.12,9,cl,{irr:.5});B.rocher(-.12,-.02,.005,.065,.085,11,cl,{irr:.5});B.rocher(.055,-.01,.075,.028,.035,12,cl);
  B.dans(-.005,0,.072,0,1,()=>{B.cyl(0,-.03,-.01,.040,.036,.068,7,T.roche,[.85,.8,.78]);const n=9,q=[];for(let i=0;i<=n;i++){const a=i/n*PI;q.push([-Math.cos(a)*.024,Math.sin(a)*.040+.002,.030])}for(let i=0;i<n;i++)B.tri([0,.0,.030],q[i+1],q[i],[.5,.9],[.6,.2],[.4,.2],T.uni,[.012,.010,.010]);for(let i=0;i<n;i++)B.poutre(q[i],q[i+1],.0055,T.roche,[1.25,1.2,1.15])});for(const x of[-.043,.036]){B.poutre([x,0,.115],[x,.026,.115],.0018,T.bois);B.cyl(x,.026,.115,.0035,0,.012,5,T.uni,[1.3,.62,.16]);for(let i=0;i<B.C.length;i++);}
  if(k=='cata')for(let i=0;i<7;i++){B.dans(-.10+.034*i,0,.135+.012*(i%2),.2*(i%3),1,()=>B.boite(0,0,0,.010,.017+.006*(i%2),.004,T.roche,[1.2,1.2,1.2]))}if(k=='gevaudan')for(let i=0;i<6;i++){const a=i*.9;B.poutre([Math.cos(a)*.13,0,.06+Math.sin(a)*.09],[Math.cos(a)*.13+.02,.012,.06+Math.sin(a)*.09+.02],.0024,T.toile)}},
 beffroi(){B.boite(0,0,0,.060,.20,.060,T.pierre,[.95,.86,.74],{faces:[8,3,8,3]});B.boite(0,.20,0,.072,.014,.072,T.pierre,[.8,.72,.62]);for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])B.tour(x*.030,z*.030,.0085,.028,{y:.214,lum:false,n:6});B.boite(0,.214,0,.042,.055,.042,T.pierre,[.95,.86,.74],{faces:[8,8,8,8]});B.cyl(0,.269,0,.032,.014,.030,8,T.ardoise);B.cyl(0,.299,0,.013,.013,.018,8,T.pierre);B.cyl(0,.317,0,.017,0,.050,8,T.ardoise);B.dans(.0,0,.0,.12,1,()=>{B.boite(.075,0,0,.085,.055,.05,T.colombage,[.95,.9,.85],{faces:[9,4,9,4]});B.toit(.075,.055,0,.085,.04,.05,T.ardoise)});anneau(14,.150,16,(x,z,r,g)=>B.maison(x,z,r,.9,g,{toit:hash(g,2)>.5?T.tuile:T.ardoise}))},
 cathedrale(){const c=[1.05,.80,.68],n=T.noire;B.dans(0,0,0,.35,1.15,()=>{B.boite(.02,0,0,.20,.075,.052,n,c,{faces:[13,13,13,5]});B.toit(.02,.075,0,.20,.055,.052,T.ardoise,[.84,.79,.75],n);for(const z of[-1,1]){B.boite(.02,0,z*.044,.19,.036,.036,n,c,{faces:[z>0?13:5,5,z<0?13:5,5]});B.quad([-.075,.036,z>0?.064:-.024,.8],[.115,.036,z>0?.064:-.024,.8],[.115,.054,z>0?.024:-.064],[-.075,.054,z>0?.024:-.064],T.ardoise,[.80,.76,.72]);for(let i=0;i<7;i++){const x=-.06+.028*i;B.boite(x,0,z*.070,.006,.056,.010,n,c);B.cyl(x,.056,z*.070,.0055,0,.018,4,n,c);B.poutre([x,.050,z*.068],[x,.072,z*.028],.0026,n,c)}}
   B.boite(.05,0,0,.045,.075,.135,n,c,{faces:[13,5,13,5]});B.dans(.05,0,0,PI/2,1,()=>B.toit(0,.075,0,.135,.05,.045,T.ardoise,[.84,.79,.75],n));B.boite(-.098,0,0,.046,.13,.100,n,c,{faces:[13,5,13,13]});B.boite(-.098,.13,.026,.040,.055,.040,n,c,{faces:[13,13,13,13]});B.boite(-.098,.13,-.026,.040,.014,.040,n,c);
   B.cyl(-.098,.185,.026,.021,.016,.045,8,T.fnoire,c);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;B.cyl(-.098+Math.cos(a)*.024,.185,.026+Math.sin(a)*.024,.005,.004,.04,5,n,c);B.cyl(-.098+Math.cos(a)*.024,.225,.026+Math.sin(a)*.024,.006,0,.02,5,n,c)}B.cyl(-.098,.230,.026,.019,.008,.05,8,n,c);B.cyl(-.098,.280,.026,.009,0,.060,8,n,c);B.cyl(.115,0,0,.026,.026,.066,8,T.fnoire,c);B.cyl(.115,.066,0,.029,0,.042,8,T.ardoise,[.84,.79,.75])});
  anneau(15,.180,17,(x,z,r,g)=>B.maison(x,z,r,.85,g,{toit:hash(g,2)>.35?T.tuile:T.ardoise,mur:T.colombage}))},
 port(){const s=k=='nice'||k=='marseille'?-1:-1;anneau(8,.075,18,(x,z,r,g)=>B.maison(x,z-.03,r,.85,g));anneau(9,.135,19,(x,z,r,g)=>{if(z<.05)B.maison(x,z-.02,r,.8,g)});B.eglise(-.01,-.05,.2,.8);for(const x of[-.08,.08])B.tour(x,.12,.022,.085,{toit:x<0?null:T.ardoise,cl:[.95,.92,.86]});
  for(const x of[-.028,.03]){B.boite(x,.004,.155,.014,.006,.13,T.bois);for(let i=0;i<5;i++)B.poutre([x+.007,-.02,.10+.027*i],[x+.007,.014,.10+.027*i],.002,T.bois)}if(k=='nantes'){B.boite(.0,.0,.075,.055,.030,.030,T.bois);B.poutre([-.03,0,.09],[0,.095,.09],.003,T.bois);B.poutre([.03,0,.09],[0,.095,.09],.003,T.bois);B.poutre([0,.09,.09],[.05,.06,.12],.002,T.bois)}else B.poutre([-.08,.05,.12],[.08,.05,.12],.0014,T.fer);
  if(k=='rochelle'){B.cyl(.145,0,.03,.017,.013,.10,8,T.pierre,[.95,.92,.86]);B.cyl(.145,.10,.03,.014,0,.075,8,T.pierre,[.85,.82,.78])}},
 ruines(){const p=[.80,.86,.78],v=[.45,.62,.36];B.cyl(0,-.01,0,.115,.112,.014,14,T.pave,[.6,.68,.58],{haut:T.pave});
  // serre brisee : cercles et montants de fer
  for(let i=0;i<12;i++){if(i==3||i==4||i==8)continue;const a=i/12*2*PI,f=t=>[Math.cos(a)*.088*Math.cos(t),.012+.098*Math.sin(t),Math.sin(a)*.088*Math.cos(t)],m=i%3==1?4:6;for(let j=0;j<m;j++)B.poutre(f(j/6*PI/2),f((j+1)/6*PI/2),.0026,T.fer,v)}
  for(const[t,n]of[[0,12],[.62,9],[1.1,12]])for(let i=0;i<n;i++){const q=i=>[Math.cos(i/12*2*PI)*.088*Math.cos(t),.012+.098*Math.sin(t),Math.sin(i/12*2*PI)*.088*Math.cos(t)];B.poutre(q(i),q(i+1),.0022,T.fer,v)}
  // l'arbre lumineux au centre, les fioles
  B.cyl(0,.004,0,.016,.006,.055,7,T.bois,[.6,.75,.5]);for(let i=0;i<9;i++){const a=i*.698+.2,h=.038+.030*hash(i,4);B.poutre([0,h*.8,0],[Math.cos(a)*.034,h+.018,Math.sin(a)*.034],.0022,T.bois,[.6,.75,.5]);B.cyl(Math.cos(a)*.034,h+.014,Math.sin(a)*.034,.0065,.0,.012,5,T.uni,[.25,1.05,.30])}
  // murs ecroules, colonnes, arches
  for(let i=0;i<9;i++){const a=i*.62+.4,r=.165+.02*hash(i,3),l=.052;B.dans(Math.cos(a)*r,-.004,Math.sin(a)*r,-a+PI/2,1,()=>{for(let j=0;j<4;j++)B.boite(-l*.5+l*(j+.5)/4,0,0,l/4*1.02,.016+.055*hash(i*4+j,9),.013,T.pierre,p)})}
  for(let i=0;i<8;i++){const a=i*.785+.1,x=Math.cos(a)*.135,z=Math.sin(a)*.135,h=.03+.07*hash(i,12);B.cyl(x,0,z,.0095,.0085,h,8,T.pierre,p,{haut:T.pierre});if(h>.075)B.boite(x,h,z,.022,.008,.022,T.pierre,p)}
  B.tour(-.15,-.11,.026,.115,{toit:false,cl:p,vert:true});B.boite(-.15,.10,-.11,.02,.05,.02,T.pierre,p);B.dans(.13,0,.13,.6,1,()=>{B.boite(-.02,0,0,.011,.075,.012,T.pierre,p);B.boite(.02,0,0,.011,.075,.012,T.pierre,p);B.boite(0,.072,0,.06,.013,.014,T.pierre,p)});
  for(let i=0;i<30;i++){const a=hash(i,51)*6.28,r=.10+.13*hash(i,52);B.cyl(Math.cos(a)*r,0,Math.sin(a)*r,.0042,.0,.013+.012*hash(i,53),4,T.uni,i%3?[.10,.42,.12]:[.32,1.1,.34])}},
 volcan(){for(let i=0;i<7;i++){const a=i*.9+.2;B.rocher(Math.cos(a)*.075,haut(xy(k)[0]+Math.cos(a)*.075,xy(k)[1]-Math.sin(a)*.075)-haut(...xy(k))-.02,Math.sin(a)*.075,.020+.012*hash(i,2),.05+.035*hash(i,3),i+60,[.55,.48,.46],{n:7,m:4,irr:.6})}},
 bourg(){const s=k*7;anneau(5,.045,s,(x,z,r,g)=>B.maison(x,z,r,.66,g));anneau(6,.082,s+3,(x,z,r,g)=>{if(hash(g,4)>.25)B.maison(x,z,r,.6,g)});B.eglise(0,0,hash(s,1)*6,.62)},
 paris(){const c=[.85,.75,.70],pr=[[0,.120],[.075,.082],[.150,.055],[.23,.036],[.33,.022],[.46,.0125],[.60,.0060]],an=(y)=>{let i=0;while(i<pr.length-2&&y>pr[i+1][0])i++;const f=(y-pr[i][0])/(pr[i+1][0]-pr[i][0]);return pr[i][1]*(1-f)+pr[i+1][1]*f};
  B.dans(0,0,0,.5,1,()=>{const co=[[1,1],[1,-1],[-1,-1],[-1,1]],pt=(q,y,e=1)=>{const r=an(y),v=y*y*.16;return[co[q][0]*r*e+v,y,co[q][1]*r*e]};const ny=[0,.025,.05,.075,.105,.14,.17,.20,.235,.27,.305,.34,.38,.42,.46,.50,.55,.60];
   for(let q=0;q<4;q++)for(let i=0;i<ny.length-1;i++){const a=pt(q,ny[i]),b=pt(q,ny[i+1]);const ra=.0058-.0045*ny[i]/.6;B.poutre(a,b,ra,T.fer,c);if(i<6){const e=.74,a2=pt(q,ny[i],e),b2=pt(q,ny[i+1],e);B.poutre(a2,b2,ra*.8,T.fer,c);B.poutre(a,b2,ra*.4,T.fer,c);B.poutre(a2,b,ra*.4,T.fer,c)}if(i>2){const n=(q+1)%4;B.poutre(a,pt(n,ny[i+1]),ra*.45,T.fer,c);B.poutre(pt(n,ny[i]),b,ra*.45,T.fer,c);B.poutre(b,pt(n,ny[i+1]),ra*.5,T.fer,c)}}
   for(const[y,e]of[[.078,1.16],[.172,1.2],[.462,1.5]]){const r=an(y)*e,v=y*y*.16;B.boite(v,y,0,r*2,.009,r*2,T.fer,c)}for(let q=0;q<4;q++){const n=(q+1)%4;for(let i=0;i<8;i++){const f=u=>{const a=pt(q,.0),b=pt(n,.0),h=Math.sin(u*PI)*.062+.008,m=.80+.2*Math.abs(u-.5)*2;return[(a[0]*(1-u)+b[0]*u)*m*.93,h,(a[2]*(1-u)+b[2]*u)*m*.93]};B.poutre(f(i/8),f((i+1)/8),.0028,T.fer,c)}}B.poutre([.0576,.6,0],[.066,.68,0],.0016,T.fer,c)});
  // palais noir au pied, quartiers en ruine
  B.dans(-.20,0,-.10,.4,1,()=>{B.boite(0,0,0,.12,.06,.055,T.noire,[.5,.48,.5],{faces:[13,5,13,5]});B.toit(0,.06,0,.12,.04,.055,T.ardoise,[.4,.4,.46],T.noire);B.tour(-.065,0,.017,.12,{mur:T.noire,cl:[.5,.48,.5],vert:true,ct:[.4,.4,.45],pointe:3.6});B.tour(.065,0,.017,.10,{mur:T.noire,cl:[.5,.48,.5],vert:true,ct:[.4,.4,.45],pointe:3.6})});
  for(let i=0;i<56;i++){const a=hash(i,31)*2*PI,r=.17+.25*Math.sqrt(hash(i,32));const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x+.2,z+.1)<.10)continue;B.maison(x,z,a+hash(i,33)*.6,.85+.3*hash(i,34),i+300,hash(i,35)>.32?{mur:T.brule,ruine:1}:{mur:T.brule,toit:T.ardoise})}
  for(let i=0;i<9;i++){const a=i*.7+.2;B.tour(Math.cos(a)*.445,Math.sin(a)*.42,.018,.045+.04*hash(i,6),{mur:T.noire,cl:[.5,.48,.48],toit:false,lum:false});if(i%3)B.mur([Math.cos(a)*.445,Math.sin(a)*.42],[Math.cos(a+.45)*.445,Math.sin(a+.45)*.42],.026,.012,T.noire,[.5,.48,.48])}
  for(let i=0;i<10;i++){const a=i*.63+.3,r=.50+.09*hash(i,7);B.dans(Math.cos(a)*r,-.01,Math.sin(a)*r,a,1,()=>B.rocher(0,0,0,.012,.07+.07*hash(i,8),i+80,[.42,.40,.42],{n:5,m:4,p:.9,irr:.4}))}}
 };(M[t]||M.village)()}
/* ---------- petits decors entre les villes ---------- */
const DET=['hameau','potence','guet','cimetiere','carcasse','pylone','epaves','bivouac','dolmen','pieux','obelisque','bois','moulin','panneau'];
function petit(B,t,g){const h=(a)=>hash(g,a),n=[.5,.47,.50];({
 hameau(){for(let i=0;i<4+h(1)*3;i++){const a=i*1.25+h(2)*6,r=.028+.035*hash(g,i+5);B.maison(Math.cos(a)*r,Math.sin(a)*r,a,.62,g*7+i,hash(g,i)>.3?{mur:T.brule,ruine:1}:{mur:T.colombage})}for(let i=0;i<3;i++)B.poutre([-.07+.03*i,0,.07],[-.065+.03*i,.014,.072],.0016,T.brule)},
 potence(){B.poutre([0,0,0],[0,.062,0],.0028,T.bois,n);B.poutre([0,.060,0],[.030,.060,0],.0024,T.bois,n);B.poutre([0,.044,0],[.015,.060,0],.0018,T.bois,n);B.poutre([.026,.060,0],[.026,.044,0],.0008,T.fer);B.cyl(.026,.018,0,.0075,.0075,.026,6,T.fer,[.7,.5,.4]);B.boite(.026,.020,0,.006,.016,.006,T.toile,[.5,.46,.4])},
 guet(){B.tour(0,0,.019,.060+.03*h(1),{toit:h(2)>.5?null:false,mur:h(3)>.5?T.pierre:T.noire,n:8});B.mur([.02,0],[.075,.02],.018,.010);B.boite(-.04,0,.02,.02,.012,.016,T.pierre,[.7,.68,.66])},
 cimetiere(){for(let i=0;i<13;i++){const x=(i%5-2)*.020+.004*hash(g,i),z=((i/5|0)-1)*.026;B.dans(x,0,z,.25*(hash(g,i+9)-.5),1,()=>{if(i%4==1){B.boite(0,0,0,.0026,.020,.0026,T.pierre,[.8,.8,.8]);B.boite(0,.012,0,.010,.0026,.0026,T.pierre,[.8,.8,.8])}else B.boite(0,0,0,.008,.013+.005*hash(g,i+20),.003,T.roche,[1.1,1.1,1.1])})}B.dans(.065,0,-.02,.4,.55,()=>B.boite(0,0,0,.035,.045,.03,T.pierre,[.7,.7,.7],{faces:[8,3,8,3]}));B.cyl(-.062,0,.01,.0035,.001,.06,5,T.brule)},
 carcasse(){const c=[1.35,1.28,1.1];for(let i=0;i<8;i++){const x=-.055+.016*i,r=.030*Math.sin(.6+i*.33);for(const q of[1,-1]){let A=[x,.030+.012*Math.sin(i*.5),0];for(let j=1;j<=4;j++){const a=j/4*1.9,b=[x+.004*j,.030+.012*Math.sin(i*.5)+Math.sin(a+.4)*r*.55-j*.004,q*Math.sin(a)*r];B.poutre(A,b,.0022-.0003*j,T.toile,c);A=b}}if(i)B.poutre([x-.016,.030+.012*Math.sin(i*.5-.5),0],[x,.030+.012*Math.sin(i*.5),0],.0040,T.toile,c)}B.rocher(.082,-.004,0,.016,.024,g,c,{n:8,m:4,irr:.4});for(const q of[1,-1])B.poutre([.085,.018,q*.010],[.105,.040,q*.026],.0026,T.toile,c)},
 pylone(){const c=[.62,.55,.52],H=.15,pt=(i,y)=>{const r=.018*(1-y/H*.82);return[(i%3?1:-1)*r+y*y*1.6*(h(1)-.5),y,(i<2?1:-1)*r]};const ys=[0,.03,.06,.09,.12,.15];for(let i=0;i<4;i++)for(let j=0;j<5;j++){B.poutre(pt(i,ys[j]),pt(i,ys[j+1]),.0014,T.fer,c);B.poutre(pt(i,ys[j]),pt((i+1)%4,ys[j+1]),.0008,T.fer,c)}for(const y of[.098,.128])B.poutre([-.040,y-.006*h(2),0],[.040,y+.010*h(3),0],.0014,T.fer,c);B.poutre([.038,.10,0],[.075,0,.02],.0006,T.fer,c)},
 epaves(){for(let i=0;i<3;i++)B.dans(-.03+.03*i,0,.008*(hash(g,i)-.5),hash(g,i+4)*1.4,1,()=>{const c=[[.62,.34,.26],[.40,.44,.5],[.6,.55,.42]][(g+i)%3];B.boite(0,.0025,0,.022,.0055,.010,T.fer,c);B.boite(-.001,.008,0,.012,.0045,.009,T.fer,[c[0]*.7,c[1]*.7,c[2]*.7])})},
 bivouac(){for(let i=0;i<3;i++){const a=i*2.1+h(1);B.cyl(Math.cos(a)*.032,0,Math.sin(a)*.032,.017,0,.030,6,T.toile,[.42,.30,.30])}B.poutre([.05,0,0],[.05,.062,0],.0016,T.bois);B.tri([.05,.060,0],[.05,.034,0],[.078,.046,.003],[0,0],[0,1],[1,.5],T.toile,[.55,.10,.08]);B.cyl(0,0,0,.007,.0,.010,6,T.uni,[1.3,.5,.1])},
 dolmen(){for(const q of[1,-1])B.boite(q*.017,0,0,.009,.026,.024,T.roche,[1.1,1.1,1.1]);B.boite(0,.026,0,.052,.008,.032,T.roche,[1.2,1.2,1.2]);for(let i=0;i<4;i++)B.dans(.06*Math.cos(i*1.5),0,.06*Math.sin(i*1.5),i,1,()=>B.rocher(0,-.003,0,.007,.024,g+i,[1,1,1],{n:6,m:4,p:.4,irr:.3}))},
 pieux(){for(let i=0;i<9;i++){const a=i*.7,r=.02+.035*hash(g,i),x=Math.cos(a)*r,z=Math.sin(a)*r,H=.032+.03*hash(g,i+7);B.poutre([x,0,z],[x+.006*(hash(g,i+3)-.5),H,z],.0016,T.brule,n);if(i%2)B.boite(x,H-.002,z,.0065,.0075,.0065,T.toile,[1.3,1.25,1.1])}},
 obelisque(){B.cyl(0,0,0,.030,.026,.010,4,T.noire,n,{haut:T.noire});B.cyl(0,.010,0,.015,.008,.15,4,T.noire,[.42,.38,.42]);B.cyl(0,.160,0,.008,0,.018,4,T.noire,n);for(let i=0;i<5;i++){const y=.03+.024*i,r=.0150-.0011*i*1.1;for(let q=0;q<4;q++)B.dans(0,y,0,q*PI/2+PI/4,1,()=>B.boite(0,0,r*.74,.0035,.012,.0012,T.uni,[1.3,.16,.04]))}for(let i=0;i<5;i++){const a=i*1.257;B.rocher(Math.cos(a)*.05,-.005,Math.sin(a)*.05,.008,.045+.03*hash(g,i),g+i,[.4,.36,.4],{n:5,m:3,p:.9,irr:.4})}},
 bois(){for(let i=0;i<9;i++){const a=i*2.4,r=.018*Math.sqrt(i),x=Math.cos(a)*r*1.4,z=Math.sin(a)*r*1.4,H=.045+.035*hash(g,i);B.poutre([x,-.004,z],[x+.008*(hash(g,i+2)-.5),H,z],.0022,T.brule,[.7,.6,.6]);for(let j=0;j<4;j++){const b=j*1.7+i,y=H*(.45+.14*j);B.poutre([x,y,z],[x+Math.cos(b)*.017,y+.014,z+Math.sin(b)*.017],.0010,T.brule,[.7,.6,.6])}}},
 moulin(){B.cyl(0,0,0,.020,.014,.050,9,T.pierre,[.8,.76,.7]);B.cyl(0,.050,0,.018,0,.022,9,T.chaume,[.7,.66,.6]);for(let i=0;i<4;i++){const a=i*PI/2+h(1),L=i==2?.018:.044,c=Math.cos(a),q=Math.sin(a);B.poutre([0,.050,.018],[c*L,.050+q*L,.020],.0013,T.bois);if(i!=2)B.quad([c*.010-q*.006,.050+q*.010+c*.006,.020],[c*L-q*.006,.050+q*L+c*.006,.020],[c*L,.050+q*L,.020],[c*.010,.050+q*.010,.020],T.toile,[.6,.55,.48])}B.maison(.05,.02,.4,.6,g,{mur:T.colombage})},
 panneau(){B.poutre([0,0,0],[.003,.034,0],.0014,T.bois,n);B.boite(.003,.022,0,.026,.007,.0018,T.bois,[.8,.7,.6]);B.dans(.002,.013,0,.6,1,()=>B.boite(0,0,0,.020,.006,.0018,T.bois,[.7,.6,.5]));if(h(4)>.5)B.rocher(.018,-.002,.006,.006,.008,g,[1.2,1.15,1],{n:6,m:3})}
 })[DET[t]]()}
const VS_BAT=`attribute vec4 teinte;varying vec3 vW,vN;varying vec2 vU;varying vec4 vC;void main(){mat4 M=modelMatrix;
#ifdef USE_INSTANCING
 M=M*instanceMatrix;
#endif
 vec4 w=M*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(M)*normal);vU=uv;vC=teinte;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS_BAT=`uniform sampler2D uAtlas;varying vec3 vW,vN;varying vec2 vU;varying vec4 vC;
void main(){vec3 t=texture2D(uAtlas,vU).rgb;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float ec=smoothstep(.10,.55,t.r-t.b)*vC.a;float uni=step(.75,vU.x)*step(vU.y,.25)*vC.a;
 float s=max(dot(n,uSol),0.)*ombre(vW+n*.004)*mix(1.,.45,nuage(vW.xz));vec3 l=vec3(1.,.76,.52)*2.7*s+vec3(.56,.60,.70)*(.34+.30*n.y)+vec3(.30,.21,.14)*max(0.,-dot(n,uSol))*.35;
 vec3 c=t*vC.rgb*l;c=mix(c,t*vec3(1.0,.62,.34)*(.95+.10*sin(uT*3.+vW.x*90.)),ec*(1.-uni));c=mix(c,vC.rgb*(1.2+.25*sin(uT*4.+vW.x*70.)),uni);
 c+=lueurs(vW)*t*vC.rgb*2.2;c*=mix(.86,.62,mal(vW.xz));gl_FragColor=vec4(etal(voile(c,vW)),1.);}`;
const VS_OMB=`void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,FS_OMB=`void main(){gl_FragColor=vec4(1.);}`;
function geo(B){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(B.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(B.Nn,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(B.U,2));g.setAttribute('teinte',new THREE.Float32BufferAttribute(B.C,4));return g}
const orient={msm:.2,rochelle:-1.45,nantes:-1.2,nice:0,quimper:.3,strasbourg:.2,alpes:.2};

/* ---------- arbres : vignettes eclairees selon l'orientation de la camera ---------- */
const VS_ARB=`attribute vec4 iP;attribute float iT;uniform vec3 uDr,uHt,uCam;uniform float uRang;varying vec2 vU;varying vec3 vW;varying float vK;
void main(){float ty=floor(iT/16.),ta=mod(iT,16.);float s=(.0385+.0034*ta)*(ty<2.5?1.18:1.);if(ty>5.5)s*=.95;vec3 v=normalize(uCam-iP.xyz);vec3 p=iP.xyz+uDr*position.x*s*.75+uHt*(position.y-.10)*s+v*.012;vW=iP.xyz+vec3(0.,s*.5,0.);vK=fract(iT*.37+iP.x*13.);vU=vec2((ty+position.x*.96+.5)/8.*.75,1.-(uRang+1.-(position.y*.97+.015))/8.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const FS_ARB=`uniform sampler2D uSprites;varying vec2 vU;varying vec3 vW;varying float vK;
void main(){vec4 t=texture2D(uSprites,vU);float a=clamp((t.a-.42)/max(fwidth(t.a),.0001)+.5,0.,1.);if(a<.08)discard;vec3 c=t.rgb*(.80+.40*vK)*1.25;{float m=mal(vW.xz);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.85,.72,.70),.25+.65*m)*mix(.76,.22,m);}c*=mix(1.,.55,nuage(vW.xz));c+=lueurs(vW)*(.02+t.rgb*1.6);gl_FragColor=vec4(etal(voile(c,vW)),a);}`;
function foret(D,part){const o=octets(D.arbres),n=o.length/5|0,p=new Float32Array(n*4),t=new Float32Array(n);for(let i=0;i<n;i++){const x=(o[i*5]+o[i*5+1]*256)/65535*W-W/2,y=(o[i*5+2]+o[i*5+3]*256)/65535*H-H/2;p[i*4]=x;p[i*4+1]=haut(x,y);p[i*4+2]=-y;t[i]=o[i*5+4]}
 const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('iP',new THREE.InstancedBufferAttribute(p,4));g.setAttribute('iT',new THREE.InstancedBufferAttribute(t,1));g.instanceCount=n;
 arbres=new THREE.Mesh(g,mat(VS_ARB,FS_ARB,{alphaToCoverage:true}));arbres.frustumCulled=false;arbres.userData.n=n;sc.add(arbres)}

/* ---------- nappes de vignettes : nuages, fumees, feu ---------- */
const VS_NAP=`attribute vec4 iP,iC;attribute vec2 iU;uniform vec3 uDr,uHt;uniform float uFeuT;varying vec2 vU;varying vec4 vC;varying vec3 vW;void main(){float c=cos(iU.y),s=sin(iU.y);vec2 q=mat2(c,s,-s,c)*position.xy;vW=iP.xyz;vec3 p=iP.xyz+(uDr*q.x+uHt*q.y*mix(.74,1.,uFeuT))*iP.w;
 vec2 t=position.xy*.985+.5;vU=uFeuT>.5?vec2((iU.x+t.x)*.125,1.-(.75+(1.-t.y)*.125)):vec2((iU.x+t.x)*.25,1.-(.5+(1.-t.y)*.25));vC=iC;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const FS_NAP=`uniform sampler2D uSprites;varying vec2 vU;varying vec4 vC;varying vec3 vW;uniform float uFeuT;
void main(){vec4 t=texture2D(uSprites,vU);if(uFeuT>.5){gl_FragColor=vec4(t.rgb*vC.rgb*vC.a,1.);return;}float a=t.a*vC.a;if(a<.01)discard;float l=t.r;vec3 c=vC.rgb*mix(vec3(.20,.22,.29),vec3(1.45,1.12,.86),l*l);c+=lueurs(vW)*(.35+.65*(1.-l))*.55;gl_FragColor=vec4(etal(voile(c,vW)),a);}`;
function nappe(n,feu,Sc=sc,mk=mat){const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);const A=(k,m)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(n*m),m);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,a);return a},p=A('iP',4),c=A('iC',4),u=A('iU',2);
 const m=new THREE.Mesh(g,mk(VS_NAP,FS_NAP,{transparent:true,depthWrite:false,blending:feu?THREE.AdditiveBlending:THREE.NormalBlending},{uFeuT:{value:feu?1:0}}));m.frustumCulled=false;m.renderOrder=feu?4:3;Sc.add(m);
 return{g,p,c,u,n:0,q:[],debut(){this.n=0;this.q.length=0},met(x,y,z,s,cr,cg,cb,a,tu,ro){if(a>.012)this.q.push([x,y,z,s,cr,cg,cb,a,tu,ro])},fin(tri){const q=this.q;if(tri){const c=G.uCam.value;for(const e of q)e[10]=(e[0]-c.x)**2+(e[1]-c.y)**2+(e[2]-c.z)**2;q.sort((a,b)=>b[10]-a[10])}const k=Math.min(q.length,n);for(let i=0;i<k;i++){const e=q[i];p.setXYZW(i,e[0],e[1],e[2],e[3]);c.setXYZW(i,e[4],e[5],e[6],e[7]);u.setXY(i,e[8],e[9])}g.instanceCount=k;p.needsUpdate=c.needsUpdate=u.needsUpdate=true}}}

/* ---------- la Vouivre ---------- */
const DEFORM=`attribute float aG;uniform vec3 uCe;uniform float uPh,uBat,uRa,uEc,uBas,uGu;
void vol(in vec3 p0,in vec3 n0,out vec3 P,out vec3 Q){vec3 p=p0,n=n0;float s=-p.y,ax=abs(p.x),co=p.x<0.?-1.:1.;float ai=(aG>.5&&aG<2.5&&p.y<8.)?1.:0.;
 if(ai>.5){n.x*=co;float w2=smoothstep(4.2,8.5,ax),w1=smoothstep(.55,1.5,ax),a2=(sin(uBat-1.15)*.62-.16)*w2,a1=(sin(uBat)*.60+.20)*w1;float c=cos(a2),d=sin(a2);vec2 q=vec2(ax-4.7,p.z-1.05);q=vec2(q.x*c-q.y*d,q.x*d+q.y*c)+vec2(4.7,1.05);vec2 m=vec2(n.x*c-n.z*d,n.x*d+n.z*c);
  c=cos(a1);d=sin(a1);q-=vec2(.8,.45);q=vec2(q.x*c-q.y*d,q.x*d+q.y*c)+vec2(.8,.45);m=vec2(m.x*c-m.y*d,m.x*d+m.y*c);p.y+=(.5-.5*cos(uBat))*w2*.9;p.x=co*q.x;p.z=q.y;n.x=co*m.x;n.z=m.y;}
 float qu=smoothstep(1.,-12.,s),te=smoothstep(3.,9.,s);p.z+=sin(s*.42-uBat*1.)*(.10+1.0*qu)-sin(uBat)*.34*(1.-qu)*(1.-te*.4)-te*te*uGu*.9;p.x+=sin(s*.36-uBat*.5)*(1.5*qu*qu+.05)+te*sin(uBat*.37)*.45;
 float f=uPh+s*uEc/uRa;vec3 dr=vec3(-cos(f),0.,-sin(f)),av=vec3(-sin(f),0.,cos(f)),h=vec3(0.,1.,0.);float b=.42+.10*sin(uBat*.31);vec3 d2=dr*cos(b)-h*sin(b),h2=h*cos(b)+dr*sin(b);
 P=uCe+vec3(cos(f),0.,sin(f))*uRa+vec3(0.,.06*sin(f*2.),0.)+(-d2*p.x+h2*p.z)*uEc;P.y-=uBas;Q=normalize(-d2*n.x+h2*n.z-av*n.y);}`;
const VS_DRA=DEFORM+`varying vec3 vW,vN;varying vec2 vU;varying float vG;void main(){vec3 P,Q;vol(position,normal,P,Q);vW=P;vN=Q;vU=uv;vG=aG;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
const VS_DOM=DEFORM+`void main(){vec3 P,Q;vol(position,normal,P,Q);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
const FS_DRA=`uniform sampler2D uDc,uDn;uniform float uGu;uniform vec3 uTe,uOe;varying vec3 vW,vN;varying vec2 vU;varying float vG;
void main(){vec3 c0=texture2D(uDc,vU).rgb;{float me=step(1.5,vG)*step(vG,2.5);c0=mix(vec3(dot(c0,vec3(.3,.59,.11))),c0,mix(.82,.66,me))*mix(.62,.40,me);}c0*=uTe;vec3 n=normalize(vN),V=normalize(uCam-vW);float mem=step(1.5,vG)*step(vG,2.5);if(!gl_FrontFacing)n=-n;
 vec3 m=texture2D(uDn,vU).xyz*2.-1.;vec3 q0=dFdx(vW),q1=dFdy(vW);vec2 s0=dFdx(vU),s1=dFdy(vU);vec3 a=cross(q1,n),b=cross(n,q0);vec3 Tt=a*s0.x+b*s1.x,Bb=a*s0.y+b*s1.y;float de=max(dot(Tt,Tt),dot(Bb,Bb));float k=de==0.?0.:inversesqrt(de);n=normalize(Tt*m.x*k*1.25+Bb*m.y*k*1.25+n*m.z);
 vec3 L=normalize(vec3(uSol.x,uSol.y*.8,uSol.z));float d=max(dot(n,L),0.),dos=max(dot(-n,L),0.);vec3 so=vec3(1.,.70,.43)*3.3;vec3 h=normalize(L+V);
 vec3 c=c0*(so*d+vec3(.50,.60,.78)*(.38+.30*n.y));c+=c0*vec3(1.15,.52,.30)*mem*(dos*2.1+.10);float sp=pow(max(dot(n,h),0.),38.);c+=so*sp*.13*(1.-.6*mem);float fr=pow(1.-max(dot(n,V),0.),3.5);c+=vec3(.42,.46,.58)*fr*.22;
 c+=lueurs(vW)*c0*3.;if(vG>2.5)c=uOe;gl_FragColor=vec4(etal(voile(c,vW)),1.);}`;
const RA=.62,EC=.056;
function dragon(D){const g=new THREE.BufferGeometry(),i16=new Int16Array(octets(D.p).buffer),i8=new Int8Array(octets(D.n).buffer),u16=new Uint16Array(octets(D.u).buffer),p=new Float32Array(i16.length),n=new Float32Array(i8.length),u=new Float32Array(u16.length);for(let i=0;i<p.length;i++)p[i]=i16[i]/32767*D.e;for(let i=0;i<n.length;i++)n[i]=i8[i]/127;for(let i=0;i<u.length;i++)u[i]=u16[i]/65535;
 g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('uv',new THREE.BufferAttribute(u,2));g.setAttribute('aG',new THREE.BufferAttribute(new Float32Array(octets(D.g)),1));g.setIndex(new THREE.BufferAttribute(new Uint16Array(octets(D.f).buffer),1));
 const u_={uCe:{value:new THREE.Vector3()},uPh:{value:0},uBat:{value:0},uRa:{value:RA},uEc:{value:EC},uGu:{value:0},uBas:{value:0},uTe:{value:new THREE.Vector3(1,1,1)},uOe:{value:new THREE.Vector3(3.2,1.5,.16)}},m=new THREE.Mesh(g,mat(VS_DRA,FS_DRA,{side:2},{...u_,uDc:{value:tex('carte_dragon.jpg',true)},uDn:{value:tex('carte_dragon_n.jpg')}})),o=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...u_,uBas:{value:.30}},vertexShader:VS_DOM,fragmentShader:FS_OMB,side:2}));
 m.frustumCulled=o.frustumCulled=false;m.visible=o.visible=false;sc.add(m);scO.add(o);const et=document.createElement('span');et.className='bourg vouivre';
 // des wyvernes noires tournent autour de Paris : meme corps, plus petit
 const wy=[];for(let i=0;i<5;i++){const v={...u_};for(const k of['uCe','uPh','uBat','uRa','uEc','uGu','uBas','uTe','uOe'])v[k]={value:k=='uCe'||k=='uTe'||k=='uOe'?new THREE.Vector3():0};v.uEc.value=.020+.007*hash(i,61);v.uTe.value.set(.34,.30,.36);v.uOe.value.set(4.,.25,.08);const w=new THREE.Mesh(g,m.material.clone());w.material.uniforms=Object.assign({},G,v,{uDc:m.material.uniforms.uDc,uDn:m.material.uniforms.uDn});w.frustumCulled=false;sc.add(w);wy.push({w,v,i})}
 return{m,o,u:u_,et,c:null,wy}}
const crache=t=>{const k=(t*.001)%13;return pas01(8.2,8.9,k)*(1-pas01(11.2,11.9,k))};
function volDragon(t){const D=dra;D.m.visible=D.o.visible=!!draK;if(!draK){D.et.style.visibility='hidden';G.uFeu.value.w=0;return}
 let[x,y]=xy(draK);const pk=(1-pas01(2.6,6.5,vue.d))*.34;x-=Math.sin(vue.a)*pk;y+=Math.cos(vue.a)*pk;D.c=D.c||{x,y};D.c.x+=(x-D.c.x)*.03;D.c.y+=(y-D.c.y)*.03;let h=0;for(let i=0;i<6;i++)h=Math.max(h,haut(D.c.x+Math.cos(i*1.05)*RA,D.c.y+Math.sin(i*1.05)*RA));
 D.h=D.h==null?h:D.h+(h-D.h)*.04;const ph=q=>-q*.00036,he=D.h+.46,ce=D.u.uCe.value.set(D.c.x,he,-D.c.y);D.u.uPh.value=ph(-t);D.u.uBat.value=t*.0050;const f=crache(t);D.u.uGu.value=f;
 // gueule et souffle : tout se deduit de l'heure, sans memoire
 const gu=(q,av)=>{const a=ph(-q)+(8.6+av)*EC/RA;return[ce.x+Math.cos(a)*(RA+.012),he+.06*Math.sin(a*2)+.05,ce.z+Math.sin(a)*(RA+.012)]};D.tete=gu(t,0);let som=0;
 for(let i=0;i<34;i++){const e=(t*.00105+i/34)%1,q=t-e*950,w=crache(q);if(w<.05)continue;const p=gu(q,e*8.5+.2),r=hash(i,q*.00105/1|0),s=(.03+e*.23)*(.8+.4*r),y0=p[1]-.02-e*e*.30-e*.06;fe.met(p[0]+(r-.5)*e*.14,Math.max(y0,haut(p[0],-p[2])+.02),p[2]+(hash(i,7)-.5)*e*.14,s,1.25-.35*e,.80-.45*e,.55-.5*e,w*(1-e)*(1-e)*.95,i%4,i*1.7+e*2);som+=w}
 const p=gu(t,6);G.uFeu.value.set(p[0],p[1]-.24,p[2],Math.min(1,som/14)*(.8+.2*Math.sin(t*.03)))}

/* ---------- les autres monstres : maillages cuits, animes dans le shader ---------- */
const VS_MO=`attribute float aG;uniform vec3 uP;uniform float uA,uS,uPa,uBa;varying vec3 vW,vN;varying vec2 vU;varying float vG,vH;
void main(){vec3 p=position,n=normal;float co=p.x<0.?-1.:1.;vH=p.z;
#ifdef MARCHE
 float j=smoothstep(2.5,.2,p.z),av=p.y<0.?0.:1.7,q=uPa+(co>0.?0.:3.1416)+av;p.y-=j*sin(q)*.80;p.z+=j*max(0.,cos(q))*.42+(1.-j)*.10*sin(uPa*2.);p.x+=(1.-j)*.10*sin(uPa);p.z+=smoothstep(-1.8,-3.6,p.y)*.22*sin(uPa*.5);
#endif
#ifdef GEANT
 float bras=smoothstep(2.4,3.3,abs(p.x))*smoothstep(10.2,8.2,p.z),j=smoothstep(5.2,1.,p.z)*(1.-bras),q=uPa+(co>0.?0.:3.1416);p.y-=j*sin(q)*1.25;p.z+=j*max(0.,cos(q))*.65;p.y+=bras*sin(q)*(10.-p.z)*.16;p.x+=(p.z-3.)*.035*sin(uPa);p.y-=smoothstep(8.,12.,p.z)*.25*sin(uPa*2.);p.z+=.14*sin(uPa*2.)*(1.-j);
#endif
#ifdef SERP
 float o=smoothstep(-1.5,3.,p.y);p.z+=o*sin(p.y*.55-uPa*1.3)*.55;p.x+=sin(p.y*.40-uPa)*.75*o;float t=smoothstep(.5,6.5,p.z)*(1.-o);p.x+=t*sin(uPa*.6)*1.1;p.y+=t*sin(uPa*.43)*.7;p.z+=.25*sin(uPa*.8);
#endif
#ifdef SPECTRE
 float b=smoothstep(6.,0.,p.z);p.x+=b*sin(p.z*1.1+uPa*1.4)*.45;p.y+=b*(.6+.4*cos(p.z*.9+uPa*1.1))*1.3;p.z+=.35*sin(uPa*.8);
#endif
 float c=cos(uA),s=sin(uA);vec3 r=vec3(p.x,p.z,-p.y),m=vec3(n.x,n.z,-n.y);r=vec3(r.x*c+r.z*s,r.y,-r.x*s+r.z*c);vN=vec3(m.x*c+m.z*s,m.y,-m.x*s+m.z*c);vW=uP+r*uS;vW.y-=uBa;vU=uv;vG=aG;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
const FS_MO=`uniform sampler2D uDc,uDn;uniform vec3 uOe;varying vec3 vW,vN;varying vec2 vU;varying float vG,vH;
void main(){vec3 c0=texture2D(uDc,vU).rgb;vec3 n=normalize(vN),V=normalize(uCam-vW);if(!gl_FrontFacing)n=-n;float em=max(smoothstep(.22,.55,c0.r-c0.b)*step(c0.g*1.8,c0.r),smoothstep(.14,.40,c0.g-c0.r)*.34)*FISS;
 vec3 m=texture2D(uDn,vU).xyz*2.-1.;vec3 q0=dFdx(vW),q1=dFdy(vW);vec2 s0=dFdx(vU),s1=dFdy(vU);vec3 a=cross(q1,n),b=cross(n,q0);vec3 Tt=a*s0.x+b*s1.x,Bb=a*s0.y+b*s1.y;float de=max(dot(Tt,Tt),dot(Bb,Bb));float k=de==0.?0.:inversesqrt(de);n=normalize(Tt*m.x*k*1.2+Bb*m.y*k*1.2+n*m.z);
 vec3 L=normalize(vec3(uSol.x,uSol.y*.8,uSol.z)),h=normalize(L+V);float d=max(dot(n,L),0.);vec3 so=vec3(1.,.66,.42)*3.0;vec3 c=c0*(so*d+vec3(.50,.56,.74)*(.40+.32*n.y))*(1.-em);c+=so*pow(max(dot(n,h),0.),30.)*.10;c+=vec3(.55,.42,.52)*pow(1.-max(dot(n,V),0.),3.)*.30;
 c+=lueurs(vW)*c0*3.;c+=c0*em*(2.3+.9*sin(uT*1.7+vH));if(vG>.5)c=uOe;gl_FragColor=vec4(etal(mix(c,voile(c,vW),vG>.5?.15:.85)),1.);}`;
const FS_SP=`uniform float uAl;varying vec3 vW,vN;varying vec2 vU;varying float vG,vH;
void main(){vec3 n=normalize(vN),V=normalize(uCam-vW);float f=pow(1.-abs(dot(n,V)),1.6),w=texture2D(uBruit,vec2(vW.x*2.+vW.z,vW.y*2.4-uT*.12)).g;float a=(.26+.85*f)*smoothstep(-.2,5.5,vH+(w-.5)*4.)*(.65+.7*w);vec3 c=vec3(.07,.85,.20)*(.45+1.25*f)+vec3(.02,.16,.04);if(vG>.5){c=vec3(2.6,3.4,1.3);a=1.;}gl_FragColor=vec4(etal(c),clamp(a,0.,1.)*uAl);}`;
let MOB=[];const morts={},geos={},tx={};
const g_=k=>{if(geos[k])return geos[k];const d=(window.CARTE_MONSTRES||{})[k]||(window.CARTE_MONSTRES2||{})[k],g=new THREE.BufferGeometry(),i16=new Int16Array(octets(d.p).buffer),i8=new Int8Array(octets(d.n).buffer),u16=new Uint16Array(octets(d.u).buffer);g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(i16,v=>v/32767*d.e),3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(i8,v=>v/127),3));g.setAttribute('uv',new THREE.BufferAttribute(Float32Array.from(u16,v=>v/65535),2));g.setAttribute('aG',new THREE.BufferAttribute(Float32Array.from(octets(d.g)),1));g.setIndex(new THREE.BufferAttribute(new Uint16Array(octets(d.f).buffer),1));return geos[k]=g};
function monstres(){
 const cree=(k,def,s,oe,o={})=>{const u={uP:{value:new THREE.Vector3(0,-9,0)},uA:{value:0},uS:{value:s},uPa:{value:0},uBa:{value:0},uOe:{value:new THREE.Vector3(...oe)},uAl:{value:1}},sp=def=='SPECTRE';if(!sp){tx[k]=tx[k]||[tex(`mo_${k}.webp`,true,{anisotropy:4}),tex(`mo_${k}_n.webp`)];u.uDc={value:tx[k][0]};u.uDn={value:tx[k][1]}}
  const m=new THREE.Mesh(g_(k),mat('#define '+def+' 1\n'+VS_MO,'\n#define FISS '+(k=='colosse'||k=='serpent'?'1.':'0.')+'\n'+(sp?FS_SP:FS_MO),{side:2,transparent:sp},u));m.frustumCulled=false;m.visible=false;if(sp)m.renderOrder=5;sc.add(m);let om=null;
  if(!sp&&k!='serpent'){om=new THREE.Mesh(g_(k),new THREE.ShaderMaterial({uniforms:u,defines:{[def]:1},vertexShader:VS_MO,fragmentShader:FS_OMB,side:2}));om.frustumCulled=false;om.visible=false;scO.add(om)}MOB.push({k,m,om,u,s,...o})};
 const J=[4.5,2.1,.20],Ro=[4.6,.22,.08];
 cree('sanglier','MARCHE',.050,J,{lieu:'broceliande',r:.33,v:.10});cree('dahu','MARCHE',.044,J,{lieu:'alpes',r:.30,v:.12});cree('bete','MARCHE',.054,Ro,{lieu:'gevaudan',r:.34,v:.15});
 for(let i=0;i<3;i++)cree('bete','MARCHE',.027+.004*i,Ro,{route:['reims','strasbourg'],dec:i*.055,cote:(i-1)*.045,v:.10});for(let i=0;i<2;i++)cree('bete','MARCHE',.026+.004*i,Ro,{route:['toulouse','carcassonne'],dec:i*.06,cote:(i-.5)*.05,v:.085});
 cree('colosse','GEANT',.050,Ro,{pt:xy('paris'),r:1.02,v:.028,a0:.6});cree('colosse','GEANT',.040,Ro,{pt:xy('paris'),r:1.55,v:-.020,a0:3.6});
 cree('serpent','SERP',.050,Ro,{pt:[-4.35,-1.05],r:.55,v:.05,a0:0});cree('serpent','SERP',.040,Ro,{pt:[2.25,-3.95],r:.42,v:-.05,a0:2});
 cree('esprit','SPECTRE',.036,J,{lieu:'quimper',esprit:1});
 // colonne de l'armee de l'ombre, en marche vers Paris
 const B=Bati(),c=[.42,.36,.42];B.cyl(0,0,0,.0085,.0045,.022,6,T.toile,c);B.cyl(0,.021,0,.0052,.0,.012,6,T.toile,c);B.poutre([.0085,0,0],[.0085,.044,0],.0007,T.bois);B.cyl(.0085,.043,0,.0016,0,.007,4,T.fer);B.cyl(0,.0245,.0035,.0016,.0016,.0012,4,T.uni,[2.2,.12,.03]);
 const n=84,ar=new THREE.InstancedMesh(geo(B),mat(VS_BAT,FS_BAT,{side:2}),n);ar.frustumCulled=false;sc.add(ar);MOB.armee={ar,n,ch:mesure_(['reims','cata','paris'])};
 // l'ombre du Grand Monarque dans l'orage
 const [a,b]=xy('paris'),om=new THREE.Mesh(new THREE.PlaneGeometry(1.75,2.36),mat(`uniform vec3 uDr,uHt,uO;varying vec2 vU;varying vec3 vW;void main(){vU=uv;vW=uO+uDr*position.x+uHt*position.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,`uniform sampler2D uI;uniform float uAl;varying vec2 vU;varying vec3 vW;void main(){vec2 u=vU+vec2(texture2D(uBruit,vec2(vU.y*.5,uT*.03)).r-.5,0.)*.035;vec4 t=texture2D(uI,u);float ro=smoothstep(.35,.85,t.r-t.g)*step(.52,vU.y);float n=texture2D(uBruit,vU*.7+vec2(0.,-uT*.03)).r;float a=t.a*smoothstep(.02,.55,vU.y+(n-.5)*.35)*.95*uAl;vec3 c=t.rgb*vec3(.055,.045,.050)+vec3(.05,.14,.03)*.05*n+vec3(.5,.7,.55)*uFlash*t.r*.5;c+=vec3(5.,.16,.05)*ro*1.4;gl_FragColor=vec4(etal(c),max(a,ro*uAl));}`,{transparent:true,depthWrite:false,side:2},{uI:{value:tex('mo_monarque.webp',true)},uO:{value:new THREE.Vector3(a,haut(a,b)+1.0,-b-.85)},uAl:{value:0}}));om.frustumCulled=false;om.renderOrder=3.5;sc.add(om);MOB.roi=om}
function mesure_(l){let c=[];for(let i=0;i<l.length-1;i++)c=c.concat(chemin(l[i],l[i+1]));const L=[0];for(let i=1;i<c.length;i++)L.push(L[i-1]+Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]));return{c,L,t:L[L.length-1]}}
function surRoute(C,d){d=borneN(d,0,C.t-.0001);let a=0,b=C.L.length-1;while(b-a>1){const m=a+b>>1;C.L[m]<=d?a=m:b=m}const f=(d-C.L[a])/((C.L[b]-C.L[a])||1),p=C.c[a],q=C.c[b];return[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,Math.atan2(q[1]-p[1],q[0]-p[0])]}
function vieMonstres(t){const s=t*.001,gr=1+.85*pas01(6,13,vue.d);
 for(const o of MOB){let x,y,a,vis=true;if(o.lieu&&morts[o.lieu]&&!o.esprit)vis=false;const u=o.u;
  if(o.esprit){const T_=30,c=Math.floor(s/T_),f=(s%T_);const al=pas01(3,6,f)*(1-pas01(18,22,f))*(.82+.18*Math.sin(s*5.1)*Math.sin(s*2.3));vis=al>.01;const w=hash(c,41)*6.28+f*.05,r=.30+.26*hash(c,42),[lx,ly]=xy(o.lieu);x=lx+.10+Math.cos(w)*r*.8;y=ly+Math.sin(w)*r*.55;u.uAl.value=al;u.uPa.value=s*1.6;a=vue.a+.35*Math.sin(s*.4);if(vis){u.uP.value.set(x,Math.max(0,haut(x,y))+.05,-y);u.uA.value=-a;fe.met(x,haut(x,y)+.22,-y,.75,.10,.62,.20,al*.55,1,0)}}
  else if(vis){if(o.route){o.ch=o.ch||mesure_(o.route);const p=2*o.ch.t,d=((s*o.v+o.dec)%p),av=d<o.ch.t;[x,y,a]=surRoute(o.ch,av?d:p-d);if(!av)a+=PI;x+=-Math.sin(a)*o.cote;y+=Math.cos(a)*o.cote}
   else{const[cx,cy]=o.pt||xy(o.lieu),w=(o.a0||0)+s*o.v/o.r,q=.86;x=cx+Math.cos(w)*o.r;y=cy+Math.sin(w)*o.r*q;const g=Math.sign(o.v);a=Math.atan2(Math.cos(w)*q*g,-Math.sin(w)*g)}
   u.uPa.value=o.k=='serpent'?s*.9:o.k=='colosse'?s*1.15:s*Math.abs(o.v)*(.85/o.s)*2.2/ (o.s>.04?1:1.0);const h=o.k=='serpent'?-.004:haut(x,y);o.h=o.h==null?h:o.h+(h-o.h)*.15;u.uP.value.set(x,o.h,-y);u.uA.value=a+PI/2}
  u.uS.value=o.s*gr;o.m.visible=vis;if(o.om)o.om.visible=vis}
 const A=MOB.armee,q=vieMonstres.q=vieMonstres.q||new THREE.Object3D(),n=niveau?A.n>>1:A.n;for(let i=0;i<n;i++){const rg=i/3|0,d=(s*.022+rg*.034+(rg/7|0)*.10)%(A.ch.t-.30),[x,y,a]=surRoute(A.ch,d),k=(i%3-1)*.017,X=x-Math.sin(a)*k,Y=y+Math.cos(a)*k,e=Math.min(1,d*8,(A.ch.t-.30-d)*8);q.position.set(X,haut(X,Y)+.003*Math.abs(Math.sin(s*6+i)),-Y);q.rotation.set(0,a+PI/2,0);q.scale.setScalar(Math.max(.001,e)*1.25);q.updateMatrix();A.ar.setMatrixAt(i,q.matrix);if(i%21==1)fe.met(X,haut(X,Y)+.064,-Y,.034,1,.5,.2,.9*e,(t/110+i|0)%4,0)}A.ar.count=n;A.ar.instanceMatrix.needsUpdate=true;
 for(const[x,y,z,g]of FEUX)fe.met(x,haut(x,y)+z*.42,-y,z*(1+.12*Math.sin(t*.011+g)),1,.52,.24,.85,(t/110+g|0)%4,0);
 const [a,b]=xy('paris'),z0=haut(a,b);for(const w of dra.wy){const v=w.v,r=.95+.42*w.i%1.1;v.uRa.value=r;v.uCe.value.set(a,z0+.62+.13*w.i,-b);v.uPh.value=-(t*(.00022+.00004*w.i))+w.i*1.9;v.uBat.value=t*(.0068+.0006*w.i)+w.i}
 const c=(s%24),al=calme()?.6:.30+.62*pas01(4,8,c)*(1-pas01(17,22,c));MOB.roi.material.uniforms.uAl.value=al*pas01(2.4,4.2,vue.d)}

/* ---------- portail, foudre, oiseaux, bateaux ---------- */
function portail(){const a=xy('paris'),z=haut(...a);
 port=new THREE.Mesh(new THREE.CircleGeometry(.31,48),mat(`varying vec2 vU;varying vec3 vW;void main(){vU=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying vec2 vU;varying vec3 vW;void main(){float r=length(vU);if(r>1.)discard;float a=atan(vU.y,vU.x);float s=texture2D(uBruit,vec2(a/6.2832*2.+r*1.1+uT*.05,r*.55-uT*.045)).r,s2=texture2D(uBruit,vec2(a/6.2832*3.+r*2.2+uT*.08,r*1.1-uT*.07)).g;
 float b=pow(smoothstep(.30,.95,s*.6+s2*.5),1.6);float an=smoothstep(.70,.90,r+(s2-.5)*.22)*smoothstep(1.,.90,r+(s-.5)*.10);vec3 c=mix(vec3(.004,.010,.004),vec3(.16,.52,.07),b)*(1.-.75*smoothstep(.45,.0,r));c+=vec3(.45,1.05,.22)*an*(1.1+.9*s);c+=vec3(.5,.9,.4)*pow(max(0.,1.-r*3.2),2.)*.9;float al=smoothstep(1.,.86,r+(s2-.5)*.16);gl_FragColor=vec4(etal(c),al);}`,{transparent:true,depthWrite:false,side:2}));
 port.position.set(a[0],z+1.30,-a[1]);port.rotation.set(-PI/2+.42,0,0);port.renderOrder=5;sc.add(port);
 rayon=new THREE.Mesh(new THREE.CylinderGeometry(.25,.045,1.22,28,1,true),mat(`varying vec2 vU;varying vec3 vW,vN;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`,`varying vec2 vU;varying vec3 vW,vN;void main(){float n=texture2D(uBruit,vec2(vU.x*2.,vU.y*.35+uT*.09)).r;vec3 V=normalize(uCam-vW);vec3 q=normalize(vec3(vN.x,0.,vN.z));float f=abs(dot(normalize(vec3(V.x,0.,V.z)),q));float a=pow(f,1.6)*smoothstep(0.,.12,vU.y)*(.35+.65*vU.y)*(.35+1.1*smoothstep(.3,.8,n));gl_FragColor=vec4(vec3(.15,.46,.07)*a*.42,1.);}`,{transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending}));rayon.position.set(a[0],z+.68,-a[1]);rayon.renderOrder=4;sc.add(rayon);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3*6*90),3));foudre={m:new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#dfffe0',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:2})),deb:-9999,suite:3000};foudre.m.frustumCulled=false;foudre.m.visible=false;foudre.m.renderOrder=6;sc.add(foudre.m)}
function eclat(t){const[a,b]=xy('paris'),p=foudre.m.geometry.attributes.position;let k=0;const d=G.uDr.value,seg=(A,B,l)=>{if(k>p.count-6)return;const v=(q,s)=>p.setXYZ(k++,q[0]+d.x*l*s,q[1]+d.y*l*s,q[2]+d.z*l*s);v(A,-1);v(A,1);v(B,1);v(A,-1);v(B,1);v(B,-1)};
 const jet=(x,y,z,x2,y2,z2,n,l,br)=>{let A=[x,y,z];for(let i=1;i<=n;i++){const f=i/n,j=i<n?.055:0,B=[x+(x2-x)*f+(Math.random()-.5)*j*2,y+(y2-y)*f+(Math.random()-.5)*j*.6,z+(z2-z)*f+(Math.random()-.5)*j*2];seg(A,B,l*(1-.5*f));if(br&&Math.random()<.35)jet(...B,B[0]+(Math.random()-.5)*.35,B[1]-.16-.14*Math.random(),B[2]+(Math.random()-.5)*.35,5,l*.45,false);A=B}};
 for(let n=0;n<2;n++){const w=Math.random()*6.28,r=.32+Math.random()*.5,x=a+Math.cos(w)*r,z=-b+Math.sin(w)*r;jet(x+(Math.random()-.5)*.25,haut(a,b)+1.0,z,x,haut(x,-z),z,12,.0065,true)}
 while(k<p.count)p.setXYZ(k++,0,-9,0);p.needsUpdate=true;foudre.deb=t;foudre.suite=t+2400+Math.random()*3600}
function betes(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.016,0,0,-.014,.022,.004,-.004, 0,0,.016,-.022,.004,-.004,0,0,-.014, .022,.004,-.004,0,0,-.010,.050,-.002,-.014, -.022,.004,-.004,-.050,-.002,-.014,0,0,-.010, 0,0,-.012,.006,0,-.026,-.006,0,-.026],3));
 corbeaux=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:'#07060a',side:2}),24);corbeaux.frustumCulled=false;sc.add(corbeaux);
 const B=Bati(),n=7,co=[];for(let i=0;i<=n;i++){const u=i/n,x=(u-.5)*.15,l=.021*Math.pow(Math.sin(PI*Math.min(1,.10+u*.92)),.7),h=.020+.016*Math.pow(Math.abs(u-.45)*2,2.2);co.push([x,l,h])}for(let i=0;i<n;i++){const[a,l,h]=co[i],[b,m,k]=co[i+1];for(const s of[1,-1]){const q=[[a,-.006,s*l*.45,.5],[b,-.006,s*m*.45,.5],[b,k,s*m],[a,h,s*l]];s>0?B.quad(...q,T.bois,[.75,.7,.65]):B.quad(q[1],q[0],q[3],q[2],T.bois,[.75,.7,.65])}B.quad([a,.014,l*.9],[b,.014,m*.9],[b,.014,-m*.9],[a,.014,-l*.9],T.bois,[.6,.56,.5])}
 for(const[x,h,w]of[[.012,.125,.036],[-.042,.090,.026]]){B.poutre([x,.01,0],[x,h,0],.0016,T.bois);for(let j=0;j<4;j++){const y=q=>h*.94-(h*.94-.034)*q,f=q=>x+.016*Math.sin(PI*q);B.quad([f((j+1)/4),y((j+1)/4),w],[f((j+1)/4),y((j+1)/4),-w],[f(j/4),y(j/4),-w*.85],[f(j/4),y(j/4),w*.85],T.toile,[.92,.84,.72])}}B.cyl(-.072,.036,0,.0035,0,.009,5,T.uni,[1.3,.7,.2]);for(let i=B.C.length-60;i<B.C.length;i+=4)B.C[i+3]=1;
 const go=geo(B),ma=mat(VS_BAT,FS_BAT,{side:2});for(const[x,y]of[[-4.5,-.7],[-3.7,-2.3],[-2.9,2.75],[-.9,3.75],[2.4,-3.9],[3.75,-3.75],[-5.3,.6],[-2.6,-1.2]]){const q=new THREE.Mesh(go,ma);q.scale.setScalar(1.25);sc.add(q);bateaux.push([q,x,y])}}
const FUM=[],FEUX=[];function ciel(){const S=(k,n,s,h,c,a,dx=0,dy=0)=>FUM.push([...xy(k),n,s,h,c,a,dx,dy]);S('puy',9,.42,.85,[.34,.29,.29],.62);S('camp',4,.13,.34,[.75,.70,.68],.34);S('quimper',5,.17,.36,[.10,.30,.12],.34);S('rouen',3,.16,.42,[.30,.32,.28],.40,0,0);S('marseille',3,.15,.4,[.42,.38,.37],.40,.08,.05);S('strasbourg',2,.11,.3,[.6,.56,.55],.28,.1,.08);S('lyon',2,.12,.3,[.62,.58,.56],.28,.05,-.05);S('lille',2,.11,.3,[.62,.58,.56],.28,-.09,.04);
 for(const[x,y]of[[-.33,.12],[.30,-.20],[.12,.34],[-.12,-.36]])S('paris',4,.22,.6,[.14,.125,.13],.62,x,y)}
function vie(t){const ca=G.uCam.value,d=vue.d,le=niveau;nu.debut();fe.debut();const[a,b]=xy('paris'),z0=haut(a,b);
 // orage de Paris : couronne sombre, ouverte quand on s'approche
 const pr=pas01(2.2,7,d),nb=le?34:78;for(let i=0;i<nb;i++){const r=.44+(i%3?.86:1.75)*Math.sqrt(hash(i,71)),w=hash(i,74)*6.28+t*.00006*(1.6-r),s=.62+.60*hash(i,73),x=a+Math.cos(w)*r,z=-b+Math.sin(w)*r*.92,y=z0+.86+.30*hash(i,72)+.14*r,k=.55+.55*hash(i,76),m=1-pas01(.55,1.5,Math.hypot(x-ca.x,y-ca.y,z-ca.z));nu.met(x,y,z,s,.070*k,.058*k,.066*k,(.34+.58*pr)*(.72+.28*hash(i,75))*(1-m)*(r<.62&&d<6?.55+.45*pr:1),i%4,hash(i,77)*.8-.4)}
 // nuages de passage, seulement vus de haut
 const po=pas01(4.5,9,d);if(po>0)for(let i=0;i<(le?14:32);i++){const v=.000045+hash(i,85)*.00005,x=((hash(i,81)*13+t*v)%13)-6.5,y=(hash(i,82)-.5)*10.4,k=.62+.3*hash(i,86);for(let j=0;j<2;j++)nu.met(x+j*.34*hash(i,87)+.1*j,1.45+.4*hash(i,83)+.05*j,-y+(hash(i,88)-.5)*.3*j,(1.15+hash(i,84)*1.05)*(j?.68:1),.17*k,.145*k,.18*k,.50*po*Math.min(1,(6.5-Math.abs(x))*1.1),(i+j*2)%4,0)}
 for(const[x0,y0,n,s,hh,c,al,dx,dy]of FUM){const h=haut(x0+dx,y0+dy);for(let i=0;i<n;i++){const f=(i/n+t*.000055)%1,cy=Math.floor(i/n+t*.000055);nu.met(x0+dx+f*f*.30*hh+.03*Math.sin(f*7+i),h+.05+f*hh,-y0-dy+f*.10*hh,s*(.25+.95*f),...c,al*Math.min(1,f*7)*(1-f)*(1-f*.3),(i+cy)%4,i+f*.8)}}
 // braises
 fe.met(xy('camp')[0],haut(...xy('camp'))+.030,-xy('camp')[1],.055+.008*Math.sin(t*.011),1,.6,.3,.95,(t/110|0)%4,0);{const[x,y]=xy('puy'),h=haut(x,y);for(let i=0;i<9;i++){const f=(t*.00030+i/9)%1,w=hash(i,91)*6.28;fe.met(x+Math.cos(w)*.10*f,h+.02+.36*f-.30*f*f,-y+Math.sin(w)*.10*f,.022*(1-f)+.008,1.,.5,.2,(1-f)*.9,i%4,i)}}
 volDragon(t);vieMonstres(t);nu.fin(true);fe.fin(false);
 // foudre
 if(!calme()&&t>foudre.suite)eclat(t);const e=t-foudre.deb,fl=e<340?(1-e/340)*(e>70&&e<130?.35:1):0;G.uFlash.value=fl*1.15;foudre.m.visible=fl>.02;foudre.m.material.opacity=Math.min(1,fl*1.3);
 const q=betes.q=betes.q||new THREE.Object3D();for(let i=0;i<24;i++){const w=t*.00045*(1+i%3*.22)+i*1.7,r=.26+.10*(i%5),s=(1+.35*(i%3))*borneN(vue.d/6,.42,1.1);q.position.set(a+Math.cos(w)*r,z0+.52+.065*(i%6)+.03*Math.sin(w*3),-b+Math.sin(w)*r);q.rotation.set(0,-w,.35);q.scale.set(s*(.72+.28*Math.cos(t*.011+i)),s*(1+5*Math.sin(t*.011+i)),s);q.updateMatrix();corbeaux.setMatrixAt(i,q.matrix)}corbeaux.instanceMatrix.needsUpdate=true;
 bateaux.forEach(([m,x,y],i)=>{const w=t*.00004+i;m.position.set(x+Math.cos(w)*.25,.0015*Math.sin(t*.002+i)+.001,-y+Math.sin(w)*.2);m.rotation.set(.07*Math.sin(t*.0014+i),-w-PI/2,.035*Math.sin(t*.0011+i*2))})}

/* ---------- chemins praticables depuis l'etape en cours ---------- */
function rubans(n,vois){if(!ruban){ruban=new THREE.Mesh(new THREE.BufferGeometry(),mat(`attribute vec3 cote;attribute float lon;uniform float uLa;varying float vL;varying vec3 vW;void main(){vL=lon;vW=position;vec3 p=position+cote*uLa;p+=normalize(cameraPosition-p)*(.05+uLa*4.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,`varying float vL;varying vec3 vW;uniform float uLa;void main(){float p=.052+uLa*3.2,f=abs(fract((vL-uT*.018)/p)-.5);float a=smoothstep(.31,.24,f);if(a<.02)discard;gl_FragColor=vec4(.97,.80,.47,a*.80);}`,{transparent:true,depthWrite:false,side:2},{uLa:{value:.01}}));ruban.frustumCulled=false;ruban.renderOrder=2;sc.add(ruban)}
 const P=[],C=[],L=[],I=[];for(const v of vois){const c=chemin(n,v);let l=0,k=[];for(let i=0;i<c.length-1;i++){const s=Math.hypot(c[i+1][0]-c[i][0],c[i+1][1]-c[i][1]),m=Math.max(1,Math.ceil(s/.03));for(let j=0;j<m;j++){const u=j/m;k.push([c[i][0]*(1-u)+c[i+1][0]*u,c[i][1]*(1-u)+c[i+1][1]*u])}}k.push(c[c.length-1]);const tt=k.reduce((q,p,i)=>i?q+Math.hypot(p[0]-k[i-1][0],p[1]-k[i-1][1]):0,0);let b=-1;
  k.forEach((p,i)=>{const q=k[Math.min(k.length-1,i+1)],o=k[Math.max(0,i-1)];if(i)l+=Math.hypot(p[0]-k[i-1][0],p[1]-k[i-1][1]);if(l<.17||tt-l<.17){b=-1;return}const dx=q[0]-o[0],dy=q[1]-o[1],d=Math.hypot(dx,dy)||1,h=haut(...p)+.010,m=P.length/3;P.push(p[0],h,-p[1],p[0],h,-p[1]);C.push(-dy/d,0,-dx/d,dy/d,0,dx/d);L.push(l,l);if(b>=0)I.push(b,b+1,m,b+1,m+1,m);b=m})}
 const g=ruban.geometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('cote',new THREE.Float32BufferAttribute(C,3));g.setAttribute('lon',new THREE.Float32BufferAttribute(L,1));g.setIndex(I);ruban.visible=I.length>0}
function chemin(a,b){let r=chemins[a+'-'+b],s=1;if(!r){r=chemins[b+'-'+a];s=0}if(!r)return[xy(a),xy(b)];const c=[];for(let i=0;i<r.length;i+=2)c.push([r[i],r[i+1]]);if(!s)c.reverse();return c}

/* ---------- construction de la scene ---------- */
function etalJS(c){let x=c.map(v=>{v*=1.12;return borneN((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0,1)});const l=x[0]*.3+x[1]*.59+x[2]*.11,k=1-pas01(0,.35,l);x=x.map((v,i)=>{v=l+(v-l)*.94;return v*(1+([.92,1,1.1][i]-1)*k)});return x.map(v=>Math.pow(v,1/2.2))}
function tex(s,srgb,o={}){const t=new THREE.TextureLoader().load(s);if(srgb)t.colorSpace=THREE.SRGBColorSpace;Object.assign(t,o);return t}
function init(el,tap){box=el;surTap=tap;
 R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(2,devicePixelRatio));el.prepend(R.domElement);R.shadowMap.enabled=false;
 const v=document.createElement('div');v.className='carte-voile';v.innerHTML='<p>Les cartographes ajoutent les dernières montagnes…</p>';el.append(v);
 for(const k in LIEU){const b=document.createElement('button');b.className='pin';b.dataset.k=k;b.style.visibility='hidden';b.innerHTML='<i></i><span></span>';b.lastChild.textContent=LIEU[k].nom;b.setAttribute('aria-label',LIEU[k].nom);b.onclick=()=>surTap(k);el.append(b);labels[k]=b}
 for(const[n,a,b]of BOURG){const e=document.createElement('span');e.className='bourg';e.textContent=n;e.style.visibility='hidden';el.append(e);bourgs.push([e,...ll(a,b)])}
 // jeton du groupe
 sc=new THREE.Scene();scO=new THREE.Scene();pawn=new THREE.Group();const base=new THREE.Mesh(new THREE.CylinderGeometry(.080,.094,.028,28),new THREE.MeshLambertMaterial({color:'#8a6526'}));base.position.y=.014;const lisere=new THREE.Mesh(new THREE.TorusGeometry(.081,.006,8,32),new THREE.MeshBasicMaterial({color:'#e2b65c'}));lisere.rotation.x=PI/2;lisere.position.y=.028;const sp=new THREE.Sprite(new THREE.SpriteMaterial({depthTest:false}));sp.scale.set(.42,.52,1);sp.center.set(.5,0);sp.position.y=.05;sp.renderOrder=9;pawn.add(base,lisere,sp);pawn.userData.sp=sp;sc.add(pawn);
 gestes(R.domElement);new ResizeObserver(taille).observe(el);ready=true;
 charger().then(()=>new Promise(r=>setTimeout(r,30))).then(()=>{batir();pret=true;taille();if(dernier)poser(...dernier);const j=()=>{v.style.opacity=0;setTimeout(()=>v.remove(),900)};mesure=0;setTimeout(j,run?450:0);t0=0}).catch(e=>{console.warn('carte',e);el.dataset.non=1;v.innerHTML='<p>La carte 3D ne peut pas s’afficher ici. Voyagez avec les boutons ci-dessous.</p>'})}
function batir(){const D=window.CARTE_RELIEF;lireHauteurs(D);chemins=D.routes;const V3=(x,y,z)=>({value:new THREE.Vector3(x,y,z)}),[pa,pb]=xy('paris'),[va,vb]=xy('puy');
 rtO=new THREE.WebGLRenderTarget(1024,1024,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthTexture:new THREE.DepthTexture(1024,1024,THREE.UnsignedIntType)});
 Object.assign(G,{uT:{value:0},uFlash:{value:0},uCam:V3(0,9,9),uParis:V3(pa,haut(pa,pb),-pb),uPuy:V3(va,haut(va,vb)+.02,-vb),uSol:V3(...SOL),uFeu:{value:new THREE.Vector4(0,-9,0,0)},uBr:{value:new THREE.Vector2(16,40)},uBruit:{value:bruitTex()},uOmb:{value:rtO.depthTexture},uMO:{value:new THREE.Matrix4()},uDr:V3(1,0,0),uHt:V3(0,1,0),uRang:{value:0},
  uSolT:{value:tex('sol.jpg',true,{anisotropy:Math.min(8,R.capabilities.getMaxAnisotropy())})},uAux:{value:tex('carte_aux.png',false,{generateMipmaps:false,minFilter:THREE.LinearFilter})},uAtlas:{value:tex('carte_atlas.jpg',true,{anisotropy:4})},uSprites:{value:tex('carte_sprites.webp',true,{premultiplyAlpha:false})}});
 sc.background=new THREE.Color().setRGB(...etalJS([.022,.016,.024]),THREE.SRGBColorSpace);
 cam=new THREE.PerspectiveCamera(42,1,.05,60);camO=new THREE.OrthographicCamera(-1,1,1,-1,.1,20);
 sc.add(new THREE.HemisphereLight('#c8d2e6','#3a3030',1.3));const s=new THREE.DirectionalLight('#ffc78a',3);s.position.set(...SOL);sc.add(s);
 const sol=new THREE.Mesh(terrain(130000),mat(VS_SOL,FS_SOL));sol.frustumCulled=false;sc.add(sol);
 const B=Bati();for(const k in LIEU){const[x,y]=xy(k);B.dans(x,haut(x,y),-y,orient[k]||0,1.22,()=>modele(B,k,LIEU[k].t))}{const Q=window.CARTE_DETAILS;for(let i=0;i<Q.length;i+=4){const[x,y,t,a]=Q.slice(i,i+4);B.dans(x,haut(x,y),-y,a,1.25,()=>petit(B,t,i/4+1));if(t==7||t==0&&hash(i,3)>.55)FEUX.push([x+(t?0:.02),y,t?.045:.07,i])}}BOURG.forEach((b,i)=>{const[x,y]=ll(b[1],b[2]);B.dans(x,haut(x,y),-y,0,1.12,()=>modele(B,i+1,'bourg'))});
 const g=geo(B);API.bati=B.P.length/9;const m=new THREE.Mesh(g,mat(VS_BAT,FS_BAT,{side:2}));m.frustumCulled=false;sc.add(m);const mo=new THREE.Mesh(g,new THREE.ShaderMaterial({vertexShader:VS_OMB,fragmentShader:FS_OMB,side:2}));mo.frustumCulled=false;scO.add(mo);
 foret(D);nu=nappe(300,false);fe=nappe(150,true);ciel();dra=dragon(window.CARTE_DRAGON);portail();betes();monstres();delete D.h;delete window.CARTE_MONSTRES}
function ombres(){const r=borneN(vue.d*.42,.85,autre?autre.lim*1.1:5.2),h=(autre?autre.haut:haut)(vue.x,vue.y),pas=2*r/1024*8,c=[vue.x,h,-vue.y].map((v,i)=>i==1?v:Math.round(v/pas)*pas);camO.left=camO.bottom=-r;camO.right=camO.top=r;camO.near=.1;camO.far=8+r*2;camO.position.set(c[0]+SOL[0]*(4+r),c[1]+SOL[1]*(4+r),c[2]+SOL[2]*(4+r));camO.lookAt(...c);camO.updateMatrixWorld();camO.updateProjectionMatrix();G.uMO.value.multiplyMatrices(camO.projectionMatrix,camO.matrixWorldInverse);R.setRenderTarget(rtO);R.clear();R.render(autre?autre.scO:scO,camO);R.setRenderTarget(null)}
let dims='';function taille(){if(!pret)return;const w=box.clientWidth,h=box.clientHeight,k=w+'x'+h+'x'+R.getPixelRatio();if(!w||!h||k==dims)return;dims=k;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
function gestes(c){const pt=new Map();let last=null;c.style.touchAction='none';
 const etat=()=>{const v=[...pt.values()];if(v.length<2)return{x:v[0].x,y:v[0].y};return{x:(v[0].x+v[1].x)/2,y:(v[0].y+v[1].y)/2,d:Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y),a:Math.atan2(v[1].y-v[0].y,v[1].x-v[0].x)}};
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);pt.set(e.pointerId,{x:e.clientX,y:e.clientY});last=etat()});
 c.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;pt.set(e.pointerId,{x:e.clientX,y:e.clientY});const n=etat(),dx=n.x-last.x,dy=n.y-last.y;
  const k=cible.d*.78/box.clientHeight,s=Math.sin(cible.a),o=Math.cos(cible.a);cible.x-=(dx*o+dy*s*1.25)*k;cible.y-=(dx*s-dy*o*1.25)*k;
  if(n.d&&last.d){cible.d*=last.d/n.d;let r=n.a-last.a;if(r>3)r-=6.283;if(r<-3)r+=6.283;cible.a+=r}borne();last=n});
 const fin=e=>{pt.delete(e.pointerId);if(pt.size)last=etat()};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);
 c.addEventListener('wheel',e=>{e.preventDefault();cible.d*=Math.exp(e.deltaY*.0012);borne()},{passive:false})}
function borne(){if(autre){const l=autre.lim;cible.d=borneN(cible.d,1.0,l*3.4);cible.x=borneN(cible.x,-l,l);cible.y=borneN(cible.y,-l,l);return}cible.d=borneN(cible.d,1.7,21);cible.x=borneN(cible.x,-5,5);cible.y=borneN(cible.y,-4.9,4.8)}

/* ---------- mode allege : si les premieres images sont lentes ---------- */
let mesure=-1,som=0,der=0;
function jauge(t){if(mesure<0||window.CARTE_PLEIN)return;const d=t-der;der=t;mesure++;if(mesure<8)return som=0;if(d<400)som+=d;else mesure--;if(mesure<32)return;const m=som/24;mesure=-1;API.ms=m;if(m>46&&niveau<2){niveau++;R.setPixelRatio(Math.min(niveau>1?1:1.35,devicePixelRatio));arbres.userData.n=arbres.userData.n*.5|0;mesure=0}}
let im=0,tvv=false,autre=null,sauve=null;
function placeEn(e,x,h,y,m=1.05){const w=box.clientWidth,H_=box.clientHeight;vv.set(x,h,-y).project(cam);if(vv.z>1||Math.abs(vv.x)>m||Math.abs(vv.y)>m){e.style.visibility='hidden';return false}e.style.visibility='';e.style.transform=`translate(${(vv.x+1)/2*w}px,${(1-vv.y)/2*H_}px) translate(-50%,-100%)`;return true}
function frame(t){if(!run)return;requestAnimationFrame(frame);if(!pret||t-t0<30)return;jauge(t);t0=t;im++;vv=vv||new THREE.Vector3();
 for(const k in vue)vue[k]+=(cible[k]-vue[k])*.22;
 const tilt=autre?.tilt?autre.tilt:autre?.40+.32*Math.min(1,Math.max(0,(vue.d-1.2)/8)):.50+.44*Math.min(1,Math.max(0,(vue.d-1.7)/9)),h_=autre?autre.haut:haut,h=Math.max(0,h_(vue.x,vue.y))+(autre?.P.vise||0)*pas01(5,11,vue.d),r=Math.cos(tilt*1.35)*vue.d;hv+=(h-hv)*.18;
 const cx=vue.x+Math.sin(vue.a)*r,cy=vue.y-Math.cos(vue.a)*r;cam.position.set(cx,Math.max(hv+Math.sin(tilt*1.35)*vue.d,h_(cx,cy)+.3),-cy);cam.lookAt(vue.x,hv,-vue.y);
 const w=box.clientWidth,hh=box.clientHeight;cam.setViewOffset(w,hh,0,(API.bas-(autre&&!tvv?Math.min(150,API.bas+50):50))/2,w,hh);cam.updateMatrixWorld();
 G.uT.value=t*.001%36000;G.uCam.value.copy(cam.position);G.uDr.value.setFromMatrixColumn(cam.matrixWorld,0);G.uHt.value.setFromMatrixColumn(cam.matrixWorld,1);G.uBr.value.set(vue.d*1.15+1.6,vue.d*2.9+8);
 // azimut du soleil vu de la camera : choisit la rangee d'arbres eclairee du bon cote
 let az=Math.round((AZ+vue.a)/(PI/2));G.uRang.value=((az%4)+4)%4;arbres.geometry.instanceCount=arbres.userData.n*(vue.d>13?.7:1)|0;{const q=borneN(vue.d/5.6,autre?.30:.46,autre?1.5:2.1);pawn.userData.sp.scale.set(.42*q,.52*q,1);pawn.children[0].scale.setScalar(q);pawn.children[1].scale.setScalar(q);pawn.children[1].position.y=.028*q;pawn.children[0].position.y=.014*q}if(ruban)ruban.material.uniforms.uLa.value=.0032+vue.d*.00105;
 if(autre){autre.vie(t);if(!niveau||im%3==0)ombres();R.render(autre.sc,cam);autre.apres(placeEn);return}
 vie(t);if(!niveau||im%3==0)ombres();R.render(sc,cam);
 for(const k in labels){const[x,y]=xy(k);const b=labels[k];if(dernier&&dernier[0]==k&&Math.hypot(pawn.position.x-x,pawn.position.z+y-.2)<.01)vv.copy(pawn.position).addScaledVector(G.uHt.value,pawn.userData.sp.scale.y*.97+.05).project(cam);else vv.set(x,haut(x,y)+(k=='paris'?1.28:.4),-y).project(cam);if(vv.z>1||Math.abs(vv.x)>1.15||Math.abs(vv.y)>1.15){b.style.visibility='hidden';continue}b.style.visibility='';b.style.transform=`translate(${(vv.x+1)/2*w}px,${(1-vv.y)/2*hh}px) translate(-50%,-100%)`;b.classList.toggle('pres',vue.d<6||tvv&&(k=='paris'||b.classList.contains('va')));b.classList.toggle('loin',vue.d>10&&!tvv)}
 const place=(e,x,h,y,ok)=>{if(ok)vv.set(x,h,-y).project(cam);if(!ok||vv.z>1||Math.abs(vv.x)>1.05||Math.abs(vv.y)>1.05)return e.style.visibility='hidden';e.style.visibility='';e.style.transform=`translate(${(vv.x+1)/2*w}px,${(1-vv.y)/2*hh}px) translate(-50%,-100%)`};for(const[e,x,y]of bourgs)place(e,x,haut(x,y)+.16,y,vue.d<6.5);if(draK&&dra.tete)place(dra.et,dra.tete[0],dra.tete[1]+.22,-dra.tete[2],true)}
function jeton(h,cb){const c=document.createElement('canvas');c.width=168;c.height=208;const g=c.getContext('2d');const fin=im=>{g.beginPath();g.moveTo(84,206);g.lineTo(58,154);g.lineTo(110,154);g.closePath();g.fillStyle='#e0b04a';g.fill();g.beginPath();g.arc(84,84,82,0,7);g.fill();g.save();g.beginPath();g.arc(84,84,71,0,7);g.clip();g.fillStyle='#4a141a';g.fillRect(0,0,168,168);if(im){const v=visage(h),s=im.naturalWidth/600,r=v[3]*1.5;g.drawImage(im,(v[0]-r)*s,(v[1]-r*1.05)*s,2*r*s,2*r*s,0,0,168,168)};g.restore();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;pawn.userData.sp.material.map=t;pawn.userData.sp.material.needsUpdate=true};
 const i=new Image();i.onload=()=>fin(i);i.onerror=()=>fin(null);i.src=heroImg(h)}
const pose=(x,y)=>pawn.position.set(x,haut(x,y),-y+.2);
function poser(n,vois){pose(...xy(n));rubans(n,vois)}
const API={bas:0,init,get autre(){return autre},get vue(){return vue},get cible(){return cible},jeton,
 // une ville prend la place de la carte de France : meme moteur, autre scene
 entre(o){if(!autre)sauve={...cible};autre=o;Object.assign(cible,o.depart);Object.assign(vue,o.depart,{d:o.depart.d*1.35});hv=o.haut(vue.x,vue.y);o.sc.add(pawn);box.classList.add('enville')},
 quitte(){if(!autre)return;autre=null;sc.add(pawn);Object.assign(cible,sauve);Object.assign(vue,sauve);box.classList.remove('enville');if(dernier&&pret)poser(...dernier)},
 kit:()=>({G,R,Bati,T,geo,hash,borneN,pas01,octets,tex,nappe,pawn,box,script,image1,deux,g_,tx,dra,COMMUN,OMBRE,VS_BAT,FS_BAT,VS_ARB,FS_ARB,VS_MO,FS_MO,FS_SP,VS_OMB,FS_OMB,VS_DRA,FS_DRA,roi:()=>MOB.roi,etalJS,calme,SOL,get niveau(){return niveau}}),get ready(){return ready},get pret(){return pret},get niveau(){return niveau},xy,
 show(){taille();if(!run){run=true;t0=0;requestAnimationFrame(frame)}},hide(){run=false},
 dragon(k){draK=k},morts(f){for(const k in LIEU)morts[k]=f[k]},
 maj(n,vois,h,etat){dernier=[n,vois];if(pret&&!autre)poser(n,vois);jeton(h);for(const k in labels){const b=labels[k];b.classList.toggle('ici',k==n);b.classList.toggle('va',vois.includes(k));b.dataset.e=etat(k)}},
 voir(k,d=4.2){if(autre)return;const[x,y]=xy(k);cible.x=x;cible.y=y;cible.d=d},
 tout(fixe){if(autre)return autre.tout(fixe,cible,box.clientWidth/box.clientHeight||innerWidth/innerHeight);const r=box.clientWidth/box.clientHeight||innerWidth/innerHeight;API.bas=fixe?50:API.bas;Object.assign(cible,{x:.02,y:fixe?.10:-.2,d:r<1?Math.min(21,14.5/r*(fixe?1:.72)):Math.max(12.3,15.6/r),a:0});if(fixe){tvv=true}else tvv=false},zoom(f){cible.d*=f;borne()},
 aller(a,b){return new Promise(r=>{if(!pret)return r();const c=chemin(a,b),L=[0];for(let i=1;i<c.length;i++)L.push(L[i-1]+Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]));const T_=L[L.length-1],du=borneN(1300+T_*450,1700,3000);let deb;if(!tvv)cible.d=Math.min(cible.d,4.6);if(ruban)ruban.visible=false;
  const go=t=>{deb=deb||t;const u=window.FAST?1:Math.min(1,(t-deb)/du),e=u*u*(3-2*u)*T_;let i=0;while(i<c.length-2&&L[i+1]<e)i++;const f=borneN((e-L[i])/((L[i+1]-L[i])||1),0,1),x=c[i][0]*(1-f)+c[i+1][0]*f,y=c[i][1]*(1-f)+c[i+1][1]*f;pose(x,y);if(!tvv){cible.x=x;cible.y=y}u<1&&run?requestAnimationFrame(go):r()};requestAnimationFrame(go)})}};return API
})();
