// Erzeugt die neuen Übungsdateien für FLACI und DB Browser in src/dateien. Aufruf: node werkzeug/dateien.js
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const Z=path.join(__dirname,'..','src','dateien'),schreibe=(n,o)=>fs.writeFileSync(path.join(Z,n),JSON.stringify(o,null,2));
/* Grammatik: Zeilen wie "S -> l A" */
function grammatik(name,description,zeilen,wort){const nt=zeilen.map(z=>z.split(' -> ')[0]),text=zeilen.join('\n');
 return{name,description,language:'',grammar:{bnf:zeilen.map(z=>{const[n,r]=z.split(' -> ');return{name:n,rhs:r.split(' | ').map(a=>[a.split(' ').map(s=>({name:s,type:nt.includes(s)?'nt':'t'})),''])}}),terminals:null,inputText:text,testInput:wort},text}}
/* Automat: zust = [Name, Endzustand], uebergang = [von, Zeichen, nach] mit Nummern ab 0 */
function automat(name,description,alph,zust,ueb,worte){
 return{name,description,type:'DEA',automaton:{acceptCache:[],simulationInput:[],Alphabet:alph,StackAlphabet:['|'],States:zust.map(([n,f],i)=>({ID:i+1,Name:n,x:110+i*160,y:200,Final:f,Radius:30,
  Transitions:zust.map((_,j)=>[j,ueb.filter(u=>u[0]===i&&u[2]===j).map(u=>u[1])]).filter(x=>x[1].length).map(([j,l])=>({Source:i+1,Target:j+1,x:0,y:i===j?-90:j<i?80:0,Labels:l})),Start:i===0})),lastInputs:worte.map(w=>[...w]),allowPartial:true}}}
const worte=['lkl','lkkkl','ll','lk','kkl','lklk'],a=['k','l'],Q=[['q0',false],['q1',false],['q2',false],['q3',true]],U=[[0,'l',1],[1,'k',2],[2,'k',2],[2,'l',3]];
schreibe('FLACI_4_Hafenfaehre_Grammatik_Fehlersuche.json',grammatik('Hafenfähre Grammatik','Signal: l, mindestens ein k, l (enthält einen Fehler)',['S -> l A','A -> k A | l'],'lkkkl'));
schreibe('FLACI_4_Hafenfaehre_Grammatik_Loesung.json',grammatik('Hafenfähre Grammatik Lösung','Signal: l, mindestens ein k, l',['S -> l A','A -> k B','B -> k B | l'],'lkkkl'));
schreibe('FLACI_5_Hafenfaehre_Automat_Start.json',automat('Hafenfähre Start','Alphabet und Startzustand, noch ohne Übergänge',a,[['q0',false]],[],worte));
schreibe('FLACI_5_Hafenfaehre_Automat_Loesung.json',automat('Hafenfähre Lösung','l, mindestens ein k, l',a,Q,U,worte));
schreibe('FLACI_6_Hafenfaehre_mehrere_Signale_Loesung.json',automat('Hafenfähre mehrere Signale','ein oder mehrere Signale hintereinander',a,Q,[...U,[3,'l',1]],[...worte,'lkllkkl','lklkl']));
/* Datenbank aus denselben Anweisungen wie das Werkzeug der Seite */
const DBS=new Function(fs.readFileSync(path.join(Z,'../js/50_praxis.js'),'utf8')+';return DBS')();
const db=path.join(Z,'kostuem.db');if(fs.existsSync(db))fs.unlinkSync(db);
execFileSync('python3',['-c','import sqlite3,sys\nd=sqlite3.connect(sys.argv[1]);d.executescript(sys.stdin.read());d.commit();d.close()',db],{input:DBS.kostuem});
