/* Extra interactive modules for topics 8–23 */
const X={};
const $$=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const hl=s=>s.replace(/\{([^}]+)\}/g,'<span class="hl">$1</span>');
const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
function box(t,inner){const b=$$(`<div class="box xh"><h3>${t}</h3></div>`);if(typeof inner=='string')b.insertAdjacentHTML('beforeend',inner);else if(inner)b.appendChild(inner);return b}
function defBox(t){return $$(`<div class="box">${t}</div>`)}
function pills(items,cb,first=0){const w=document.createElement('div');items.forEach((t,i)=>{const b=document.createElement('button');b.className='pill';b.textContent=t;b.onclick=()=>{[...w.children].forEach(c=>c.classList.remove('on'));b.classList.add('on');cb(i)};w.appendChild(b)});setTimeout(()=>w.children[first]&&w.children[first].click(),0);return w}
/* quiz engine */
function quiz(items,title='🎯 ક્વિઝ'){const b=box(title,'');const body=document.createElement('div');body.className='qz';b.appendChild(body);let i=0,s=0;items=shuf(items);
function r(){if(i>=items.length){body.innerHTML=`<div class="score">${s==items.length?'🏆':s>=items.length/2?'🎉':'💪'}<br>${s} / ${items.length}</div><p style="text-align:center">${s==items.length?'શાબાશ! બધા સાચા!':'ફરી પ્રયત્ન કરો'}</p><div style="text-align:center"><button class="nx" id="rs">🔁 ફરી રમો</button></div>`;body.querySelector('#rs').onclick=()=>{i=0;s=0;items=shuf(items);r()};return}
const q=items[i];body.innerHTML=`<div class="note">પ્રશ્ન ${i+1}/${items.length}</div><div class="bar"><i style="width:${i/items.length*100}%"></i></div><p style="font-size:17px;font-weight:700">${q.q}</p>`;
shuf(q.o.map((t,k)=>[t,k==0])).forEach(([t,ok])=>{const o=document.createElement('button');o.className='o';o.textContent=t;o.onclick=()=>{if(body.dataset.d==i)return;body.dataset.d=i;if(ok){o.classList.add('ok');s++}else{o.classList.add('no');[...body.querySelectorAll('.o')].find(x=>x.textContent==q.o[0]).classList.add('ok')}
if(q.e)body.insertAdjacentHTML('beforeend',`<p class="note">💡 ${q.e}</p>`);const n=document.createElement('button');n.className='nx';n.textContent=i+1<items.length?'આગળ ➜':'પરિણામ 🏁';n.onclick=()=>{i++;r()};body.appendChild(n)};body.appendChild(o)})}
r();return b}
/* flip cards */
function flips(pairs){const g=$$('<div class="fgrid"></div>');pairs.forEach((p,i)=>{const c=$$(`<div class="fc" style="animation:pop .4s ${i*.04}s both"><div><b>${p[0]}</b><u>${p[1]}</u></div></div>`);c.onclick=()=>c.classList.toggle('fl');g.appendChild(c)});return g}
/* merge animation */
function merge(a,b,res,op='+'){const w=$$(`<div class="mg"><span class="p pl">${a}</span><span class="op">${op}</span><span class="p pr">${b}</span><span class="op">＝</span><span class="res">${res}</span></div>`);const run=()=>{w.querySelectorAll('.go').forEach(x=>x.classList.remove('go'));void w.offsetWidth;setTimeout(()=>w.querySelectorAll('.pl,.pr,.res').forEach(x=>x.classList.add('go')),60)};w.run=run;return w}
/* hub (radial) */
function hub(center,items,color='#0f9d8a'){const n=items.length,R=n>6?125:115,cx=280,cy=150;let s=`<svg viewBox="0 0 560 300">`;items.forEach((t,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=cx+Math.cos(a)*R*1.75,y=cy+Math.sin(a)*R;s+=`<line class="sp" style="animation-delay:${i*.1}s" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${color}" stroke-width="2"/><g class="nd" style="animation-delay:${.3+i*.1}s"><rect x="${x-62}" y="${y-15}" width="124" height="30" rx="15" fill="#1d4660" stroke="${color}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="${t.length>11?11:13}" fill="#e8f4ff">${t}</text></g>`});
s+=`<g class="ctr"><circle cx="${cx}" cy="${cy}" r="44" fill="#ffd43b"/><text x="${cx}" y="${cy+8}" text-anchor="middle" font-size="22" font-weight="800" fill="#222">${center}</text></g></svg>`;const d=$$(`<div class="hub">${s}</div>`);return d}

/* ---------- 8 નિપાત ---------- */
X[8]=c=>{
const N=[
{k:'જ',m:'ભાર / નિશ્ચય — “આ જ, બીજું નહીં”',ex:[['તમે સારું {જ} કર્યું','ખરેખર સારું'],['અત્યારે {જ} આવો','પછી નહીં'],['એ કિશોર {જ} છે','બીજું કોઈ નહીં']]},
{k:'તો',m:'અન્ય-નિરપેક્ષતા — “બીજું નહીં તો પણ આ”',ex:[['હું {તો} જઈશ','બીજું કોઈ આવે કે ન આવે'],['એ આવશે {તો} ખરો','ક્યારે આવે તે નક્કી નહીં']]},
{k:'ને',m:'આગ્રહ / ખાતરી',ex:[['બેસો {ને}','આગ્રહ'],['તમે આવશો {ને}','ખાતરી']]},
{k:'ય · પણ · સુધ્ધાં',m:'અંતર્ભાવ — બીજા સાથે આનો પણ સમાવેશ',ex:[['એણે મને{ય} બોલાવ્યો','બીજાને બોલાવ્યા તેમ'],['એણે મને {પણ} બોલાવ્યો','સમાવેશ'],['એનું કામ ધીમું {સુધ્ધાં} હોય છે','ધીમું પણ ખરું']]},
{k:'જી',m:'આદર / વિનય',ex:[['બાપુ{જી}','આદર'],['હા{જી}','વિનય'],['ના{જી}','વિનયપૂર્વક નકાર']]},
{k:'ફક્ત · માત્ર · કેવળ',m:'મર્યાદા — “એટલું જ”',ex:[['{ફક્ત} એક જ પુસ્તક લાવ્યો','એટલું જ'],['{માત્ર} તમે જ જાઓ','બીજા નહીં']]}];
c.appendChild(defBox('વાક્યમાં પદોની સાથે આવીને <b>ભાર, આગ્રહ, આદર</b> વગેરે અર્થછાયા દર્શાવતો શબ્દ તે <b>નિપાત</b>. તેને કાઢી નાખવાથી વાક્યનો અર્થ બદલાતો નથી, માત્ર ભાર ઓછો થાય છે.'));
const b=box('✨ નિપાત લેબ',''),out=$$('<div></div>');let cur=0,ei=0,off=false;
const draw=()=>{const n=N[cur],e=n.ex[ei%n.ex.length];const s=e[0].replace(/\{([^}]+)\}/,(m,p)=>off?`<span class="strike">${p}</span>`:`<span class="hl">${p}</span>`).replace(/\{([^}]+)\}/g,'<span class="hl">$1</span>');
out.innerHTML=`<p><b style="color:#ffd43b">${n.k}</b> — ${n.m}</p><div class="big">${s}</div><p class="note">અર્થ: ${e[1]}</p><label class="sw ${off?'on':''}" id="sw"><s></s>નિપાત કાઢી જુઓ</label><div>ભાર: <div class="bar"><i style="width:${off?'25%':'100%'}"></i></div></div><button class="pill" id="nx">બીજું ઉદાહરણ ➜</button>`;
out.querySelector('#sw').onclick=()=>{off=!off;draw()};out.querySelector('#nx').onclick=()=>{ei++;draw()}};
b.appendChild(pills(N.map(n=>n.k),i=>{cur=i;ei=0;off=false;draw()}));b.appendChild(out);c.appendChild(b);
c.appendChild(quiz([{q:'“હું {તો} જઈશ” માં ‘તો’ નિપાત શું દર્શાવે છે?'.replace(/[{}]/g,''),o:['અન્ય-નિરપેક્ષતા','આદર','આગ્રહ','મર્યાદા']},{q:'“બેસો ને” માં ‘ને’ શું દર્શાવે છે?',o:['આગ્રહ','ભાર','અંતર્ભાવ','આદર']},{q:'“હાજી” માં ‘જી’ નિપાતનો અર્થ?',o:['આદર / વિનય','ભાર','મર્યાદા','ખાતરી']},{q:'“એણે મનેય બોલાવ્યો” માં ‘ય’ નો અર્થ?',o:['અંતર્ભાવ (સમાવેશ)','આગ્રહ','આદર','ભાર']},{q:'નિપાત કાઢી નાખીએ તો શું થાય?',o:['અર્થ એ જ, ભાર ઓછો','વાક્ય ખોટું','અર્થ ઊલટો','કાળ બદલાય']}],'🎯 નિપાત ક્વિઝ'))};

