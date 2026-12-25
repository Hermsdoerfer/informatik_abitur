// Gemeinsames für alle Tests: Server, Browser, Zählung
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const HTML=path.join(__dirname,'..','index.html');
let gut=0;const fehler=[];
const ok=(b,t)=>{if(b)gut++;else{fehler.push(t);console.log('  FEHLER:',t)}};
async function start(opt={}){
 const srv=http.createServer((q,a)=>{a.setHeader('content-type','text/html; charset=utf-8');a.end(fs.readFileSync(HTML))});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const url=`http://127.0.0.1:${srv.address().port}/`,b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 const neu=async(o={})=>{const c=await b.newContext({permissions:['microphone'],...opt,...o}),p=await c.newPage();p.fehler=[];p.on('pageerror',e=>p.fehler.push(String(e)));p.on('console',m=>{if(m.type()==='error')p.fehler.push(m.text())});p.on('request',r=>{if(!/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(r.url()))p.fehler.push('externe Anfrage: '+r.url())});return p};
 return{url,neu,ende:async()=>{await b.close();srv.close()}}}
const schluss=n=>{console.log(`${n}: ${gut} Prüfungen bestanden, ${fehler.length} Fehler`);process.exitCode=fehler.length?1:0};
module.exports={ok,start,schluss};
