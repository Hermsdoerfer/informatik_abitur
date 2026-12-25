/* ---------- Kurze Antworten tolerant prüfen ---------- */
const STOPP=new Set(['ODER','NICHT','KEIN','KEINE','KEINEN','UND','BIS','MINUS','PLUS','MEHR','WENIGER','WENIG','UNTER','ÜBER','MINDESTENS','HÖCHSTENS','STATT','OHNE','FAST','ALS','ZU','NIE','FALSCH']);
/* einheitliche Minuszeichen, keine Anführungszeichen, keine Satzzeichen am Ende */
const glatt=s=>String(s).normalize('NFC').replace(/[−–—‐‑]/g,'-').replace(/["'„“”‚‘’»«`]/g,'').replace(/\s+/g,' ').trim().replace(/[\s.,;:!?]+$/,'').toUpperCase();
const kern=s=>glatt(s).replace(/\s+/g,'');
const EINHEIT=/^(\(?[A-ZÄÖÜß]{2,}\.?\)?|€|%|X)$/;
function passt(ein,liste){
 const L=liste.map(kern),x=glatt(ein);
 if(!x)return false;
 if(L.includes(kern(x)))return true;
 /* ja oder nein mit Begründung: „nein, anderes Netz“ */
 if(L.some(l=>l==='JA'||l==='NEIN')){const w=x.split(/[^A-ZÄÖÜß]+/).filter(Boolean),g=w[0]==='JA'?'NEIN':'JA';return L.includes(w[0])&&!w.includes(g)&&!w.includes('ODER')}
 /* „Ausgabe: 20“ oder „= 20“ */
 const y=x.replace(/^(DIE |DER |DAS )?(AUSGABE|ERGEBNIS|ANTWORT|SCHLÜSSEL|VERSCHIEBUNG|LÖSUNG)( IST| LAUTET)?\s*[:=]?\s+(?=\S)/,'').replace(/^=\s*/,'');
 if(L.includes(kern(y)))return true;
 /* „4 Vergleiche“, „12,10 € pro Nutzer“: Wörter am Ende weglassen, solange davor eine Zahl steht */
 const t=y.split(' ');
 while(t.length>1){const w=t[t.length-1].replace(/[.,;:!?]+$/,'');if(STOPP.has(w)||/^[A-F]{1,2}$/.test(w)||!EINHEIT.test(w))break;
  t.pop();const r=glatt(t.join(' '));if(/\d/.test(r)&&L.includes(kern(r))&&!STOPP.has(t[t.length-1]))return true}
 /* „4-fach“, „4mal“, „12,10€“ */
 const z=kern(y).replace(/(-?FACHE?R?S?|-?MAL|€|%)$/,'');
 return z!==kern(y)&&/^[\d.,-]+$/.test(z)&&L.includes(z)}
/* mehrere Angaben in beliebiger Reihenfolge */
function passtMenge(ein,menge){let x=' '+glatt(ein).replace(/[,;/&+()]/g,' ').replace(/\s+/g,' ')+' ';
 for(const m of [...menge].sort((a,b)=>b.length-a.length)){const g=' '+glatt(m)+' ',i=x.indexOf(g);if(i<0)return false;x=x.slice(0,i)+' '+x.slice(i+g.length)}
 return x.trim().split(' ').every(w=>!w||w==='UND'||w==='DANN')}