/* ---------- 9 કૃદંત ---------- */
X[9]=c=>{
const T=[['વર્તમાન કૃદંત','ત','ચાલુ અવસ્થા','હસતું મોઢું રાખજો (વિશેષણ) · તે ગાતો ગાતો ન્હાય છે (ક્રિયાવિશેષણ)'],
['ભૂત કૃદંત','ય / એલ','પૂર્ણ અવસ્થા','ઝાડ પરથી પડેલું ફળ કોણે લીધું (વિશેષણ) · રમેશ પડ્યો પડ્યો વાંચે છે'],
['ભવિષ્ય કૃદંત','નાર','અપેક્ષિત ક્રિયા','આવનારાં બધાં આવી ગયાં (વિશેષણ) · રહેનારને પ્રવેશ મળશે (સંજ્ઞા)'],
['વિધ્યર્થ કૃદંત','વ','વિધિ / કર્તવ્ય (સામાન્ય)','તમારે નવ વાગ્યે આવી જવું · દવા ખાવી કોને ગમે? (સંજ્ઞા)'],
['સંબંધક ભૂતકૃદંત','ઈ / ઈને','મુખ્ય ક્રિયાની પૂર્વની ક્રિયા','તમે મારે ત્યાં જમીને આવજો (ક્રિયાવિશેષણ)']];
const F={'હસ':['હસતું','હસ્યું','હસનાર','હસવું','હસીને'],'આવ':['આવતું','આવેલું','આવનાર','આવવું','આવીને'],'કર':['કરતું','કરેલું','કરનાર','કરવું','કરીને'],'જમ':['જમતું','જમેલું','જમનાર','જમવું','જમીને'],'પડ':['પડતું','પડેલું','પડનાર','પડવું','પડીને'],'ગા':['ગાતું','ગાયેલું','ગાનાર','ગાવું','ગાઈને']};
c.appendChild(defBox('જે પદ <b>ક્રિયા</b> બતાવે છે પણ ક્રિયાપદની જેમ <b>વાક્ય પૂરું કરી શકતું નથી</b> તે <b>કૃદંત</b>. ધાતુને પ્રત્યય લાગીને બને છે.'));
const b=box('🔧 કૃદંત બનાવો (ધાતુ + પ્રત્યય)','');let d='હસ',t=0,m;const area=$$('<div></div>');
const draw=()=>{area.innerHTML='';m=merge(d,T[t][1],F[d][t]);area.appendChild(m);area.insertAdjacentHTML('beforeend',`<p style="text-align:center"><b style="color:#ffd43b">${T[t][0]}</b> · ${T[t][2]}</p><p class="note" style="text-align:center">${T[t][3]}</p>`);m.run()};
b.insertAdjacentHTML('beforeend','<div class="note">ધાતુ પસંદ કરો:</div>');b.appendChild(pills(Object.keys(F),i=>{d=Object.keys(F)[i];draw()}));
b.insertAdjacentHTML('beforeend','<div class="note">કૃદંત પ્રકાર:</div>');b.appendChild(pills(T.map(x=>x[0].replace(' કૃદંત','')),i=>{t=i;draw()}));b.appendChild(area);c.appendChild(b);
c.appendChild(quiz([{q:'“જમીને” કયું કૃદંત છે?',o:['સંબંધક ભૂતકૃદંત','વર્તમાન કૃદંત','ભવિષ્ય કૃદંત','વિધ્યર્થ કૃદંત']},{q:'“આવનાર” માં પ્રત્યય કયો?',o:['નાર','ત','વ','ઈને']},{q:'“કરવું” કયું કૃદંત?',o:['વિધ્યર્થ','ભૂત','વર્તમાન','સંબંધક']},{q:'“હસતું મોઢું” માં ‘હસતું’ કયું કૃદંત?',o:['વર્તમાન','ભૂત','ભવિષ્ય','વિધ્યર્થ']},{q:'“પડેલું ફળ” માં ‘પડેલું’?',o:['ભૂતકૃદંત','વર્તમાન કૃદંત','ભવિષ્ય કૃદંત','સંબંધક ભૂતકૃદંત']}],'🎯 કૃદંત ક્વિઝ'))};

/* ---------- 10 વિભક્તિ ---------- */
X[10]=c=>{
const V=[['પ્રથમા','કર્તા','એ','સામત{એ} કહ્યું · સામત સફરજન ખાય છે','🧑','🍎','ક્રિયા કરનાર'],
['દ્વિતીયા','કર્મ','ને','મન{ને} ગમતું · રમેશ પુસ્તક વાંચે છે','🧑','📖','ક્રિયાનો વિષય'],
['તૃતીયા','કરણ','થી, થકી, વડે, દ્વારા','કોમલે કાંસકી{થી} વાળ ઓળ્યા','💇','🪮','ક્રિયાનું સાધન'],
['ચતુર્થી','સંપ્રદાન','ને, માટે, પ્રત્યે, સારુ','છોકરાઓ {માટે} દાદાજી ચોપડી લાવ્યા','👴','👦','ફળ જેને મળે'],
['પંચમી','અપાદાન','થી, માંથી, પાસેથી, ઉપરથી, ને લીધે','ઝાડ {પરથી} ફળ પડ્યું','🌳','🍎','છૂટા પડવાનો ભાવ'],
['ષષ્ઠી','સંબંધ','નો, ની, નું, ના','રાજા{ની} રાણી · ઘર{નું} બારણું','🤴','👸','સંબંધ'],
['સપ્તમી','અધિકરણ','માં, અંદર, બહાર, ઉપર, સામે, સુધી','કોમલ ઘર{માં} છે','🏠','👧','આધાર / સ્થાન-સમય'],
['અષ્ટમી','સંબોધન','હે ! અરે !','{હે !} રામ · {અરે !} ઈશ્વર','🙏','🧔','બોલાવવું']];
c.appendChild(defBox('વાક્યમાં એક પદને બીજા પદ સાથે જોડનાર રૂપો <b>વિભક્તિ પ્રત્યય</b> છે. તેના દ્વારા <b>કર્તા, કર્મ, કરણ…</b> જેવા સંબંધો દર્શાવાય છે. કુલ <b>8 વિભક્તિ</b>.'));
const b=box('🎡 વિભક્તિ ચક્ર','');const cx=140,cy=140;let s='<svg viewBox="0 0 280 280" style="width:100%;max-width:300px;display:block;margin:auto">';
V.forEach((v,i)=>{const a=-Math.PI/2+i*Math.PI/4,x=cx+Math.cos(a)*105,y=cy+Math.sin(a)*105;s+=`<line class="ln" style="animation-delay:${i*.1}s" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#0f9d8a" stroke-width="2"/><g class="vn" data-i="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="24" fill="#1d4660" stroke="#0f9d8a" stroke-width="2"><animate attributeName="r" values="22;25;22" dur="3s" begin="${i*.3}s" repeatCount="indefinite"/></circle><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" fill="#fff">${i+1}</text></g>`});
s+=`<circle cx="${cx}" cy="${cy}" r="38" fill="#ffd43b"/><text x="${cx}" y="${cy+6}" text-anchor="middle" font-weight="800" font-size="17" fill="#222">વિભક્તિ</text></svg>`;
const w=$$(`<div>${s}</div>`);b.appendChild(w);const info=$$('<div></div>');b.appendChild(info);
const sel=i=>{const v=V[i];w.querySelectorAll('.vn circle').forEach((e,j)=>e.setAttribute('fill',j==i?'#ffd43b':'#1d4660'));
info.innerHTML=`<div class="stage"><span>${v[4]}</span><span class="dot"></span><span class="lb">${v[2].split(',')[0]}</span><span class="${i==4?'fall':''}">${v[5]}</span></div><h3 style="margin:8px 0 0;color:#ffd43b">${v[0]} વિભક્તિ · ${v[1]}</h3><p>પ્રત્યય: <b>${v[2]}</b> · ભાવ: ${v[6]}</p><div class="big" style="font-size:18px">${hl(v[3])}</div>`};
w.querySelectorAll('.vn').forEach(g=>g.onclick=()=>sel(+g.dataset.i));sel(0);c.appendChild(b);
const t=box('📋 કોષ્ટક',`<table><tr><th>ક્રમ</th><th>વિભક્તિ</th><th>કારક</th><th>પ્રત્યય</th></tr>${V.map((v,i)=>`<tr style="animation-delay:${i*.08}s"><td>${i+1}</td><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td></tr>`).join('')}</table>`);c.appendChild(t);
c.appendChild(quiz([{q:'“ઝાડ પરથી ફળ પડ્યું” માં કઈ વિભક્તિ?',o:['પંચમી (અપાદાન)','તૃતીયા (કરણ)','ષષ્ઠી','સપ્તમી']},{q:'“રાજાની રાણી” માં વિભક્તિ?',o:['ષષ્ઠી (સંબંધ)','પ્રથમા','ચતુર્થી','અષ્ટમી']},{q:'“હે રામ!” માં વિભક્તિ?',o:['અષ્ટમી (સંબોધન)','પ્રથમા','દ્વિતીયા','સપ્તમી']},{q:'“કોમલ ઘરમાં છે” – ‘માં’ કઈ વિભક્તિ?',o:['સપ્તમી (અધિકરણ)','પંચમી','ચતુર્થી','તૃતીયા']},{q:'કર્તા વિભક્તિનો પ્રત્યય?',o:['એ','ને','થી','નો']},{q:'કરણ એટલે?',o:['ક્રિયાનું સાધન','ક્રિયા કરનાર','સંબંધ','સ્થાન']}],'🎯 વિભક્તિ ક્વિઝ'))};

