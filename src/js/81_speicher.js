/* ---------- Speicher: Lernstand ---------- */
const KEY='abi-inf-gk-2027',EKEY=KEY+'-entwuerfe';
const TAG=864e5,heute=()=>{const d=new Date();d.setHours(0,0,0,0);return d},iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,vonIso=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},dt=d=>d.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'});
/* v bleibt 1, damit ältere Dateien lesbar sind. fassung 2 kennt die neuen Abstände der Wiederholung */
const leer=()=>({v:1,fassung:2,ev:{},self:{},done:{},rep:{},err:[],test:{},plan:{datum:'2027-05-13',tage:4,liste:null,ok:{}},sims:[],oral:{},verm:{},lauf:null});
const istStand=x=>!!x&&x.v===1&&!!x.ev&&typeof x.ev==='object';
/* Älteren oder unvollständigen Lernstand ergänzen */
function einlesen(x){
 const l=leer(),o={...l,...x,plan:{...l.plan,...(x.plan||{})}};
 for(const k of ['ev','self','done','rep','test','oral','verm'])if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={};
 for(const k of ['err','sims'])if(!Array.isArray(o[k]))o[k]=[];
 if(Array.isArray(o.plan?.liste))o.plan.liste=o.plan.liste.map(x=>/^Probeprüfung.*(Wildkameras|Kajakverleih|Tanz-App|Riesenrad)|^Zusätzliche Probeprüfung/.test(x?.t)?{...x,t:'Eine Probeprüfung wiederholen'}:x);
 if(o.lauf&&!SIMS.some(s=>s.id===o.lauf.id))o.lauf=null;
 if(x.fassung!==2){o.fassung=2;
  /* bisher richtig Gelöstes war nicht mehr vorgemerkt: einmal nach etwa sieben Tagen wieder vorlegen */
  Object.entries(o.done).forEach(([id,d])=>{if(!o.rep[id]&&d&&d.s===2){const t=d.t?plus(vonIso(d.t),7):heute();o.rep[id]={b:1,d:iso(t<heute()?heute():t)}}});
  Object.entries(o.oral).forEach(([id,s])=>{if(!o.rep[id])o.rep[id]=s===2?{b:1,d:iso(plus(heute(),7))}:{b:0,d:iso(plus(heute(),1))}})}
 return o}
let S=leer(),speicherOk=true;
try{const x=JSON.parse(localStorage.getItem(KEY));if(istStand(x))S=einlesen(x)}catch(e){speicherOk=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));speicherOk=true}catch(e){speicherOk=false}}

/* ---------- Speicher: angefangene Eingaben ---------- */
let E={};try{E=JSON.parse(localStorage.getItem(EKEY))||{}}catch(e){}
const sichereE=()=>{try{localStorage.setItem(EKEY,JSON.stringify(E))}catch(e){}};
/* Eingaben aus alten Wiederholungen nach einem Tag vergessen, alle anderen nach 90 Tagen ohne Änderung */
Object.keys(E).forEach(k=>{const t=E[k]&&E[k].t;if(!t||t<iso(plus(heute(),-90))||(k.startsWith('w:')&&t<iso(plus(heute(),-1))))delete E[k]});
const merkeE=(k,v)=>{if(v===''||v===null||v===undefined)delete E[k];else E[k]={v,t:iso(heute())};sichereE()};
const vergissE=(...pre)=>{Object.keys(E).forEach(k=>{if(pre.some(p=>k===p||k.startsWith(p+':')))delete E[k]});sichereE()};
const hatE=p=>Object.keys(E).some(k=>k===p||k.startsWith(p+':'));
/* Feld mit gespeichertem Entwurf füllen und jede Änderung sichern */
function behalte(f,k){if(E[k])f.value=E[k].v;const s=()=>merkeE(k,f.value);f.addEventListener('input',s);f.addEventListener('change',s);return f}
function behalteTool(t,k){if(E[k])try{t._lade(JSON.parse(JSON.stringify(E[k].v)))}catch(e){delete E[k]}t._neu=()=>merkeE(k,JSON.parse(JSON.stringify(t._get())));return t}
/* Modelle mit Textfeldern: Eingaben ohne eigenen Speicher wieder einsetzen */
function behalteModell(w,k){if(w._get)return behalteTool(w,k);$$('textarea,input:not([type=radio]):not([type=checkbox]),select',w).forEach((f,j)=>{const alt=E[k+':'+j];behalte(f,k+':'+j);if(alt)['input','change'].forEach(x=>f.dispatchEvent(new Event(x,{bubbles:true})))});return w}

