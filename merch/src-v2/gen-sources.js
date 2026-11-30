const fs=require('fs'), QR=require('qrcode');
const R='/home/user/rockumentary-bangalore/', URL='https://shmod1.github.io/Rockumentary-Bangalore/sources.html';
const s=fs.readFileSync(R+'index.html','utf8');
const slice=(start)=>{const a=s.indexOf(start);return s.slice(a,s.indexOf('\n];',a)+3);};
const PLACES=eval(slice('const PLACES').replace(/^const PLACES\s*=\s*/,''));
const pre=s.slice(s.indexOf('const CITY'),s.indexOf('const STORY'));
const STORY=eval(pre+'\n'+slice('const STORY').replace(/^const STORY\s*=\s*/,'(').replace(/;\s*$/,'')+')');
const D=JSON.parse(fs.readFileSync(R+'merch/src-v2/data-2000s.json','utf8'));
const esc=t=>String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// text sources from story steps up to 2009
const seen=new Map();
STORY.forEach(st=>{const y=st.year||0; if(y>2009)return; [st.source,...[].concat(st.fact||[]).map(f=>f&&f.source)].forEach(x=>{if(x&&x.href&&!seen.has(x.href))seen.set(x.href,{text:x.text,href:x.href,year:y});});});
const srcs=[...seen.values()].sort((a,b)=>a.year-b.year);
const rows=D.places.map(q=>{const p=PLACES.find(p=>p.layer+'-'+p.n===q.key);const m=(p.media||[]).find(m=>m.src===q.img)||{};
  const cr=m.credit||'';const tbc=!q.img||/confirm/i.test(cr);
  return {n:q.n,name:q.name,dec:D.ERAS[q.e][0],col:['#FFE000','#FF7A00','#FF2E4D','#B04DFF','#1EA7FF','#19E3A6'][q.e],why:q.why,img:q.img,cap:m.caption||'',cr:!q.img?'No photo yet':cr,tbc,src:p.src||''};});
