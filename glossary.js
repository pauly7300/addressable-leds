// Glossary shared by "How addressable LEDs work" and "Inside the LED controller".
// Each term: [id, name, words to link in the page text (or null), definition]
{
const G=[
['Time units',[
 ['ms','Millisecond (ms)',/\bms\b/,'One thousandth of a second. Sending one picture to 50 pixels takes 1.5 ms.'],
 ['us','Microsecond (µs)',/µs(?![a-z])/,'One millionth of a second, or a thousandth of a millisecond. One bit takes 1.25 µs. The symbol µ is the Greek letter mu, said “micro.”'],
 ['ns','Nanosecond (ns)',/\bns\b/,'One billionth of a second, or a thousandth of a microsecond. One tick of a 240 MHz clock is about 4 ns.'],
 ['mhz','Megahertz (MHz)',/\bMHz\b/,'Millions of times per second. A 16 MHz clock ticks 16 million times a second, so each tick lasts 62.5 ns.']]],
['The signal',[
 ['wire','Data wire',/\bdata wire\b/,'The one wire that carries color information. The strip’s other wires supply power. Between every two pixels it is a separate short piece.'],
 ['high','High',/\bhigh\b/,'The wire is connected to the supply voltage. High alone does not mean 1: how long it stays high decides that.'],
 ['low','Low',/\blow\b/,'The wire is connected to ground, so its voltage is about zero.'],
 ['pulse','Pulse',/\bpulses?\b/,'One trip up to high and back down to low. Each pulse carries one bit.'],
 ['flip','Flip',/\bflips?\b/,'One change of the wire, from low to high or from high to low. Every bit takes two flips.'],
 ['bit','Bit',/\bbits?\b/,'The smallest piece of data: a 1 or a 0. Here a 1 is a long pulse (0.8 µs high) and a 0 is a short one (0.4 µs high).'],
 ['byte','Byte',/\bbytes?\b/,'Eight bits, read together as a number from 0 to 255. One byte sets the brightness of one color.'],
 ['packet','Packet',/\bpackets?\b/,'The 24 bits meant for one pixel: one byte each for green, red and blue. It is a way of counting bits. Nothing on the wire marks where one packet ends and the next begins.'],
 ['reset','Reset',/\breset\b/,'A quiet stretch when the wire stays low for about 280 µs. It tells every pixel that the picture is complete.']]],
['Inside a pixel',[
 ['pixel','Pixel',null,'One addressable LED: a small chip plus a red, a green and a blue LED in the same package. LED stands for light-emitting diode.'],
 ['holding','Holding row',/\bholding row\b/,'The memory where a pixel collects its 24 new bits as they arrive. Filling it does not change the light. Engineers call it a shift register.'],
 ['showing','Showing row',/\bshowing row\b/,'The memory that sets the color the LED is lit with right now. Engineers call it the latch register.'],
 ['latch','Latch',/\blatch\b/,'The moment each pixel copies its holding row into its showing row and changes color. The reset triggers it, so all the pixels change together.'],
 ['pass','Keeping and passing along',/\bcopying\b/,'A pixel keeps the first 24 bits it hears after a reset. From then until the next reset, it repeats every bit to the next pixel.'],
 ['chip','Chip',null,'The tiny square of silicon inside each pixel that holds all its circuits. It has no processor and runs no program.'],
 ['stopwatch','Stopwatch',/\bstopwatch\b/,'The timer that each bit’s rising edge starts. After about 0.6 µs the chip looks at the wire once to tell a 1 from a 0. Engineers call that look sampling.'],
 ['edge','Rising edge',/\brising edge\b/,'The instant the wire goes from low to high. It marks the start of every bit.'],
 ['counter','Bit counter',/\bcounter\b/,'The circuit that counts the bits a pixel hears. At 24 it switches the pixel from keeping to passing along. The latch sets it back to zero.'],
 ['rebuild','Signal rebuilder',null,'The circuit that sends out a new, clean pulse for every bit passed along. Datasheets call this signal reshaping.'],
 ['pwm','Dimmer (pulse-width modulation, or PWM)',/\bpulse-width modulation\b/,'A way to set brightness by switching a light fully on and off very quickly. The larger the share of time it is on, the brighter it looks.'],
 ['blink','Blink',/\bblinks\b/,'One on-and-off cycle of a dimmer. Newer chips do about 2,000 a second and older ones about 400. The color value, 0 to 255, sets how much of each blink is on.'],
 ['delay','Repeat delay',null,'The short time a pixel takes to repeat what it hears: up to about 0.3 µs. This is why neighboring wires can be at different voltages at the same instant.']]],
['The controller',[
 ['controller','Controller',null,'The small computer that decides the colors and sends them down the strip. An Arduino or an ESP32 board is a common choice.'],
 ['pin','Data pin',/\bdata pin\b/,'The controller’s metal contact that the data wire connects to. The controller’s program can set it high or low.'],
 ['switch','Switch (transistor)',/\btransistors?\b/,'A transistor is an electronic switch with no moving parts. The data pin uses a pair: one connects to the supply voltage, the other to ground.'],
 ['supply','Supply voltage',/\bsupply voltage\b/,'The voltage a chip uses for high. It is 5 volts on a classic Arduino and 3.3 volts on an ESP32.'],
 ['ground','Ground',/\bground\b/,'The zero-volt side of the circuit. Connecting the wire to ground makes it low.'],
 ['tick','Clock tick',/\bticks?\b/,'One beat of the controller’s internal clock. The controller measures time by counting ticks.'],
 ['picture','Picture',/\bpictures?\b/,'One complete set of colors for the whole strip, also called a frame. A moving pattern is many pictures shown one after another.'],
 ['ws','WS2812B and NeoPixel',/\bWS2812B\b/,'WS2812B is a very common addressable LED chip. NeoPixel is the Adafruit company’s brand name for this kind of LED.']]]];
const ALL=new Map(G.flatMap(g=>g[1]).map(t=>[t[0],t]));

const css=document.createElement('style');css.textContent=`
#app{position:relative}
#gl{min-height:34px;padding:2px 14px;font-size:17px}
#bar #speed{flex:1 1 200px;text-align:right;white-space:nowrap}
#other{display:inline-flex;margin-top:8px;border:1px solid var(--cu);border-radius:6px;overflow:hidden;font-weight:500;font-size:17px;line-height:1.45;white-space:nowrap}
#other>*{padding:3px 14px;color:var(--cu);text-decoration:none}#other>*+*{border-left:1px solid var(--cu)}#other a:hover{background:#4a3a35}#other span{background:var(--cu);color:#1b120c;font-weight:600}#other a:focus-visible{outline-offset:-3px}
.term{display:inline;min-height:0;padding:0;border:0;border-radius:2px;background:none;color:inherit;font:inherit;text-decoration:underline dotted var(--cu) 2px;text-underline-offset:4px;cursor:help}
.term:hover{color:var(--cu)}
#pop{position:fixed;z-index:9;width:min(400px,calc(100vw - 32px));background:#f5f0ea;color:#1b181c;border-radius:8px;padding:14px 18px 12px;box-shadow:0 10px 36px #000b;line-height:1.42;font-size:17px}
#pop[hidden],#terms[hidden]{display:none}
#pop b{display:block;font-size:20px;line-height:1.2;margin:0 34px 4px 0}
#pop button{color:#1b181c;border:0;min-height:36px;padding:0;text-decoration:underline;margin-top:4px}
#pop .x,#terms .x{position:absolute;top:8px;right:8px;width:36px;min-height:36px;margin:0;padding:0;border:0;font-size:24px;line-height:1;text-decoration:none}
#terms{position:absolute;z-index:8;top:0;right:0;width:min(520px,94vw);background:#2b2429;border-left:1px solid var(--line);box-shadow:-12px 0 36px #0009;display:flex;flex-direction:column}
#terms>h2{font-size:28px;padding:16px 60px 12px 24px;border-bottom:1px solid var(--line)}
#terms .in{overflow-y:auto;padding:0 24px 24px;overscroll-behavior:contain}
#terms h3{font:600 21px/1.2 "Barlow Semi Condensed",Barlow,sans-serif;color:var(--cu);margin:22px 0 6px}
#terms dl{margin:0}#terms dt{font-weight:600;padding-top:9px}#terms dd{margin:0;color:#ded5ce;line-height:1.42}
#terms .on{background:#4a3a35;box-shadow:0 0 0 8px #4a3a35}
#terms table{width:100%;border-collapse:collapse;margin-top:8px;font-variant-numeric:tabular-nums}
#terms caption{text-align:left;font-weight:600;padding-top:14px;line-height:1.35}
#terms td{border-top:1px solid var(--line);padding:5px 0}#terms td:last-child{text-align:right;font-weight:600}`;
document.head.append(css);

const app=document.getElementById('app'),el=(tag,id,html='')=>{const e=document.createElement(tag);if(id)e.id=id;e.innerHTML=html;return e};
const STRETCH=[['One tick at 240 MHz (4.2 ns)','4 thousandths of a second'],['One bit (1.25 µs)','1¼ seconds'],['One pixel’s 24 bits (30 µs)','30 seconds'],['One millisecond','about 17 minutes'],['One full picture, 50 pixels (1.8 ms)','30 minutes'],['One real second','about 11½ days']];
const table=`<table><caption>If one microsecond were stretched to one second, then…</caption><tbody>${STRETCH.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>`;
const panel=el('aside','terms',`<h2 id="gh">Glossary</h2><button class="x" aria-label="Close glossary">×</button><div class="in" tabindex="0">${G.map((g,i)=>`<h3>${g[0]}</h3><dl>${g[1].map(t=>`<div id="g-${t[0]}"><dt>${t[1]}</dt><dd>${t[3]}</dd></div>`).join('')}</dl>${i?'':table}`).join('')}</div>`);
panel.hidden=true;panel.setAttribute('aria-labelledby','gh');
const pop=el('div','pop');pop.hidden=true;pop.setAttribute('role','dialog');
const btn=el('button','gl','Glossary');btn.title='G';btn.setAttribute('aria-expanded','false');
document.getElementById('bar').append(btn);app.append(panel,pop);
for(const e of[panel,pop])e.addEventListener('wheel',v=>v.stopPropagation());   // full screen uses the wheel to zoom

let from=null,held=null;                                             // held: what was playing when the glossary opened
const forget=()=>held=null;
document.getElementById('play').addEventListener('click',forget);document.getElementById('step').addEventListener('click',forget);
function fit(){panel.style.bottom=document.getElementById('dock').offsetHeight+'px'}
function openPanel(id){
  closePop();fit();if(panel.hidden)held=window.__sim?.hold();panel.hidden=false;btn.setAttribute('aria-expanded','true');
  if(app.getBoundingClientRect().top<-40)app.scrollIntoView();
  panel.querySelectorAll('.on').forEach(e=>e.classList.remove('on'));
  const box=panel.querySelector('.in');if(id){const e=document.getElementById('g-'+id);e.classList.add('on');box.scrollTop+=e.getBoundingClientRect().top-box.getBoundingClientRect().top-24}
  box.focus({preventScroll:true})}
function closePanel(){if(panel.hidden)return;panel.hidden=true;if(held)window.__sim.release(held);held=null;btn.setAttribute('aria-expanded','false')}
function closePop(){if(pop.hidden)return;pop.hidden=true;if(from?.isConnected)from.focus({preventScroll:true});from=null}
function openPop(a){
  const t=ALL.get(a.dataset.t);from=a;
  pop.innerHTML=`<b>${t[1]}</b>${t[3]}<br><button data-all="${t[0]}">See it in the glossary</button><button class="x" aria-label="Close">×</button>`;
  pop.setAttribute('aria-label',t[1]);pop.hidden=false;
  const r=a.getClientRects()[0],w=pop.offsetWidth,h=pop.offsetHeight,below=r.bottom+10+h<innerHeight;
  pop.style.left=Math.max(16,Math.min(innerWidth-w-16,r.left-20))+'px';pop.style.top=Math.max(8,below?r.bottom+10:r.top-h-10)+'px';
  pop.querySelector('.x').focus({preventScroll:true})}
document.addEventListener('click',e=>{
  const a=e.target.closest('.term');
  if(a){a===from?closePop():openPop(a);return}
  if(e.target.dataset?.all){openPanel(e.target.dataset.all);return}
  if(e.target.closest('#pop .x')||!e.target.closest('#pop'))closePop();
  if(e.target.closest('#terms .x')){closePanel();btn.focus()}
  if(e.target===btn)panel.hidden?openPanel():closePanel()});
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape')pop.hidden?closePanel():closePop();
  else if(e.key.toLowerCase()==='g')panel.hidden?openPanel():closePanel()});
