// Photo du joueur vers illustration de carte. Tout se passe dans ce telephone : aucun envoi.
// Modeles : AnimeGANv2 face_paint_512_v2 (dessin), MediaPipe selfie segmentation et BlazeFace (detourage, visage), calcul par TensorFlow.js.
// atelier() est autonome : il tourne dans un Web Worker (son texte y est copie) ou, a defaut, dans la page.
function atelier(IA){
const bor=(v,a,b)=>v<a?a:v>b?b:v,pause=()=>new Promise(r=>setTimeout(r));
// lit un rectangle de l'image (bords prolonges) a la taille voulue, avec moyenne si on reduit
function lire(s,sw,sh,c,x,y,w,h,dw,dh){const o=new Float32Array(dw*dh*c),kx=w/dw,ky=h/dh,n=Math.max(1,Math.min(6,Math.ceil(Math.max(kx,ky)*.8))),d=s.length/(sw*sh);
 for(let j=0;j<dh;j++)for(let i=0;i<dw;i++){const q=(j*dw+i)*c;for(let b=0;b<n;b++)for(let a=0;a<n;a++){const X=bor(x+(i+(a+.5)/n)*kx-.5,0,sw-1),Y=bor(y+(j+(b+.5)/n)*ky-.5,0,sh-1),x0=X|0,y0=Y|0,x1=x0+1<sw?x0+1:x0,y1=y0+1<sh?y0+1:y0,u=X-x0,v=Y-y0;for(let k=0;k<c;k++)o[q+k]+=((s[(y0*sw+x0)*d+k]*(1-u)+s[(y0*sw+x1)*d+k]*u)*(1-v)+(s[(y1*sw+x0)*d+k]*(1-u)+s[(y1*sw+x1)*d+k]*u)*v)/(n*n)}}return o}
function flou(a,w,h,r,c=1,n=2){let s=Float32Array.from(a),t=new Float32Array(a.length);for(;n--;)for(const[L,M,p,q]of[[w,h,c,w*c],[h,w,w*c,c]]){for(let m=0;m<M;m++)for(let k=0;k<c;k++){const o=m*q+k;let v=0;for(let i=-r;i<=r;i++)v+=s[o+bor(i,0,L-1)*p];for(let i=0;i<L;i++){t[o+i*p]=v/(2*r+1);v+=s[o+Math.min(L-1,i+r+1)*p]-s[o+Math.max(0,i-r)*p]}}[s,t]=[t,s]}return s}
const lum=(a,n)=>{const l=new Float32Array(n);for(let i=0;i<n;i++)l[i]=.3*a[i*3]+.59*a[i*3+1]+.11*a[i*3+2];return l};
// peinture a l'huile (Kuwahara)
function huile(I,w,h,R){const l=lum(I,w*h),o=new Float32Array(I.length),N=(R+1)**2;for(let y=0;y<h;y++)for(let x=0;x<w;x++){let best=1e12,r=0,g=0,b=0;for(let q=0;q<4;q++){const X0=x-(q&1?0:R),Y0=y-(q&2?0:R);let a=0,a2=0,cr=0,cg=0,cb=0;for(let j=0;j<=R;j++){const Y=bor(Y0+j,0,h-1)*w;for(let i=0;i<=R;i++){const k=Y+bor(X0+i,0,w-1),v=l[k];a+=v;a2+=v*v;cr+=I[k*3];cg+=I[k*3+1];cb+=I[k*3+2]}}const va=a2-a*a/N;if(va<best){best=va;r=cr;g=cg;b=cb}}const k=(y*w+x)*3;o[k]=r/N;o[k+1]=g/N;o[k+2]=b/N}return o}
// filtre guide : le masque suit les vrais contours (cheveux)
function guide(g,m,w,h,r,e){const n=w*h,z=()=>new Float32Array(n),gm=z(),gg=z();for(let i=0;i<n;i++){gm[i]=g[i]*m[i];gg[i]=g[i]*g[i]}const G=flou(g,w,h,r,1,1),M=flou(m,w,h,r,1,1),A=flou(gm,w,h,r,1,1),V=flou(gg,w,h,r,1,1),b=z();for(let i=0;i<n;i++){A[i]=(A[i]-G[i]*M[i])/(V[i]-G[i]*G[i]+e);b[i]=M[i]-A[i]*G[i]}const a=flou(A,w,h,r,1,1),c=flou(b,w,h,r,1,1);for(let i=0;i<n;i++)a[i]=bor(a[i]*g[i]+c[i],0,1);return a}
/* ---- trouver les visages : vue entiere, puis carres de plus en plus petits ---- */
const ANC=[];for(const[g,n]of[[16,2],[8,6]])for(let y=0;y<g;y++)for(let x=0;x<g;x++)for(let k=0;k<n;k++)ANC.push([(x+.5)/g,(y+.5)/g]);
async function cherche(s,w,h){const L=[],vus=[];const m=Math.min(w,h),M=Math.max(w,h);
 const passe=async(T,seuil)=>{for(let i=0;i<T.length;i+=8){const l=T.slice(i,i+8),px=new Float32Array(l.length*49152);l.forEach(([x,y,c],k)=>{const a=lire(s,w,h,3,x,y,c,c,128,128);for(let j=0;j<49152;j++)px[k*49152+j]=a[j]/127.5-1});const[R,S]=await IA.visages(px,l.length);l.forEach(([x,y,c],k)=>{for(let a=0;a<896;a++){const p=1/(1+Math.exp(-S[k*896+a]));if(p<seuil)continue;const o=(k*896+a)*16,f=(i,d)=>R[o+i]/128+(d<0?0:ANC[a][d]);vus.push({p,x:x+f(0,0)*c,y:y+f(1,1)*c,t:(f(2,-1)+f(3,-1))/2*c,k:[0,1,2,3].map(i=>[x+f(4+i*2,0)*c,y+f(5+i*2,1)*c])})}})}
  vus.sort((a,b)=>b.p-a.p);L.length=0;for(const v of vus)if(v.x>0&&v.x<w&&v.y>0&&v.y<h&&!L.some(o=>Math.hypot(o.x-v.x,o.y-v.y)<Math.max(o.t,v.t)*.55))L.push({...v})};
 const grille=(c,pas)=>{const r=[],nx=Math.max(1,Math.ceil((w-c)/(c*pas))+1),ny=Math.max(1,Math.ceil((h-c)/(c*pas))+1);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)r.push([nx>1?(w-c)*i/(nx-1):(w-c)/2,ny>1?(h-c)*j/(ny-1):(h-c)/2,c]);return r};
 await passe([[(w-M)/2,(h-M)/2,M],[(w-M*1.4)/2,(h-M*1.4)/2,M*1.4],...grille(m,.5)],.6);if(!L.some(v=>v.t>m*.16))await passe(grille(m*.55,.6),.72);if(!L.length)await passe(grille(m*.3,.62),.78);
 return L.sort((a,b)=>b.t*(.6+.4*b.p)-a.t*(.6+.4*a.p))}
