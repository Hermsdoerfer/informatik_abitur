/* ---------- Fehlersuche an Netzkonfigurationen im Browser ---------- */
/* Jede Szene: zwei Netze, ein Router. Die IP-Adressen (ip) stimmen, Fehler stecken in den übrigen Angaben */
const NETZE={
werkstatt:{t:'Holzwerkstatt',seite:'www.holzwerk.de',eintrag:'192.168.30.20',router:['192.168.30.1','192.168.40.1'],
 ger:[{n:'Säge',seg:0,ip:'192.168.30.21',gw:'192.168.30.1',dns:''},{n:'Lager',seg:0,ip:'192.168.30.22',gw:'192.168.30.1',dns:'192.168.30.2'},{n:'Büro',seg:1,ip:'192.168.40.21',gw:'192.168.30.1',dns:'192.168.30.2'},{n:'Webserver',art:'web',seg:0,ip:'192.168.30.10',gw:'192.168.30.1',dns:'192.168.30.2'},{n:'DNS-Server',art:'dns',seg:0,ip:'192.168.30.2',gw:'192.168.30.1',dns:'192.168.30.2'}],
 loes:'Säge: Der DNS-Server 192.168.30.2 fehlt. Büro: Das Gateway muss im eigenen Netz liegen, also 192.168.40.1. DNS-Server: Der Eintrag für die Seite muss 192.168.30.10 heißen.',
 lsg:{eintrag:'192.168.30.10',ger:{'Säge':{dns:'192.168.30.2'},'Büro':{gw:'192.168.40.1'}}}},
archiv:{t:'Stadtarchiv',seite:'www.archiv-suche.de',eintrag:'172.20.1.10',router:['172.20.1.1','172.20.2.1'],
 ger:[{n:'Lesesaal 1',seg:1,ip:'172.20.2.31',gw:'172.20.2.1',dns:'172.20.1.2',mask:'255.255.0.0'},{n:'Lesesaal 2',seg:1,ip:'172.20.2.32',gw:'172.20.2.1',dns:'172.20.1.2'},{n:'Scanner-PC',seg:0,ip:'172.20.1.41',gw:'172.20.1.1',dns:'172.20.1.1'},{n:'Webserver',art:'web',seg:0,ip:'172.20.1.10',gw:'',dns:'172.20.1.2'},{n:'DNS-Server',art:'dns',seg:0,ip:'172.20.1.2',gw:'172.20.1.1',dns:'172.20.1.2'}],
 loes:'Lesesaal 1: Die Maske 255.255.0.0 ist falsch, richtig ist 255.255.255.0. Sonst hält der Rechner die Server für Geräte im eigenen Netz und fragt das Gateway gar nicht. Webserver: Das Gateway 172.20.1.1 fehlt, deshalb kommen Antworten nicht zurück in den Lesesaal. Scanner-PC: Als DNS-Server ist der Router eingetragen, richtig ist 172.20.1.2.',
 lsg:{eintrag:'172.20.1.10',ger:{'Lesesaal 1':{mask:'255.255.255.0'},'Webserver':{gw:'172.20.1.1'},'Scanner-PC':{dns:'172.20.1.2'}}}}};
