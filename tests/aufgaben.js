// Alle Musterlösungen müssen bestehen, typische falsche Lösungen nicht. Aufruf: node tests/aufgaben.js
const{ok,start,schluss}=require('./hilfe'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const FALSCH_PY={
'al-2':['def anzahl_ueber(werte, grenze):\n    anzahl = 0\n    for w in werte:\n        if w >= grenze:\n            anzahl = anzahl + 1\n    return anzahl','def anzahl_ueber(werte, grenze):\n    anzahl = 0\n    for w in werte:\n        if w > grenze:\n            anzahl = anzahl + 1\n        return anzahl','def anzahl_ueber(werte, grenze):\n    return 2'],
'al-3':['def durchschnitt(werte):\n    summe = 0\n    for w in werte:\n        summe = summe + w\n        return summe / len(werte)','def durchschnitt(werte):\n    summe = 0\n    for w in werte:\n        summe = summe + w\n    return summe','def durchschnitt(werte):\n    return 5'],
'al-5':['def suche(liste, gesucht):\n    for i in range(len(liste)):\n        if liste[i] == gesucht:\n            return i\n        return -1','def suche(liste, gesucht):\n    for i in range(len(liste)):\n        if liste[i] == gesucht:\n            return i + 1\n    return -1','def suche(liste, gesucht):\n    p = -1\n    for i in range(len(liste)):\n        if liste[i] == gesucht:\n            p = i\n    return p'],
'al-9':['class Bonuskarte:\n    def __init__(self, inhaber):\n        self.inhaber = inhaber\n        self.punkte = 0\n    def sammeln(self, anzahl):\n        self.punkte = self.punkte + anzahl\n    def uebertragen(self, andere, anzahl):\n        self.punkte = self.punkte - anzahl\n        andere.sammeln(anzahl)\n        return True','class Bonuskarte:\n    def __init__(self, inhaber):\n        self.inhaber = inhaber\n        self.punkte = 0\n    def sammeln(self, anzahl):\n        self.punkte = self.punkte + anzahl\n    def uebertragen(self, andere, anzahl):\n        if anzahl <= self.punkte:\n            andere.sammeln(anzahl)\n            return True\n        return False'],
'al-11':['class Bonuskarte:\n    def __init__(self, inhaber):\n        self.inhaber = inhaber\n        self.punkte = 0\n    def sammeln(self, anzahl):\n        self.punkte = self.punkte + 2 * anzahl\nclass Goldkarte(Bonuskarte):\n    pass','class Bonuskarte:\n    def __init__(self, inhaber):\n        self.inhaber = inhaber\n        self.punkte = 0\n    def sammeln(self, anzahl):\n        self.punkte = self.punkte + anzahl\nclass Goldkarte:\n    def __init__(self, inhaber):\n        self.inhaber = inhaber\n        self.punkte = 0\n    def sammeln(self, anzahl):\n        self.punkte = self.punkte + 2 * anzahl'],
'al-14':['def schnitte(laenge):\n    n = 0\n    while laenge > 10:\n        laenge = laenge / 2\n        n = n + 1\n    return n','def schnitte(laenge):\n    n = 0\n    for i in range(100):\n        if laenge > 10:\n            laenge = laenge / 2\n            n = n + 1\n    return n','def schnitte(laenge):\n    if laenge < 10:\n        return 0\n    return 1 + schnitte(laenge / 2)','def schnitte(laenge):\n    if laenge <= 10:\n        return 1\n    return 1 + schnitte(laenge / 2)']};
const RICHTIG_PY={'al-14':['# hier ist keine for oder while Schleife\ndef schnitte(laenge):\n    """ruft sich selbst auf, while waere verboten"""\n    text = "for while"\n    if laenge <= 10:\n        return 0\n    return 1 + schnitte(laenge / 2)\nfor i in range(2):\n    print(schnitte(40))']};
const FALSCH_SQL={
'dm-5':["SELECT name, geburtsjahr FROM Tier WHERE art = 'Katze' AND geburtsjahr > 2019","SELECT name, geburtsjahr FROM Tier WHERE art = 'Katze' AND geburtsjahr >= 2019 ORDER BY name","SELECT name, geburtsjahr FROM Tier WHERE art = 'Katze' AND geburtsjahr > 2019 ORDER BY geburtsjahr"],
'dm-6':['SELECT art FROM Tier GROUP BY art','SELECT COUNT(*) FROM Tier',"SELECT art, COUNT(*) FROM Tier WHERE geburtsjahr > 2000 GROUP BY art HAVING COUNT(*) > 1"],
'dm-7':["SELECT Tier.name, Halter.name FROM Tier, Halter WHERE Halter.ort = 'Radebeul'","SELECT Tier.name, Halter.name FROM Tier JOIN Halter ON Tier.h_id = Halter.h_id","SELECT Tier.name, Halter.name FROM Tier JOIN Halter ON Tier.t_id = Halter.h_id WHERE Halter.ort = 'Radebeul'","SELECT Tier.name, Halter.name FROM Tier JOIN Halter ON Tier.h_id = Halter.h_id WHERE Halter.h_id = 1 OR Halter.h_id = 5"],
'dm-8':['SELECT Tier.name, SUM(kosten) FROM Tier JOIN Behandlung ON Tier.t_id = Behandlung.t_id GROUP BY Tier.name','SELECT Tier.name, COUNT(*) FROM Tier JOIN Behandlung ON Tier.t_id = Behandlung.t_id GROUP BY Tier.t_id','SELECT Tier.name, kosten FROM Tier JOIN Behandlung ON Tier.t_id = Behandlung.t_id'],
'dm-9':['SELECT DISTINCT Aerztin.name FROM Aerztin JOIN Behandlung ON Aerztin.a_id = Behandlung.a_id WHERE Behandlung.t_id = 1',"SELECT Aerztin.name FROM Aerztin JOIN Behandlung ON Aerztin.a_id = Behandlung.a_id JOIN Tier ON Behandlung.t_id = Tier.t_id WHERE Tier.name = 'Balu'",'SELECT name FROM Aerztin WHERE a_id < 3']};
const LOGIK={'ti-5':{r:[[{id:'g1',t:'OR',x:200,y:100},{id:'g2',t:'AND',x:350,y:60}],[{s:'i1',t:'g1',p:0},{s:'i2',t:'g1',p:1},{s:'i0',t:'g2',p:0},{s:'g1',t:'g2',p:1},{s:'g2',t:'out',p:0}]],
 f:[[[{id:'g1',t:'AND',x:200,y:100},{id:'g2',t:'AND',x:350,y:60}],[{s:'i1',t:'g1',p:0},{s:'i2',t:'g1',p:1},{s:'i0',t:'g2',p:0},{s:'g1',t:'g2',p:1},{s:'g2',t:'out',p:0}]],[[{id:'g1',t:'OR',x:200,y:100},{id:'g2',t:'OR',x:350,y:60}],[{s:'i1',t:'g1',p:0},{s:'i2',t:'g1',p:1},{s:'i0',t:'g2',p:0},{s:'g1',t:'g2',p:1},{s:'g2',t:'out',p:0}]],[[],[{s:'i0',t:'out',p:0}]]]}};
const FALSCH_DEA={
'sa-4':[{s:['a','b','c'],start:0,end:[2],t:[[0,'0',1],[0,'1',0],[1,'0',1],[1,'1',2],[2,'0,1',2]]},{s:['a','b','c'],start:0,end:[2],t:[[0,'0',1],[1,'1',2]]}],
'sa-5':[{s:['a','b','c','d'],start:0,end:[3],t:[[0,'A,B',1],[1,'0,1,2',2],[2,'0,1,2',3],[3,'0,1,2',3]]},{s:['a','b','c'],start:0,end:[2],t:[[0,'A,B',1],[1,'0,1,2',2]]}],
'sa-6':[{s:['S','A','E'],start:0,end:[2],t:[[0,'a',1],[1,'b',1],[1,'c',2],[2,'c',2]]},{s:['S','A','E'],start:0,end:[2],t:[[0,'a',1],[1,'b',2],[2,'c',2]]}]};
const FALSCH_NETZ={'rn-15':[{eintrag:'192.168.30.20',ger:{'Säge':{dns:'192.168.30.2'},'Büro':{gw:'192.168.40.1'}}},{eintrag:'192.168.30.10',ger:{'Säge':{dns:'192.168.30.2'}}},{eintrag:'192.168.30.10',ger:{'Säge':{dns:'192.168.30.1'},'Büro':{gw:'192.168.40.1'}}}]};
(async()=>{
 const{url,neu,ende}=await start(),p=await neu();await p.goto(url);
 const alle=await p.evaluate(()=>Object.values(UEB).map(u=>({id:u.id,typ:u.typ,ans:u.ans,paare:u.paare,opts:Array.isArray(u.opts)?u.opts:null,loes:u.loes,lsg:u.lsg,afb:u.afb,k:u.k})));
 // eine Lösung über die Oberfläche eingeben und prüfen
 const probe=(id,art,wert)=>p.evaluate(async([id,art,wert])=>{E={};S=leer();const a=aufgabe(UEB[id]);main.replaceChildren(a);
  if(art==='felder')$$('.zu input,.zu select',a).forEach((f,i)=>{f.value=wert[i];f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}))});
  else if(art==='code'){const t=$('textarea',a);t.value=wert;t.dispatchEvent(new Event('input',{bubbles:true}))}
  else if(art==='logik')$('.tool',a)._set(...wert);else $('.tool',a)._set(wert);
  [...$$('button',a)].find(b=>/^(Prüfen|Lösung prüfen)$/.test(b.textContent)).click();
  for(let i=0;i<400&&!$('p[role=status]',a).textContent;i++)await new Promise(r=>setTimeout(r,10));
  return{t:$('p[role=status]',a).textContent,gel:!!S.done[id]&&S.done[id].s===2}},[id,art,wert]);
 let auto=0;
 for(const u of alle){
  if(u.typ==='offen')continue;auto++;
  const R=[],F=[];let art='felder';
  if(u.typ==='wert'){const r=u.ans.map(a=>a[1][0]);R.push(r,r.map(x=>x+'.'),r.map(x=>` ${x} `));u.ans.forEach((a,i)=>{F.push(r.map((x,j)=>j===i?(x==='ja'?'nein':x==='nein'?'ja':/^\d+$/.test(x)?String(Number(x)+1):x+'X'):x))});F.push(r.map((x,j)=>j?x:x+' oder 1'),r.map((x,j)=>j?x:'weiß nicht'))}
  else if(u.typ==='zuord'){const r=u.paare.map(a=>a[1]);R.push(r);for(let i=0;i<2;i++)F.push(r.map((x,j)=>j===i?u.opts.find(o=>o!==x):x))}
  else if(u.typ==='py'){art='code';R.push(u.loes,...(RICHTIG_PY[u.id]||[]));F.push(...FALSCH_PY[u.id])}
  else if(u.typ==='sql'){art='code';R.push(u.loes);F.push(...FALSCH_SQL[u.id])}
  else if(u.typ==='logik'){art='logik';R.push(LOGIK[u.id].r);F.push(...LOGIK[u.id].f)}
  else{art='set';R.push(u.lsg);F.push(...(u.typ==='dea'?FALSCH_DEA:FALSCH_NETZ)[u.id])}
  ok(F.length>=2,u.id+': weniger als zwei falsche Lösungen');
  for(const r of R){const e=await probe(u.id,art,r);ok(e.gel,`${u.id}: Musterlösung abgelehnt (${JSON.stringify(r).slice(0,80)}): ${e.t}`)}
  for(const f of F){const e=await probe(u.id,art,f);ok(!e.gel&&e.t&&!/^Richtig/.test(e.t),`${u.id}: falsche Lösung angenommen (${JSON.stringify(f).slice(0,120)}): ${e.t}`);
   if(u.id==='al-14'&&/while|for i/.test(f))ok(/^Ergebnis richtig, aber nicht rekursiv/.test(e.t),'al-14: Meldung '+e.t);
   if(u.id==='dm-5'&&!/ORDER/.test(f))ok(/ORDER BY/.test(e.t)&&/[Ss]ortier/.test(e.t),'dm-5: Meldung '+e.t)}
 }
 console.log('automatisch geprüfte Aufgaben:',auto);
 // Lernstandstest: richtige Antworten der Kurzantworten
 ok(await p.evaluate(()=>TEST.filter(t=>t.typ==='wert').every(t=>t.ans.every(a=>passt(a,t.ans)&&passt(a+'.',t.ans))&&!passt(t.ans[0]+' oder 3',t.ans)&&!passt('x',t.ans))),'Lernstandstest: Kurzantworten');
 // tolerante Antworten
 const T=[['4 Vergleiche',['4'],1],['4 Vergleiche.',['4'],1],['4.',['4'],1],['„4“',['4'],1],['4 oder 5',['4'],0],['5 oder 4',['4'],0],['nicht 4',['4'],0],['minus 4',['4'],0],['-4',['4'],0],['−4',['-4'],1],['14',['4'],0],['4 5',['4'],0],['4, 5',['4'],0],['12,10 € pro Nutzer',['12,10'],1],['12,10€',['12,10'],1],['Ausgabe: 20',['20'],1],['4-fach',['4'],1],['4mal',['4'],1],['4 mal',['4'],1],['nein, anderes Netz',['nein'],1],['Nein.',['nein'],1],['ja oder nein',['nein'],0],['ja',['nein'],0],['nein, ja',['nein'],0],['2D hex',['2D'],1],['2 D',['2D'],1],['2D A',['2D'],0],['2 A',['2'],0],['0010 1101',['00101101'],1],['4 bis 5',['4'],0],['4 mehr',['4'],0],['mehr als 4',['4'],0],['HAUS!',['HAUS'],1],['Haus oder Maus',['HAUS'],0],['',['4'],0],['50 Vergleiche insgesamt',['50'],1],['10.0.5.0/24',['10.0.5.0','10.0.5.0/24'],1],['254 Geräte',['254'],1]];
 const er=await p.evaluate(T=>T.map(([a,b])=>passt(a,b)),T);T.forEach((t,i)=>ok(er[i]===!!t[2],`passt("${t[0]}", ${t[1]}) = ${er[i]}`));
 const M=[['Theke, Büro 1',['Theke','Büro 1'],1],['Büro 1 und Theke',['Theke','Büro 1'],1],['büro 1; theke.',['Theke','Büro 1'],1],['Theke',['Theke','Büro 1'],0],['Theke, Büro 1, Büro 2',['Theke','Büro 1'],0],['Theke, Büro 2',['Theke','Büro 1'],0],['P0EA und P11A',['P11A','P0EA'],1],['110, 100',['100','110'],1],['100',['100','110'],0],['True, dann False',['True','False'],1]];
 const em=await p.evaluate(T=>T.map(([a,b])=>passtMenge(a,b)),M);M.forEach((t,i)=>ok(em[i]===!!t[2],`passtMenge("${t[0]}") = ${em[i]}`));
 // Varianten: viele Tage, Aufbau, Musterlösung besteht, Quelltext mit echtem Python
 const V=await p.evaluate(()=>{const r=[];for(const id in VAR)for(let i=0;i<300;i++){const u=variante(UEB[id],'2027-'+i);const s=JSON.stringify(u);r.push({id,i,typ:u.typ,q:u.q,code:u.code,mat:u.mat,ans:u.ans,paare:u.paare,sol:u.sol,hint:u.hint,cae:u.caesar&&caesar(...u.caesar),key:u.caesar?.[1],schlecht:/undefined|NaN|null|\[object|Infinity/.test(s.replace(/"t":.*$/,'').replace(/None/g,'')),gleich:s===JSON.stringify(variante(UEB[id],'2027-'+i)),ok:u.ans?u.ans.every(([n,a])=>passt(a[0],a)):u.paare.every(x=>UEB[id].opts.includes(x[1]))})}return r});
 const proId={};V.forEach(v=>{ok(!v.schlecht&&v.gleich&&v.ok,`Variante ${v.id}/${v.i}`);(proId[v.id]??=new Set()).add(JSON.stringify([v.q,v.code,v.ans,v.paare,v.cae]))});
 for(const id in proId)ok(proId[id].size>=5,`Varianten ${id}: nur ${proId[id].size} verschiedene`);
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'var')),py=V.filter(v=>v.code).map(v=>({c:v.code,a:v.ans.map(x=>x[1][0]),id:v.id}));
 fs.writeFileSync(path.join(tmp,'v.json'),JSON.stringify({py,rest:V.filter(v=>!v.code)}));
 console.log(execFileSync('python3',['-I',path.join(__dirname,'varianten.py'),path.join(tmp,'v.json')]).toString().trim());
 // Behauptungen unter „Zeilen erklären“ mit Python und SQLite nachrechnen
 const Z=await p.evaluate(()=>({z:ZEILEN.map(z=>z[0]),bsp:Object.fromEntries(TOPICS.map(t=>[t.id,t.bsp])),woerter:TOPICS.map(t=>t.zus.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length),db:DBS.tier}));fs.writeFileSync(path.join(tmp,'z.json'),JSON.stringify(Z));
 console.log(execFileSync('python3',['-I',path.join(__dirname,'zeilen.py'),path.join(tmp,'z.json')]).toString().trim());
 ok(!p.fehler.length,'Konsole: '+p.fehler.slice(0,3).join(' | '));
 await ende();schluss('Aufgaben')})().catch(e=>{console.error(e);process.exit(1)});