async function decoupe(s,w,h,x,y,c){const a=lire(s,w,h,3,x,y,c,c,256,256);for(let i=0;i<a.length;i++)a[i]/=255;return IA.masque(a)}
// ne garde que la personne choisie : zone reliee a son visage, et chacun chez soi si plusieurs visages
function isole(m,n,V,x,y,c){const f=V[0],o=new Uint8Array(n*n),k=c/n,q=[];const X=bor((f.x-x)/k|0,1,n-2),Y=bor((f.y-y)/k|0,1,n-2);for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const p=bor(Y+j,0,n-1)*n+bor(X+i,0,n-1);if(m[p]>.4){o[p]=1;q.push(p)}}while(q.length){const p=q.pop(),a=p%n;for(const d of[a?-1:0,a<n-1?1:0,-n,n]){const r=p+d;if(d&&r>=0&&r<n*n&&!o[r]&&m[r]>.32){o[r]=1;q.push(r)}}}
 const O=flou(o,n,n,2),dist=(v,a,b)=>{const dx=(a-v.x)/v.t,dy=(b-v.y)/v.t;return dy<0?Math.hypot(dx,dy):Math.hypot(dx/(1+Math.min(1.1,dy*.7)),Math.max(0,dy-6))};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const p=j*n+i;let v=m[p]*Math.min(1,O[p]*1.6);const a=x+(i+.5)*k,b=y+(j+.5)*k,d=dist(f,a,b);for(const u of V.slice(1))if(u.t>f.t*.3)v*=bor((dist(u,a,b)-d)*5+.75,0,1);m[p]=v}return m}
/* ---- la photo entiere dans une carte 3:4, sans rien couper : au centre, un peu au-dessus du nom ---- */
function entier(w,h){const W=Math.max(w,h*.75),H=W/.75;const g=H-h;return{x:(w-W)/2,y:-(g-Math.min(g,H*.2)),w:W,h:H}}
/* ---- lumiere de la photo : une photo sombre est relevee, sans eclaircir la peau d'une photo normale ---- */
function expose(I,G){const n=G.length/3,h=new Uint32Array(256),l=lum(G,n),s=[0,0,0];for(let i=0;i<n;i++){h[bor(l[i],0,255)|0]++;for(let k=0;k<3;k++)s[k]+=G[i*3+k]}const q=p=>{let a=0,i=0;for(;i<255&&(a+=h[i])<n*p;i++);return i},b=q(.004),t=Math.max(q(.985),b+18),g=bor(222/t,1,5.5),B=Math.min(b,22)*.8,mo=(s[0]+s[1]+s[2])/3,bl=s.map(v=>bor(Math.pow(mo/v,.5),.86,1.18)),ga=g>1.5?1/(1+.12*Math.min(3,g-1)):1;
 for(let i=0;i<I.length;i++){const v=bor((I[i]-B)*g*bl[i%3]/(255-B*.6),0,1.25);I[i]=255*Math.pow(v>.82?.82+(v-.82)*.42:v,ga)}return g}
