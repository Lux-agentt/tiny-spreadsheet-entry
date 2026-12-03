import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const VD={e:'#DIV/0!'},VV={e:'#VALUE!'},VR={e:'#REF!'},VN={e:'#NAME?'},VA={e:'#N/A'},VM={e:'#NUM!'},VC={e:'#CIRC!'};
const er=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const TH=v=>{if(er(v))throw v;return v;};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tz(s){s=s.trim();const t=[];let a=0,m;while(a<s.length){TK.lastIndex=a;m=TK.exec(s);if(!m)throw 0;a=TK.lastIndex;t.push(m[1]!==undefined?['n',+m[1]]:m[2]!==undefined?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?['r',m[3].replaceAll('$','')]:m[4]!==undefined?['w',m[4].toUpperCase()]:['o',m[5]]);}return t;}
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){
const t=tz(s);let i=0;
const io=v=>t[i]?.[0]==='o'&&t[i][1]===v;
const ea=v=>{if(!io(v))throw 0;i++;};
const OP=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']];
const pr=k=>{let a=k?pr(k-1):pc();while(t[i]?.[0]==='o'&&OP[k].includes(t[i][1])){const o=t[i++][1];a=['b',o,a,k?pr(k-1):pc()];}return a;};
const un=()=>io('-')||io('+')?['u',t[i++][1],un()]:pm();
const pc=()=>{let a=un();while(io('%')){i++;a=['p',a];}return a;};
const pm=()=>{
const x=t[i++];
if(!x)throw 0;
if(x[0]==='n'||x[0]==='s')return['l',x[1]];
if(x[0]==='r'){const z=x[1].split(':'),A=co(z[0]);if(z[1]===undefined)return['c',A[0],A[1]];const B=co(z[1]),a=Math.min(A[0],B[0]),b=Math.min(A[1],B[1]);return['g',a,b,Math.max(A[0],B[0]),Math.max(A[1],B[1])];}
if(x[0]==='w'){
if(io('(')){i++;const a=[];if(!io(')')){a.push(pr(4));while(io(',')){i++;a.push(pr(4));}}ea(')');return['f',x[1],a];}
if(x[1]==='TRUE')return['l',true];
if(x[1]==='FALSE')return['l',false];
return['w',x[1]];}
if(x[1]==='('){const e=pr(4);ea(')');return e;}
throw 0;};
const tr=pr(4);
if(t[i]!==undefined)throw 0;
return tr;}
function wb(text){
const C=new Map();
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={};
if(s[0]==='='){x.f=1;x.a=ps(s.slice(1));}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
x.rf=ref;x.c=c;x.r=r;
C.set(r*32+c,x);}
const F=[...C.values()].filter(x=>x.f);
const cl=(n,o)=>{if(!Array.isArray(n))return;if(n[0]==='c'||n[0]==='g'){const a=n.slice(1);for(let r=a[1];r<=(a[3]??a[1]);r++)for(let c=a[0];c<=(a[2]??a[0]);c++){const g=C.get(r*32+c);if(g&&g.f)o.add(g);}return;}for(const v of n)cl(v,o);};
for(const f of F){const o=new Set();cl(f.a,o);f.d=o;}
for(const f of F){const s=new Set([f]),st=[...f.d];while(st.length){const g=st.pop();if(g===f){f.z=1;break;}if(!s.has(g)){s.add(g);st.push(...g.d);}}}
const fi=x=>Number.isFinite(x)?x:VM;
const gt=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.z)return VC;if(x.v===undefined){let v;try{v=ev(x.a)??0;}catch(e){v=e;}x.v=v;}return x.v;};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v==='number'?v:v===null?0:er(v)?v:typeof v==='boolean'?+v:(m=>m===null?VV:Number(m[1])/(m[2]==='%'?100:1))(NR.exec(v));
const tt=v=>typeof v==='string'?v:v===null?'':er(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const tb=v=>typeof v==='boolean'?v:er(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:VV)(v.toUpperCase());
const rk=v=>v===null||er(v)?3:typeof v==='number'?0:typeof v==='string'?1:2;
const oc=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;const t=a??b,d=typeof t==='number'?0:typeof t==='string'?'':false;a=a??d;b=b??d;}const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return(a=+a)<(b=+b)?-1:a>b?1:0;};
const rc=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='c'?[n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q)){TH(v);if(typeof v==='number')o.push(v);}}else o.push(TH(tn(ev(x))));}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(rk(x)!==rk(v))continue;const o=oc(x,v);if(t===0&&o===0)return k;if(t!==0){if(t===1?o<=0:o>=0)f=k;else break;}}return f;};
const wi=(a,i)=>Math.trunc(TH(tn(ev(a[i]))));
const ct=(a,l,h)=>{if(a.length<l||a.length>h)throw VV;};
const sm=x=>x.reduce((s,v)=>s+v,0);
const sd=(a,L)=>{ct(a,1,2);const t=TH(tt(ev(a[0])));const n=a.length===2?wi(a,1):1;if(n<0)throw VV;return L?t.slice(0,n):t.slice(t.length-n);};
const pt=(a,k)=>{ct(a,1,1);let n=TH(tn(ev(a[0])));n|=0;if(n<61||n>2958465)throw VM;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const FN={
SUM:a=>{const x=ns(a);TH(x);return fi(sm(x));},
AVERAGE:a=>{const x=ns(a);TH(x);if(!x.length)throw VD;return fi(sm(x)/x.length);},
MIN:a=>{const x=ns(a);TH(x);return x.length?Math.min(...x):0;},
MAX:a=>{const x=ns(a);TH(x);return x.length?Math.max(...x):0;},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q))if(typeof v==='number')n++;continue;}let v;try{v=ev(x);}catch(e){v=e;}if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!er(tn(v))))n++;}return n;},
IF:a=>{ct(a,2,3);const c=TH(tb(ev(a[0])));if(c)return ev(a[1]);return a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{ct(a,3,4);const v=TH(ev(a[0]));if(v===null)throw VA;const q=rc(a[1]);if(q===null)throw VV;const c=wi(a,2);const p=a.length===4?TH(tb(ev(a[3]))):true;if(c<1)throw VV;if(c>q[2]-q[0]+1)throw VR;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw VA;return gt(q[0]+c-1,q[1]+k);},
INDEX:a=>{ct(a,2,3);const q=rc(a[0]);if(q===null)throw VV;let r=wi(a,1);let c=1;if(a.length===3)c=wi(a,2);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)throw VV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw VR;return gt(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{ct(a,2,3);const v=TH(ev(a[0]));if(v===null)throw VA;const q=rc(a[1]);if(q===null)throw VV;let t=1;if(a.length===3)t=Math.sign(wi(a,2));if(q[1]!==q[3]&&q[0]!==q[2])throw VA;const k=lk(v,cs(q),t);return k<0?VA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?cs(q):[ev(x)])s+=TH(tt(v));}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{ct(a,1,1);return TH(tt(ev(a[0]))).length;},
DATE:a=>{ct(a,3,3);const p=[];for(let i=0;i<3;i++)p.push(wi(a,i));const[y,m,d]=p;if(y<1900||y>9999)throw VM;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw VM;return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];
case'c':return gt(n[1],n[2]);
case'g':return VV;
case'w':return VN;
case'u':{if(n[1]==='+')return ev(n[2]);const x=TH(tn(ev(n[2])));return x===0?0:-x;}
case'p':return TH(tn(ev(n[1])))/100;
case'f':{const f=FN[n[1]];if(!f)return VN;try{return f(n[2]);}catch(e){return e;}}
case'b':return bn(n[1],ev(n[2]),ev(n[3]));}
throw 0;}
function bn(o,a,b){
if(o==='&')return TH(tt(a))+TH(tt(b));
if(['=','<>','<','>','<=','>='].includes(o)){TH(a);TH(b);const c=oc(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
const x=TH(tn(a)),y=TH(tn(b));
if(o==='+')return fi(x+y);
if(o==='-')return fi(x-y);
if(o==='*')return fi(x*y);
if(o==='/')return y===0?VD:fi(x/y);
if(x===0&&y===0)return VM;
if(x===0&&y<0)return VD;
const p=Math.pow(x,y);
return Number.isNaN(p)?VM:fi(p);}
const fm=v=>er(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v===0?0:v);
return F.map(f=>f.rf+'\t'+fm(gt(f.c,f.r))+'\n').join('');}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