/* ---------- 11 સંધિ ---------- */
X[11]=c=>{
const G={'સ્વરસંધિ — સજાતીય':[['સ્થળ','અંતર','સ્થળાંતર','અ+અ=આ'],['જળ','આશય','જળાશય','અ+આ=આ'],['વિદ્યા','અભ્યાસ','વિદ્યાભ્યાસ','આ+અ=આ'],['રવિ','ઇન્દ્ર','રવીન્દ્ર','ઇ+ઇ=ઈ'],['ભાનુ','ઉદય','ભાનૂદય','ઉ+ઉ=ઊ']],
'સ્વરસંધિ — વિજાતીય':[['દેવ','ઇન્દ્ર','દેવેન્દ્ર','અ+ઇ=એ'],['પરમ','ઈશ્વર','પરમેશ્વર','અ+ઈ=એ'],['ચંદ્ર','ઉદય','ચંદ્રોદય','અ+ઉ=ઓ'],['રાજ','ઋષિ','રાજર્ષિ','અ+ઋ=અર્'],['સદા','એવ','સદૈવ','આ+એ=ઐ'],['વન','ઔષધિ','વનૌષધિ','અ+ઔ=ઔ'],['પ્રતિ','અક્ષ','પ્રત્યક્ષ','ઇ+અ=ય્'],['સુ','અચ્છ','સ્વચ્છ','ઉ+અ=વ્'],['પિતૃ','આજ્ઞા','પિત્રાજ્ઞા','ઋ+આ=ર્']],
'વ્યંજનસંધિ':[['સમ્','કલ્પ','સંકલ્પ','મ્ → અનુસ્વાર'],['સમ્','યોગ','સંયોગ','મ્ → અનુસ્વાર'],['સત્','બુદ્ધિ','સદ્બુદ્ધિ','ત્ → દ્'],['ચિત્','આનંદ','ચિદાનંદ','ત્ → દ્'],['ચિત્','મય','ચિન્મય','ત્ → ન્'],['ઉત્','લેખ','ઉલ્લેખ','ત્ → લ્'],['ઉત્','શ્વાસ','ઉચ્છ્વાસ','ત્+શ → ચ્છ'],['વિ','સમ','વિષમ','સ → ષ'],['અભિ','સેક','અભિષેક','સ → ષ'],['નિર્','નય','નિર્ણય','ન → ણ']],
'વિસર્ગસંધિ':[['મનઃ','રથ','મનોરથ','અઃ → ઓ'],['શિરઃ','મણિ','શિરોમણિ','અઃ → ઓ'],['તપઃ','ધન','તપોધન','અઃ → ઓ'],['મનઃ','હર','મનોહર','અઃ → ઓ'],['છંદઃ','બદ્ધ','છંદોબદ્ધ','અઃ → ઓ']]};
c.appendChild(defBox('બે શબ્દો પાસે પાસે આવે ત્યારે પહેલા શબ્દના છેલ્લા અને બીજા શબ્દના પહેલા વર્ણનું <b>જોડાણ</b> થાય તે <b>સંધિ</b>. પ્રકાર: <b>સ્વરસંધિ · વ્યંજનસંધિ · વિસર્ગસંધિ</b>.'));
const b=box('🧲 સંધિ મશીન (જુઓ શબ્દો કેવી રીતે જોડાય છે)','');const keys=Object.keys(G);let g=0,ix=0;const area=$$('<div></div>');
const draw=()=>{const r=G[keys[g]][ix];area.innerHTML='';const m=merge(r[0],r[1],r[2]);area.appendChild(m);area.insertAdjacentHTML('beforeend',`<p style="text-align:center">નિયમ: <span class="hl">${r[3]}</span></p><div class="tagrow">${G[keys[g]].map((x,i)=>`<span style="cursor:pointer;${i==ix?'background:#ffd43b;color:#222':''}" data-i="${i}">${x[2]}</span>`).join('')}</div><div style="text-align:center"><button class="pill" id="rp">▶ ફરી જુઓ</button></div>`);area.querySelectorAll('.tagrow span').forEach(s=>s.onclick=()=>{ix=+s.dataset.i;draw()});area.querySelector('#rp').onclick=()=>m.run();m.run()};
b.appendChild(pills(keys,i=>{g=i;ix=0;draw()}));b.appendChild(area);c.appendChild(b);
c.appendChild(box('📌 યાદ રાખો',`<div class="fgrid">${[['સ્વરસંધિ','સ્વર + સ્વર'],['વ્યંજનસંધિ','વ્યંજન + વ્યંજન/સ્વર'],['વિસર્ગસંધિ','વિસર્ગ (ઃ) + વર્ણ']].map(x=>`<div class="box" style="margin:0;text-align:center"><b style="color:#ffd43b">${x[0]}</b><br>${x[1]}</div>`).join('')}</div>`));
c.appendChild(quiz([{q:'દેવ + ઇન્દ્ર = ?',o:['દેવેન્દ્ર','દેવીન્દ્ર','દેવન્દ્ર','દેવૈન્દ્ર']},{q:'મનઃ + રથ = ?',o:['મનોરથ','મનરથ','મનીરથ','મનારથ']},{q:'સમ્ + કલ્પ = ?',o:['સંકલ્પ','સમકલ્પ','સત્કલ્પ','સાકલ્પ']},{q:'પ્રતિ + અક્ષ = ?',o:['પ્રત્યક્ષ','પ્રતિઅક્ષ','પ્રતીક્ષ','પ્રતાક્ષ']},{q:'સુ + અચ્છ = ?',o:['સ્વચ્છ','સુચ્છ','સૂચ્છ','સોચ્છ']},{q:'ઉત્ + લેખ = ?',o:['ઉલ્લેખ','ઉત્લેખ','ઉદ્લેખ','ઉલેખ']},{q:'સ્થળ + અંતર = ?',o:['સ્થળાંતર','સ્થળંતર','સ્થળેન્તર','સ્થળોતર']}],'🎯 સંધિ ક્વિઝ'))};