/* ---- repli sans reseau de neurones : aplats, contours, couleurs ---- */
function classique(I,w,h){let S=huile(I,w,h,4);S=huile(S,w,h,3);const n=w*h,l=lum(S,n),f1=flou(l,w,h,1,1,2),f2=flou(l,w,h,4,1,2),o=new Float32Array(n*3);for(let i=0;i<n;i++){const L=l[i],p=L/255*7,b=Math.floor(p),t=p-b,q=(b+bor((t-.5)*3.2+.5,0,1))/7*255,g=(L*.45+q*.55+4)/(L+4),e=1-bor((f2[i]-f1[i]-2.2)*.10,0,.78);for(let k=0;k<3;k++){const v=S[i*3+k]*g;o[i*3+k]=bor((L*g+(v-L*g)*1.22)*e,0,255)}}return o}
/* ---- toute la chaine ---- */
async function traiter({px:s,w,h,dessin},av){const D=600,E=800,N=D*E,T={};let t=Date.now();const top=k=>{T[k]=Date.now()-t;t=Date.now()};
 let V=[],f,c,A=null,mode='portrait',C;
 if(IA){av(.02,'Je cherche votre visage…');try{V=await cherche(s,w,h)}catch(e){console.warn(e);IA=null}top('visage')}
 if(IA){av(.08,'Je vous détoure…');f=V[0];if(!f){const M=Math.max(w,h),x=(w-M)/2,y=(h-M)/2,m=await decoupe(s,w,h,x,y,M);let a=0,g=256,d=0,H=256,b=0;for(let j=0;j<256;j++)for(let i=0;i<256;i++){const X=x+(i+.5)*M/256,Y=y+(j+.5)*M/256;if(X<0||Y<0||X>w||Y>h||m[j*256+i]<.6)continue;a++;g=Math.min(g,i);d=Math.max(d,i);H=Math.min(H,j);b=Math.max(b,j)}
   if(a>65536*.05){let sx=0,q=0;for(let j=H;j<H+(b-H)*.3;j++)for(let i=g;i<=d;i++)if(m[j*256+i]>.6){sx+=i;q++}const t=Math.min((d-g)*.42,(b-H)*.34)*M/256;f={x:x+(sx/q+.5)*M/256,y:y+H*M/256+t*.85,t,k:null}}}
  if(f){C=entier(w,h);
   const q=C.h,X=C.x+C.w/2-q/2,m2=isole(await decoupe(s,w,h,X,C.y,q),256,V.length?V:[f],X,C.y,q);A=lire(m2,256,256,1,(1-C.w/q)/2*256,0,256*C.w/q,256,D,E);
   // la personne est petite dans une photo entiere : on la regarde aussi de plus pres
   for(const[g,p]of[[12,.17],[5.6,.36]]){const c=f.t*g;if(c>q*.9)continue;const x=f.x-c/2,y=f.y-c*p,z=isole(await decoupe(s,w,h,x,y,c),256,V.length?V:[f],x,y,c);for(let j=0;j<256;j++)for(let i=0;i<256;i++)z[j*256+i]*=bor(Math.min(i,255-i,j,255-j)/14,0,1);const L=lire(z,256,256,1,(C.x-x)/c*256,(C.y-y)/c*256,C.w/c*256,C.h/c*256,D,E);for(let i=0;i<N;i++)if(L[i]>A[i])A[i]=L[i]}
   let a=0;for(let i=0;i<N;i+=16)a+=A[i];if(a*16<N*.006)A=null}top('detourage')}
 if(!C){mode='tableau';C=entier(w,h)}
 let I=lire(s,w,h,3,C.x,C.y,C.w,C.h,D,E);const g=expose(I,lire(s,w,h,3,0,0,w,h,120,120));if(g>1.9){const B=huile(I,D,E,2);const p=dessin?.65:.4;for(let i=0;i<I.length;i++)I[i]=I[i]*(1-p)+B[i]*p}
 reste(I);
 // hors de la photo : rien a montrer
 if(A){const gi=lum(I,N);for(let i=0;i<N;i++)gi[i]/=255;A=guide(gi,A,D,E,7,.0016);const mg=.035*D,X0=(-C.x)/C.w*D,X1=(w-C.x)/C.w*D,Y0=(-C.y)/C.h*E,Y1=(h-C.y)/C.h*E;for(let y=0;y<E;y++)for(let x=0;x<D;x++){const i=y*D+x;let a=bor((A[i]-.12)/.74,0,1);if(X0>1)a*=bor((x-X0)/mg,0,1);if(X1<D-1)a*=bor((X1-x)/mg,0,1);if(Y0>1)a*=bor((y-Y0)/mg,0,1);if(Y1<E-1)a*=bor((Y1-y)/(mg*3),0,1);A[i]=a}
  if(f){const n=150,q=[],o=new Uint8Array(30000),l=(x,y)=>A[bor(y*4+2,0,E-1)*D+bor(x*4+2,0,D-1)],a0=bor((f.x-C.x)/C.w*n|0,1,n-2),b0=bor((f.y-C.y)/C.h*200|0,1,198);o[b0*n+a0]=1;q.push(b0*n+a0);while(q.length){const p=q.pop(),a=p%n,b=p/n|0;for(const[u,v]of[[a-1,b],[a+1,b],[a,b-1],[a,b+1]])if(u>=0&&v>=0&&u<n&&v<200&&!o[v*n+u]&&l(u,v)>.3){o[v*n+u]=1;q.push(v*n+u)}}if(q.length||o.some((v,i)=>v&&i!=b0*n+a0)){const z=lire(flou(o,n,200,1),n,200,1,0,0,n,200,D,E);for(let i=0;i<N;i++)A[i]*=bor(z[i]*2.4,0,1)}}}
 const P=f&&mode=='portrait'?{x:(f.x-C.x)/C.w*D,y:(f.y-C.y)/C.h*E,t:f.t/C.w*D,k:f.k&&f.k.map(p=>[(p[0]-C.x)/C.w*D,(p[1]-C.y)/C.h*E])}:null;top('cadrage');
 let S=null,moteur='classique';
 if(!dessin){top('dessin');av(.80,'Je travaille la lumière…');await pause();const b=flou(I,D,E,1,3,1),b2=flou(I,D,E,9,3,1);S=new Float32Array(I.length);for(let i=0;i<I.length;i++)S[i]=bor(I[i]+(I[i]-b[i])*.45+(I[i]-b2[i])*.16,0,255);if(!A)A=new Float32Array(N).fill(1);return rend(S,'photo')}
 if(IA&&IA.etat().b!='cpu')try{
  av(.12,'Je prépare les pinceaux…');const dess=async(x,y,c,d,W,H,a,b)=>{const p=lire(I,D,E,3,x,y,c,d,W,H);for(let i=0;i<p.length;i++)p[i]=p[i]/127.5-1;const o=await IA.dessine(p,W,H,k=>av(a+(b-a)*k,'Je vous dessine…'));for(let i=0;i<o.length;i++)o[i]=bor(o[i]*127.5+127.5,0,255);return o};
  const u=new Float32Array(96*96*3);await IA.dessine(u.slice(0,3072),32,32);const t0=performance.now();await IA.dessine(u,96,96);const vit=IA.cout(96,96)/(performance.now()-t0)/1e6;T.vitesse=+vit.toFixed(1);   // milliards d'operations par seconde
  const plan=[[288,384,384],[240,320,384],[240,320,320],[192,256,256]].map(p=>[...p,(IA.cout(p[0],p[1])+(P?IA.cout(p[2],p[2]):0))/1e9/vit]),p=plan.find(p=>p[3]<7.5)||plan[3];if(p[3]>45)throw Error('telephone trop lent : '+vit);T.plan=p.slice(0,3).join('x');
  const cc=IA.cout(p[0],p[1]),cv=P?IA.cout(p[2],p[2]):0,co=.14+.74*cc/(cc+cv);S=lire(await dess(0,0,D,E,p[0],p[1],.14,co),p[0],p[1],3,0,0,p[0],p[1],D,E);
  if(P){const c=bor(P.t*1.62,120,400),x=P.x-c,y=P.y-c*1.06,F=await dess(x,y,2*c,2*c,p[2],p[2],co,.88);const a=Math.max(0,Math.floor(x)),b=Math.max(0,Math.floor(y)),W=Math.min(D,Math.ceil(x+2*c))-a,H=Math.min(E,Math.ceil(y+2*c))-b,k=p[2]/(2*c),z=lire(F,p[2],p[2],3,(a-x)*k,(b-y)*k,W*k,H*k,W,H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=Math.hypot((a+i-P.x)/c,(b+j-P.y+c*.06)/c),m=bor((.97-d)/.3,0,1);if(m)for(let q=0;q<3;q++){const o=((b+j)*D+a+i)*3+q;S[o]+=(z[(j*W+i)*3+q]-S[o])*m}}}
  let bad=0;for(let i=0;i<S.length;i+=997)if(!(S[i]>=0))bad++;if(bad)throw Error('image invalide');moteur=IA.etat().b}catch(e){console.warn('reseau de neurones indisponible',e);S=null;T.err=String(e&&e.message||e)}
 top('dessin');av(.89,'Je peins les détails…');await pause();
 const lisse=huile(I,D,E,2);
 if(S){ // garder la teinte de la photo et la finesse des yeux et de la bouche
  const r=26,m=A||new Float32Array(N).fill(1),w1=new Float32Array(N),d=new Float32Array(N*3);for(let i=0;i<N;i++){w1[i]=m[i]+.004;for(let k=0;k<3;k++)d[i*3+k]=(I[i*3+k]-S[i*3+k])*w1[i]}const dl=flou(d,D,E,r,3),wl=flou(w1,D,E,r);
  for(let y=0;y<E;y++)for(let x=0;x<D;x++){const i=y*D+x;let q=.26;if(P){const z=bor(1.25-Math.hypot((x-P.x)/P.t,(y-P.y)/P.t)*1.25,0,1);q+=z*.10;if(P.k){for(let e=0;e<2;e++)q=Math.max(q,.62*bor(1.7-Math.hypot((x-P.k[e][0])/P.t,(y-P.k[e][1])/P.t/.72)*9,0,1));q=Math.max(q,.46*bor(1.6-Math.hypot((x-P.k[3][0])/P.t,(y-P.k[3][1])/P.t/.7)*7,0,1))}}
   for(let k=0;k<3;k++){const j=i*3+k,v=S[j]+dl[j]/wl[i]*.8;S[j]=bor(v*(1-q)+lisse[j]*q,0,255)}}}
 else S=classique(I,D,E);
 {const b=flou(S,D,E,2,3,1);for(let i=0;i<S.length;i++)S[i]=bor(S[i]+(S[i]-b[i])*(moteur=='classique'?.25:.75),0,255)}
 // prolonger les couleurs de la personne sous le bord, pour qu'aucun reste de l'ancien fond ne se voie
 if(A){let F=Float32Array.from(S),p=new Float32Array(N);const co=new Float32Array(N*3);for(let i=0;i<N;i++){const a=A[i]>.93?1:0;p[i]=a+1e-5;for(let k=0;k<3;k++)co[i*3+k]=S[i*3+k]*p[i]}const L=[5,16,60].map(r=>[flou(co,D,E,r,3),flou(p,D,E,r)]);for(let i=0;i<N;i++){const t=bor((A[i]-.55)/.4,0,1);if(t<1){const[c,q]=L.find(l=>l[1][i]>.06)||L[2];for(let k=0;k<3;k++)F[i*3+k]=S[i*3+k]*t+c[i*3+k]/q[i]*(1-t)}}S=F}
 else{A=new Float32Array(N);for(let y=0;y<E;y++)for(let x=0;x<D;x++){const d=Math.pow(Math.abs(x/D-.5)*2.02,3.2)+Math.pow(Math.abs(y/E-.42)*2.0,3.6);A[y*D+x]=bor((1.02-d)*2.4,0,1)}}
 return rend(S,moteur);
 function rend(S,moteur){const O=new Uint8ClampedArray(N*4);for(let i=0;i<N;i++){O[i*4]=S[i*3];O[i*4+1]=S[i*3+1];O[i*4+2]=S[i*3+2];O[i*4+3]=A[i]*255}top('finition');
 return{px:O,w:D,h:E,mode,moteur,temps:T,yeux:P&&P.k?[P.k[0],P.k[1]].map(p=>p.map(v=>+v.toFixed(1))):null,vis:P?[P.x,P.y-P.t*.12,P.t*.46,P.t*.60].map(Math.round):[300,330,90,124]}}
 // hors de la photo : la meme image, floue et sombre, fondue sur les bords
 function reste(I){const X0=-C.x/C.w*D,X1=(w-C.x)/C.w*D,Y0=-C.y/C.h*E,Y1=(h-C.y)/C.h*E;if(X0<1&&Y0<1&&Y1>E-1)return;const mir=(v,a,b)=>bor(v<a?a+Math.min(a-v,34):v>b?b-Math.min(v-b,34):v,0,b);let B=new Float32Array(I.length);for(let y=0;y<E;y++)for(let x=0;x<D;x++){const q=(Math.round(bor(mir(y,Math.max(0,Y0+2),Math.min(E-1,Y1-2)),0,E-1))*D+Math.round(mir(x,Math.max(0,X0+2),Math.min(D-1,X1-2))))*3,i=(y*D+x)*3;for(let k=0;k<3;k++)B[i+k]=I[q+k]}B=flou(B,D,E,34,3,3);const mg=E*.13;for(let y=0;y<E;y++)for(let x=0;x<D;x++){let a=1;if(X0>1)a=Math.min(bor((x-X0)/mg,0,1),bor((X1-x)/mg,0,1));if(Y0>1)a*=bor((y-Y0)/mg,0,1);if(Y1<E-1)a*=bor((Y1-y)/mg,0,1);a=a*a*(3-2*a);const i=(y*D+x)*3;for(let k=0;k<3;k++)I[i+k]=I[i+k]*a+B[i+k]*.86*(1-a)}}}
