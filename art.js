// Images du jeu : rendus 3D dans img/, plus quelques objets dessines en SVG
const K='#1a0c10';
const G=(s,x='')=>`<g stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${x}>${s}</g>`;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
const SH='stroke="none" opacity=".28"';
const A={
epee:()=>G(C(100,120,86,'#9be25a','stroke="none" opacity=".18"')+P('M88 20 L100 -4 L112 20 L110 160 L90 160Z','#e6ebef')+P('M100 -4 L112 20 L110 160 L100 160Z','#9fb0bd')+P('M56 158 L144 158 L138 176 L62 176Z','#e0b04a')+`<rect x="90" y="176" width="20" height="44" fill="#5c1620"/>`+C(100,228,12,'#e0b04a')+P('M104 60 L90 96 L100 96 L95 124 L112 84 L101 84Z','#9be25a')),
cloche:()=>G(C(100,120,86,'#9be25a','stroke="none" opacity=".18"')+L('M70 40 Q100 -6 130 40','#8a5a2f',14)+P('M60 54 Q100 26 140 54 Q144 130 170 178 L30 178 Q56 130 60 54Z','#e0b04a')+P('M104 38 Q126 42 140 54 Q144 130 170 178 L104 178Z','#000',SH)+C(100,190,16,'#8a5a2f')+P('M70 130 L90 96 L104 116 L116 100 L134 130Z','#5c1620')),
masque:()=>G(C(100,120,86,'#9be25a','stroke="none" opacity=".22"')+L('M44 70 Q100 8 156 70',"#5c3a20",12)+P('M48 74 Q100 40 152 74 Q166 118 142 150 Q124 176 100 178 Q76 176 58 150 Q34 118 48 74Z','#7a5230')+P('M100 54 Q134 56 152 74 Q166 118 142 150 Q124 176 100 178Z','#000',SH)+C(72,98,25,'#c9a04a')+C(128,98,25,'#c9a04a')+C(72,98,17,'#b8ff7a')+C(128,98,17,'#b8ff7a')+L('M64 92 L72 86 M120 92 L128 86','#fff',4)+P('M42 156 L70 142 L84 170 L56 188Z','#8b8f86')+P('M158 156 L130 142 L116 170 L144 188Z','#6f736b')+C(100,158,19,'#c9a04a')+C(100,158,11,'#2a1a10')+L('M92 158 H108 M100 150 V166','#c9a04a',3)+P('M150 66 q22 -20 34 -4 q-16 14 -34 4Z','#4f9a3a')+P('M50 66 q-22 -20 -34 -4 q16 14 34 4Z','#4f9a3a')),
bouclier:()=>G(C(100,120,86,'#9be25a','stroke="none" opacity=".18"')+P('M30 30 Q100 6 170 30 Q178 160 100 224 Q22 160 30 30Z','#2f5fa8')+P('M100 18 Q140 18 170 30 Q178 160 100 224Z','#000',SH)+`<rect x="62" y="70" width="76" height="60" rx="6" fill="#f5ead0"/><rect x="70" y="80" width="60" height="22" fill="#0d070c"/>`+`<text x="100" y="98" text-anchor="middle" font-size="19" font-family="monospace" fill="#9be25a" stroke="none">00000</text>`+C(82,116,5,'#d8432b')+C(100,116,5,'#e0b04a')+C(118,116,5,'#9be25a'))
};
const FICH={gargouille:'cathedrale'};
const svg=(k,cls='')=>MO[k]?.img?`<img class="${cls} perso" src="${MO[k].img}" alt="" draggable="false">`:A[k]?`<svg class="${cls}" viewBox="-6 -34 212 276" aria-hidden="true">${A[k]()}</svg>`:`<img class="${cls}" src="img/m_${MO[k]?.mod||FICH[k]||k}.webp" alt="" draggable="false">`;
const scene=k=>`<img class="scene" src="img/f_${k}.webp" alt="" draggable="false">`;

/* ---------- cartes de heros ---------- */
// visage dans l'illustration 600x800 : centre x, y, demi-largeur, demi-hauteur ; h.vis pour une photo de joueur
const VIS={chevalier:[339,300,60,85],rodeur:[243,293,60,85],mage:[320,320,62,88],druide:[339,350,66,100]};
const visage=h=>h.photo&&h.vis||VIS[h.cl];
// petite vignette des combats : le visage d'une photo reste au centre
const centreV=h=>h.photo&&h.vis?` style="object-position:50% ${Math.round(Math.max(0,Math.min(100,(h.vis[1]/6-32)/.65)))}%"`:'';
const heroImg=h=>h.photo||`img/h_${h.cl}_${h.sx=='f'?'f':'m'}.webp`;
const vignette=h=>h.photo?portrait(h):`<img src="img/t_${h.cl}_${h.sx=='f'?'f':'m'}.webp" alt="${esc(h.nom||CL[h.cl].nom)}" draggable="false">`;
const portrait=(h,cls='')=>`<img class="${cls}" src="${heroImg(h)}" alt="${esc(h.nom||CL[h.cl].nom)}"${centreV(h)} draggable="false">`;
const coin=(x,y,sx,sy)=>`<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><path d="M0 0 H34 Q22 3 18 12 Q14 5 9 9 Q5 14 12 18 Q3 22 0 34Z" fill="url(#orc)" stroke="#1a0c10" stroke-width="1.2"/><circle cx="7" cy="7" r="3" fill="#8b1f28" stroke="#1a0c10"/></g>`;
const cadre=()=>`<svg class="cadre" viewBox="0 0 200 292" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="orc" x2="1" y2="1"><stop stop-color="#fbe6a4"/><stop offset=".45" stop-color="#b57f2c"/><stop offset=".7" stop-color="#f2cf7c"/><stop offset="1" stop-color="#7a4d17"/></linearGradient></defs><path fill-rule="evenodd" d="M0 0H200V292H0Z M8 8V284H192V8Z" fill="#23100f"/><rect x="3.5" y="3.5" width="193" height="285" rx="5" fill="none" stroke="url(#orc)" stroke-width="2.6"/><rect x="8" y="8" width="184" height="276" fill="none" stroke="url(#orc)" stroke-width="1.4"/>${coin(5,5,1,1)}${coin(195,5,-1,1)}${coin(5,287,1,-1)}${coin(195,287,-1,-1)}</svg>`;
