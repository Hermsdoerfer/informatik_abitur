/* ---------- Zeit und Aufnahme ---------- */
let raeumen=[];const aufraeumen=()=>{const r=raeumen;raeumen=[];r.forEach(f=>f())};
/* opt: auto = sofort starten, rest = Restzeit in Sekunden, tick(rest) = regelmäßige Meldung, ende() = Zeit abgelaufen */
function uhr(min,opt={}){let rest=opt.rest??min*60,l=null,ende=0;
 const w=el(`<div class="phase"><div class="uhr" role="timer"></div><div class="reihe"><button type="button" class="haupt">Start</button><button type="button">Zurücksetzen</button></div></div>`),[a,b]=$$('button',w);
 const z=()=>{const r=Math.max(0,Math.ceil(rest));$('.uhr',w).textContent=`${String(Math.floor(r/60)).padStart(2,'0')}:${String(r%60).padStart(2,'0')}`;$('.uhr',w).classList.toggle('ab',r<=(min>=5?60:15))};
 const halt=()=>{clearInterval(l);l=null;a.textContent='Weiter'},um=()=>{a.disabled=true;a.textContent='Zeit abgelaufen'};
 const los=()=>{ende=Date.now()+rest*1000;a.textContent='Pause';l=setInterval(()=>{rest=Math.max(0,(ende-Date.now())/1000);z();opt.tick&&opt.tick(rest);if(rest<=0){halt();um();opt.ende&&opt.ende()}},250)};
 a.onclick=()=>l?halt():los();
 b.onclick=()=>{clearInterval(l);l=null;rest=min*60;a.disabled=false;a.textContent='Start';z();opt.tick&&opt.tick(rest)};
 raeumen.push(()=>clearInterval(l));z();if(rest<=0)um();else if(opt.auto)los();return w}
/* o.url = vorhandene Aufnahme, o.fertig(url) = Aufnahme übergeben. Ohne o.fertig wird sie beim Verlassen gelöscht.
   Das Mikrofon wird nach jeder Aufnahme freigegeben, auch wenn man währenddessen weitergeht. */
function rekorder(o={}){
 const geht=window.isSecureContext!==false&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder;
 if(!geht)return el('<p class="klein">Die Aufnahme ist in dieser Ansicht nicht möglich. Öffne die Seite über eine Adresse mit https oder nimm dich mit der Sprachmemo-App auf.</p>');
 let r=null,st=null,url=o.url||null,weg=false,wartet=false;
 const w=el(`<div class="reihe"><button type="button">Aufnahme starten</button><span class="klein" aria-live="polite">${o.hinweis||'Die Aufnahme bleibt auf diesem Gerät und wird beim Verlassen der Seite gelöscht.'}</span></div>`),b=$('button',w),t=$('span',w);
 const frei=()=>{if(st)st.getTracks().forEach(x=>x.stop());st=null};
 const zeig=()=>{$('audio',w)?.remove();const a=el('<audio controls></audio>');a.src=url;w.append(a);b.textContent='Neu aufnehmen'};
 b.onclick=async()=>{
  if(r&&r.state==='recording'){r.stop();return}
  if(wartet)return;wartet=true;let s;
  try{s=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){t.textContent='Kein Zugriff auf das Mikrofon. Erlaube ihn in den Einstellungen des Browsers.';return}finally{wartet=false}
  if(weg){s.getTracks().forEach(x=>x.stop());return}
  st=s;const c=[];r=new MediaRecorder(s);r.ondataavailable=e=>{if(e.data.size)c.push(e.data)};
  r.onstop=()=>{s.getTracks().forEach(x=>x.stop());st=null;const alt=url;url=URL.createObjectURL(new Blob(c,{type:r.mimeType}));if(alt)URL.revokeObjectURL(alt);
   if(o.fertig)o.fertig(url);else if(weg){URL.revokeObjectURL(url);return}
   if(!weg){zeig();t.textContent=o.danach||'Hör dir die Aufnahme an, bevor du die Erwartung ansiehst.'}};
  r.start();b.textContent='Aufnahme beenden';t.textContent='Aufnahme läuft.'};
 raeumen.push(()=>{weg=true;if(r&&r.state==='recording')r.stop();frei();if(!o.fertig&&url)URL.revokeObjectURL(url)});
 if(url)zeig();return w}