return{traiter,huile,flou,lum,bor}}

const Photo=(()=>{
const DOS='ia/',outils=atelier(null),{flou,huile,bor}=outils;
const script=u=>new Promise((r,x)=>{const s=document.createElement('script');s.src=u;s.onload=()=>r(s);s.onerror=()=>{s.remove();x(Error('fichier '+u))};document.head.append(s)});
const octets=b=>{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a};
// decompression gzip : celle du navigateur, sinon une petite version maison
async function ouvre(b){const a=octets(b);if(typeof DecompressionStream!='undefined')try{return await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}catch(e){}return degonfle(a)}
function degonfle(s){let p=10;const f=s[3];if(f&4)p+=2+s[p]+s[p+1]*256;if(f&8)while(s[p++]);if(f&16)while(s[p++]);if(f&2)p+=2;const n=s.length,o=new Uint8Array(new DataView(s.buffer,s.byteOffset+n-4).getUint32(0,true));let q=0,B=0,c=0;const bit=k=>{while(c<k){B|=s[p++]<<c;c+=8}const v=B&((1<<k)-1);B>>>=k;c-=k;return v};
 const arbre=l=>{const n=new Uint16Array(16),d=new Uint16Array(16),t=new Uint16Array(l.length);for(const x of l)n[x]++;n[0]=0;for(let i=1;i<16;i++)d[i]=d[i-1]+n[i-1];l.forEach((x,i)=>{if(x)t[d[x]++]=i});return{n,t}},lis=a=>{let v=0,b=0,i=0;for(let k=1;k<16;k++){v|=bit(1);const z=a.n[k];if(v-b<z)return a.t[i+v-b];i+=z;b=(b+z)<<1;v<<=1}throw Error('gzip')};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
 for(let fin=0;!fin;){fin=bit(1);const t=bit(2);if(!t){B=c=0;const l=s[p]+s[p+1]*256;p+=4;o.set(s.subarray(p,p+l),q);p+=l;q+=l;continue}let L,D;if(t==1){L=arbre([...Array(288)].map((_,i)=>i<144?8:i<256?9:i<280?7:8));D=arbre(Array(30).fill(5))}else{const a=bit(5)+257,b=bit(5)+1,k=bit(4)+4,z=Array(19).fill(0);[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,k).forEach(i=>z[i]=bit(3));const C=arbre(z),r=[];while(r.length<a+b){const v=lis(C);if(v<16)r.push(v);else{const x=v==16?r[r.length-1]:0;for(let i=v==16?3+bit(2):v==17?3+bit(3):11+bit(7);i--;)r.push(x)}}L=arbre(r.slice(0,a));D=arbre(r.slice(a))}
  for(;;){const v=lis(L);if(v<256)o[q++]=v;else if(v==256)break;else{let l=LB[v-257]+bit(LX[v-257]);const x=lis(D),d=DB[x]+bit(x<2?0:(x>>1)-1);while(l--){o[q]=o[q-d];q++}}}}return o.buffer}
/* ---- mise en route du moteur, dans un Worker si possible ---- */
let W=null,direct=null;
async function charge(k){const G=window.GM_IA=window.GM_IA||{};if(!G[k])await script(DOS+k+'.js');const v=G[k];if(!v)throw Error('fichier '+k);delete G[k];return ouvre(v)}
async function pret(av){if(W||direct)return;av(.005,'J’ouvre la boîte de couleurs…');let code,paquet,wasm=null;
 try{[code,paquet,wasm]=await Promise.all([charge('moteur'),charge('modeles'),charge('wasm').catch(()=>null)])}catch(e){console.warn(e);direct={a:outils,moteur:'sans modele'};return}
 const non=Photo.non||'',txt=new TextDecoder().decode(code);
 try{if(/worker/.test(non))throw Error('sans worker');const src=txt+`;const A=(${atelier})(GMI);onmessage=async({data:d})=>{const av=(v,t)=>postMessage({av:v,t});try{if(d.init)postMessage({ok:await GMI.init(d.init),err:GMI.erreurs()});else{const r=await A.traiter(d.photo,av);postMessage({ok:r},[r.px.buffer])}}catch(e){postMessage({ko:String(e&&e.message||e)})}}`;
  const u=URL.createObjectURL(new Blob([src],{type:'text/javascript'})),w=new Worker(u);w.appel=(m,av,tr)=>new Promise((r,x)=>{w.x=x;w.onerror=e=>{e.preventDefault?.();x(Error(e.message||'worker'))};w.onmessage=({data:d})=>d.av!=null?av(d.av,d.t):d.ko?x(Error(d.ko)):r(d.ok);w.postMessage(m,tr||[])});
  const gar=setTimeout(()=>w.x?.(Error('worker muet')),25000);try{w.moteur=await w.appel({init:{paquet,wasm,non}},av)}finally{clearTimeout(gar);URL.revokeObjectURL(u)}W=w}
 catch(e){console.warn('worker',e);const u=URL.createObjectURL(new Blob([txt],{type:'text/javascript'}));try{await script(u)}catch(_){const s=document.createElement('script');s.textContent=txt;document.head.append(s)}URL.revokeObjectURL(u);if(typeof GMI=='undefined')return direct={a:outils,moteur:'sans modele'};const m=await GMI.init({paquet,wasm,non});direct={a:atelier(GMI),moteur:m}}}
function range(){W?.terminate();W?.x?.(Error('annule'));W=null;if(direct){try{typeof GMI!='undefined'&&GMI.vider()}catch(e){}direct=null}}
const img=u=>new Promise((r,x)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>x(Error('image'));i.src=u});
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* ---- decor, lumiere et finition, instantanes ---- */
const CLA={chevalier:{l:1,cle:[214,232,255],bord:[120,170,255],t:[.90,.97,1.10],br:[200,222,255],par:[225,238,255],np:70},rodeur:{l:1,cle:[240,234,176],bord:[130,215,120],t:[.96,1.03,.90],br:[58,86,54],par:[214,255,150],np:34},mage:{l:-1,cle:[255,176,120],bord:[255,84,52],t:[1.07,.94,.90],br:[122,42,32],par:[255,170,84],np:62},druide:{l:1,cle:[255,212,130],bord:[236,170,70],t:[1.07,1.0,.86],br:[122,84,32],par:[255,228,150],np:46}};
let DEC=null;const decor=async cl=>{if(!DEC){try{if(!window.GM_DECORS)await script(DOS+'decors.js')}catch(e){}DEC=window.GM_DECORS||{}}try{return await img(DEC[cl]||`img/h_${cl}_m.webp`)}catch(e){return null}};
const alea=g=>()=>{g=(g*16807)%2147483647;return g/2147483647};
async function compose(ia,cl,eff,vis,yeux){const D=600,E=800,N=D*E,K=CLA[cl],[pi,ma,de]=await Promise.all([img(eff=='anime'&&ia.s||ia.r||ia.s),img(ia.m),decor(cl)]),px=i=>{const c=toile(D,E),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';if(i)g.drawImage(i,0,0,D,E);else{g.fillStyle='#2a1a1a';g.fillRect(0,0,D,E)}return g.getImageData(0,0,D,E).data};
 const p=px(pi),m=px(ma),d=px(de),reel=eff=='reel'&&!!ia.r,A=new Float32Array(N),S=new Float32Array(N*3);for(let i=0;i<N;i++){A[i]=bor((m[i*4]-38)/214,0,1);for(let k=0;k<3;k++)S[i*3+k]=p[i*4+k]}let P=S;
 // photo gardee telle quelle : son propre decor passe au crepuscule, aux couleurs de la classe
 if(reel){const fl=flou(S,D,E,3,3,1);for(let i=0;i<N;i++){const l=.3*fl[i*3]+.59*fl[i*3+1]+.11*fl[i*3+2],h=(i/D|0)/E;for(let k=0;k<3;k++){let v=(l*.62+fl[i*3+k]*.38)/255;v=v*.35+.65*v*v*(3-2*v);v=v/(1+v*.7)*.62;d[i*4+k]=bor(255*(v*K.t[k]*K.t[k]*(1.02-.18*h)+.055*K.bord[k]/255),0,255)}}}
 // photo decoupee : prolonger ses couleurs sous le bord
 else if(P===S&&ia.r&&eff!='anime'){const F=new Float32Array(N*3),w1=new Float32Array(N),co=new Float32Array(N*3);for(let i=0;i<N;i++){w1[i]=(A[i]>.93?1:0)+1e-5;for(let k=0;k<3;k++)co[i*3+k]=S[i*3+k]*w1[i]}const L=[5,16,60].map(r=>[flou(co,D,E,r,3),flou(w1,D,E,r)]);for(let i=0;i<N;i++){const t=bor((A[i]-.55)/.4,0,1),[c,q]=L.find(l=>l[1][i]>.06)||L[2];for(let k=0;k<3;k++)F[i*3+k]=S[i*3+k]*t+c[i*3+k]/q[i]*(1-t)}P=F}
 if(eff=='peinture'){P=huile(huile(P,D,E,3),D,E,4)}
 const f3=flou(A,D,E,4),f9=flou(A,D,E,11),f40=flou(A,D,E,38),dc=toile(75,100),dg=dc.getContext('2d');if(reel){const q=toile(D,E);q.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d),D,E),0,0);dg.drawImage(q,0,0,75,100)}else if(de)dg.drawImage(de,0,0,75,100);const c2=toile(D,E),g2=c2.getContext('2d',{willReadFrequently:true});g2.imageSmoothingQuality='high';g2.drawImage(dc,0,0,D,E);const amb=g2.getImageData(0,0,D,E).data;
 const O=new ImageData(D,E),o=O.data,parch=eff=='parchemin',re=parch?.35:reel?.72:1,sat=eff=='peinture'?1.12:reel||eff=='decor'?.88:1.10,fy=vis?vis[1]:320,rn=alea({chevalier:7,rodeur:61,mage:203,druide:977}[cl]);
 for(let y=0;y<E;y++)for(let x=0;x<D;x++){const i=y*D+x,a=A[i],bas=bor((y/E-.60)/.40,0,1),sx=bor(x-K.l*9,0,D-1),sy=bor(y-8,0,E-1),ic=sy*D+bor(x+K.l*9,0,D-1),io=bor(y-5,0,E-1)*D+sx;
  const rl=bor(1-f3[ic],0,1)*bor(1.25-y/E*.8,0,1),rf=bor(1-f3[io],0,1),wrap=(1-f40[i])*.42,h1=1-Math.min(1,Math.abs(x-300)/300)*.10,cote=1+.13*K.l*(x-300)/300,om=(1-.62*bas*bas)*cote*h1*(y<fy?1:1-.10*bor((y-fy-120)/300,0,1)),con=(1-.34*f9[i]*(1-a));
  const l=.3*P[i*3]+.59*P[i*3+1]+.11*P[i*3+2];
  for(let k=0;k<3;k++){let v=l+(P[i*3+k]-l)*sat;v*=K.t[k]*om;v=bor(v/255,0,1);v=255*Math.pow(v*.55+.45*v*v*(3-2*v),1.06);v=v*(1-wrap*.55)+amb[i*4+k]*wrap*.55;v=255-(255-v)*(1-bor((rl*.46*K.cle[k]/255+rf*.24*K.bord[k]/255)*re,0,1));
   let b=d[i*4+k]*con;b=255-(255-b)*(1-f9[i]*(1-a)*.16*re*K.cle[k]/255);o[i*4+k]=b*(1-a)+v*a}o[i*4+3]=255}
 // brume et particules devant la personne
 const gr=Float32Array.from({length:4096},rn),T=(x,y)=>{let v=0,a=.55,f=1/150;for(let o=0;o<4;o++){const X=x*f+o*17.3,Y=y*f+o*9.1,i=Math.floor(X),j=Math.floor(Y),u=X-i,w=Y-j,U=u*u*(3-2*u),V=w*w*(3-2*w),q=(a,b)=>gr[((b&63)<<6)+(a&63)];v+=a*((q(i,j)*(1-U)+q(i+1,j)*U)*(1-V)+(q(i,j+1)*(1-U)+q(i+1,j+1)*U)*V);a*=.5;f*=2.1}return v*2.1-1.05};
 for(let y=430;y<E;y++)for(let x=0;x<D;x++){const i=(y*D+x)*4,b=bor((y-450)/330,0,1),q=bor((T(x,y*2.1)*.9+.42)*b*(parch?.3:.72),0,.62);for(let k=0;k<3;k++)o[i+k]=o[i+k]*(1-q)+K.br[k]*.62*q}
 const c=toile(D,E),g=c.getContext('2d',{willReadFrequently:true});g.putImageData(O,0,0);g.globalCompositeOperation='lighter';for(let i=0;i<(parch?0:K.np);i++){const X=rn()*D,Y=Math.pow(rn(),.8)*E,gros=rn()<.13,r=gros?5+rn()*8:1+rn()*1.7,pr=vis&&Math.hypot((X-vis[0])/vis[2],(Y-vis[1])/vis[3])<1.25;if(pr||m[(bor(Y,0,E-1)|0)*D*4+(bor(X,0,D-1)|0)*4]>128&&rn()<.55)continue;const z=g.createRadialGradient(X,Y,0,X,Y,r*(gros?1.6:4)),u=gros?.16:.75,k=K.par.join();z.addColorStop(0,`rgba(${k},${u})`);z.addColorStop(gros?.6:.22,`rgba(${k},${gros?.10:.34})`);z.addColorStop(1,`rgba(${k},0)`);g.fillStyle=z;g.fillRect(X-r*5,Y-r*5,r*10,r*10)}g.globalCompositeOperation='source-over';
 // yeux des indemnes : une lueur blanche
 if(yeux&&vis){const R=bor(vis[2]/.46*.052,1.5,17);for(const[x,y]of yeux){g.save();g.translate(x,y);g.scale(1,.66);let z=g.createRadialGradient(0,0,0,0,0,R*1.15);z.addColorStop(0,'#ffffff');z.addColorStop(.55,'#f4fbff');z.addColorStop(.85,'rgba(205,232,255,.92)');z.addColorStop(1,'rgba(190,225,255,0)');g.fillStyle=z;g.fillRect(-R*2,-R*2,R*4,R*4);g.restore();g.globalCompositeOperation='screen';z=g.createRadialGradient(x,y,0,x,y,R*6);z.addColorStop(0,'rgba(225,242,255,1)');z.addColorStop(.22,'rgba(190,222,255,.6)');z.addColorStop(.5,'rgba(175,212,255,.2)');z.addColorStop(1,'rgba(170,210,255,0)');g.fillStyle=z;g.fillRect(x-R*6,y-R*6,R*12,R*12);g.globalCompositeOperation='source-over'}}
 // vignette, grain, et parchemin
 const Z=g.getImageData(0,0,D,E),z=Z.data,lp=parch?(()=>{const l=new Float32Array(N);for(let i=0;i<N;i++)l[i]=(.3*z[i*4]+.59*z[i*4+1]+.11*z[i*4+2]);return[l,flou(l,D,E,1,1,2),flou(l,D,E,5,1,2)]})():null;
 for(let y=0;y<E;y++)for(let x=0;x<D;x++){const i=y*D+x,vx=x/300-1,vy=y/400-1,v=1-.46*bor(vx*vx+vy*vy-.62,0,1),gn=((x*13+y*7+(x*y)%11)%9-4)*(eff=='peinture'?1.1:.55);if(lp){const L=bor(Math.pow(lp[0][i]/255,.72)*1.12,0,1),tr=bor((lp[2][i]-lp[1][i]-1.2)*.11,0,.85),h1=((x+y)%6<2&&L<.42?.16:0)+((x-y+3000)%6<2&&L<.24?.16:0),q=bor(L*(1-tr)-h1,0,1)*(.90+.10*v),t=((T(x*.8,y*.8)+1)*6+gn*1.6);z[i*4]=52+178*q+t*.8;z[i*4+1]=34+165*q+t*.7;z[i*4+2]=22+124*q+t*.5}else for(let k=0;k<3;k++)z[i*4+k]=z[i*4+k]*v+gn}
 g.putImageData(Z,0,0);const f=toile(540,720),h=f.getContext('2d');h.imageSmoothingQuality='high';h.drawImage(c,0,0,540,720);let q=.84,r;do{r=f.toDataURL('image/jpeg',q);q-=.07}while(r.length>132e3&&q>.5);return r}