/* ---------- 12 જોડણી ---------- */
X[12]=c=>{
const R=[['ઉપસર્ગમાં ઇ-ઉ હ્રસ્વ','અતિ · અભિ · નિ · પરિ · પ્રતિ · વિ · અનુ · ઉપ · સુ · કુ','અભિમાન, પરિચય, પ્રતિદિન, સુગંધ, કુકર્મ'],
['ગુજરાતી પ્રત્યય લેતાં વ્યંજનાંત શબ્દ ખોડા નહીં, આખા','સંસ્કૃત તત્સમ છેલ્લો વ્યંજન ગુજરાતીમાં અકારાંત','પરિષદ, જગત, વરદ, માનદ'],
['‘ઈલ’ / ‘ઈત’ પ્રત્યય પહેલાં ઇ હ્રસ્વ','અપવાદ: નીલ, શીલ','અનિલ, કથિત, ખંડિત, સલિલ'],
['‘ય’ પહેલાં આવતો ઇ હ્રસ્વ','—','મોતિયો, શિયાળો, વાણિયો, ચડિયાતું'],
['એકાક્ષરી શબ્દમાં દીર્ઘ ઈ-ઊ','—','ફી, ધી, જી, બી, પી, ભૂ'],
['જોડાક્ષર પહેલાંના ઇ-ઉ હ્રસ્વ','અપવાદ: અચ્છેર','શિષ્ય, ઉત્સાહ, સમુદ્ર, કિસ્સો, જિલ્લો'],
['ચાર કે વધુ અક્ષરના શબ્દમાં પ્રથમ ઇ-ઉ હ્રસ્વ','—','હિલચાલ, ખિસકોલી, વિલાયત, શિફારસ, હુલામણું'],
['વિશેષણ પરથી બનતા નામમાં દીર્ઘ ટકે','પહેલો અક્ષર દીર્ઘ તો બીજો પણ','ઢીલું-ઢીલાશ, ચીકણું-ચીકાશ, મીઠું-મીઠાશ'],
['ભાર આવે ત્યાં દીર્ઘ ઈ-ઊ','બોલતાં ભાર પડે','દાગીનો, નતીજો, અંગૂઠો, નમૂનો']];
c.appendChild(defBox('ગુજરાતીમાં <b>ઇ–ઈ</b> અને <b>ઉ–ઊ</b> ની જોડણી નિયમોથી નક્કી થાય છે. કાર્ડ પર ક્લિક કરો ➜ નિયમ ફરે અને ઉદાહરણો દેખાશે.'));
c.appendChild(box('🃏 જોડણીના નિયમો (ફ્લિપ કાર્ડ)',flips(R.map(r=>[r[0],`${r[1]}<br><small>${r[2]}</small>`]))));
const w=[['શિષ્ય','શીષ્ય'],['મિનારો','મીનારો'],['ખિસકોલી','ખીસકોલી'],['ઢીલાશ','ઢિલાશ'],['પરિચય','પરીચય'],['પ્રતિદિન','પ્રતીદિન'],['કથિત','કથીત'],['દીકરો','દિકરો'],['શિયાળો','શીયાળો'],['કિસ્સો','કીસ્સો'],['જિલ્લો','જીલ્લો'],['વિલાયત','વીલાયત'],['મીઠાશ','મિઠાશ'],['સુગંધ','સૂગંધ']];
c.appendChild(quiz(w.map(p=>({q:'સાચી જોડણી કઈ?',o:p})),'🎯 સાચી જોડણી શોધો'))};

/* ---------- 13 સમાસ ---------- */
X[13]=c=>{
const S=[
['દ્વન્દ્વ','સર્વપદ પ્રધાન','બંને પદ સરખા મહત્ત્વના; “અને / કે” થી જોડાય','માતાપિતા|માતા|પિતા|માતા અને પિતા','રાતદિવસ|રાત|દિવસ|રાત અને દિવસ','સુખદુઃખ|સુખ|દુઃખ|સુખ અને દુઃખ'],
['દ્વિગુ','એકપદ પ્રધાન','પહેલું પદ સંખ્યા; સમૂહ દર્શાવે','અઠવાડિયું|સાત|દિવસ|સાત દિવસનો સમૂહ','ત્રિલોક|ત્રણ|લોક|ત્રણ લોકનો સમૂહ','પંચવટી|પાંચ|વડ|પાંચ વડનો સમૂહ'],
['ઉપપદ','એકપદ પ્રધાન','બીજું પદ ક્રિયા-રૂપ (કર, ચર, ધર…)','કુંભકાર|કુંભ|કાર|કુંભને કરનાર','જળચર|જળ|ચર|જળમાં ચરનાર','દિનકર|દિન|કર|દિવસ કરનાર'],
['કર્મધારય','એકપદ પ્રધાન','વિશેષણ + વિશેષ્ય; બંને એક જ વસ્તુ','નીલકમલ|નીલું|કમલ|નીલું એવું કમલ','મહાપુરુષ|મહાન|પુરુષ|મહાન એવો પુરુષ','કાળુંધોળું|કાળું|ધોળું|કાળું અને ધોળું (વિશેષણ)'],
['તત્પુરુષ','એકપદ પ્રધાન','વિભક્તિ પ્રત્યય લુપ્ત; અંતિમ પદ પ્રધાન','રાજપુત્ર|રાજા|પુત્ર|રાજાનો પુત્ર','હસ્તલિખિત|હસ્ત|લિખિત|હાથ વડે લિખિત','ભયમુક્તિ|ભય|મુક્તિ|ભયથી મુક્તિ'],
['મધ્યમપદલોપી','એકપદ પ્રધાન','વચ્ચેનું પદ લોપાયેલું','દહીંવડું|દહીં|વડું|દહીંમાં બોળેલું વડું','પૂરણપોળી|પૂરણ|પોળી|પૂરણ ભરેલી પોળી'],
['અવ્યયીભાવ','એકપદ પ્રધાન','પહેલું પદ અવ્યય; આખો સમાસ અવ્યય જેવો','યથાશક્તિ|યથા|શક્તિ|શક્તિ પ્રમાણે','પ્રતિદિન|પ્રતિ|દિન|દરેક દિવસે'],
['બહુવ્રીહિ','અન્યપદ પ્રધાન','બંને પદ ત્રીજા જ કોઈનું વિશેષણ','પીતાંબર|પીળું|અંબર|પીળું છે અંબર જેનું તે (વિષ્ણુ)','દશાનન|દશ|આનન|દશ છે મુખ જેને તે (રાવણ)','નિર્ધન|નિર|ધન|નથી ધન જેની પાસે તે']];
c.appendChild(defBox('<b>સમાસ = સમ + આસ</b> (સરખી ગોઠવણી). બે કે વધુ પદો ભેગાં થઈ એક પદ બને ત્યારે સમાસ. છૂટા પાડીને અર્થ કહેવો તે <b>વિગ્રહ</b>.'));
const tb=box('🌳 સમાસ વૃક્ષ','');const grp=[['સર્વપદ પ્રધાન',[0]],['એકપદ પ્રધાન',[1,2,3,4,5,6]],['અન્યપદ પ્રધાન',[7]]];
let s=`<svg viewBox="0 0 620 230" style="width:100%"><rect x="260" y="4" width="100" height="28" rx="14" fill="#ffd43b"/><text x="310" y="23" text-anchor="middle" font-weight="800" fill="#222">સમાસ</text>`;
grp.forEach((g,i)=>{const x=[90,310,530][i];s+=`<path class="ln" style="animation-delay:${i*.2}s" d="M310 32 Q310 55 ${x} 70" fill="none" stroke="#0f9d8a" stroke-width="2"/><rect x="${x-62}" y="70" width="124" height="26" rx="13" fill="#15405c" stroke="#0f9d8a"/><text x="${x}" y="88" text-anchor="middle" font-size="12" fill="#e8f4ff">${g[0]}</text>`;
const n=g[1].length;g[1].forEach((k,j)=>{const xx=n==1?x:x-(n-1)*45+j*90*(n>1?(i==1?1.3:1):1);s+=`<path class="ln" style="animation-delay:${.4+j*.1}s" d="M${x} 96 L${xx} 135" stroke="#0f9d8a" fill="none"/><rect x="${xx-42}" y="135" width="84" height="26" rx="10" fill="#1d4660" class="sn" data-k="${k}" style="cursor:pointer"/><text x="${xx}" y="153" text-anchor="middle" font-size="11" fill="#fff" pointer-events="none">${S[k][0]}</text>`})});
tb.appendChild($$(s+'<text x="310" y="200" text-anchor="middle" font-size="12" fill="#8fb0c8">(દ્વન્દ્વ અને બહુવ્રીહિ અલગ; બાકીના 6 માં એક પદ પ્રધાન — નીચે ટેબ પણ વાપરી શકો)</text></svg>'));c.appendChild(tb);
const b=box('🔬 વિગ્રહ લેબ','');let k=0,e=0;const area=$$('<div></div>');
const draw=()=>{const r=S[k],ex=r[3+e%(r.length-3)].split('|');area.innerHTML='';const m=merge(ex[1],ex[2],ex[0]);area.appendChild(m);area.insertAdjacentHTML('beforeend',`<p style="text-align:center">વિગ્રહ: <span class="hl">${ex[3]}</span></p><p><b style="color:#ffd43b">${r[0]}</b> (${r[1]}) — ${r[2]}</p><div style="text-align:center"><button class="pill" id="n1">બીજું ઉદાહરણ ➜</button> <button class="pill" id="n2">▶ ફરી</button></div>`);area.querySelector('#n1').onclick=()=>{e++;draw()};area.querySelector('#n2').onclick=()=>m.run();m.run()};
const pp=pills(S.map(x=>x[0]),i=>{k=i;e=0;draw()});b.appendChild(pp);b.appendChild(area);c.appendChild(b);
tb.querySelectorAll('.sn').forEach(n=>n.onclick=()=>{pp.children[+n.dataset.k].click();tb.querySelectorAll('.sn').forEach(x=>x.setAttribute('fill','#1d4660'));n.setAttribute('fill','#ffd43b');b.scrollIntoView({behavior:'smooth',block:'center'})});
c.appendChild(quiz([{q:'“માતાપિતા” કયો સમાસ?',o:['દ્વન્દ્વ','દ્વિગુ','તત્પુરુષ','બહુવ્રીહિ']},{q:'“અઠવાડિયું” કયો સમાસ?',o:['દ્વિગુ','દ્વન્દ્વ','ઉપપદ','કર્મધારય']},{q:'“પીતાંબર” કયો સમાસ?',o:['બહુવ્રીહિ','કર્મધારય','તત્પુરુષ','અવ્યયીભાવ']},{q:'“કુંભકાર” કયો સમાસ?',o:['ઉપપદ','દ્વિગુ','દ્વન્દ્વ','બહુવ્રીહિ']},{q:'“રાજપુત્ર” કયો સમાસ?',o:['તત્પુરુષ','કર્મધારય','દ્વન્દ્વ','દ્વિગુ']},{q:'“યથાશક્તિ” કયો સમાસ?',o:['અવ્યયીભાવ','તત્પુરુષ','બહુવ્રીહિ','દ્વિગુ']},{q:'“નીલકમલ” કયો સમાસ?',o:['કર્મધારય','દ્વન્દ્વ','બહુવ્રીહિ','ઉપપદ']}],'🎯 સમાસ ક્વિઝ'))};

