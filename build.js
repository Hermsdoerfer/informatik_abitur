// Baut index.html aus src/. Aufruf: node build.js
const fs=require('fs'),path=require('path');
const S=path.join(__dirname,'src'),lies=f=>fs.readFileSync(path.join(S,f),'utf8'),liste=d=>fs.readdirSync(path.join(S,d)).sort();
const b64=(d,f)=>fs.readFileSync(path.join(S,d,f)).toString('base64');
const datei=Object.fromEntries(liste('dateien').map(f=>[f,b64('dateien',f)]));
const bilder=Object.fromEntries(liste('bilder').map(f=>[f.replace(/\.webp$/,''),'data:image/webp;base64,'+b64('bilder',f)]));
const js=liste('js').map(f=>lies('js/'+f)).join('');
// Icon im Browser-Tab steckt in der Seite, apple-touch-icon.png (Startbildschirm) liegt daneben
const icon=`<link rel="icon" type="image/png" sizes="32x32" href="data:image/png;base64,${fs.readFileSync(path.join(S,'icon-32.png')).toString('base64')}"><link rel="icon" type="image/svg+xml" sizes="any" href="data:image/svg+xml;base64,${fs.readFileSync(path.join(S,'icon.svg')).toString('base64')}"><link rel="apple-touch-icon" href="apple-touch-icon.png"><meta name="apple-mobile-web-app-title" content="Haltepunkt"><meta name="theme-color" content="#f3f4ee">`;
const html=lies('kopf.html').replace('<!--ICON-->',icon)+`const DATEI=${JSON.stringify(datei)};const BILDER=${JSON.stringify(bilder)};\n`+js+lies('lib/skulpt.html')+lies('lib/skulpt_stdlib.html')+lies('lib/sqljs.html');
fs.writeFileSync(path.join(__dirname,'index.html'),html);
console.log('index.html:',(html.length/1e6).toFixed(2),'MB');