/* ---- une photo -> tout ce que le heros garde ---- */
async function analyse(src,av=()=>{},dessin=false){let i;try{i=await img(src)}catch(e){throw Error('illisible')}const w0=i.naturalWidth,h0=i.naturalHeight,m=Math.min(1,1600/Math.max(w0,h0)),w=Math.max(8,Math.round(w0*m)),h=Math.max(8,Math.round(h0*m)),c=toile(w,h),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(i,0,0,w,h);const lis=()=>g.getImageData(0,0,w,h).data;
 let r;await pret(av);try{if(W){const px=lis();r=await W.appel({photo:{px,w,h,dessin}},av,[px.buffer])}else r=await direct.a.traiter({px:lis(),w,h,dessin},av)}catch(e){if(e.message=='annule')throw e;console.warn('repli',e);range();r=await outils.traiter({px:lis(),w,h,dessin},av)}c.width=c.height=1;
 const t=toile(r.w,r.h),a=t.getContext('2d'),I=new ImageData(r.w,r.h),M=new ImageData(r.w,r.h);for(let k=0;k<r.px.length;k+=4){I.data[k]=r.px[k];I.data[k+1]=r.px[k+1];I.data[k+2]=r.px[k+2];I.data[k+3]=M.data[k+3]=255;M.data[k]=M.data[k+1]=M.data[k+2]=r.px[k+3]}
 const sort=(d,w,h,q)=>{a.putImageData(d,0,0);const f=toile(w,h),x=f.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(t,0,0,w,h);return f.toDataURL('image/jpeg',q)};
 return{ia:{[dessin?'s':'r']:sort(I,540,720,.86),m:sort(M,300,400,.8)},vis:r.vis,yeux:r.yeux,mode:r.mode,moteur:r.moteur,temps:r.temps}}
return{analyse,compose,range,non:''}})();
