/* ---------- Aufgaben ---------- */
function bewerten(id,k,cb){const w=el(`<div><p><b>Wie gut ist dir die Aufgabe gelungen?</b></p><div class="reihe"><button type="button">noch nicht</button><button type="button">teilweise</button><button type="button">gekonnt</button></div></div>`);$$('button',w).forEach((b,s)=>b.onclick=()=>{fertig(id,k,s,w);cb&&cb(s)});return w}
/* Feld für den Fehlerspeicher */
function notiz(id){const i=nid(),f=el(`<div role="status"><p>Gespeichert. Die Aufgabe steht jetzt in deiner Wiederholungsliste.</p><label for="${i}">Was war der Fehler oder die Lücke? (für den Fehlerspeicher)</label><div class="reihe"><input id="${i}" style="flex:1 1 260px" maxlength="200"><button type="button">Notieren</button></div></div>`);
 $('button',f).onclick=()=>{const n=$('input',f).value.trim();if(!n)return;const e=S.err.find(e=>e.id===id);if(e){e.note=n;e.ok=false;e.t=iso(heute())}else S.err.push({id,note:n,t:iso(heute()),ok:false});save();f.replaceChildren(el('<p class="ok">Im Fehlerspeicher notiert.</p>'))};return f}
function fertig(id,k,s,w){
 erg(k,s,id);S.done[id]={s,t:iso(heute()),n:(S.done[id]?.n||0)+1};merke(id,s);
 if(s===2){const alt=S.err.find(e=>e.id===id),r=S.rep[id];if(alt)alt.ok=true;
  w.replaceChildren(el(`<p class="ok" role="status">Als gelungen gespeichert.${r&&r.d?` Zur Kontrolle kommt die Aufgabe am ${dt(vonIso(r.d))} noch einmal.`:' Du hast sie auch bei den Kontrollen gelöst, sie kommt nicht mehr wieder.'}</p>`))}
 else w.replaceChildren(notiz(id));
 save()}
