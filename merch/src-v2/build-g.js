const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs');
const SP='/tmp/claude-0/-home-user-DASHBOARD-CASE-STUDIES/573ba59d-e5f2-5406-845c-e9df8bbc9145/scratchpad', R='/home/user/rockumentary-bangalore/', OUTN=process.argv[2]||'rockumentary-poster-v4';
const PALS={
 night:{land:'#1f2336',park:'#2e6b4a',hatch:'#5fb37a',water:'#2f6fd1',rail:'#8a8fa6',casing:'#0b0c10',minor:'#b9b2a3',major:'#efe6d0',label:'#f3e9d2',lstroke:'#0b0c10'},
 mono:{land:'#1b1c23',park:'#262b29',hatch:'#353c37',water:'#25334a',rail:'#55576a',casing:'#0b0c10',minor:'#44465a',major:'#8d8fa0',label:'#a7a9b8',lstroke:'#0b0c10'},
 paper:{land:'#ece2cb',park:'#c3cf9f',hatch:'#a5b47f',water:'#9cbbcc',rail:'#9a8c78',casing:'#8a7660',minor:'#fbf6ea',major:'#ffffff',label:'#6b5a45',lstroke:'#ece2cb'},
 sage:{land:'#c8cda4',park:'#a2b276',hatch:'#87985c',water:'#94b4b6',rail:'#6f6a52',casing:'#6f6a52',minor:'#eeead8',major:'#fbf8ee',label:'#4f4c3a',lstroke:'#c8cda4'}};