const ipZahl=s=>{const t=String(s).trim().split('.');return t.length===4&&t.every(x=>/^\d{1,3}$/.test(x)&&+x<256)?t.reduce((a,x)=>a*256+Number(x),0):null};
const gleichesNetz=(a,b,m)=>{const[x,y,z]=[a,b,m].map(ipZahl);return x!==null&&y!==null&&z!==null&&((x&z)>>>0)===((y&z)>>>0)};
TOOLS.netz=(o={})=>{
 let name=o.szene||'werkstatt',N,akt=0;
 const plan=()=>NETZE[name];
 const neu=()=>{const q=plan();N={eintrag:q.eintrag,ger:q.ger.map(g=>({mask:'255.255.255.0',...g}))};akt=0};
 neu();
 const I=[...Array(8)].map(nid);
 const w=el(`<div class="tool">${o.wahl?`<div class="reihe form"><label>Netz <select id="${I[6]}" data-sz>${Object.entries(NETZE).map(([k,v])=>`<option value="${k}">${v.t}</option>`).join('')}</select></label></div>`:''}
 <h4>Netzplan</h4><div class="scroll plan2"></div>
 <h4>Einstellungen</h4><div class="reihe form"><label>Gerät <select id="${I[0]}" data-g></select></label></div><div class="zu nf"></div>
 <h4>Testen</h4><div class="reihe form"><label>von <select id="${I[5]}" data-von></select></label><label>ping auf <input id="${I[7]}" data-ziel size="15" inputmode="decimal"></label><button type="button" data-ping>ping</button></div>
 <div class="reihe"><button type="button" data-ip>Seite über die Adresse öffnen</button><button type="button" data-name>Seite über den Namen öffnen</button><button type="button" data-r>Einstellungen zurücksetzen</button></div>
 <pre class="aus" aria-live="polite">Noch kein Test.</pre><div class="lo"></div></div>`);
 const web=()=>N.ger.find(g=>g.art==='web'),pcs=()=>N.ger.filter(g=>!g.art),von=()=>N.ger.find(g=>g.n===$('[data-von]',w).value);
 const aus=t=>$('.aus',w).textContent=t;
 /* Ein Paket von Gerät g an eine Adresse zustellen. Ergebnis: z = Empfänger oder f = Meldung */
 const zustellen=(g,ziel)=>{
  if(ipZahl(ziel)===null)return{f:'Das ist keine gültige IP-Adresse.'};
  const an=s=>plan().router[s]===ziel?'router':N.ger.find(x=>x.seg===s&&x.ip===ziel),stumm={f:`Keine Antwort von ${ziel}.`};
  if(gleichesNetz(g.ip,ziel,g.mask)){const z=an(g.seg);return z?{z}:stumm}
  if(g.gw.trim()!==plan().router[g.seg]||!gleichesNetz(g.ip,g.gw,g.mask))return{f:'Zielnetz nicht erreichbar.'};
  const s=[0,1].find(s=>gleichesNetz(plan().router[s],ziel,'255.255.255.0')),z=s===undefined?null:an(s);
  return z?{z}:stumm};
 /* ping gelingt nur, wenn Hinweg und Rückweg funktionieren */
 const ping=(g,ziel)=>{ziel=String(ziel).trim();const r=zustellen(g,ziel);if(r.f)return r;if(r.z!=='router'&&zustellen(r.z,g.ip).f)return{f:`Keine Antwort von ${ziel}.`};return r};
 const ueberIp=(g,ip)=>{const r=ping(g,ip);return r.f?{f:'Die Seite wurde nicht geladen. '+r.f}:r.z.art==='web'?{ok:true}:{f:`Unter ${ip} antwortet kein Webserver.`}};
 const ueberName=g=>{const d=g.dns.trim();if(!d)return{f:'Der Name wurde nicht gefunden. Es ist kein DNS-Server eingetragen.'};
  const r=ping(g,d);if(r.f||r.z.art!=='dns')return{f:`Der Name wurde nicht gefunden. Unter ${d} antwortet kein DNS-Server.`};
  const e=ueberIp(g,N.eintrag.trim());return e.ok?e:{f:`Der DNS-Server nennt die Adresse ${N.eintrag}. ${e.f}`}};
 function felder(){
  const g=N.ger[akt],b=$('.nf',w),F=[['IP-Adresse','ip'],['Subnetzmaske','mask'],['Gateway','gw'],['DNS-Server','dns']];
  b.innerHTML=F.map(([n,k],i)=>`<label for="${I[1+i]}">${n}</label><input id="${I[1+i]}" data-k="${k}" value="${esc(g[k])}" inputmode="decimal" autocomplete="off"${k==='ip'?' readonly':''}>`).join('')+(g.art==='dns'?`<label for="${I[0]}e">Eintrag für ${plan().seite}</label><input id="${I[0]}e" data-k="eintrag" value="${esc(N.eintrag)}" inputmode="decimal" autocomplete="off">`:'');
  $$('input',b).forEach(f=>f.addEventListener('input',()=>{if(f.dataset.k==='eintrag')N.eintrag=f.value;else g[f.dataset.k]=f.value;w._neu?.()}))}
 function loesung(){
  if(!o.wahl)return;
  const b=$('.lo',w);b.innerHTML=`<div class="reihe"><button type="button" class="haupt">Reparatur prüfen</button></div><p role="status"></p><details><summary>Lösung</summary><p>${plan().loes}</p></details>`;
  $('button',b).onclick=async()=>{const r=await w.check(),p=$('p',b);p.className=r.ok?'ok':'nein';p.textContent=r.m}}
 function zeig(){
  const R=plan().router;
  $('.plan2',w).innerHTML=`<table><tr><th>Netz</th><th>Gerät</th><th>IP-Adresse</th></tr>${[0,1].map(s=>`<tr><td>${s+1}</td><td>Router</td><td>${R[s]}</td></tr>`+N.ger.filter(g=>g.seg===s).map(g=>`<tr><td>${s+1}</td><td>${g.n}</td><td>${g.ip}</td></tr>`).join('')).join('')}</table><p class="klein">Aufgerufen wird die Seite ${plan().seite}. Beide Netze verwenden die Maske 255.255.255.0. Der Router ist richtig eingestellt.</p>`;
  $('[data-g]',w).innerHTML=N.ger.map((g,i)=>`<option value="${i}">${g.n}</option>`).join('');$('[data-g]',w).value=akt;
  $('[data-von]',w).innerHTML=pcs().map(g=>`<option>${g.n}</option>`).join('');$('[data-ziel]',w).value=web().ip;
  felder();loesung();aus('Noch kein Test.')}
 $('[data-g]',w).onchange=e=>{akt=Number(e.target.value);felder()};
 $('[data-ping]',w).onclick=()=>{const z=$('[data-ziel]',w).value.trim(),r=ping(von(),z);aus(`${von().n}> ping ${z}\n${r.f||`4 Antworten von ${z}.`}`)};
 $('[data-ip]',w).onclick=()=>{const r=ueberIp(von(),web().ip);aus(`${von().n}> http://${web().ip}\n${r.f||'Die Seite wird angezeigt.'}`)};
 $('[data-name]',w).onclick=()=>{const r=ueberName(von());aus(`${von().n}> http://${plan().seite}\n${r.f||'Die Seite wird angezeigt.'}`)};
 $('[data-r]',w).onclick=()=>{neu();zeig();w._neu?.()};
 if(o.wahl)$('[data-sz]',w).onchange=e=>{name=e.target.value;neu();zeig();w._neu?.()};
 zeig();
 w.check=async()=>{const f=pcs().filter(g=>!ueberName(g).ok);return f.length?{ok:false,m:`${f.length===1?'Ein Rechner öffnet':f.length+' Rechner öffnen'} die Seite noch nicht über den Namen: ${f.map(g=>g.n).join(', ')}.`}:{ok:true,m:`Alle ${pcs().length} Rechner öffnen die Seite über den Namen.`}};
 w._get=()=>({name,N});
 w._lade=v=>{if(NETZE[v.name]&&v.N?.ger?.length===NETZE[v.name].ger.length){name=v.name;N=v.N;akt=0;if(o.wahl)$('[data-sz]',w).value=name;zeig()}};
 w._set=l=>{N.eintrag=l.eintrag;Object.entries(l.ger).forEach(([n,x])=>Object.assign(N.ger.find(g=>g.n===n),x));zeig()};
 return w};