const AFB=['','I: Wiedergeben','II: Anwenden','III: Beurteilen'];
/* vor = Anfang der Kennung für gespeicherte Eingaben, in der Wiederholung mit Datum */
function aufgabe(u,vor=''){
 const ek=(typeof vor==='string'?vor:'')+u.id,w=el(`<article class="auf" id="a-${u.id}">${rand(lhVon(u))}<header><b>${KOMP[u.k].n}</b><span>Anforderungsbereich ${AFB[u.afb]}</span><span class="st0"></span></header><p class="frage">${u.q}</p></article>`),d=S.done[u.id];
 if(d)$('.st0',w).innerHTML=ergHtml(d.s);
 if(u.neu)w.append(el('<p class="klein">Bei dieser Wiederholung sind die Werte neu.</p>'));
 if(u.code)w.append(el(`<pre>${esc(u.code)}</pre>`));if(u.mat)w.append(el(`<div class="scroll">${u.mat}</div>`));if(u.caesar)w.append(el(`<pre style="white-space:pre-wrap">${caesar(...u.caesar)}</pre>`));
 let versuche=0,h=0,auf=false,tool=null;
 const arb=el('<div></div>'),fb=el('<p role="status"></p>'),hz=el('<div class="rand"></div>'),lz=el('<div></div>'),kn=el('<div class="reihe"></div>');w.append(arb,fb,hz,kn,lz);
 const loesung=auto=>{if(auf)return;auf=true;kn.remove();lz.className='loes';let s=u.sol||'';
  if(u.typ==='sql')s=`<pre>${esc(u.loes.replace(/ (FROM|JOIN|WHERE|GROUP BY|ORDER BY)/g,'\n$1'))}</pre><p>Andere Formulierungen mit demselben Ergebnis sind gleichwertig.</p>`;
  lz.innerHTML=`<h3>Musterlösung</h3><div>${s}</div>`;
  if(u.krit)lz.append(el(`<div><p><b>Prüfe deine Antwort:</b></p><ul class="krit">${u.krit.map(x=>`<li><label><input type="checkbox" id="${nid()}">${x}</label></li>`).join('')}</ul></div>`));
  if(u.lsg&&tool){const b=el('<button type="button">Muster im Editor anzeigen</button>');b.onclick=()=>{tool._neu=null;tool._set(JSON.parse(JSON.stringify(u.lsg)))};lz.append(b)}
  if(auto!==undefined){const x=el('<div></div>');lz.append(x);fertig(u.id,u.k,auto,x)}else lz.append(bewerten(u.id,u.k))};
 const hb=u.hint&&u.hint.length?el('<button type="button">Hilfe 1 anzeigen</button>'):null;
 if(hb)hb.onclick=()=>{hz.append(el(`<div class="hilfe"><b># Hilfe ${h+1}</b> ${esc(u.hint[h])}</div>`));h++;if(h>=u.hint.length)hb.remove();else hb.textContent=`Hilfe ${h+1} anzeigen`};
 const pruef=(ok,m,ohne)=>{versuche++;fb.className=ok?'ok':'nein';fb.textContent=(ok?'Richtig. ':ohne?'':'Noch nicht richtig. ')+(m||'');
  if(ok)loesung(versuche===1&&h===0?2:h<2&&versuche<4?1:0);
  else if(versuche>=2&&!$('.zl',kn)){const b=el('<button type="button" class="zl">Musterlösung ansehen</button>');b.onclick=()=>loesung(0);kn.append(b)}};
 /* mehrere Felder gemeinsam prüfen, richtig(f, j) entscheidet für jedes Feld */
 const felder=(html,wahl,richtig)=>{const f=el(`<div class="zu">${html}</div>`),b=el('<button type="button" class="haupt">Prüfen</button>'),x=$$('input,select',f);arb.append(f);x.forEach((i,j)=>behalte(i,ek+':'+j));
  b.onclick=()=>{if(x.some(i=>!i.value.trim())){fb.className='';fb.textContent=wahl?'Bitte alles zuordnen.':'Bitte alle Felder ausfüllen.';return}
   const o=x.map(richtig);x.forEach((i,j)=>{i.style.borderColor=o[j]?'var(--gut)':'var(--rot)';i.setAttribute('aria-invalid',!o[j])});pruef(o.every(Boolean),o.every(Boolean)?'':`${o.filter(Boolean).length} von ${o.length} stimmen.`)};kn.append(b)};
 if(u.typ==='offen'){const i=nid();arb.append(el(`<div><label for="${i}" class="klein">Notiere Stichpunkte oder formuliere deine Antwort laut.</label><textarea id="${i}" rows="4"></textarea></div>`));
  const f=behalte($('textarea',arb),ek+':0'),b=el('<button type="button" class="haupt" disabled>Mit der Musterlösung vergleichen</button>'),l=el(`<label><input type="checkbox" id="${nid()}"> Ich habe laut geantwortet.</label>`),c=()=>b.disabled=!(f.value.trim().length>14||$('input',l).checked);
  f.addEventListener('input',c);$('input',l).onchange=c;b.onclick=()=>loesung();kn.append(b,l);c()}
 else if(u.typ==='wert')felder(u.ans.map(([n])=>{const i=nid();return`<label for="${i}">${n}</label><input id="${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`}).join(''),false,(f,j)=>passt(f.value,u.ans[j][1]));
 else if(u.typ==='zuord')felder(u.paare.map(([n])=>{const i=nid();return`<label for="${i}">${n}</label><select id="${i}"><option value="">bitte wählen</option>${u.opts.map(o=>`<option>${o}</option>`).join('')}</select>`}).join(''),true,(f,j)=>f.value===u.paare[j][1]);
 else{tool=u.typ==='py'?TOOLS.py(u):u.typ==='sql'?TOOLS.sql({loes:u.loes,ord:u.ord,zweit:u.zweit,start:'SELECT '}):TOOLS[u.typ](u.opts);behalteTool(tool,ek+':t');arb.append(tool);
  const b=el('<button type="button" class="haupt">Lösung prüfen</button>');b.onclick=async()=>{b.disabled=true;const r=await tool.check();b.disabled=false;if(!auf)pruef(r.ok,r.m,r.ohne)};kn.append(b)}
 if(hb)kn.append(hb);
 if(hatE(ek)){const b=el('<button type="button" class="still">Eingabe leeren</button>');b.onclick=()=>{vergissE(ek);const n=aufgabe(u,vor);w.replaceWith(n);n.tabIndex=-1;n.focus()};kn.append(b)}
 return w}