const tbcN=rows.filter(r=>r.img&&r.tbc).length;
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rockumentary Sources</title><meta name="description" content="Sources and photo credits for the Rockumentary poster: Bangalore's rock map, 1930s to 2000s.">
<link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500;700;900&family=Roboto+Slab:wght@800;900&display=swap" rel="stylesheet">
<style>
:root{--bg:#0d0d0d;--card:#f2ede2;--ink:#111;--muted:#b9b4aa;--y:#FFE000}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--card);font:400 17px/1.5 "Roboto Condensed",system-ui,sans-serif}
.wrap{max-width:980px;margin:0 auto;padding:40px 16px 64px}
.kick{font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--y);font-size:14px;margin:0}
h1{font:900 clamp(40px,9vw,76px)/1 "Roboto Slab",serif;margin:6px 0 4px;letter-spacing:-.01em}
h2{font:800 26px/1.2 "Roboto Slab",serif;margin:44px 0 14px;padding-bottom:8px;border-bottom:3px solid var(--card)}
p{margin:0 0 12px}a{color:var(--y)}.muted{color:var(--muted)}
.research{background:var(--card);color:var(--ink);border:3px solid var(--ink);box-shadow:6px 6px 0 #000;padding:18px 20px;display:flex;gap:18px;align-items:stretch}
.research .stub{background:var(--y);border-right:2px dashed var(--ink);margin:-18px 0 -18px -20px;padding:18px 10px;writing-mode:vertical-rl;transform:rotate(180deg);font-weight:900;letter-spacing:.2em;font-size:13px;text-align:center}
.research b{font-family:"Roboto Slab",serif}
ol.photos{list-style:none;padding:0;margin:0;display:grid;gap:12px}
ol.photos li{display:grid;grid-template-columns:44px 84px 1fr;gap:14px;align-items:start;background:#1a1a1a;border-left:6px solid var(--c);padding:10px 12px}
.n{width:36px;height:36px;border-radius:50%;background:var(--card);color:var(--ink);font:900 16px/36px "Roboto Slab",serif;text-align:center}
.th{width:84px;height:64px;object-fit:cover;border:2px solid #000;background:#2a2a2a;display:block}
.th.none{background:repeating-linear-gradient(45deg,var(--c) 0 6px,#111 6px 9px)}
.nm{font-weight:700;font-size:18px;line-height:1.2}.dec{font-weight:900;font-size:12px;letter-spacing:.12em;color:var(--c);text-transform:uppercase}
.why{color:var(--muted);font-size:15px}.cr{font-size:15px;margin-top:4px}
.tag{display:inline-block;font-weight:900;font-size:11px;letter-spacing:.1em;text-transform:uppercase;background:var(--y);color:#000;padding:1px 6px;margin-right:6px;vertical-align:1px}
ul.src{padding-left:20px}ul.src li{margin-bottom:8px}
.note{border:2px dashed var(--muted);padding:12px 16px;color:var(--muted);margin-top:16px}
footer{margin-top:48px;color:var(--muted);font-size:14px}
@media (max-width:560px){ol.photos li{grid-template-columns:36px 1fr}.th{display:none}.n{width:30px;height:30px;line-height:30px;font-size:14px}}
</style></head><body><main class="wrap">
<p class="kick">Bangalore's rock map · 1930s to 2000s</p>
<h1>ROCKUMENTARY</h1>
<p class="muted">Sources and photo credits for the poster. Numbers match the photos on the poster.</p>
<h2>The research</h2>
<div class="research"><div class="stub">ADMIT ONE</div><div>
<p><b>“Bangalore Rock Resonance”</b>, a presentation for the Indian Music Experience, December 2023.<br>Naresh Narasimhan, with Venkataramanan Associates and the MOD Foundation.</p>
<p style="margin:0">The poster's story, places and decades are drawn from this research, with the published sources listed below.</p></div></div>
<h2>Photos, 1 to ${rows.length}</h2>
<ol class="photos">${rows.map(r=>`<li style="--c:${r.col}"><span class="n">${r.n}</span>${r.img?`<img class="th" src="${esc(r.img)}" alt="${esc(r.name)}" loading="lazy">`:`<span class="th none"></span>`}<div><div class="dec">${esc(r.dec)}</div><div class="nm">${esc(r.name)}</div><div class="why">${esc(r.why)}</div><div class="cr">${r.tbc?`<span class="tag">${r.img?'To confirm':'Photo wanted'}</span>`:''}${/^credit to confirm\.?$/i.test(r.cr)?'':esc(r.cr)}${r.src&&!/confirm/i.test(r.src)&&!r.cr.includes(r.src.replace(/^Pic: /,''))?` <span class="muted">${r.cr&&!/^credit to confirm/i.test(r.cr)?'· ':''}Source: ${esc(r.src)}</span>`:''}</div></div></li>`).join('\n')}</ol>
<div class="note">${tbcN} photo credits are still being confirmed, and ${rows.filter(r=>!r.img).length} places have no photo yet. If you took or own one of these photos, or have a photo of a place marked “Photo wanted”, we'd love to hear from you.</div>
<h2>Published sources</h2>
<ul class="src">${srcs.map(x=>`<li><a href="${esc(x.href)}" rel="noopener">${esc(x.text)}</a></li>`).join('')}</ul>
<h2>Map</h2>
<p>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, tiles by <a href="https://openfreemap.org">OpenFreeMap</a>.</p>
<footer><p>Explore the full interactive story: <a href="./">shmod1.github.io/Rockumentary-Bangalore</a></p></footer>
</main></body></html>`;
fs.writeFileSync(R+'sources.html',html);
QR.toString(URL,{type:'svg',errorCorrectionLevel:'M',margin:0}).then(svg=>{fs.writeFileSync(process.argv[2]+'/qr.svg',svg);console.log('rows',rows.length,'tbc',tbcN,'sources',srcs.length);});