/* ---------- 14 અલંકાર ---------- */
X[14]=c=>{
c.appendChild(defBox('<b>અલંકાર = અલમ્ + કાર</b> → “શણગાર”. વાણીને શોભા આપનાર રૂપ. બે પ્રકાર: <b>શબ્દાલંકાર</b> (શબ્દોની રમત) અને <b>અર્થાલંકાર</b> (અર્થની રમત).'));
const SA=[['વર્ણાનુપ્રાસ (વર્ણસગાઈ)','એક જ વર્ણ વારંવાર આવે','{ચ}મકે {ચ}ાંદની {ચ}ારે {ચ}ોકમાં'],['શબ્દાનુપ્રાસ (યમક)','એક જ શબ્દનું પુનરાવર્તન','{ધીરે ધીરે} વાયુ વાય, {મીઠું મીઠું} ગીત ગાય'],['પ્રાસસાંકળી / આંતરપ્રાસ','પંક્તિની અંદર જ પ્રાસ મળે','{નીર ભરી}, {ધીર ધરી}, વીર બની ચાલ']];
const sb=box('🔤 શબ્દાલંકાર','');const so=$$('<div></div>');sb.appendChild(pills(SA.map(x=>x[0]),i=>{so.innerHTML=`<p>${SA[i][1]}</p><div class="big">${hl(SA[i][2])}</div>`}));sb.appendChild(so);c.appendChild(sb);
const AR=[['ઉપમા','જેવું / સમ / સરખું','સરખામણી — ઉપમેયને ઉપમાન સાથે સરખાવાય','મુખ ચંદ્ર {જેવું} સુંદર છે','🙂','🌙','≈'],
['રૂપક','છે / રૂપે (અભેદ)','ઉપમેય અને ઉપમાન એક જ છે','મુખ {એ જ ચંદ્ર છે} (મુખચંદ્ર)','🙂','🌙','＝'],
['ઉત્પ્રેક્ષા','જાણે / કદાચ','કલ્પના — “જાણે એવું હોય”','મુખ {જાણે} ચંદ્ર ઊતરી આવ્યો હોય','🙂','🌙','❓'],
['વ્યતિરેક','કરતાં વધુ / ઓછું','ઉપમેયને ઉપમાન કરતાં ચડિયાતું બતાવાય','મુખ ચંદ્ર {કરતાં વધુ} સુંદર છે','🙂','🌙','＞'],
['અનન્વય','જેવો તે જ','ઉપમેય પોતાની સાથે જ સરખાવાય','માની તોલે {મા જ} · ગંગા જેવી {ગંગા}','👩','👩','↺']];
const ab=box('🎨 અર્થાલંકાર મોર્ફ — એક જ મુખ, પાંચ રીત','');const ao=$$('<div></div>');
ab.appendChild(pills(AR.map(x=>x[0]),i=>{const a=AR[i];ao.innerHTML=`<div class="stage"><span class="col" style="font-size:${i==3?'50':'40'}px">${a[4]}</span><span style="font-size:34px;color:#ffd43b;animation:pop .5s">${a[6]}</span><span style="font-size:${i==3?'30':'40'}px">${a[5]}</span><span class="lb">${a[1]}</span></div><p><b style="color:#ffd43b">${a[0]}</b> — ${a[2]}</p><div class="big" style="font-size:19px">${hl(a[3])}</div>`}));
ab.appendChild(ao);c.appendChild(ab);
c.appendChild(box('🧬 ઉપમાના ચાર અંગો',`<div class="fgrid"><div class="box" style="margin:0">🙂 <b>ઉપમેય</b><br>જેની સરખામણી થાય — મુખ</div><div class="box" style="margin:0">🌙 <b>ઉપમાન</b><br>જેની સાથે સરખાવાય — ચંદ્ર</div><div class="box" style="margin:0">✨ <b>સામાન્ય ધર્મ</b><br>બંનેમાં સમાન ગુણ — સુંદર</div><div class="box" style="margin:0">🔗 <b>ઉપમાવાચક</b><br>જોડતો શબ્દ — જેવું</div></div>`));
c.appendChild(quiz([{q:'“મુખ ચંદ્ર જેવું સુંદર છે” — અલંકાર?',o:['ઉપમા','રૂપક','ઉત્પ્રેક્ષા','વ્યતિરેક']},{q:'“મુખચંદ્ર” — અલંકાર?',o:['રૂપક','ઉપમા','અનન્વય','વ્યતિરેક']},{q:'“જાણે ચંદ્ર ઊતરી આવ્યો હોય” — અલંકાર?',o:['ઉત્પ્રેક્ષા','ઉપમા','રૂપક','વ્યતિરેક']},{q:'ઉપમેયને ઉપમાન કરતાં ચડિયાતું બતાવે તે?',o:['વ્યતિરેક','ઉપમા','રૂપક','અનન્વય']},{q:'“ચમકે ચાંદની ચારે ચોકમાં” — અલંકાર?',o:['વર્ણાનુપ્રાસ','ઉપમા','રૂપક','વ્યતિરેક']},{q:'ઉપમેય એટલે?',o:['જેની સરખામણી થાય','જેની સાથે સરખાવાય','જોડતો શબ્દ','સમાન ગુણ']}],'🎯 અલંકાર ક્વિઝ'))};

