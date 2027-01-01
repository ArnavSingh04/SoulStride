// Build the offline inspection page from the matching release sources. No network calls.
const fs=require('node:fs'),out=process.argv[2];
const rows=JSON.parse(fs.readFileSync('sources/study/language-audit.json','utf8')),c=JSON.parse(fs.readFileSync('sources/study/coverage.json','utf8'));
const build=process.argv[3];
if(!out||!/^\d+$/.test(build||''))throw Error('Supply output path and numeric preview build');
if(rows.manifest!==c.manifest||JSON.stringify(rows.counts)!==JSON.stringify(c.totals)||rows.perAng.length!==1430)throw Error('Audit and release disagree');
const manifests=JSON.stringify(rows.perAng);
const scripts=JSON.stringify(c.scripts);
const totals=JSON.stringify(c.totals);
fs.writeFileSync(out,`<!doctype html><html lang="en"><meta charset="UTF-8"><title>SoulStride · Reader coverage</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f5ee;color:#163634;font:16px/1.5 system-ui,sans-serif}main{max-width:1080px;margin:auto;padding:clamp(16px,4vw,48px)}nav,form,header,.stats{display:flex;gap:16px;align-items:center;flex-wrap:wrap}nav{justify-content:space-between;color:#106458;font-weight:700}a{color:#006456}h1,h2{letter-spacing:-.04em;line-height:1.2}h1{font:clamp(35px,6vw,67px)/1.1 Georgia,serif;letter-spacing:-.04em;margin:40px 0 14px}p{max-width:76ch}form{padding:12px 0}input,button{padding:10px 14px;border:1px solid #8caaa5;background:white;font:inherit;border-radius:8px;color:#123631}input{width:96px}button{cursor:pointer}button:hover,button:focus{background:#dbf1e4}button:disabled{opacity:.5;cursor:default}.stats{margin:22px 0}.stats div{flex:1;min-width:150px;background:#0d443e;color:white;padding:16px 22px;border-radius:14px}.stats strong{display:block;font-size:30px;color:#ffda8b}.panel{padding:clamp(10px,3vw,25px);background:white;border-radius:16px;margin:20px 0}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{border-bottom:1px solid #d9e4e0;text-align:right;padding:12px 6px;overflow-wrap:anywhere}tr>:first-child{text-align:left}.bar{height:6px;background:#ecefe9;border-radius:5px;margin-top:6px;display:block}.bar i{display:block;height:100%;border-radius:inherit;background:#0d7568}.meta{font-size:14px;color:#43605e}.ink{font-weight:bold;color:#8c4b0d}summary{cursor:pointer;padding:8px 0}footer{font-size:13px;word-break:break-word}small{display:block}</style>
<main><nav><span>SoulStride &nbsp; / &nbsp; Android Preview ${build}</span><a href="index.html">Device gallery ↗</a></nav>
<h1>Reader coverage</h1><p>All 1,430 Angs are navigable. Translations and explanatory notes are in progress. The counts below include existing material and provisional SoulStride readings. They exclude hidden-script fallbacks, missing-text notices and drafts awaiting review.</p>
<div class="stats"><div><strong>60,555</strong>source occurrences</div><div><strong>5,471</strong>readings</div><div><strong>301</strong>Stories</div></div>
<section class="panel"><header><h2 id="title">Whole scripture</h2><span id="summary" role="status"></span></header>
<form id="find"><label>Ang <input type="number" min="1" max="1430" step="1" value="473" required></label><button type="submit">Look up</button><button id="prev" type="button">Previous</button><button id="next" type="button">Next</button><button id="all" type="button">All Angs</button></form>
<div id="shortcuts"></div>
<table><thead><tr><th>Language</th><th>Translation</th><th>Meaning</th></tr></thead><tbody></tbody></table>
<p class="meta" id="scripts"></p><div id="status" class="ink"></div></section>
<h2>Where work remains</h2>
<p>Each range contains at least one gap on each Ang. A single missing line makes the Ang incomplete. The ranges are the same in English, Hindi and Punjabi for this build.</p>
<p><b>Translation</b> &nbsp; ${rows.incompleteAngs.enTranslation.join(', ')}</p>
<p><b>Meaning</b> &nbsp; ${rows.incompleteAngs.enMeaning.join(', ')}</p>
<details><summary>How the counts were verified</summary>
<p>Each occurrence was compared with the pinned edition by its position, ID and original text. Each Reader layer was then tested separately. The same original may occur more than once in a different context. The tests count each location once. No shared paragraph was counted as a collection of independent line translations.</p>
<p>The source includes one historical English translation and 6,507 legacy meanings in each language. The newer materials were written and reviewed using Codex and have no scholarly endorsement. Digit and script checks are mechanical. They cannot certify pronunciation or interpretation.</p>
</details>
<footer>Teaching 2.12.0 · SHA-256 ${c.manifest}</footer></main>
<script>
const rows=${manifests},total=${totals},scriptCounts=${scripts},q=s=>document.querySelector(s),input=q('input');
const fmt=n=>n.toLocaleString('en-AU');let cur=0;
function render(ang){
 cur=Number(ang);const record=cur?rows[cur-1]:[0,${c.occurrences},...total],n=record[1],counts=record.slice(2);
 if(cur)input.value=cur;
 q('#title').textContent=cur?'Ang '+cur:'Whole scripture';
 q('#summary').textContent=fmt(n)+' occurrences';
 q('#prev').disabled=cur<=1;q('#next').disabled=cur>=1430;
 const cell=v=>'<td>'+fmt(v)+' / '+fmt(n)+'<span class="bar"><i style="width:'+100*v/n+'%"></i></span><small>'+fmt(n-v)+' missing</small></td>';
 q('tbody').innerHTML=['English','Hindi','Punjabi'].map((l,i)=>'<tr><th scope="row">'+l+'</th>'+cell(counts[2*i])+cell(counts[2*i+1])+'</tr>').join('');
 q('#scripts').textContent=['Gurmukhi','Roman','Devanagari'].map((l,i)=>l+' '+fmt(cur?n:scriptCounts[i])).join(' · ');
 q('#status').textContent=counts.every(x=>x===n)?'All six prose layers resolve here. Editorial review continues.':'Some requested text is unavailable.';
}
q('#find').onsubmit=e=>{e.preventDefault();render(input.value)};q('#prev').onclick=()=>render(cur-1);q('#next').onclick=()=>render(cur+1);q('#all').onclick=()=>render(0);
for(const n of [1,2,3,12,13,14,100,101,473,929,1413,1430]){const b=document.createElement('button');b.textContent=n;b.style='margin:2px;padding:5px 10px';b.onclick=()=>render(n);q('#shortcuts').appendChild(b)}
render(0);
</script></html>`);