/* ---------- Lernstand je Kompetenz ---------- */
const NAME=['üben','teilweise','sicher'],ERGNAME=['noch nicht gelungen','teilweise gelungen','gelungen'];
const erg=(k,s,src,x)=>{(S.ev[k]??=[]).push({s,src,t:iso(heute()),...(x?{x}:{})});S.ev[k]=S.ev[k].slice(-20)};
/* Auswahlaufgaben kann man auch durch Raten lösen */
const istAuswahl=(k,e)=>e.src==='test'?TEST.find(t=>t.k===k)?.typ==='wahl':UEB[e.src]?.typ==='zuord';
const erfolge=k=>{const e=(S.ev[k]||[]).filter(x=>x.s===2);return{tage:new Set(e.map(x=>x.t)).size,frei:e.some(x=>!istAuswahl(k,x))}};
/* Mittel der letzten drei Ergebnisse. „Sicher“ zusätzlich nur nach Erfolgen an zwei Tagen, einer davon ohne Auswahlaufgabe */
function stand(k){const e=(S.ev[k]||[]).slice(-3);if(!e.length)return null;const m=e.reduce((a,x)=>a+x.s,0)/e.length;if(m<.75)return 0;const f=erfolge(k);return m>=1.5&&f.tage>1&&f.frei?2:1}
/* Was zu „sicher“ noch fehlt */
function fehltNoch(k){const s=stand(k);if(s!==1)return'';const f=erfolge(k);if(!f.tage)return'Zu „sicher“ fehlen Erfolge an zwei verschiedenen Tagen.';if(f.tage<2)return f.frei?'Zu „sicher“ fehlt ein Erfolg an einem anderen Tag.':'Zu „sicher“ fehlt ein Erfolg an einem anderen Tag, und zwar ohne Auswahlaufgabe.';return f.frei?'Die letzten Ergebnisse waren noch gemischt.':'Zu „sicher“ fehlt ein Erfolg ohne Auswahlaufgabe.'}
const stHtml=s=>s===null||s===undefined?'<span class="st gx">noch offen</span>':`<span class="st g${s}">${NAME[s]}</span>`;
const ergHtml=s=>s===null||s===undefined?'':`<span class="st g${s}">${ERGNAME[s]}</span>`;

/* ---------- Wiederholung ---------- */
/* Aufgabe zu einer Kennung: Übung, mündliche Aufgabe oder Praxisauftrag */
const nachId=id=>UEB[id]||ORAL.find(o=>o.id===id)||SOFT.find(p=>p.id===id);
/* b = 0: noch nicht gelungen. b = 1: Kontrolle nach 7 Tagen. b = 2: Kontrolle nach insgesamt 21 Tagen. b = 3: fertig */
function merke(id,s){const r=S.rep[id],h=iso(heute());
 if(s<2){S.rep[id]={b:0,d:iso(plus(heute(),s?2:1))};return}
 if(!r){S.rep[id]={b:1,d:iso(plus(heute(),7))};return}
 if(!r.d||r.d>h)return;
 S.rep[id]=r.b===0?{b:1,d:iso(plus(heute(),7))}:r.b===1?{b:2,d:iso(plus(heute(),14))}:{b:3,d:null}}
const vorgemerkt=()=>Object.keys(S.rep).filter(i=>S.rep[i].d&&nachId(i));
const faellig=()=>{const h=iso(heute());return vorgemerkt().filter(i=>S.rep[i].d<=h).sort((a,b)=>(S.rep[a].b>0)-(S.rep[b].b>0)||(S.rep[a].d<S.rep[b].d?-1:S.rep[a].d>S.rep[b].d?1:0))};
const balken=t=>{const n=t.komp.length,z=[2,1,0].map(s=>t.komp.filter(k=>stand(k.id)===s).length);return `<span class="bal" role="img" aria-label="${z[0]} sicher, ${z[1]} teilweise, ${z[2]} üben, ${n-z[0]-z[1]-z[2]} offen">${z.map((x,i)=>`<i class="s${2-i}" style="width:${x/n*100}%"></i>`).join('')}</span>`};