/* ---------- 15 છંદ ---------- */
X[15]=c=>{
c.appendChild(defBox('કવિતામાં માધુર્ય માટે પંક્તિમાં અક્ષરોની ચોક્કસ ગોઠવણી એટલે <b>છંદ</b>. પ્રકાર: <b>અક્ષરમેળ</b> (વૃત્ત) અને <b>માત્રામેળ</b> (જાતિ). આધાર: <b>લઘુ (હ્રસ્વ) = ૧ માત્રા</b>, <b>ગુરુ (દીર્ઘ / અનુસ્વારવાળો) = ૨ માત્રા</b>.'));
const syl=[['ય','l'],['મા','g'],['તા','g'],['રા','g'],['જ','l'],['ભા','g'],['ન','l'],['સ','l'],['લ','l'],['ગા','g']];
const GN=[['ય','લગગ','યશોદા'],['મ','ગગગ','આકાંક્ષા'],['ત','ગગલ','આકાશ'],['ર','ગલગ','માનવી'],['જ','લગલ','વિવેક'],['ભ','ગલલ','વૈભવ'],['ન','લલલ','જમણ'],['સ','લલગ','વલભો']];
const b=box('🪟 સૂત્ર: “ય મા તા રા જ ભા ન સ લ ગા” — ૩-૩ અક્ષરની સરકતી બારી','');const cells=$$('<div style="text-align:center"></div>');
syl.forEach((s,i)=>cells.appendChild($$(`<div class="gcell" data-i="${i}"><span>${s[0]}</span><i style="width:${s[1]=='l'?16:34}px"></i><small class="note">${s[1]=='l'?'લ':'ગા'}</small></div>`)));
b.appendChild(cells);const out=$$('<div class="big" style="font-size:19px">▶ ચાલુ કરો</div>');b.appendChild(out);let t=null,p=0;
const step=()=>{cells.querySelectorAll('.gcell').forEach((e,i)=>e.classList.toggle('win',i>=p&&i<p+3));const g=GN[p];out.innerHTML=`<span class="hl">${g[0]} ગણ</span> = ${g[1].split('').join(' – ')} · ઉદા: ${g[2]}`;p=(p+1)%8};
const bt=$$('<div style="text-align:center"><button class="pill">▶ / ⏸ બારી ચલાવો</button></div>');bt.firstChild.onclick=()=>{if(t){clearInterval(t);t=null}else{step();t=setInterval(step,1400)}};b.appendChild(bt);c.appendChild(b);
const gb=box('🔢 ૮ ગણ — ક્લિક કરો','');const go=$$('<div></div>');
gb.appendChild(pills(GN.map(g=>g[0]+' ગણ'),i=>{const g=GN[i],pat=g[1].split('');go.innerHTML=`<div style="text-align:center">${pat.map((x,j)=>`<div class="gcell" style="animation:pop .4s ${j*.15}s both"><span>${x=='લ'?'।':'ऽ'}</span><i style="width:${x=='લ'?16:38}px"></i><small class="note">${x=='લ'?'લઘુ·1':'ગુરુ·2'}</small></div>`).join('')}</div><p style="text-align:center">ઉદાહરણ: <b style="color:#ffd43b">${g[2]}</b> · કુલ માત્રા: ${pat.reduce((a,x)=>a+(x=='લ'?1:2),0)}</p>`}));gb.appendChild(go);c.appendChild(gb);
c.appendChild(box('📏 લઘુ-ગુરુ નિયમ',`<div class="cmp"><div class="a"><span class="em">।</span><b>લઘુ</b><br>અ, ઇ, ઉ, ઋ, કિ, કુ — હ્રસ્વ<br><small>ઉદા: પંકજ માં ‘પ’ ગુરુ (અનુસ્વાર પછી)</small></div><div class="b"><span class="em">ऽ</span><b>ગુરુ</b><br>આ, ઈ, ઊ, એ, ઐ, ઓ, ઔ · અનુસ્વાર/જોડાક્ષર પહેલાંનો અક્ષર</div></div>`));
c.appendChild(quiz([{q:'લઘુ અક્ષરની માત્રા?',o:['૧','૨','૩','૪']},{q:'ગુરુ અક્ષરની માત્રા?',o:['૨','૧','૩','૪']},{q:'“યગણ” નું બંધારણ?',o:['લઘુ-ગુરુ-ગુરુ','ગુરુ-ગુરુ-ગુરુ','ગુરુ-ગુરુ-લઘુ','લઘુ-લઘુ-લઘુ']},{q:'“નગણ” નું બંધારણ?',o:['લઘુ-લઘુ-લઘુ','ગુરુ-ગુરુ-ગુરુ','લઘુ-ગુરુ-લઘુ','ગુરુ-લઘુ-લઘુ']},{q:'“મગણ” (આકાંક્ષા)?',o:['ગુરુ-ગુરુ-ગુરુ','લઘુ-ગુરુ-ગુરુ','ગુરુ-લઘુ-ગુરુ','લઘુ-લઘુ-ગુરુ']},{q:'છંદના મુખ્ય બે પ્રકાર?',o:['અક્ષરમેળ અને માત્રામેળ','ગણ અને યતિ','લઘુ અને ગુરુ','વૃત્ત અને અલંકાર']}],'🎯 છંદ ક્વિઝ'))};

/* ---------- 16 સમાનાર્થી ---------- */
X[16]=c=>{
const D={'અખિલ':['સમગ્ર','સઘળું','સમસ્ત','સકલ','સર્વ','આખું'],'અગ્નિ':['આગ','પાવક','અનલ','દેવતા','હુતાશન','વહ્નિ'],'અચરજ':['નવાઈ','હેરત','વિસ્મય','અચંબો','આશ્ચર્ય'],'અગમ્ય':['ગૂઢ','ગેબી','રહસ્યમય','ભેદી'],'અચાનક':['અણધાર્યું','એકાએક','એકદમ'],'અભિમાન':['અહંકાર','ગર્વ','ઘમંડ','દર્પ'],'અક્કલ':['બુદ્ધિ','મતિ','પ્રજ્ઞા','મેધા','ધી'],'અલ':['મેઘ','વાદળ']};
c.appendChild(defBox('એક જ અર્થ દર્શાવતા જુદા જુદા શબ્દો = <b>સમાનાર્થી (પર્યાયવાચી) શબ્દો</b>. શબ્દ પસંદ કરો ➜ તેના પર્યાયો ફરતે ગોળ ફરશે.'));
const b=box('☀️ શબ્દ-સૂર્ય','');const o=$$('<div></div>');b.appendChild(pills(Object.keys(D),i=>{const k=Object.keys(D)[i];o.innerHTML='';o.appendChild(hub(k,D[k]))}));b.appendChild(o);c.appendChild(b);
c.appendChild(box('🃏 ફ્લિપ કાર્ડ — ક્લિક કરો',flips(Object.entries(D).map(([k,v])=>[k,v.join(' · ')]))));
const keys=Object.keys(D);c.appendChild(quiz(keys.map(k=>({q:`“${k}” નો સમાનાર્થી?`,o:[D[k][0],...shuf(keys.filter(x=>x!=k)).slice(0,3).map(x=>D[x][0])]})),'🎯 સમાનાર્થી ક્વિઝ'))};

/* ---------- 17 વિરુદ્ધાર્થી ---------- */
X[17]=c=>{
const P=[['અખંડ','ખંડિત'],['અગવડ','સગવડ'],['અગ્રજ','અનુજ'],['અજ્ઞ','પ્રજ્ઞ'],['અતિવૃષ્ટિ','અનાવૃષ્ટિ'],['અનુકૂળ','પ્રતિકૂળ'],['અમૃત','ઝેર'],['આદિ','અંત'],['આળસુ','ઉદ્યમી'],['ઉદય','અસ્ત'],['સફળ','નિષ્ફળ'],['આદર','અનાદર'],['રક્ષક','ભક્ષક'],['સજ્જન','દુર્જન'],['સુલભ','દુર્લભ'],['નિંદા','પ્રશંસા'],['ધનવાન','દરિદ્ર'],['વિનીત','ઉદ્ધત']];
c.appendChild(defBox('જેનો અર્થ સામો હોય તેવા શબ્દો = <b>વિરુદ્ધાર્થી શબ્દો</b>. સ્લાઇડર ખસેડો ➜ શબ્દ ઊલટાઈ જશે!'));
const b=box('⚖️ ત્રાજવું / સ્લાઇડર','');const o=$$('<div></div>');let i=0;
const draw=()=>{const p=P[i];o.innerHTML=`<div class="cmp"><div class="a" id="A"><span class="em">🌞</span><span class="big" style="background:none">${p[0]}</span></div><div class="b" id="B"><span class="em">🌙</span><span class="big" style="background:none">${p[1]}</span></div></div><input class="slider" type="range" min="0" max="100" value="50"><p class="note" style="text-align:center">◀ ખસેડો ▶</p>`;const A=o.querySelector('#A'),B=o.querySelector('#B');o.querySelector('input').oninput=e=>{const v=e.target.value;A.style.transform=`scale(${.7+v/150}) rotate(${(50-v)/6}deg)`;B.style.transform=`scale(${1.4-v/150}) rotate(${(v-50)/6}deg)`;A.style.opacity=.4+v/170;B.style.opacity=1-v/170+.3}};
b.appendChild(pills(P.map(p=>p[0]),k=>{i=k;draw()}));b.appendChild(o);c.appendChild(b);
c.appendChild(box('🃏 ફ્લિપ કાર્ડ',flips(P)));
c.appendChild(quiz(P.map(p=>({q:`“${p[0]}” નો વિરુદ્ધાર્થી?`,o:[p[1],...shuf(P.filter(x=>x!=p)).slice(0,3).map(x=>x[1])]})),'🎯 વિરુદ્ધાર્થી ક્વિઝ'))};

