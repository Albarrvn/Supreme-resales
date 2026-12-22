<!doctype html>
<html><head><meta charset="utf-8">
<style>
@font-face{font-family:P;src:url(poppins800.ttf);font-weight:800}
@font-face{font-family:P;src:url(poppins900.ttf);font-weight:900}
html,body{margin:0;background:#000;width:1080px;height:1920px;overflow:hidden}
svg{display:block}
text{font-family:P;font-weight:900}
</style></head>
<body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>
<script src="timing.js"></script><script>
const O='#1E1B3A', SW=6;
const SKIN='#F2C094';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const lin=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const mix=(a,b,k)=>a+(b-a)*k;
const eOut=x=>1-Math.pow(1-x,3);
const eIn=x=>x*x*x;
const eIO=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const bOut=x=>{const c1=2.2,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const pop=(t,t0,d=.35)=>t<t0?0:bOut(lin(t,t0,t0+d));
const shake=(t,t0,amp=18,d=.45)=>{if(t<t0||t>t0+d)return 0;const k=1-(t-t0)/d;return Math.sin((t-t0)*95)*amp*k};
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- text helpers ---------- */
function txt(x,y,s,size,fill='#fff',anchor='middle',extra=''){
  return `<text ${extra} x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" stroke="${O}" stroke-width="${Math.max(6,size*.16)}" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text>`;
}
function tw(s,size){return s.length*size*.66}

/* ---------- defs ---------- */
const DEFS=`<defs>
<pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="2.6" fill="rgba(0,0,0,.16)"/></pattern>
<pattern id="haz" width="44" height="20" patternUnits="userSpaceOnUse"><rect width="44" height="20" fill="#F5C518"/><path d="M0 20 L14 0 L28 0 L14 20Z" fill="#1E1B3A"/><path d="M30 20 L44 0 L44 20Z" fill="#1E1B3A"/></pattern>
<radialGradient id="flash"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".35" stop-color="#E8FBFF" stop-opacity=".85"/><stop offset="1" stop-color="#9FE8FF" stop-opacity="0"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#FFE38A" stop-opacity=".9"/><stop offset="1" stop-color="#FF8C1A" stop-opacity="0"/></radialGradient>
<radialGradient id="ctaBg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#14505C"/><stop offset=".6" stop-color="#0B2A33"/><stop offset="1" stop-color="#05141A"/></radialGradient>
<clipPath id="cTop"><rect x="0" y="0" width="1080" height="900"/></clipPath>
<clipPath id="cBot"><rect x="0" y="1020" width="1080" height="900"/></clipPath>
</defs>`;

/* ---------- background ---------- */
function panel(y0,h,col,floorY,floorCol){
  let s=`<rect x="0" y="${y0}" width="1080" height="${h}" fill="${col}"/>`;
  s+=`<rect x="0" y="${y0}" width="1080" height="${floorY-y0}" fill="url(#dots)"/>`;
  for(let i=0;i<8;i++){const x=40+i*140+(i%2)*30, yy=y0+70+(i%3)*22;
    s+=`<g fill="rgba(0,0,0,.17)"><circle cx="${x+7}" cy="${yy}" r="11"/><rect x="${x}" y="${yy}" width="14" height="${70+(i%3)*18}" rx="6"/></g>`;}
  s+=`<rect x="0" y="${floorY}" width="1080" height="${y0+h-floorY}" fill="${floorCol}"/>`;
  s+=`<rect x="0" y="${floorY-2}" width="1080" height="20" fill="url(#haz)"/>`;
  s+=`<rect x="0" y="${floorY+18}" width="1080" height="6" fill="rgba(0,0,0,.2)"/>`;
  return s;
}

/* ---------- character ---------- */
function armPoint(o,px,py){
  const a=(o.armR||-20)*Math.PI/180, dx=px-205, dy=py-275;
  const rx=205+dx*Math.cos(a)-dy*Math.sin(a), ry=275+dx*Math.sin(a)+dy*Math.cos(a);
  return [o.x+(rx-150)*o.s, o.y+(ry-520)*o.s+(o.hop||0)];
}
function localPt(o,px,py){return [o.x+(px-150)*o.s, o.y+(py-520)*o.s+(o.hop||0)]}

function eyes(o,t){
  const ex=o.lookX||0, ey=o.lookY||0; let s='';
  const e=o.expr||'happy';
  if(e==='pain'){
    s+=`<path d="M100 150 L132 166 L100 182" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    s+=`<path d="M200 150 L168 166 L200 182" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if(e==='cough'){
    s+=`<path d="M98 166 Q118 152 138 166" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round"/>`;
    s+=`<path d="M162 166 Q182 152 202 166" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round"/>`;
  } else {
    const red=e==='cry';
    const pr=e==='scared'?6:10;
    for(const cx of [118,182]){
      s+=`<circle cx="${cx}" cy="165" r="25" fill="${red?'#FFB0B0':'#fff'}" stroke="${O}" stroke-width="${SW}"/>`;
      if(red){s+=`<path d="M${cx-20} 160 l8 3 l5 -4 M${cx+20} 170 l-8 -2 l-4 5" stroke="#D62839" stroke-width="2.5" fill="none"/>`;}
      s+=`<circle cx="${cx+ex}" cy="${167+ey}" r="${pr}" fill="${O}"/>`;
      if(!red)s+=`<circle cx="${cx+ex+3}" cy="${163+ey}" r="3" fill="#fff"/>`;
    }
    if(e==='smug'){
      s+=`<path d="M92 165 A26 26 0 0 1 144 165 Z" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/>`;
      s+=`<path d="M156 165 A26 26 0 0 1 208 165 Z" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/>`;
    }
    if(red){ // tears
      for(const [cx,ph] of [[100,0],[200,.5]]){const k=((t*1.6+ph)%1);
        s+=`<path d="M${cx} ${185+k*70} q-9 14 0 20 q9 -6 0 -20Z" fill="#5BC0EB" stroke="${O}" stroke-width="3" opacity="${1-k*.6}"/>`;}
    }
  }
  return s;
}
function mouth(o){
  const e=o.expr||'happy';
  if(e==='happy')return `<path d="M112 208 Q150 258 188 208 Z" fill="#7A1F2B" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M128 230 Q150 246 172 230 Q150 222 128 230Z" fill="#F07C8C"/><path d="M118 210 L182 210" stroke="#fff" stroke-width="7"/>`;
  if(e==='smug')return `<path d="M118 214 Q160 240 190 206" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`;
  if(e==='pain')return `<ellipse cx="150" cy="226" rx="30" ry="24" fill="#7A1F2B" stroke="${O}" stroke-width="${SW}"/><path d="M124 216 L176 216" stroke="#fff" stroke-width="7"/>`;
  if(e==='cough')return `<ellipse cx="150" cy="224" rx="15" ry="14" fill="#7A1F2B" stroke="${O}" stroke-width="${SW}"/>`;
  if(e==='scared')return `<path d="M114 226 q9 -12 18 0 q9 12 18 0 q9 -12 18 0 q9 12 18 0" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`;
  if(e==='cry')return `<path d="M118 236 Q150 206 182 236" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`;
  return '';
}
function character(o,t){
  const pro=o.type==='pro', s=o.s, hop=o.hop||0;
  const sq=o.sq||0;
  let g=`<g transform="translate(${o.x-150*s} ${o.y-520*s+hop}) scale(${s}) translate(150 520) scale(${1+sq} ${1-sq}) translate(-150 -520)" stroke-linejoin="round">`;
  g+=`<ellipse cx="150" cy="520" rx="${110-Math.min(60,-hop*.6)}" ry="14" fill="rgba(0,0,0,.25)" transform="translate(0 ${-hop/s})"/>`;
  // crutch behind
  if(o.bandage){g+=`<g stroke="${O}" stroke-width="${SW}"><rect x="252" y="300" width="18" height="222" rx="8" fill="#B8C0C8"/><rect x="236" y="292" width="52" height="18" rx="8" fill="#8D99A6"/><rect x="246" y="390" width="34" height="14" rx="6" fill="#8D99A6"/></g>`;}
  // legs & feet
  if(pro){
    g+=`<rect x="108" y="398" width="38" height="96" rx="12" fill="#3E6DB5" stroke="${O}" stroke-width="${SW}"/><rect x="154" y="398" width="38" height="96" rx="12" fill="#3E6DB5" stroke="${O}" stroke-width="${SW}"/>`;
    g+=`<rect x="94" y="476" width="58" height="42" rx="18" fill="#7A4A2A" stroke="${O}" stroke-width="${SW}"/><rect x="148" y="476" width="58" height="42" rx="18" fill="#7A4A2A" stroke="${O}" stroke-width="${SW}"/>`;
    g+=`<path d="M100 506 H146 M154 506 H200" stroke="#5A3520" stroke-width="5"/>`;
  } else {
    g+=`<rect x="116" y="420" width="28" height="70" rx="10" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/><rect x="156" y="420" width="28" height="70" rx="10" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/>`;
    g+=`<rect x="100" y="392" width="100" height="52" rx="16" fill="#4A78C2" stroke="${O}" stroke-width="${SW}"/><path d="M150 400 V440" stroke="${O}" stroke-width="4"/>`;
    g+=`<rect x="96" y="478" width="56" height="40" rx="18" fill="#F4F4F4" stroke="${O}" stroke-width="${SW}"/><rect x="148" y="478" width="56" height="40" rx="18" fill="#F4F4F4" stroke="${O}" stroke-width="${SW}"/>`;
    g+=`<path d="M104 500 H144 M156 500 H196" stroke="#E63946" stroke-width="6"/>`;
  }
  // left arm
  const armL=o.armL??20;
  g+=`<g transform="rotate(${armL} 95 275)">${arm(pro,75,o,'L')}</g>`;
  // torso
  if(pro){
    g+=`<rect x="86" y="250" width="128" height="176" rx="44" fill="#3E6DB5" stroke="${O}" stroke-width="${SW}"/>`;
    g+=`<rect x="104" y="268" width="92" height="150" rx="26" fill="#C98E5A" stroke="${O}" stroke-width="${SW}"/>`;
    g+=`<rect x="114" y="282" width="16" height="70" rx="8" fill="rgba(255,255,255,.22)"/>`;
    g+=`<rect x="160" y="282" width="30" height="22" rx="4" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="168" cy="293" r="4" fill="#3E6DB5"/><path d="M175 289 H186" stroke="#E63946" stroke-width="3"/>`;
  } else {
    g+=`<rect x="90" y="252" width="120" height="172" rx="44" fill="#A3A9B0" stroke="${O}" stroke-width="${SW}"/>`;
    g+=`<path d="M128 256 Q150 276 172 256" fill="none" stroke="${O}" stroke-width="5"/>`;
    const m=o.melt||0;
    const holes=[[122,300,16],[175,330,20],[140,370,18],[185,292,12],[112,350,13],[160,400,14]];
    holes.forEach((h,i)=>{const k=lin(m,i/holes.length,(i+1)/holes.length);if(k<=0)return;
      g+=`<ellipse cx="${h[0]}" cy="${h[1]}" rx="${h[2]*k}" ry="${h[2]*.8*k}" fill="#5B3A29" stroke="#FF8C1A" stroke-width="4"/>`;
      g+=`<path d="M${h[0]-6} ${h[1]+h[2]*.7*k} q6 ${18*k} 12 0" fill="#7E8389" stroke="${O}" stroke-width="3"/>`;});
    if(o.bandage){g+=`<path d="M92 300 L210 300 L150 380 Z" fill="#F5F5F5" stroke="${O}" stroke-width="${SW}"/>`;}
  }
  // head
  g+=`<circle cx="62" cy="178" r="18" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/><circle cx="238" cy="178" r="18" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/>`;
  g+=`<circle cx="150" cy="170" r="88" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/>`;
  if(o.green)g+=`<circle cx="150" cy="170" r="85" fill="#7BC67B" opacity="${o.green*.65}"/>`;
  g+=`<circle cx="98" cy="204" r="14" fill="#F29A9A" opacity=".75"/><circle cx="202" cy="204" r="14" fill="#F29A9A" opacity=".75"/>`;
  if(!pro){
    g+=`<path d="M64 166 Q56 78 150 72 Q244 78 236 166 L224 128 L206 150 L192 108 L172 140 L152 100 L132 140 L112 106 L96 150 L78 126 Z" fill="#6B3E26" stroke="${O}" stroke-width="${SW}"/>`;
  }
  g+=eyes(o,t)+mouth(o);
  if(o.safety){g+=`<g stroke="${O}" stroke-width="4"><rect x="88" y="142" width="58" height="46" rx="14" fill="rgba(170,225,255,.45)"/><rect x="154" y="142" width="58" height="46" rx="14" fill="rgba(170,225,255,.45)"/><path d="M146 160 H154 M88 160 L66 168 M212 160 L234 168" fill="none"/></g><path d="M98 150 l14 0" stroke="#fff" stroke-width="4" opacity=".8"/>`;}
  if(o.mask){const k=o.mask;g+=`<g transform="translate(150 222) scale(${k}) translate(-150 -222)"><path d="M66 190 L100 214 M234 190 L200 214" stroke="${O}" stroke-width="5"/><ellipse cx="150" cy="224" rx="58" ry="36" fill="#E9ECEF" stroke="${O}" stroke-width="${SW}"/><circle cx="114" cy="232" r="17" fill="#F2A33A" stroke="${O}" stroke-width="4"/><circle cx="186" cy="232" r="17" fill="#F2A33A" stroke="${O}" stroke-width="4"/><path d="M140 214 H160" stroke="#B9C0C7" stroke-width="5"/></g>`;}
  if(pro){
    const v=o.visor||0;
    g+=`<rect x="70" y="96" width="160" height="30" rx="14" fill="#F2C230" stroke="${O}" stroke-width="${SW}"/>`;
    const vy=mix(38,116,v), vh=mix(62,104,v), vw=mix(144,172,v), vx=150-vw/2;
    g+=`<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" rx="24" fill="#20242F" stroke="${O}" stroke-width="${SW}"/>`;
    if(v>.5){g+=`<rect x="${vx+22}" y="${vy+24}" width="${vw-44}" height="38" rx="10" fill="#1F5A42" stroke="#0F2A20" stroke-width="3"/><path d="M${vx+30} ${vy+34} l30 0" stroke="#7CF0B5" stroke-width="5" opacity=".8"/>`;}
    else g+=`<rect x="${vx+16}" y="${vy+14}" width="28" height="8" rx="4" fill="#3DDC84"/>`;
  } else {
    const sg=o.sun??0;
    const yy=mix(96,146,sg);
    if(o.sun!==undefined){g+=`<g stroke="${O}" stroke-width="5"><rect x="88" y="${yy}" width="58" height="38" rx="14" fill="#15151C"/><rect x="154" y="${yy}" width="58" height="38" rx="14" fill="#15151C"/><path d="M146 ${yy+12} H154 M88 ${yy+12} L66 ${yy+22} M212 ${yy+12} L234 ${yy+22}" fill="none"/></g><path d="M98 ${yy+10} l16 0 M164 ${yy+10} l16 0" stroke="#fff" stroke-width="4" opacity=".7"/>`;}
  }
  if(o.bandage){g+=`<g stroke="${O}" stroke-width="${SW}"><rect x="58" y="96" width="186" height="36" rx="16" fill="#F5F5F5" transform="rotate(-8 150 114)"/><rect x="186" y="200" width="44" height="18" rx="6" fill="#F2D2A6" transform="rotate(30 208 209)"/></g><path d="M196 204 l20 10 M204 198 l-4 22" stroke="#C99B6A" stroke-width="3" transform="rotate(30 208 209)"/>`;}
  // right arm (front)
  g+=`<g transform="rotate(${o.armR??-20} 205 275)">${arm(pro,189,o,'R')}</g>`;
  if(o.sweat){g+=`<path d="M232 120 q-10 16 0 22 q10 -6 0 -22Z" fill="#8FD3FF" stroke="${O}" stroke-width="3"/>`;}
  g+=`</g>`;
  return g;
}
function arm(pro,x,o,side){
  let s='';
  const hx=x+18, hy=395;
  if(side==='R'&&o.hold==='holder'){
    s+=`<rect x="${hx-10}" y="${hy+8}" width="22" height="52" rx="8" fill="#F5C518" stroke="${O}" stroke-width="5"/><rect x="${hx-6}" y="${hy+56}" width="14" height="22" rx="4" fill="#2A2D36" stroke="${O}" stroke-width="4"/><path d="M${hx+1} ${hy+76} L${hx+1} ${hy+140}" stroke="#7E8389" stroke-width="7" stroke-linecap="round"/>`;
  }
  if(pro){
    s+=`<rect x="${x}" y="270" width="36" height="112" rx="18" fill="#E8762B" stroke="${O}" stroke-width="${SW}"/>`;
    s+=`<rect x="${x-4}" y="360" width="44" height="26" rx="10" fill="#7A4A2A" stroke="${O}" stroke-width="${SW}"/>`;
    s+=`<circle cx="${hx}" cy="${hy}" r="24" fill="#7A4A2A" stroke="${O}" stroke-width="${SW}"/>`;
  } else {
    s+=`<rect x="${x+2}" y="300" width="32" height="92" rx="16" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/>`;
    s+=`<rect x="${x-2}" y="266" width="40" height="46" rx="16" fill="#A3A9B0" stroke="${O}" stroke-width="${SW}"/>`;
    const burn=side==='R'&&o.burn;
    s+=`<circle cx="${hx}" cy="${hy}" r="21" fill="${burn?'#FF6B5B':SKIN}" stroke="${O}" stroke-width="${SW}"/>`;
  }
  return s;
}

/* ---------- props & fx ---------- */
function star(x,y,r,fill='#FFE066',rot=0){
  return `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 ${-r} Q${r*.18} ${-r*.18} ${r} 0 Q${r*.18} ${r*.18} 0 ${r} Q${-r*.18} ${r*.18} ${-r} 0 Q${-r*.18} ${-r*.18} 0 ${-r}Z" fill="${fill}"/>`;
}
function slag(x,y,mood,sc=1,rot=0){
  let s=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">`;
  s+=`<circle r="52" fill="url(#glow)"/>`;
  s+=`<path d="M-18 -18 Q-8 -54 6 -30 Q12 -60 22 -22" fill="#FFB43A" stroke="${O}" stroke-width="4"/>`;
  s+=`<circle r="30" fill="#FF8C1A" stroke="${O}" stroke-width="5"/><circle cx="-8" cy="-8" r="10" fill="#FFD36B"/>`;
  if(mood==='sad'){s+=`<circle cx="-10" cy="-2" r="6" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="10" cy="-2" r="6" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="-10" cy="1" r="3" fill="${O}"/><circle cx="10" cy="1" r="3" fill="${O}"/><path d="M-9 16 Q0 8 9 16" stroke="${O}" stroke-width="4" fill="none"/>`;}
  else {s+=`<path d="M-18 -12 L-4 -6 M18 -12 L4 -6" stroke="${O}" stroke-width="4"/><circle cx="-10" cy="0" r="6" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="10" cy="0" r="6" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="-9" cy="1" r="3" fill="${O}"/><circle cx="11" cy="1" r="3" fill="${O}"/><path d="M-12 12 Q0 24 12 12" stroke="${O}" stroke-width="4" fill="#7A1F2B"/>`;}
  return s+`</g>`;
}
function cloud(x,y,mood,sc=1,t=0){
  let s=`<g transform="translate(${x} ${y}) scale(${sc})">`;
  const bl=[[-50,10,40],[0,-18,50],[48,6,40],[-20,30,36],[28,32,36]];
  bl.forEach((b,i)=>{s+=`<circle cx="${b[0]+Math.sin(t*5+i)*3}" cy="${b[1]+Math.cos(t*4+i)*3}" r="${b[2]}" fill="#86C97A" stroke="#2F5A2A" stroke-width="6"/>`});
  bl.forEach((b,i)=>{s+=`<circle cx="${b[0]+Math.sin(t*5+i)*3}" cy="${b[1]+Math.cos(t*4+i)*3}" r="${b[2]-6}" fill="#86C97A"/>`});
  if(mood==='angry'){s+=`<path d="M-34 -16 L-8 -4 M34 -16 L8 -4" stroke="${O}" stroke-width="7" stroke-linecap="round"/><circle cx="-18" cy="6" r="9" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="18" cy="6" r="9" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="-16" cy="8" r="4" fill="${O}"/><circle cx="16" cy="8" r="4" fill="${O}"/><path d="M-14 34 Q0 24 14 34" stroke="${O}" stroke-width="5" fill="none"/>`;}
  else {s+=`<path d="M-34 -12 L-8 0 M34 -12 L8 0" stroke="${O}" stroke-width="7" stroke-linecap="round"/><circle cx="-18" cy="10" r="9" fill="#FFF36B" stroke="${O}" stroke-width="4"/><circle cx="18" cy="10" r="9" fill="#FFF36B" stroke="${O}" stroke-width="4"/><circle cx="-16" cy="12" r="4" fill="${O}"/><circle cx="16" cy="12" r="4" fill="${O}"/><path d="M-22 28 Q0 46 22 28 Z" fill="#7A1F2B" stroke="${O}" stroke-width="4"/><path d="M-14 30 l4 7 l4 -7 M6 30 l4 7 l4 -7" fill="#fff"/>`;}
  return s+`</g>`;
}
function puff(x,y,r,op,col='#C9CED4'){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${O}" stroke-width="3" opacity="${op}"/>`}
function puffs(x,y,t,t0,n=5,col){
  let s='';if(t<t0)return s;
  for(let i=0;i<n;i++){const k=((t-t0)*1.2+i/n)%1;
    s+=puff(x+Math.sin(i*2.3+k*4)*16,y-k*90,10+k*18,(1-k)*.9,col);}
  return s;
}
function plate(x,y,hot,t,perfect){
  let s=`<g transform="translate(${x} ${y})">`;
  s+=`<rect x="-60" y="-20" width="120" height="40" rx="6" fill="#9AA3AB" stroke="${O}" stroke-width="5"/>`;
  if(perfect){s+=`<rect x="-46" y="-8" width="92" height="14" rx="7" fill="#D9E2EA" stroke="${O}" stroke-width="3"/>`;for(let i=0;i<9;i++)s+=`<path d="M${-42+i*10} -6 q5 6 0 12" stroke="#8E9AA6" stroke-width="2.5" fill="none"/>`;}
  else s+=`<rect x="-46" y="-8" width="92" height="14" rx="7" fill="${hot?'#FF8C1A':'#B9C2CA'}" stroke="${O}" stroke-width="3"/>`;
  if(hot){s+=`<rect x="-60" y="-20" width="120" height="40" rx="6" fill="#FF5A1F" opacity="${.25+.1*Math.sin(t*12)}"/>`;
    for(let i=0;i<3;i++){const k=(t*1.3+i/3)%1;s+=`<path d="M${-30+i*30} ${-28-k*50} q8 -10 0 -20 q-8 -10 0 -20" fill="none" stroke="#FF8C1A" stroke-width="5" stroke-linecap="round" opacity="${1-k}"/>`;}}
  return s+`</g>`;
}
function table(x,top){return `<g stroke="${O}" stroke-width="${SW}"><rect x="${x-80}" y="${top}" width="160" height="22" rx="6" fill="#8A5A3B"/><rect x="${x-66}" y="${top+20}" width="16" height="90" fill="#6E4630"/><rect x="${x+50}" y="${top+20}" width="16" height="90" fill="#6E4630"/></g>`}
function stamp(s,x,y,rot,p,col='#E63946'){
  if(p<=0)return'';const sc=mix(2.2,1,clamp(p,0,1.2));const w=tw(s,46)+50;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" opacity="${clamp(p*2,0,1)}"><rect x="${-w/2}" y="-40" width="${w}" height="80" rx="14" fill="${col}" stroke="${O}" stroke-width="6"/><rect x="${-w/2+8}" y="-32" width="${w-16}" height="64" rx="10" fill="none" stroke="#fff" stroke-width="4"/><text y="16" font-size="46" fill="#fff" text-anchor="middle">${esc(s)}</text></g>`;
}
function check(x,y,p,label){
  if(p<=0)return'';const sc=p;let s=`<g transform="translate(${x} ${y}) scale(${sc})"><circle r="48" fill="#2ECC71" stroke="${O}" stroke-width="6"/><path d="M-22 2 L-6 18 L24 -16" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if(label){const w=tw(label,34)+40;s+=`<g transform="translate(${x} ${y+86}) scale(${sc})"><rect x="${-w/2}" y="-30" width="${w}" height="58" rx="29" fill="#2ECC71" stroke="${O}" stroke-width="5"/><text y="12" font-size="34" fill="#fff" text-anchor="middle" stroke="${O}" stroke-width="6" paint-order="stroke">${esc(label)}</text></g>`;}
  return s;
}
function heart(x,y,r,op){return `<path transform="translate(${x} ${y}) scale(${r/20})" d="M0 18 C-30 -2 -18 -26 0 -10 C18 -26 30 -2 0 18Z" fill="#FF4D7A" stroke="${O}" stroke-width="3" opacity="${op}"/>`}
function chip(x,y,s,bg,fg='#fff',size=36,anchor='start'){
  const w=tw(s,size)+44, h=size*1.6; const x0=anchor==='start'?x:x-w/2;
  return `<rect x="${x0}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${bg}" stroke="${O}" stroke-width="5"/><text x="${x0+w/2}" y="${y+size*.36}" font-size="${size}" fill="${fg}" text-anchor="middle" stroke="${O}" stroke-width="${fg==='#fff'?6:0}" paint-order="stroke">${esc(s)}</text>`;
}
function roundTitle(n,label,p,y=300){
  if(p<=0)return'';const size=50;const w=tw(label,size)+ (n?120:60);const x0=540-w/2;
  let s=`<g transform="translate(540 ${y}) scale(${clamp(p,0,1.3)}) translate(-540 ${-y})">`;
  s+=`<rect x="${x0}" y="${y-48}" width="${w}" height="96" rx="48" fill="#14162D" stroke="#F5C518" stroke-width="5" opacity=".95"/>`;
  if(n){s+=`<circle cx="${x0+50}" cy="${y}" r="36" fill="#F5C518" stroke="${O}" stroke-width="5"/><text x="${x0+50}" y="${y+17}" font-size="48" fill="${O}" text-anchor="middle">${n}</text>`;}
  s+=`<text x="${x0+(n?100:30)}" y="${y+18}" font-size="${size}" fill="#fff">${esc(label)}</text>`;
  return s+`</g>`;
}
function arcAt(x,y,u,r=80){const fl=.75+.25*Math.sin(u*70)*Math.sin(u*23);let s=`<circle cx="${x}" cy="${y}" r="${r*fl}" fill="url(#flash)"/>`;
  for(let i=0;i<8;i++){const k=(u*2.2+i/8)%1;s+=star(x+Math.cos(i*2.4)*k*110,y-Math.abs(Math.sin(i*1.7))*k*90+k*k*90,8,'#FFE066',u*300);}return s;}
function bolt(x1,y1,x2,y2,u){let d=`M${x1} ${y1}`;const n=6;for(let i=1;i<n;i++){const k=i/n;d+=` L${mix(x1,x2,k)+(rnd(i+Math.floor(u*20))-.5)*36} ${mix(y1,y2,k)}`;}d+=` L${x2} ${y2}`;
  return `<path d="${d}" fill="none" stroke="#9FE8FF" stroke-width="10" opacity=".6"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4"/>`;}
function chain(x1,y1,x2,y2){return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${O}" stroke-width="14" stroke-dasharray="18 6"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#8D99A6" stroke-width="8" stroke-dasharray="18 6"/>`}
function car(x,y,rot){
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1.35)" stroke="${O}" stroke-width="6" stroke-linejoin="round">
  <path d="M-150 20 L-150 -20 Q-140 -40 -100 -44 L-60 -90 Q-50 -100 -30 -100 L60 -100 Q80 -100 92 -86 L124 -44 Q150 -40 154 -10 L154 20 Q154 34 140 34 L-136 34 Q-150 34 -150 20Z" fill="#E63946"/>
  <path d="M-50 -48 L-28 -84 L18 -84 L18 -48Z" fill="#9FE3F5"/><path d="M30 -48 L30 -84 L64 -84 L96 -48Z" fill="#9FE3F5"/>
  <circle cx="-20" cy="-66" r="6" fill="#fff" stroke-width="3"/><circle cx="6" cy="-66" r="6" fill="#fff" stroke-width="3"/><circle cx="-19" cy="-64" r="2.5" fill="${O}" stroke="none"/><circle cx="7" cy="-64" r="2.5" fill="${O}" stroke="none"/>
  <path d="M-16 -54 q9 6 18 0" fill="none" stroke-width="3"/>
  <rect x="130" y="-20" width="22" height="14" rx="4" fill="#FFE066" stroke-width="4"/>
  <circle cx="-88" cy="36" r="30" fill="#2A2D36"/><circle cx="-88" cy="36" r="12" fill="#B9C2CA"/><circle cx="96" cy="36" r="30" fill="#2A2D36"/><circle cx="96" cy="36" r="12" fill="#B9C2CA"/>
  <rect x="-20" y="-118" width="40" height="18" rx="6" fill="#5A5F66"/></g>`;
}
function idle(t,ph=0){return Math.sin(t*4+ph)*3}

/* ===== La TIG pieza por pieza · cartoon (Boricua VO, ElevenLabs) ===== */
const TM = window.TIMING, SH = Object.fromEntries(TM.shots.map(s => [s.key, s]));
const KEYS = TM.shots.map(s => s.key);
const cut = k => { const i = KEYS.indexOf(k); return i === 0 ? 0 : (TM.shots[i - 1].end + TM.shots[i].start) / 2; };
const T = Object.fromEntries(KEYS.map(k => [k, cut(k)])); T.end = TM.duration;
const W = (k, i) => SH[k].start + (SH[k].end - SH[k].start) * i / SH[k].words;
const WORDS = [];
TM.shots.forEach(s => { const ws = s.text.split(' '); const tot = ws.reduce((q, w) => q + w.length + 2, 0); let c = s.start;
  const chunks = []; let cur = []; ws.forEach(w => { if (cur.length && (cur.length === 3 || cur.join(' ').length + w.length > 16)) { chunks.push(cur); cur = []; } cur.push(w); }); chunks.push(cur);
  for (const ch of chunks) WORDS.push(ch.map(w => { const d = (s.end - s.start) * (w.length + 2) / tot; const it = { w, a: c, b: c + d }; c += d; return it; })); });
function caption(t) {
  const ch = WORDS.find(c => t >= c[0].a - .05 && t < c[c.length - 1].b + .12); if (!ch) return '';
  const p = bOut(lin(t, ch[0].a - .05, ch[0].a + .12));
  let s = `<g transform="translate(540 1745) scale(${.85 + .15 * p}) translate(-540 -1745)"><text x="540" y="1770" font-size="70" text-anchor="middle" stroke="${O}" stroke-width="14" stroke-linejoin="round" paint-order="stroke" fill="#fff">`;
  ch.forEach((it, i) => { const act = t >= it.a && t < it.b + .05; s += `<tspan fill="${act ? '#FFE066' : '#fff'}">${esc(it.w.toUpperCase())}${i < ch.length - 1 ? ' ' : ''}</tspan>`; });
  return s + `</text></g>`;
}

/* tools in the right hand (arm-local coords; hand at hx,hy pointing down) */
function arm(pro, x, o, side) {
  let s = ''; const hx = x + 18, hy = 395;
  if (side === 'R' && o.hold === 'holder') s += `<rect x="${hx - 10}" y="${hy + 8}" width="22" height="52" rx="8" fill="#F5C518" stroke="${O}" stroke-width="5"/><rect x="${hx - 6}" y="${hy + 56}" width="14" height="22" rx="4" fill="#2A2D36" stroke="${O}" stroke-width="4"/><path d="M${hx + 1} ${hy + 76} L${hx + 1} ${hy + 140}" stroke="#7E8389" stroke-width="7" stroke-linecap="round"/>`;
  if (side === 'R' && o.hold === 'mig') s += `<rect x="${hx - 14}" y="${hy - 6}" width="28" height="70" rx="10" fill="#2A2D36" stroke="${O}" stroke-width="5"/><path d="M${hx} ${hy + 60} Q${hx} ${hy + 92} ${hx + 6} ${hy + 104}" fill="none" stroke="${O}" stroke-width="16"/><path d="M${hx} ${hy + 60} Q${hx} ${hy + 92} ${hx + 6} ${hy + 104}" fill="none" stroke="#3B4252" stroke-width="8"/><rect x="${hx - 6}" y="${hy + 100}" width="26" height="30" rx="6" fill="#C98E5A" stroke="${O}" stroke-width="4"/><path d="M${hx + 7} ${hy + 130} l0 12" stroke="#B9C2CA" stroke-width="4"/>`;
  if (side === 'R' && o.hold === 'tig') s += `<rect x="${hx - 8}" y="${hy - 4}" width="16" height="66" rx="7" fill="#2A2D36" stroke="${O}" stroke-width="5"/><rect x="${hx - 10}" y="${hy + 60}" width="20" height="30" rx="6" fill="#F2A7A0" stroke="${O}" stroke-width="4"/><path d="M${hx} ${hy + 90} l0 14" stroke="#D9E2EA" stroke-width="4"/>`;
  if (pro) { s += `<rect x="${x}" y="270" width="36" height="112" rx="18" fill="#E8762B" stroke="${O}" stroke-width="${SW}"/><rect x="${x - 4}" y="360" width="44" height="26" rx="10" fill="#7A4A2A" stroke="${O}" stroke-width="${SW}"/><circle cx="${hx}" cy="${hy}" r="24" fill="#7A4A2A" stroke="${O}" stroke-width="${SW}"/>`
    if (o.rolled) s += `<rect x="${x + 1}" y="316" width="34" height="74" rx="14" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/><rect x="${x - 4}" y="300" width="44" height="26" rx="10" fill="#E8762B" stroke="${O}" stroke-width="${SW}"/><circle cx="${hx}" cy="${hy}" r="22" fill="${SKIN}" stroke="${O}" stroke-width="${SW}"/>`; }
  return s;
}
const TIP = { holder: 535, mig: 537, tig: 499 };
const tipOf = o => armPoint(o, 207, TIP[o.hold] || 535);

/* backgrounds */
function shop(col, floorY = 1500) { return panel(0, 1920, col, floorY, '#6F7A7C'); }
function street(floorY = 1500) {
  let s = `<rect width="1080" height="${floorY}" fill="#8ED1EA"/><circle cx="880" cy="250" r="90" fill="#FFE066" stroke="${O}" stroke-width="6"/>`;
  [[160, 330, 1], [620, 210, .8]].forEach(([x, y, k]) => { s += `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" stroke="${O}" stroke-width="5"><ellipse cx="0" cy="0" rx="90" ry="40"/><ellipse cx="50" cy="-26" rx="56" ry="38"/><ellipse cx="-40" cy="-20" rx="46" ry="32"/></g>`; });
  s += `<rect x="0" y="${floorY}" width="1080" height="${1920 - floorY}" fill="#6F7A7C"/><rect x="0" y="${floorY - 2}" width="1080" height="20" fill="url(#haz)"/>`;
  return s;
}
/* props */
function fence(x, y, rust) { let s = `<g stroke="${O}" stroke-width="6"><rect x="${x}" y="${y}" width="420" height="22" rx="6" fill="#4A5160"/><rect x="${x}" y="${y + 230}" width="420" height="22" rx="6" fill="#4A5160"/>`;
  for (let i = 0; i < 8; i++) s += `<rect x="${x + 14 + i * 54}" y="${y - 40}" width="16" height="320" rx="6" fill="#5A6170"/><path d="M${x + 22 + i * 54} ${y - 70} l-14 30 h28z" fill="#5A6170"/>`;
  s += `</g>`; if (rust > 0) for (let i = 0; i < 12; i++) s += `<ellipse cx="${x + 30 + rnd(i) * 380}" cy="${y + 20 + rnd(i + 9) * 220}" rx="${14 * rust}" ry="${10 * rust}" fill="#9A4E2B" stroke="#6B3219" stroke-width="3"/>`;
  return s; }
function wind(t, k, y0 = 560) { if (k <= 0) return ''; let s = ''; for (let i = 0; i < 6; i++) { const x = ((t * 900 + rnd(i) * 1200) % 1500) - 300, y = y0 + i * 90;
  s += `<path d="M${x} ${y} q70 -30 140 0 t140 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${.8 * k}"/>`; s += `<ellipse cx="${x + 300}" cy="${y + 30 + Math.sin(t * 8 + i) * 20}" rx="16" ry="9" fill="#5FB85A" stroke="${O}" stroke-width="3" transform="rotate(${t * 300 + i * 40} ${x + 300} ${y + 30})" opacity="${k}"/>`; } return s; }
function gasCone(x, y, k, t) { if (k <= 0) return ''; let s = ''; for (let i = -2; i <= 2; i++) s += `<path d="M${x + i * 6} ${y - 26} L${x + i * 30} ${y + 30}" stroke="#9FE8FF" stroke-width="7" stroke-dasharray="10 9" stroke-dashoffset="${-t * 60}" opacity="${.85 * k}"/>`; return s; }
function machine(x, y, label) { return `<g stroke="${O}" stroke-width="6"><rect x="${x}" y="${y}" width="200" height="150" rx="14" fill="#E63946"/><rect x="${x + 20}" y="${y + 20}" width="80" height="50" rx="8" fill="#1F5A42"/><circle cx="${x + 150}" cy="${y + 45}" r="22" fill="#F5C518"/><circle cx="${x + 60}" cy="${y + 110}" r="34" fill="#B9C2CA"/><circle cx="${x + 60}" cy="${y + 110}" r="12" fill="#5A6170"/></g>` + txt(x + 100, y - 18, label, 34, '#fff'); }
function bottle(x, y) { return `<g stroke="${O}" stroke-width="6"><rect x="${x}" y="${y}" width="70" height="230" rx="30" fill="#2E8B57"/><rect x="${x + 22}" y="${y - 34}" width="26" height="36" rx="6" fill="#B9C2CA"/></g>` + txt(x + 35, y + 130, 'GAS', 30, '#fff'); }
function beam(x, y, w, vert) { const W2 = vert ? 70 : w, H2 = vert ? w : 70; return `<g stroke="${O}" stroke-width="6"><rect x="${x}" y="${y}" width="${W2}" height="${H2}" fill="#8D99A6"/>${vert ? `<rect x="${x + 25}" y="${y}" width="20" height="${H2}" fill="#6F7A87"/>` : `<rect x="${x}" y="${y + 25}" width="${W2}" height="20" fill="#6F7A87"/>`}</g>`; }
function tableTop(x, y, w) { return `<g stroke="${O}" stroke-width="${SW}"><rect x="${x}" y="${y}" width="${w}" height="26" rx="6" fill="#8A5A3B"/><rect x="${x + 20}" y="${y + 24}" width="18" height="${1500 - y - 24}" fill="#6E4630"/><rect x="${x + w - 38}" y="${y + 24}" width="18" height="${1500 - y - 24}" fill="#6E4630"/></g>`; }
function longBead(x0, x1, y, col = '#C2CBD3') { if (x1 <= x0) return ''; let s = `<rect x="${x0}" y="${y - 14}" width="${x1 - x0}" height="28" rx="14" fill="${col}" stroke="${O}" stroke-width="4"/>`; for (let x = x0 + 8; x < x1 - 6; x += 12) s += `<path d="M${x} ${y - 10} q7 10 0 20" fill="none" stroke="#E3EAF0" stroke-width="3"/>`; return s; }
function dimes(x0, x1, y, t) { let s = ''; for (let x = x0, i = 0; x <= x1; x += 30, i++) { s += `<ellipse cx="${x}" cy="${y}" rx="30" ry="26" fill="${i % 2 ? '#E9D8A6' : '#F3E3B3'}" stroke="${O}" stroke-width="4"/><path d="M${x - 14} ${y - 8} q14 -14 28 0" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>`; } return s; }
/* tool icons for the hook / verdict */
function icon(kind, x, y, sc, rot = 0) { let s = `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" stroke="${O}" stroke-width="6" stroke-linejoin="round">`;
  if (kind === 'stick') s += `<rect x="-16" y="-80" width="32" height="90" rx="10" fill="#F5C518"/><rect x="-12" y="8" width="24" height="26" rx="5" fill="#2A2D36"/><path d="M0 34 L0 96" stroke="#7E8389" stroke-width="10" stroke-linecap="round"/>`;
  if (kind === 'mig') s += `<rect x="-20" y="-80" width="40" height="90" rx="12" fill="#2A2D36"/><path d="M0 10 Q0 50 14 64" fill="none" stroke="#3B4252" stroke-width="20"/><rect x="0" y="58" width="34" height="38" rx="8" fill="#C98E5A"/>`;
  if (kind === 'tub') s += `<circle r="70" fill="#5A6170"/><circle r="50" fill="#C98E5A"/><circle r="16" fill="#2A2D36"/>${[0, 1, 2, 3].map(i => `<path d="M${-44 + i * 6} ${-20 + i * 12} A50 50 0 0 1 ${44 - i * 6} ${-20 + i * 12}" fill="none" stroke="#8A5A3B" stroke-width="4"/>`).join('')}`;
  if (kind === 'tig') s += `<rect x="-12" y="-90" width="24" height="96" rx="10" fill="#2A2D36"/><rect x="-16" y="4" width="32" height="44" rx="8" fill="#F2A7A0"/><path d="M0 48 L0 70" stroke="#D9E2EA" stroke-width="6"/><path d="M40 -60 L40 90" stroke="#D9E2EA" stroke-width="7" stroke-linecap="round"/>`;
  return s + `</g>`; }
function card(x, y, p, kind, top, bottom, col) { if (p <= 0) return ''; return `<g transform="translate(${x} ${y}) scale(${p}) rotate(${(1 - Math.min(p, 1)) * -12})"><rect x="-220" y="-190" width="440" height="380" rx="30" fill="#fff" stroke="${O}" stroke-width="8"/><rect x="-220" y="-190" width="440" height="90" rx="30" fill="${col}" stroke="${O}" stroke-width="8"/>${txt(0, -128, top, 50, '#fff')}${icon(kind, 0, 20, .9)}${txt(0, 160, bottom, 40, '#1E1B3A', 'middle', 'stroke-width="0"')}</g>`; }
function bubble(x, y, p, s) { if (p <= 0) return ''; const w = tw(s, 52) + 80; return `<g transform="translate(${x} ${y}) scale(${p})"><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="40" fill="#fff" stroke="${O}" stroke-width="7"/><path d="M-40 58 L-70 110 L-6 60Z" fill="#fff" stroke="${O}" stroke-width="7"/><path d="M-36 54 L-6 54" stroke="#fff" stroke-width="12"/>${txt(0, 18, s, 52, '#1E1B3A', 'middle', 'stroke-width="0"')}</g>`; }

function bigTitle(n, label, p, y = 250) { if (p <= 0) return ''; return `<g transform="translate(540 ${y}) scale(${Math.min(p, 1.3)})">${n ? `<circle cx="${-tw(label, 104) / 2 - 30}" cy="-34" r="54" fill="#F5C518" stroke="${O}" stroke-width="8"/>${txt(-tw(label, 104) / 2 - 30, 0, String(n), 80, O, 'middle', 'stroke-width="0"')}` : ''}${txt(n ? 40 : 0, 0, label, 104, '#FFE066')}</g>`; }
function steel(x0, x1, y, h = 70) { return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${h}" rx="8" fill="#A9B3BC" stroke="${O}" stroke-width="6"/><path d="M${x0 + 12} ${y + 14} L${x1 - 12} ${y + 14}" stroke="#D3DAE0" stroke-width="5"/>`; }
function puddle(x, y, r = 40) { return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .32}" fill="#FFD27A" stroke="#FF8C1A" stroke-width="5"/>`; }
function redX(x, y, r, p) { if (p <= 0) return ''; return `<g transform="translate(${x} ${y}) scale(${p})" stroke-linecap="round"><path d="M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}" stroke="${O}" stroke-width="34"/><path d="M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}" stroke="#E63946" stroke-width="20"/></g>`; }
function pill(x, y, p, s, bg, size = 44) { return p > 0 ? `<g transform="translate(${x} ${y}) scale(${p})">${chip(0, 0, s, bg, bg === '#FFE066' || bg === '#F5A524' ? O : '#fff', size, 'middle')}</g>` : ''; }
function holder(x, y, ang, sc = 1) { return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${sc})" stroke="${O}" stroke-width="6"><path d="M0 0 L0 -260" stroke="#7E8389" stroke-width="16" stroke-linecap="round"/><rect x="-22" y="-330" width="44" height="80" rx="10" fill="#2A2D36"/><rect x="-28" y="-470" width="56" height="150" rx="16" fill="#F5C518"/></g>`; }
function wave(x0, x1, y, amp, t, ac) { let d = ''; for (let x = x0; x <= x1; x += 8) d += (x === x0 ? 'M' : 'L') + x + ' ' + (y + (ac ? Math.sin((x - x0) / 34 - t * 6) * amp : 0)); return `<path d="${d}" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFE066" stroke-width="8" stroke-linecap="round"/>`; }
const BD = '#F7F7F2', MK = '#1A1A1A', RDm = '#E63946', BLm = '#1D6FD1', GRm = '#2A9D57';
let CLIP = 0;
const D = (t, a, d = .6) => clamp(lin(t, a, a + d), 0, 1);
// marker stroke drawn on; the one in progress gets data-p so the hand can follow it
function dr(d, p, col = MK, w = 9, fill = 'none') { if (p <= 0) return ''; const live = p < 1 ? ` data-p="${p}"` : '';
  return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1 - p}" stroke="${col}" stroke-width="${w}" fill="${p >= 1 ? fill : 'none'}" stroke-linecap="round" stroke-linejoin="round"${live}/>`; }
// handwritten text revealed left to right
function hw(x, y, s, size, p, col = MK, anchor = 'middle', rot = 0) { if (p <= 0) return ''; const w = tw(s, size) * 1.02 + 20, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x, id = 'c' + (CLIP++);
  return `<g transform="rotate(${rot} ${x} ${y})"><clipPath id="${id}"><rect x="${x0 - 10}" y="${y - size * 1.2}" width="${w * p + 10}" height="${size * 1.6}"/></clipPath><text clip-path="url(#${id})" x="${x}" y="${y}" font-size="${size}" fill="${col}" text-anchor="${anchor}" font-weight="900">${esc(s)}</text>${p < 1 ? `<circle cx="${x0 + w * p}" cy="${y - size * .35}" r="1" data-tip="1" opacity="0"/>` : ''}</g>`; }
function ring(cx, cy, r, p, col = RDm, w = 9) { return dr(`M${cx + r} ${cy} C${cx + r} ${cy - r * 1.1} ${cx - r * 1.05} ${cy - r * 1.05} ${cx - r} ${cy} S${cx + r * .9} ${cy + r * 1.15} ${cx + r * 1.1} ${cy - r * .2}`, p, col, w); }
function arrow(x0, y0, x1, y1, p, col = MK, w = 8) { const a = Math.atan2(y1 - y0, x1 - x0), h = 26; let s = dr(`M${x0} ${y0} L${x1} ${y1}`, p, col, w);
  if (p >= 1) s += `<path d="M${x1 - h * Math.cos(a - .5)} ${y1 - h * Math.sin(a - .5)} L${x1} ${y1} L${x1 - h * Math.cos(a + .5)} ${y1 - h * Math.sin(a + .5)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; return s; }
function board(t) { let s = `<rect width="1080" height="1920" fill="#B8BEC4"/><rect x="18" y="18" width="1044" height="1884" rx="14" fill="${BD}"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${60 + i * 170} ${300 + (i * 397) % 1300} q60 -20 120 6" stroke="#000" stroke-opacity=".035" stroke-width="40" fill="none" stroke-linecap="round"/>`;
  return s + `<rect x="18" y="18" width="1044" height="1884" rx="14" fill="none" stroke="#8A9097" stroke-width="10"/><text x="1030" y="78" font-size="30" fill="${MK}" opacity=".55" text-anchor="end" font-weight="800">@gab.albarran</text>`; }
function num(n, t, a) { const p = D(t, a, .5); return ring(150, 300, 70, p, RDm, 10) + hw(150, 335, n, 100, D(t, a, .3), RDm); }
// bead cross-section: plate + crown, with pores
function section(cx, cy, p, pores, poreP) { let s = dr(`M${cx - 380} ${cy + 80} L${cx - 380} ${cy} L${cx - 170} ${cy} Q${cx - 150} ${cy - 120} ${cx} ${cy - 130} Q${cx + 150} ${cy - 120} ${cx + 170} ${cy} L${cx + 380} ${cy} L${cx + 380} ${cy + 80}`, p, MK, 10);
  s += dr(`M${cx - 170} ${cy} Q${cx - 120} ${cy + 140} ${cx} ${cy + 150} Q${cx + 120} ${cy + 140} ${cx + 170} ${cy}`, p * 1.3 - .3, MK, 6);
  pores.forEach(([x, y, r], i) => { const q = clamp(poreP * pores.length - i, 0, 1); if (q > 0) s += `<circle cx="${cx + x}" cy="${cy + y}" r="${r * pop(q, 0)}" fill="${BD}" stroke="${MK}" stroke-width="6"/>`; });
  return s; }
const PORES = [[-60, -60, 22], [40, -40, 28], [-10, 40, 18], [90, 30, 16], [-100, 10, 14], [20, -95, 12]];
function wipe(t) { let s = ''; KEYS.forEach((k, i) => { if (!i) return; const q = lin(t, T[k] - .3, T[k] + .15); if (q <= 0 || q >= 1) return; const x = mix(-300, 1400, eIO(q));
  s += `<rect x="0" y="0" width="${x}" height="1920" fill="${BD}" opacity="${q < .7 ? 1 : (1 - q) / .3}"/><g transform="translate(${x} 960) rotate(-8)"><rect x="-70" y="-230" width="140" height="460" rx="22" fill="#2B3A55"/><rect x="-70" y="-230" width="50" height="460" rx="16" fill="#C9CED6"/></g>`; }); return s; }
function hand(x, y) { return `<g transform="translate(${x} ${y}) rotate(-28)"><rect x="-13" y="-200" width="34" height="190" rx="10" fill="${BLm}" stroke="${MK}" stroke-width="5"/><path d="M-6 -12 L4 8 L14 -12Z" fill="${MK}"/><rect x="-13" y="-250" width="34" height="58" rx="10" fill="#fff" stroke="${MK}" stroke-width="5"/>
  <path d="M-55 -150 Q-70 -90 -20 -70 L40 -70 Q70 -110 50 -160 Q10 -190 -55 -150Z" fill="#F2C9A0" stroke="${MK}" stroke-width="5"/><path d="M40 -150 Q90 -200 70 -260 L20 -250 Q30 -210 10 -170" fill="#F2C9A0" stroke="${MK}" stroke-width="5"/></g>`; }
function pot(cx, cy, p) { return dr(`M${cx - 200} ${cy - 120} L${cx - 180} ${cy + 110} Q${cx} ${cy + 150} ${cx + 180} ${cy + 110} L${cx + 200} ${cy - 120} M${cx - 240} ${cy - 120} L${cx + 240} ${cy - 120} M${cx - 240} ${cy - 90} q-40 -10 -40 -40 M${cx + 240} ${cy - 90} q40 -10 40 -40`, p, MK, 10)
  + dr(`M${cx - 190} ${cy - 70} q40 -25 80 0 t80 0 t80 0 t80 0 t80 0`, p * 1.4 - .4, RDm, 7); }
function bubbles(cx, cy, t, n, col = BLm, h = 160) { let s = ''; for (let i = 0; i < n; i++) { const ph = (t * .5 + i / n) % 1, x = cx + Math.sin(i * 2.3 + t * 2) * 110 * ((i % 3) / 2 - .5) * 2, y = cy + h / 2 - ph * h;
  s += `<circle cx="${x}" cy="${y}" r="${8 + (i % 3) * 5}" fill="none" stroke="${col}" stroke-width="5" opacity="${Math.min(1, (1 - ph) * 3)}"/>`; } return s; }

const cur = t => KEYS.reduce((a, x) => t >= T[x] ? x : a, KEYS[0]);
// red/black label box that pops in
function box(x, y, s, p, bg = RDm, size = 88, rot = -4) { if (p <= 0) return ''; const w = tw(s, size) * .98 + 80; return `<g transform="translate(${x} ${y}) scale(${p}) rotate(${rot})"><rect x="${-w / 2}" y="${-size * .9}" width="${w}" height="${size * 1.55}" rx="18" fill="${bg}"/><text x="0" y="${size * .32}" font-size="${size}" fill="#fff" text-anchor="middle" font-weight="900">${esc(s)}</text></g>`; }
// standard close: question in two lines + COMENTA + ESTAMOS ACTIVOS (word idx of "Comenta.")
function closer(t, l1, l2, wc) { return hw(540, 340, l1, Math.min(92, 880 / (l1.length * .7)), D(t, T.cierre + .05, .5)) + hw(540, 470, l2, Math.min(104, 880 / (l2.length * .7)), D(t, T.cierre + .4, .5), RDm) + box(540, 1240, 'COMENTA', pop(t, W('cierre', wc)), MK, 88, -3) + hw(540, 1440, '¡ESTAMOS ACTIVOS!', 76, D(t, W('cierre', wc + 1), .6), BLm, 'middle', -3); }
function show(t, o) {
  document.getElementById('s').innerHTML = board(t) + `<g transform="translate(540 1000) scale(1.1) translate(-540 -900)">${o}</g>` + wipe(t) + caption(t).replace('<text ', '<text word-spacing="22" ');
  // marker hand follows whatever is being drawn right now
  const live = [...document.querySelectorAll('[data-p],[data-tip]')].pop();
  if (live) { let x, y; if (live.dataset.p) { const L = live.getTotalLength(), q = live.getPointAtLength(L * +live.dataset.p); x = q.x; y = q.y; } else { x = +live.getAttribute('cx'); y = +live.getAttribute('cy'); }
    const m = live.getCTM(), r = document.getElementById('s').getCTM().inverse().multiply(m), pt = new DOMPoint(x, y).matrixTransform(r);
    document.getElementById('s').insertAdjacentHTML('beforeend', hand(pt.x, pt.y)); }
}
// --- shared props (function declarations so a reel can override them) ---
// electrode with tip at (x,y), leaning ang deg from vertical (+ = top to the right)
function rod(x, y, ang, len, p, col = MK) { const r = ang * Math.PI / 180, x1 = x + Math.sin(r) * len, y1 = y - Math.cos(r) * len, x2 = x + Math.sin(r) * (len + 90), y2 = y - Math.cos(r) * (len + 90);
  return dr(`M${x} ${y} L${x1} ${y1}`, p, col, 22) + dr(`M${x} ${y} L${x1} ${y1}`, p, BD, 9) + dr(`M${x1} ${y1} L${x2} ${y2}`, p * 1.5 - .5, col, 40); }
function spark(x, y, t, s = 1) { let o = `<g transform="translate(${x} ${y}) scale(${s})">`;
  for (let i = 0; i < 9; i++) { const a = i * Math.PI / 4.5 + t * .7, r = 50 + 16 * Math.sin(t * 31 + i); o += `<path d="M${Math.cos(a) * 20} ${Math.sin(a) * 20} L${Math.cos(a) * r} ${Math.sin(a) * r}" stroke="#F2A900" stroke-width="7" stroke-linecap="round"/>`; }
  return o + `<circle r="20" fill="#F2A900"/><circle r="10" fill="#fff"/></g>`; }
function face(x, y, p, sad) { return dr(`M${x + 60} ${y} a60 60 0 1 0 -120 0 a60 60 0 1 0 120 0 M${x - 25} ${y - 15} l0 6 M${x + 25} ${y - 15} l0 6 ` + (sad ? `M${x - 28} ${y + 32} q28 -26 56 0` : `M${x - 28} ${y + 18} q28 26 56 0`), p, sad ? RDm : MK, 8); }
function xmark(x, y, p, s = 1) { return dr(`M${x - 60 * s} ${y - 60 * s} L${x + 60 * s} ${y + 60 * s} M${x + 60 * s} ${y - 60 * s} L${x - 60 * s} ${y + 60 * s}`, p, RDm, 16); }
function check(x, y, p, s = 1) { return dr(`M${x - 50 * s} ${y} L${x - 12 * s} ${y + 40 * s} L${x + 60 * s} ${y - 60 * s}`, p, GRm, 18); }
// checklist: items [label, word idx to write, word idx to tick]
function checklist(t, k, items, y0 = 560, gap = 220, size = 66) { let o = ''; items.forEach(([lab, a, b], i) => { const y = y0 + i * gap;
  o += dr(`M120 ${y - 80} L220 ${y - 80} L220 ${y + 20} L120 ${y + 20} Z`, D(t, W(k, a) - .2, .4), MK, 9) + hw(270, y, lab, size, D(t, W(k, a), .7), MK, 'start') + dr(`M135 ${y - 30} L170 ${y + 5} L240 ${y - 110}`, D(t, W(k, b) + .1, .35), GRm, 16); }); return o; }
// bead seen from the side on a plate line, ripples drawn left to right
function beadSide(x0, x1, y, p, h = 40) { if (p <= 0) return ''; const x = mix(x0, x1, p); let o = `<path d="M${x0} ${y} Q${x0} ${y - h} ${x0 + 30} ${y - h} L${x - 30} ${y - h} Q${x} ${y - h} ${x} ${y} Z" fill="${RDm}" opacity=".25" stroke="${MK}" stroke-width="6"/>`;
  for (let xx = x0 + 30; xx < x - 20; xx += 34) o += `<path d="M${xx} ${y - h + 4} q14 ${h / 2} 0 ${h - 6}" stroke="${MK}" stroke-width="4" fill="none"/>`; return o; }