addEventListener('scroll',closePop);addEventListener('resize',()=>{closePop();fit()});

// switch between the three pages, under the title
const PAGES=[['Controller','Inside the LED controller','controller.html'],['Pixel','Inside the LED pixel','pixel.html'],['Strip','How addressable LEDs work','index.html']];
const h1=document.querySelector('h1'),lead=el('div'),nav=el('nav','other',PAGES.map(p=>p[1]===h1.textContent?`<span aria-current="page">${p[0]}</span>`:`<a href="${p[2]}" title="${p[1]}">${p[0]}</a>`).join(''));
nav.setAttribute('aria-label','Pages');h1.replaceWith(lead);lead.append(h1,nav);

// link the first use of each term inside an element's own text
function link(root){
  const seen=new Set();
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('b,a,button,kbd')?2:1}),nodes=[];
  while(w.nextNode())nodes.push(w.currentNode);
  for(let n of nodes)for(;;){
    let best=null;for(const t of ALL.values()){if(!t[2]||seen.has(t[0]))continue;const m=t[2].exec(n.data);if(m&&(!best||m.index<best.i||m.index===best.i&&m[0].length>best.s.length))best={i:m.index,s:m[0],id:t[0]}}
    if(!best)break;seen.add(best.id);
    const mid=n.splitText(best.i),rest=mid.splitText(best.s.length),a=el('button');a.className='term';a.dataset.t=best.id;a.textContent=best.s;mid.replaceWith(a);n=rest}}
const cap=document.getElementById('cb'),mo=new MutationObserver(relink);
function relink(){mo.disconnect();closePop();link(cap);mo.observe(cap,{childList:true})}
relink();document.querySelectorAll('#facts>div,#notes,.n').forEach(link);
}