/* ---------- 18 શબ્દ સમૂહ માટે એક શબ્દ ---------- */
X[18]=c=>{
const P=[['કહી શકાય નહિ તેવું','અકથ્ય'],['કલ્પી કે સમજી ન શકાય તેવું','અકલ્પ્ય'],['વણ તૂટેલા ચોખા','અક્ષત'],['જેમાંથી વસ્તુ ખૂટે નહિ તેવું પાત્ર','અક્ષયપાત્ર'],['લખતાં-વાંચતાં આવડવું તે','અક્ષરજ્ઞાન'],['એક એક અક્ષર','અક્ષરશઃ'],['ખૂટે નહિ તેવું','અખૂટ'],['ગણી શકાય નહિ તેટલું','અગણિત'],['આહાર બંધ કરવો તે','અનશન'],['જેનો કોઈ છેડો કે અંત નથી','અનંત'],['જેનો કોઈ બેલી નથી તે','અનાથ'],['નિરાધાર બાળકોને રહેવાનું સ્થળ','અનાથાશ્રમ'],['જેની શરૂઆત નથી તેવું','અનાદિ'],['મટકું માર્યા વગર','અનિમેષ'],['શબ્દ દ્વારા વ્યક્ત ન થઈ શકે તેવું','અનિર્વચનીય'],['ટાળી ન શકાય તેવું','અનિવાર્ય'],['અનુકરણ કરવા યોગ્ય','અનુકરણીય'],['ટચલી આંગળી પાસેની આંગળી','અનામિકા'],['આત્માને અનુલક્ષીને','અધ્યાત્મ'],['જેની પત્ની મૃત્યુ પામી હોય તેવો પુરુષ','વિધુર'],['સાચવી રાખવા સોંપેલી વસ્તુ','થાપણ'],['જેને કોઈ શત્રુ નથી તે','અજાતશત્રુ']];
c.appendChild(defBox('લાંબા શબ્દસમૂહને બદલે વપરાતો <b>એક જ શબ્દ</b>. વાક્ય પર ક્લિક કરો ➜ શબ્દો ઊડીને એક શબ્દમાં સંકોચાઈ જશે! 🪄'));
const b=box('🪄 સંકોચન જાદુ','');const o=$$('<div></div>');let i=0;
const draw=()=>{const p=P[i];o.innerHTML=`<div class="tagrow" id="tg">${p[0].split(' ').map((w,j)=>`<span style="transition-delay:${j*.12}s">${w}</span>`).join('')}</div><div class="one" id="on">${p[1]}</div><div style="text-align:center;margin-top:10px"><button class="pill" id="go">🪄 સંકોચો</button> <button class="pill" id="nx">બીજું ➜</button></div>`;
const tg=o.querySelector('#tg'),on=o.querySelector('#on');o.querySelector('#go').onclick=()=>{const g=tg.classList.toggle('gone');on.classList.toggle('go',g)};o.querySelector('#nx').onclick=()=>{i=(i+1)%P.length;draw()}};
draw();b.appendChild(o);c.appendChild(b);
c.appendChild(box('🃏 ફ્લિપ કાર્ડ — વાક્ય → શબ્દ',flips(P)));
c.appendChild(quiz(P.map(p=>({q:`“${p[0]}” — એક શબ્દ?`,o:[p[1],...shuf(P.filter(x=>x!=p)).slice(0,3).map(x=>x[1])]})),'🎯 એક શબ્દ ક્વિઝ'))};

/* ---------- 19 કહેવતો ---------- */
X[19]=c=>{
const P=[['અક્કરમીનો પડિયો કાણો','કમનસીબ ગમે તેટલા પ્રયત્ન કરે, પણ સિદ્ધિ ન મળે.','🕳️'],['અતિ લોભ તે પાપનું મૂળ','સર્વ અનિષ્ટોનું મૂળ લોભ છે.','💰'],['અધૂરો ઘડો છલકાય','અલ્પજ્ઞાની જ વિદ્વત્તાનો ડોળ કરે.','🏺'],['આડી રાત તેની શી વાત','ભવિષ્યના પરિણામ વિશે અગાઉથી અનુમાન અયોગ્ય છે.','🌙'],['આડે લાકડે આડો વાઢ','ખરાબ માણસો સાથે ખરાબ જ વર્તાવ હોવો ઘટે.','🪓'],['આપ ભલા તો જગ ભલા','પોતે ભલા તો સૌ સાથે ભલું.','😇'],['જેવું વાવો તેવું લણો','જેવાં કર્મ તેવાં ફળ.','🌾'],['ઉતાવળે આંબા ન પાકે','કામમાં ધીરજ જોઈએ.','🥭']];
c.appendChild(defBox('કહેવત = લોકઅનુભવનું ટૂંકું, ચોટદાર સત્ય. કાર્ડ પર ક્લિક કરો ➜ અર્થ ફરી દેખાશે.'));
c.appendChild(box('🃏 કહેવત કાર્ડ',flips(P.map(p=>[`${p[2]}<br>${p[0]}`,p[1]]))));
const b=box('🎠 કહેવત સ્લાઇડ-શો','');const o=$$('<div></div>');let i=0;const draw=()=>{const p=P[i];o.innerHTML=`<div class="stage" style="font-size:64px"><span style="animation:pop .5s">${p[2]}</span></div><div class="big">${p[0]}</div><p style="text-align:center;animation:in .6s .3s both">👉 ${p[1]}</p><div style="text-align:center"><button class="pill" id="pv">⬅</button><button class="pill" id="nx">➡</button></div>`;o.querySelector('#pv').onclick=()=>{i=(i+P.length-1)%P.length;draw()};o.querySelector('#nx').onclick=()=>{i=(i+1)%P.length;draw()}};draw();b.appendChild(o);c.appendChild(b);
c.appendChild(quiz(P.map(p=>({q:`“${p[0]}” — અર્થ?`,o:[p[1],...shuf(P.filter(x=>x!=p)).slice(0,3).map(x=>x[1])]})),'🎯 કહેવત ક્વિઝ'))};

/* ---------- 20 રૂઢિપ્રયોગ ---------- */
X[20]=c=>{
const P=[['અખાડા કરવા','જોયું ન જોયું કરવું, લક્ષ્ય ન આપવું','🤼'],['અગસ્ત્યના વાયદા','મુદત કદી પૂરી ન થવી, ખોટા વાયદા','📅'],['અડ્ડો જમાવવો','કાયમી મુકામ કરી દેવો','⛺'],['અનેક રંગ જોવા','સુખ-દુઃખમાંથી પસાર થવું','🎨'],['અવતાર ઉજાળવો','ગૌરવપૂર્વક જીવવું','🌟'],['અંગારો પાકવો','કુળને કલંક લગાવનાર પુત્ર નીવડવો','🔥'],['અંજાઈ જવું','પ્રભાવિત થવું','😲'],['અંધારામાં રાખવું','જાણ ન કરવી','🌑'],['આકાશ તૂટી પડવું','અચાનક મુશ્કેલી આવી પડવી','⛈️'],['આકાશ પાતાળ એક કરવું','પુષ્કળ પરિશ્રમ કરવો','🏔️']];
c.appendChild(defBox('રૂઢિપ્રયોગ = જેનો <b>શબ્દાર્થ</b> અલગ અને <b>રૂઢ (પ્રચલિત) અર્થ</b> અલગ હોય. સ્વિચ દબાવો ➜ શબ્દાર્થ ↔ રૂઢ અર્થ.'));
const b=box('🔀 શબ્દાર્થ ↔ રૂઢ અર્થ','');const o=$$('<div></div>');let i=0,fig=false;
const draw=()=>{const p=P[i];o.innerHTML=`<div class="stage" style="font-size:70px"><span style="animation:${fig?'colp':'pop'} .6s">${p[2]}</span></div><div class="big">${p[0]}</div><label class="sw ${fig?'on':''}" id="sw"><s></s>રૂઢ અર્થ બતાવો</label><div class="big" style="font-size:18px;min-height:40px;background:#12403a;opacity:${fig?1:.15};transition:.5s">${fig?p[1]:'🙈 (છુપાયેલો અર્થ)'}</div>`;o.querySelector('#sw').onclick=()=>{fig=!fig;draw()}};
b.appendChild(pills(P.map(p=>p[0]),k=>{i=k;fig=false;draw()}));b.appendChild(o);c.appendChild(b);
c.appendChild(box('🃏 ફ્લિપ કાર્ડ',flips(P.map(p=>[`${p[2]}<br>${p[0]}`,p[1]]))));
c.appendChild(quiz(P.map(p=>({q:`“${p[0]}” — અર્થ?`,o:[p[1],...shuf(P.filter(x=>x!=p)).slice(0,3).map(x=>x[1])]})),'🎯 રૂઢિપ્રયોગ ક્વિઝ'))};