PALS.retro={land:'#231b17',park:'#3f4a26',hatch:'#5f6d34',water:'#2f6b6e',rail:'#7a6a58',casing:'#120d0b',minor:'#6d5e4f',major:'#ecd9b4',label:'#f1e2c2',lstroke:'#120d0b',ui:{INK:'#140f0d',CREAM:'#f1e2c2',BG:'#1c1512',YEL:'#E9B03B'},eras:['#E9B03B','#E0742F','#C73A35','#9B5A9E','#2F9E94','#5B8FC7']};
PALS.punk={land:'#151515',park:'#1f2a1d',hatch:'#2f4a2b',water:'#1b2f52',rail:'#555555',casing:'#000000',minor:'#3b3b3b',major:'#ebe5d8',label:'#ebe5d8',lstroke:'#000000',ui:{INK:'#000000',CREAM:'#f2ede2',BG:'#0d0d0d',YEL:'#FFE000'},eras:['#FFE000','#FF7A00','#FF2E4D','#B04DFF','#1EA7FF','#19E3A6']};
PALS.bright={land:'#1f2336',park:'#2f8a55',hatch:'#6fcf92',water:'#2f6fd1',rail:'#8a8fa6',casing:'#0b0c10',minor:'#c9c2b2',major:'#f6eedb',label:'#f3e9d2',lstroke:'#0b0c10',ui:{INK:'#000000',CREAM:'#f2ede2',BG:'#1a1d2c',YEL:'#FFE000'},eras:['#FFE000','#FF7A00','#FF2E4D','#B04DFF','#1EA7FF','#19E3A6']};
const PALN=process.argv[3]||'night';
const D=JSON.parse(fs.readFileSync(SP+'/v2/data-2000s.json','utf8'));
D.places.forEach(p=>{p.href=p.img?'data:image/jpeg;base64,'+fs.readFileSync(R+p.img).toString('base64'):'';});
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1250,height:1710}});
 await p.route('https://unpkg.com/**',r=>r.fulfill({path:SP+'/ml/package/dist/'+r.request().url().split('/dist/')[1]}));
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+SP+'/v2/map-f.html'); await p.waitForSelector('body[data-ready]',{timeout:180000});
 await p.evaluate(()=>Promise.all(['400 14px "Roboto Condensed"','500 14px "Roboto Condensed"','700 14px "Roboto Condensed"','900 14px "Roboto Condensed"','800 14px "Roboto Slab"','900 14px "Roboto Slab"'].map(f=>document.fonts.load(f))));
 const svg=await p.evaluate(({D,PAL})=>{
  const W=1587,H=2245,M=22,U=PAL.ui||{},INK=U.INK||'#0b0c10',CREAM=U.CREAM||'#f3e9d2',BG=U.BG||'#23263a',YEL=U.YEL||'#FFD54A',ERAS=PAL.eras?D.ERAS.map((e,i)=>[e[0],PAL.eras[i]]):D.ERAS;
  const f=n=>Math.round(n*10)/10, esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const cv=document.createElement('canvas').getContext('2d');
  const wrap=(t,font,w)=>{cv.font=font;const out=[];let cur='';t.split(' ').forEach(x=>{const tr=cur?cur+' '+x:x;if(cv.measureText(tr).width>w&&cur){out.push(cur);cur=x;}else cur=tr;});if(cur)out.push(cur);return out;};
  const tspans=(lines,x,lh)=>lines.map((l,i)=>`<tspan x="${x}" dy="${i?lh:0}">${esc(l)}</tspan>`).join('');
  // ---------- layout ----------
  const SWD=140, BW=(W-2*M-14*6)/15, BH=150, DSH=162, TOP=214;
  const DSY=H-M-DSH, BY=DSY-14-BH, X0=M+SWD+14, MW=W-2*M-2*SWD-28, Y0=TOP, MH=BY-14-TOP, CY=DSY, CH=DSH;
  const SN=15, SG=8, SH=(MH-(SN-1)*SG)/SN, TW=BW, TH=BH;
  const slots=[];
  for(let j=0;j<SN;j++)slots.push([M,TOP+j*(SH+SG),SWD,SH,'tcs']);
  const BN=D.places.length-2*SN, BW2=(W-2*M-(BN-1)*8)/BN;for(let i=0;i<BN;i++)slots.push([M+i*(BW2+8),BY,BW2,BH,'tcb']);
  for(let j=SN-1;j>=0;j--)slots.push([W-M-SWD,TOP+j*(SH+SG),SWD,SH,'tcs']);
  // ---------- map vectors ----------
  const pr=c=>{const q=map.project(c);return f(q.x)+','+f(q.y);};
  const lineD=g=>{const L=g.type==='LineString'?[g.coordinates]:g.type==='MultiLineString'?g.coordinates:[];return L.map(l=>'M'+l.map(pr).join('L')).join('');};
  const polyD=g=>{const P=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];return P.map(r=>r.map(l=>'M'+l.map(pr).join('L')+'Z').join('')).join('');};
  const q=id=>map.queryRenderedFeatures({layers:[id]}), polys=id=>q(id).map(x=>polyD(x.geometry)).join(''), lines=id=>q(id).map(x=>lineD(x.geometry)).join('');
  const z=map.getZoom(), rw=k=>{const t=(Math.pow(1.5,z-14)-1)/(Math.pow(1.5,3)-1);return f(3*k+9*k*t);};
  const parkD=polys('park')+polys('green');
  let HATCH='';for(let c=-MH;c<MW+20;c+=12)HATCH+=`M${c} ${MH}L${c+MH} 0`;
  let STR='';for(let c=-70;c<110;c+=11.3)STR+=`M${f(c)} 70L${f(c+70)} 0`;
  // pins
  const inside=[],out=[];
  D.places.forEach(p=>{const c=map.project([p.lng,p.lat]);p.x=p.ox=c.x;p.y=p.oy=c.y;(c.x>18&&c.x<MW-18&&c.y>18&&c.y<MH-18?inside:out).push(p);});
  for(let it=0;it<300;it++)for(let i=0;i<inside.length;i++)for(let j=i+1;j<inside.length;j++){const a=inside[i],bb=inside[j];let dx=bb.x-a.x,dy=bb.y-a.y,d=Math.hypot(dx,dy)||.1;if(d<33){const m=(33-d)/2;dx/=d;dy/=d;a.x-=dx*m;a.y-=dy*m;bb.x+=dx*m;bb.y+=dy*m;}}
  let leaders='';inside.forEach(p=>{if(Math.hypot(p.x-p.ox,p.y-p.oy)>3)leaders+=`<line x1="${f(p.ox)}" y1="${f(p.oy)}" x2="${f(p.x)}" y2="${f(p.y)}" stroke="${INK}" stroke-width="4"/><line x1="${f(p.ox)}" y1="${f(p.oy)}" x2="${f(p.x)}" y2="${f(p.y)}" stroke="${CREAM}" stroke-width="1.6"/><circle cx="${f(p.ox)}" cy="${f(p.oy)}" r="3.2" fill="${CREAM}" stroke="${INK}" stroke-width="1.4"/>`;});
  const vinyl=(x,y,c,n,r)=>`<g><circle cx="${f(x+2.5)}" cy="${f(y+2.5)}" r="${r}" fill="#000" fill-opacity=".6"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${INK}" stroke="${CREAM}" stroke-width="1.2"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r*.8)}" fill="none" stroke="#3a3d4f" stroke-width=".8"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r*.68)}" fill="none" stroke="#3a3d4f" stroke-width=".8"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r*.56)}" fill="${c}"/><text x="${f(x)}" y="${f(y+r*.26)}" text-anchor="middle" font-family="Roboto Condensed" font-weight="900" font-size="${f(r*.74)}" fill="${INK}">${n}</text></g>`;
  const pins=inside.map(p=>vinyl(p.x,p.y,ERAS[p.e][1],p.n,15.5)).join('');
  const placed=inside.map(p=>({x:p.x-18,y:p.y-18,w:36,h:36}));cv.font='700 14px "Roboto Condensed"';
  const chips=out.map(p=>{const km=Math.round(Math.hypot((p.lat-12.9716)*111,(p.lng-77.5946)*108));const dx=p.x-MW/2,dy=p.y-MH/2;
   const ar=Math.abs(dx)/MW>Math.abs(dy)/MH?(dx>0?'→':'←'):(dy>0?'↓':'↑');const t=`${p.name} · ${km} km ${ar}`;const w=cv.measureText(t).width+46,h=28;
   let x=Math.min(Math.max(p.x-w/2,12),MW-w-12),y=Math.min(Math.max(p.y-h/2,12),MH-h-40);
   for(let k=0;k<20;k++){if(!placed.some(o=>x<o.x+o.w&&o.x<x+w&&y<o.y+o.h+6&&o.y<y+h+6))break;y+=(p.y>MH/2?-1:1)*(h+8);}placed.push({x,y,w,h});
   const sw=30;return `<g><rect x="${f(x+3)}" y="${f(y+3)}" width="${f(w)}" height="${h}" fill="#000" fill-opacity=".7"/><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${h}" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><rect x="${f(x)}" y="${f(y)}" width="${sw}" height="${h}" fill="${ERAS[p.e][1]}" stroke="${INK}" stroke-width="2"/><line x1="${f(x+sw)}" y1="${f(y+3)}" x2="${f(x+sw)}" y2="${f(y+h-3)}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="2.5 2.5"/><circle cx="${f(x+sw)}" cy="${f(y)}" r="5" fill="${PAL.land}" stroke="${INK}" stroke-width="1.6"/><circle cx="${f(x+sw)}" cy="${f(y+h)}" r="5" fill="${PAL.land}" stroke="${INK}" stroke-width="1.6"/><text x="${f(x+sw/2)}" y="${f(y+18.5)}" text-anchor="middle" font-family="Roboto Slab" font-weight="900" font-size="13" fill="${INK}">${p.n}</text><text x="${f(x+sw+9)}" y="${f(y+19)}" font-family="Roboto Condensed" font-weight="700" font-size="14" fill="${INK}">${esc(t)}</text></g>`;}).join('');
  const AREAS=[["CANTONMENT",77.6150,12.9815,-6],["CUBBON PARK",77.5925,12.9770,-8],["RICHMOND TOWN",77.6060,12.9585,4],["ULSOOR",77.6215,12.9895,-5],["SHIVAJINAGAR",77.6040,12.9900,-3],["MG ROAD",77.6120,12.9768,-4],["BRIGADE RD",77.6092,12.9668,-84],["JAYAMAHAL",77.5990,12.9985,3]];
  const areas=AREAS.map(([t,lng,lat,r])=>{const c=map.project([lng,lat]);return `<text x="${f(c.x)}" y="${f(c.y)}" transform="rotate(${r} ${f(c.x)} ${f(c.y)})" text-anchor="middle" dominant-baseline="central">${t}</text>`;}).join('');
  // ---------- tiles ----------
  const tiles=D.places.map((p,i)=>{const [x,y,tw,th,cid]=slots[i],c=ERAS[p.e][1],side=cid==='tcs';
   const nf=side?12.5:12.5, wf=side?10.5:10.5;
   const nm=wrap(p.name,`700 ${nf}px "Roboto Condensed"`,tw-12).slice(0,2), why=wrap(p.why,`500 ${wf}px "Roboto Condensed"`,tw-12).slice(0,side?2:3);
   const bh=7+nm.length*(nf+0.5)+why.length*(wf+1.2)+5, by=th-bh, br=side?10.5:12;
   const ph=p.href?`<image width="${f(tw)}" height="${f(by)}" preserveAspectRatio="xMidYMid slice" xlink:href="${p.href}"/>`
     :`<rect width="${f(tw)}" height="${f(by)}" fill="${c}"/><path d="${STR}" stroke="${INK}" stroke-width="2" fill="none" transform="scale(1.4)"/><rect x="${f(tw/2-44)}" y="${f(by/2-9)}" width="88" height="18" fill="${CREAM}" stroke="${INK}" stroke-width="1.3"/><text x="${f(tw/2)}" y="${f(by/2+3.8)}" text-anchor="middle" font-family="Roboto Condensed" font-weight="700" font-size="10" letter-spacing=".6" fill="${INK}">PHOTO WANTED</text>`;
   return `<g id="Photo_${p.n}" transform="translate(${f(x)} ${f(y)})"><rect x="3.5" y="3.5" width="${f(tw)}" height="${f(th)}" fill="#000"/><g clip-path="url(#${cid})">${ph}<rect y="${f(by)}" width="${f(tw)}" height="${f(bh)}" fill="${c}"/><line x1="0" y1="${f(by)}" x2="${f(tw)}" y2="${f(by)}" stroke="${INK}" stroke-width="2.2"/></g><rect x="1.1" y="1.1" width="${f(tw-2.2)}" height="${f(th-2.2)}" fill="none" stroke="${INK}" stroke-width="2.2"/>
<circle cx="${br+4}" cy="${br+4}" r="${br}" fill="${CREAM}" stroke="${INK}" stroke-width="2.2"/><text x="${br+4}" y="${f(br+4+br*0.36)}" text-anchor="middle" font-family="Roboto Slab" font-weight="900" font-size="${f(br*1.02)}" fill="${INK}">${p.n}</text>
<text y="${f(by+7+nf)}" font-family="Roboto Condensed" font-weight="700" font-size="${nf}" fill="${INK}">${tspans(nm,6,nf+0.5)}</text><text y="${f(by+7+nf+nm.length*(nf+0.5)-0.5)}" font-family="Roboto Condensed" font-weight="500" font-size="${wf}" fill="${INK}">${tspans(why,6,wf+1.2)}</text></g>`;}).join('\n');
  // start: an admit-one ticket in the title band
  const sT='Start at photo 1, top left ↓  Down the left side, along the bottom, then up the right: 1 to 42.';cv.font='600 14px "Roboto Condensed"';const sw2=cv.measureText(sT).width+24;
  const start=`<g id="Start_here" transform="translate(${M} 168)"><rect x="3" y="3" width="${f(110+sw2)}" height="32" fill="#000"/><rect width="110" height="32" fill="${INK}" stroke="${YEL}" stroke-width="2"/><text x="55" y="21" text-anchor="middle" font-family="Roboto Condensed" font-weight="900" font-size="13" letter-spacing="2.2" fill="${YEL}">ADMIT ONE</text><rect x="110" width="${f(sw2)}" height="32" fill="${YEL}" stroke="${INK}" stroke-width="2"/><line x1="110" y1="4" x2="110" y2="28" stroke="${INK}" stroke-width="1.6" stroke-dasharray="3 3"/><text x="122" y="21" font-family="Roboto Condensed" font-weight="600" font-size="14" fill="${INK}">${esc(sT)}</text></g>`;
  // ---------- title & intro ----------
  const introW=W-M-938, ix=W-M-introW;
  const l1=wrap(D.intro[0],'800 25px "Roboto Slab"',introW), l2=wrap(D.intro[1],'400 17px "Roboto Condensed"',introW);
  const RX=826,RY=108,RR=98;let grooves='';for(let r=44;r<RR-4;r+=5)grooves+=`<circle cx="${RX}" cy="${RY}" r="${r}" fill="none" stroke="#2c2f40" stroke-width="1"/>`;
  const record=`<g id="Record"><circle cx="${RX+5}" cy="${RY+5}" r="${RR}" fill="#000" fill-opacity=".5"/><circle cx="${RX}" cy="${RY}" r="${RR}" fill="${INK}" stroke="#3a3d4f" stroke-width="1.5"/>${grooves}<path d="M${RX} ${RY}L${RX+RR*Math.cos(-1.1)} ${RY+RR*Math.sin(-1.1)}A${RR} ${RR} 0 0 1 ${RX+RR*Math.cos(-0.55)} ${RY+RR*Math.sin(-0.55)}Z" fill="#ffffff" fill-opacity=".07"/>
<circle cx="${RX}" cy="${RY}" r="40" fill="${YEL}" stroke="${INK}" stroke-width="2"/><text x="${RX}" y="${RY-14}" text-anchor="middle" font-family="Roboto Condensed" font-weight="900" font-size="10" letter-spacing="1.2" fill="${INK}">SIDE A</text><text x="${RX}" y="${RY-4}" text-anchor="middle" font-family="Roboto Condensed" font-weight="700" font-size="7.5" letter-spacing=".6" fill="${INK}">1930s – 2000s</text><text x="${RX}" y="${RY+19}" text-anchor="middle" font-family="Roboto Slab" font-weight="900" font-size="12" fill="${INK}">45 RPM</text><text x="${RX}" y="${RY+29}" text-anchor="middle" font-family="Roboto Condensed" font-weight="700" font-size="7.5" letter-spacing=".8" fill="${INK}">8 DECADES</text><circle cx="${RX}" cy="${RY}" r="4" fill="${BG}"/></g>`;
  const title=record+`<g id="Title"><text x="${M+4}" y="50" font-family="Roboto Condensed" font-weight="700" font-size="17" letter-spacing="3" fill="${YEL}">BANGALORE'S ROCK MAP · 1930s TO 2000s</text>
<text x="${M}" y="138" font-family="Roboto Slab" font-weight="900" font-size="86" letter-spacing="-1" fill="${CREAM}">ROCKUMENTARY</text>
</g>
<g id="Intro" fill="${CREAM}"><text y="50" font-family="Roboto Slab" font-weight="800" font-size="25">${tspans(l1,ix,29)}</text><text y="${50+l1.length*29+8}" font-family="Roboto Condensed" font-weight="400" font-size="17">${tspans(l2,ix,22)}</text></g>`;
  // ---------- chapters as gig tickets (the key) ----------
  const QW=158, cw=(W-2*M-6*12-QW)/6, chh=CH, SW=38;
  const chap=D.CH.map(([t,body],i)=>{const cx=M+i*(cw+12), cy=CY;const c=ERAS[i][1];
    const tl=wrap(t,'800 16px "Roboto Slab"',cw-SW-22).slice(0,2), bl=wrap(body,'400 12.5px "Roboto Condensed"',cw-SW-22).slice(0,5);
    return `<g id="Ticket_${i+1}"><rect x="${f(cx+4)}" y="${f(cy+4)}" width="${f(cw)}" height="${f(chh)}" fill="#000"/><rect x="${f(cx)}" y="${f(cy)}" width="${f(cw)}" height="${f(chh)}" fill="${CREAM}" stroke="${INK}" stroke-width="2.2"/>
<rect x="${f(cx)}" y="${f(cy)}" width="${SW}" height="${f(chh)}" fill="${c}" stroke="${INK}" stroke-width="2.2"/><line x1="${f(cx+SW)}" y1="${f(cy+8)}" x2="${f(cx+SW)}" y2="${f(cy+chh-8)}" stroke="${INK}" stroke-width="1.8" stroke-dasharray="4 4"/>
<circle cx="${f(cx+SW)}" cy="${f(cy)}" r="6.5" fill="${BG}" stroke="${INK}" stroke-width="2.2"/><circle cx="${f(cx+SW)}" cy="${f(cy+chh)}" r="6.5" fill="${BG}" stroke="${INK}" stroke-width="2.2"/>
<text transform="translate(${f(cx+SW/2+4.5)} ${f(cy+chh/2)}) rotate(-90)" text-anchor="middle" font-family="Roboto Condensed" font-weight="900" font-size="12.5" letter-spacing="2" fill="${INK}">ADMIT ONE</text>
<text x="${f(cx+SW+11)}" y="${f(cy+20)}" font-family="Roboto Condensed" font-weight="900" font-size="11" letter-spacing="1.3" fill="${INK}">${esc(ERAS[i][0].toUpperCase())} · PHOTOS ${D.RNG[i][0]}–${D.RNG[i][1]}</text>
<text y="${f(cy+40)}" font-family="Roboto Slab" font-weight="800" font-size="16" fill="${INK}">${tspans(tl,f(cx+SW+11),18)}</text>
<text y="${f(cy+40+tl.length*18+3)}" font-family="Roboto Condensed" font-weight="400" font-size="12.5" fill="#2b2d3d">${tspans(bl,f(cx+SW+11),14.6)}</text></g>`;}).join('');
  const QRD='M0 0.5h7m4 0h4m1 0h1m1 0h2m2 0h3m1 0h7M0 1.5h1m5 0h1m2 0h2m1 0h7m3 0h1m1 0h1m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h2m1 0h3m5 0h1m1 0h2m3 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h1m2 0h1m2 0h1m2 0h1m4 0h1m1 0h1m1 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h1m3 0h1m2 0h1m1 0h7m2 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h2m4 0h2m1 0h1m3 0h1m2 0h1m1 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m1 0h3m1 0h3m1 0h2m1 0h2M0 8.5h1m1 0h5m3 0h1m2 0h2m2 0h1m5 0h2m1 0h5M1 9.5h1m3 0h1m2 0h1m7 0h1m1 0h4m1 0h1m2 0h2m1 0h4M1 10.5h1m4 0h1m4 0h2m2 0h2m3 0h1m7 0h1m1 0h2M0 11.5h2m1 0h3m2 0h2m2 0h1m1 0h1m5 0h2m1 0h1m2 0h1m1 0h3m1 0h1M0 12.5h1m1 0h6m4 0h1m2 0h1m1 0h1m2 0h1m1 0h4m1 0h1m1 0h1m1 0h2M0 13.5h3m4 0h1m3 0h1m1 0h2m1 0h2m1 0h2m2 0h1m2 0h1m2 0h4M0 14.5h2m4 0h1m6 0h1m1 0h2m1 0h1m1 0h1m1 0h1m2 0h2m3 0h2M10 15.5h2m2 0h3m3 0h2m2 0h3m1 0h3M2 16.5h3m1 0h1m6 0h2m2 0h1m2 0h1m1 0h1m1 0h2m1 0h2m3 0h1M1 17.5h1m1 0h1m3 0h3m1 0h2m3 0h1m1 0h4m1 0h1m1 0h3m1 0h2m1 0h1M0 18.5h1m2 0h5m3 0h1m1 0h6m2 0h2m4 0h2m1 0h2M2 19.5h2m1 0h1m3 0h3m2 0h1m1 0h1m4 0h2m2 0h1m1 0h5M0 20.5h4m1 0h3m1 0h3m1 0h1m3 0h4m2 0h3m1 0h3m1 0h1M0 21.5h1m3 0h1m2 0h1m1 0h1m1 0h1m1 0h2m1 0h6m1 0h1m2 0h2m2 0h1m1 0h1M0 22.5h1m1 0h1m1 0h1m1 0h2m3 0h5m1 0h1m2 0h1m1 0h1m6 0h3M0 23.5h1m1 0h2m1 0h1m1 0h3m3 0h4m2 0h5m1 0h6M0 24.5h1m4 0h3m1 0h2m2 0h1m1 0h1m1 0h3m2 0h1m1 0h6m1 0h2M8 25.5h2m1 0h1m1 0h2m1 0h5m3 0h1m3 0h1m1 0h1m1 0h1M0 26.5h7m5 0h1m2 0h1m1 0h1m4 0h3m1 0h1m1 0h1m1 0h2M0 27.5h1m5 0h1m1 0h1m4 0h1m4 0h1m1 0h5m3 0h4M0 28.5h1m1 0h3m1 0h1m1 0h2m2 0h1m2 0h3m4 0h1m1 0h6m1 0h2M0 29.5h1m1 0h3m1 0h1m1 0h4m2 0h1m1 0h5m1 0h1m1 0h2m2 0h1m1 0h3M0 30.5h1m1 0h3m1 0h1m1 0h3m1 0h1m2 0h1m1 0h1m2 0h2m4 0h2M0 31.5h1m5 0h1m2 0h1m1 0h1m1 0h1m1 0h1m3 0h1m1 0h2m2 0h2m1 0h3M0 32.5h7m1 0h1m1 0h3m3 0h1m3 0h1m1 0h3m1 0h2m1 0h1m1 0h1', QV=33, qs=112/QV, qx=W-M-QW, qy=CY;
  const qrcard=`<g id="Sources_QR"><rect x="${f(qx+4)}" y="${f(qy+4)}" width="${QW}" height="${f(CH)}" fill="#000"/><rect x="${f(qx)}" y="${f(qy)}" width="${QW}" height="${f(CH)}" fill="${YEL}" stroke="${INK}" stroke-width="2.2"/>
<text x="${f(qx+QW/2)}" y="${f(qy+19)}" text-anchor="middle" font-family="Roboto Condensed" font-weight="900" font-size="12" letter-spacing="1.4" fill="${INK}">SOURCES &amp; CREDITS</text>
<rect x="${f(qx+QW/2-60)}" y="${f(qy+27)}" width="120" height="120" fill="#ffffff" stroke="${INK}" stroke-width="2"/><g transform="translate(${f(qx+QW/2-56)} ${f(qy+31)}) scale(${qs})"><path d="${QRD}" stroke="#000" stroke-width="1" shape-rendering="crispEdges" fill="none"/></g>
<text x="${f(qx+QW/2)}" y="${f(qy+CH-4)}" text-anchor="middle" font-family="Roboto Condensed" font-weight="700" font-size="9.5" fill="${INK}">Scan for every photo credit</text></g>`;
  const chapters=`<g id="Decade_tickets">${chap}</g>`+qrcard;
  // ---------- assemble ----------
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="420mm" height="594mm" viewBox="0 0 ${W} ${H}">
<defs><clipPath id="mapclip"><rect width="${MW}" height="${MH}"/></clipPath><clipPath id="parkclip"><path d="${parkD}"/></clipPath><clipPath id="tcs"><rect width="${SWD}" height="${f(SH)}"/></clipPath><clipPath id="tcb"><rect width="${f(BW2)}" height="${BH}"/></clipPath><clipPath id="phc"><rect x="6" y="6" width="${TW-12}" height="88"/></clipPath></defs>
<rect id="Background" width="${W}" height="${H}" fill="${BG}"/>
${title}
<g id="Map"><rect x="${X0+5}" y="${Y0+5}" width="${MW}" height="${MH}" fill="#000"/><g transform="translate(${X0} ${Y0})"><g clip-path="url(#mapclip)">
<rect id="Land" width="${MW}" height="${MH}" fill="${PAL.land}"/>
<g id="Parks"><path d="${parkD}" fill="${PAL.park}"/><g clip-path="url(#parkclip)"><path d="${HATCH}" stroke="${PAL.hatch}" stroke-width="1.6" fill="none"/></g></g>
<path id="Water" d="${polys('water')}" fill="${PAL.water}"/>
<path id="Rail" d="${lines('rail')}" fill="none" stroke="${PAL.rail}" stroke-width="1.4" stroke-dasharray="3 2"/>
<g id="Roads" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${lines('rmc')}" stroke="${PAL.casing}" stroke-width="${rw(0.9)}"/><path d="${lines('rMc')}" stroke="${PAL.casing}" stroke-width="${rw(1.9)}"/><path d="${lines('rm')}" stroke="${PAL.minor}" stroke-width="${rw(0.5)}"/><path d="${lines('rM')}" stroke="${PAL.major}" stroke-width="${rw(1.3)}"/></g>
<g id="Area_names" font-family="Roboto Condensed" font-weight="700" font-size="21" letter-spacing="3" fill="${PAL.label}" fill-opacity=".85" stroke="${PAL.lstroke}" stroke-width="4" paint-order="stroke">${areas}</g>
<g id="Leader_lines">${leaders}</g><g id="Pins">${pins}</g><g id="Off_map_places">${chips}</g>
<g id="Map_credit"><rect x="${MW-330}" y="${MH-30}" width="318" height="20" rx="10" fill="${INK}" fill-opacity=".85"/><text x="${MW-171}" y="${MH-16}" text-anchor="middle" font-family="Roboto Condensed" font-weight="500" font-size="12" fill="${CREAM}">Map data © OpenStreetMap contributors · OpenFreeMap</text></g>
</g><rect width="${MW}" height="${MH}" fill="none" stroke="${INK}" stroke-width="4"/></g></g>
${chapters}
${start}
<g id="Photos">
${tiles}</g>
</svg>`;},{D,PAL:PALS[PALN]});
 const OUT=OUTN+(PALN==='night'?'':'-'+PALN);fs.writeFileSync(R+'merch/'+OUT+'.svg',svg);console.log('svg MB',(svg.length/1e6).toFixed(1));
 const q=await b.newPage({viewport:{width:1587,height:2245}});
 await q.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;900&family=Roboto+Slab:wght@800;900&display=swap" rel="stylesheet"><style>@page{size:420mm 594mm;margin:0}body{margin:0}svg{display:block;width:1587px;height:2245px}@media print{svg{width:420mm;height:594mm}}</style></head><body>${svg.replace(/^<\?xml[^>]*>/,'')}</body></html>`);
 await q.evaluate(()=>document.fonts.ready);await q.waitForTimeout(1500);q.setDefaultTimeout(400000);
 await q.screenshot({path:R+'merch/'+OUT+'-preview.png'});
 await q.pdf({path:R+'merch/'+OUT+'.pdf',width:'420mm',height:'594mm',printBackground:true});
 console.log('pdf MB',(fs.statSync(R+'merch/'+OUT+'.pdf').size/1e6).toFixed(1));await b.close();
})();