/* ---------- 21 તળપદા શબ્દો ---------- */
X[21]=c=>{
const P=[['પદારથ','પદાર્થ'],['ઓચ્છવ','ઉત્સવ'],['પૂરણ','પૂર્ણ'],['જનમી','જન્મી'],['માંહી','માં'],['બાપડા','બિચારા'],['ભગત','ભક્ત'],['તીરથ','તીર્થ'],['જોગી','યોગી'],['જગન','યજ્ઞ'],['મૂરખ','મૂર્ખ'],['પુનઈ','પુણ્ય'],['અતારે','અત્યારે'],['હેંડો','ચાલો'],['એકલડો','એકલો'],['અભેમાન','અભિમાન'],['જુક્તિ','યુક્તિ'],['જાતરા','જાત્રા']];
c.appendChild(defBox('લોકબોલી / ગ્રામ્ય રૂપો = <b>તળપદા શબ્દો</b>. સ્લાઇડરથી તળપદા રૂપ ➜ શિષ્ટ (પ્રમાણિત) રૂપ બનતું જુઓ.'));
const b=box('🧪 તળપદું ➜ શિષ્ટ','');const o=$$('<div></div>');let i=0;
const draw=()=>{const p=P[i];o.innerHTML=`<div class="big" style="font-size:34px"><span id="w1" style="opacity:1;transition:.5s">${p[0]}</span> <span style="color:#ffd43b">➜</span> <span id="w2" style="opacity:.1;transition:.5s">${p[1]}</span></div><input class="slider" type="range" min="0" max="100" value="0"><p class="note" style="text-align:center">◀ તળપદું · શિષ્ટ ▶</p>`;const w1=o.querySelector('#w1'),w2=o.querySelector('#w2');o.querySelector('input').oninput=e=>{const v=e.target.value;w1.style.opacity=1-v/100*.9;w2.style.opacity=.1+v/100*.9;w2.style.transform=`scale(${.8+v/250})`;w2.style.color=v>70?'#2fe29b':'inherit'}};
b.appendChild(pills(P.map(p=>p[0]),k=>{i=k;draw()}));b.appendChild(o);c.appendChild(b);
c.appendChild(box('🃏 ફ્લિપ કાર્ડ',flips(P)));
c.appendChild(quiz(P.map(p=>({q:`“${p[0]}” નું શિષ્ટ રૂપ?`,o:[p[1],...shuf(P.filter(x=>x!=p)).slice(0,3).map(x=>x[1])]})),'🎯 તળપદા ક્વિઝ'))};

/* ---------- 22 અનેકાર્થી ---------- */
X[22]=c=>{
const D={'અક્ષ':['રમવાનો પાસો','માળાનો મણકો','ધરી','આંખ'],'અક્ષર':['અવિનાશી','વર્ણ','હરફ / બોલ','બ્રહ્મ'],'અજ':['બકરો','બ્રહ્મા','કામદેવ','ચંદ્ર','ઈશ્વર','રામના દાદા'],'અર્થ':['સમજૂતી','હેતુ','પૈસો','ગરજ'],'અંક':['આંકડો','ખોળો','નાટકનો વિભાગ','ચિહ્ન','કલંક'],'અનંત':['અપાર','વિષ્ણુ','શેષનાગ','બલરામ','આકાશ'],'અદા':['અભિનય','નખરાં','ચૂકતે / પૂરું'],'અમલ':['સત્તા','અફીણનો કેફ','વહીવટનો ગાળો']};
c.appendChild(defBox('એક શબ્દના અનેક અર્થ = <b>અનેકાર્થી શબ્દો</b>. શબ્દ પસંદ કરો ➜ તેના અર્થો કિરણોની જેમ ફેલાશે.'));
const b=box('🌐 અર્થ-કિરણો','');const o=$$('<div></div>');b.appendChild(pills(Object.keys(D),i=>{const k=Object.keys(D)[i];o.innerHTML='';o.appendChild(hub(k,D[k],'#ff922b'))}));b.appendChild(o);c.appendChild(b);
c.appendChild(box('🃏 ફ્લિપ કાર્ડ',flips(Object.entries(D).map(([k,v])=>[k,v.join(' · ')]))));
const ks=Object.keys(D);c.appendChild(quiz(ks.map(k=>({q:`“${k}” નો એક અર્થ કયો?`,o:[D[k][0],...shuf(ks.filter(x=>x!=k)).slice(0,3).map(x=>D[x][0])]})),'🎯 અનેકાર્થી ક્વિઝ'))};

/* ---------- 23 પરીક્ષામાં પુછાયેલા પ્રશ્નો ---------- */
X[23]=c=>{
c.appendChild(defBox('અગાઉની પરીક્ષાઓમાં પુછાયેલા પ્રશ્નો જેવા <b>MCQ</b> — બધા વિષયોની મિક્સ પ્રેક્ટિસ! સાચા જવાબથી પ્રગતિ-બાર ભરાશે.'));
const Q=[
{q:'“બીજાના ઉપકાર સામે અપકાર કરનારું” — શબ્દસમૂહ માટે એક શબ્દ?',o:['નમકહરામ','સહાયકારી','પરગજુ','નમકહલાલ'],e:'ઉપકારનો બદલો અપકારથી વાળે તે નમકહરામ.'},
{q:'જેની પત્ની મૃત્યુ પામી હોય તેવો પુરુષ — એક શબ્દ?',o:['વિધુર','ગંગાસ્વરૂપ','વિધવા','બીજવર']},
{q:'સાચવી રાખવા સોંપેલી વસ્તુ — એક શબ્દ?',o:['થાપણ','ઇનામ','અમાનત','ભેટ'],e:'PDF પ્રમાણે જવાબ: થાપણ.'},
{q:'જેને કોઈ શત્રુ નથી તે — એક શબ્દ?',o:['અજાતશત્રુ','અશત્રુ','શત્રુહીન','અરિ']},
{q:'જેમાંથી વસ્તુ ખૂટે નહીં તેવું પાત્ર — એક શબ્દ?',o:['અક્ષયપાત્ર','અક્ષરજ્ઞાન','અખાત','અક્ષત']},
{q:'દેવ + ઇન્દ્ર = ?',o:['દેવેન્દ્ર','દેવીન્દ્ર','દેવન્દ્ર','દેવૈન્દ્ર']},
{q:'“મુખ ચંદ્ર જેવું સુંદર છે” — અલંકાર?',o:['ઉપમા','રૂપક','ઉત્પ્રેક્ષા','વ્યતિરેક']},
{q:'“માતાપિતા” — સમાસ?',o:['દ્વન્દ્વ','દ્વિગુ','બહુવ્રીહિ','તત્પુરુષ']},
{q:'“જમીને” — કૃદંત?',o:['સંબંધક ભૂતકૃદંત','વર્તમાન કૃદંત','વિધ્યર્થ કૃદંત','ભવિષ્ય કૃદંત']},
{q:'“ઝાડ પરથી ફળ પડ્યું” — વિભક્તિ?',o:['પંચમી (અપાદાન)','ષષ્ઠી','તૃતીયા','સપ્તમી']},
{q:'“તો” નિપાત શું દર્શાવે છે?',o:['અન્ય-નિરપેક્ષતા','આદર','આગ્રહ','મર્યાદા']},
{q:'“અખંડ” નો વિરુદ્ધાર્થી?',o:['ખંડિત','અખિલ','સમગ્ર','પૂર્ણ']},
{q:'“અગ્નિ” નો સમાનાર્થી?',o:['પાવક','મેઘ','વાદળ','ગર્વ']},
{q:'“અક્ષ” નો એક અર્થ?',o:['રમવાનો પાસો','બકરો','નખરાં','કેફ']}];
c.appendChild(quiz(Q,'🏁 પરીક્ષા ક્વિઝ (14 પ્રશ્નો)'))};
