import*as fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const A1='#VALUE!',A2='#NUM!',A4='#N/A',A5='#REF!';
const E=c=>({e:c}),e=v=>v&&v.e,F=x=>isFinite(x)?x:E(A2),W=v=>e(v)?v:Math.trunc(v);
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:E(A1))(R.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E(A1))(v.toUpperCase());
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{
if(a===null)a=b===null?null:typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=k(a),y=k(b);
if(x!==y)return x<y?-1:1;
if(x===1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;
};
const L=(v,l,t)=>{let f=-1;const r=k(v);for(let i=0;i<l.length;i++){const x=l[i];if(x===null||e(x)||k(x)!==r)continue;const o=C(x,v);if(t===0){if(o===0)return i;}else if(t===1?o<=0:o>=0)f=i;else break;}return f;};
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const t=s=>{const o=[];s.replace(X,(m,a,b,c,d,f)=>o.push(a?['n',+a]:b?['s',b.slice(1,-1).replaceAll('""','"')]:c?['r',c.replaceAll('$','')]:d?['w',d.toUpperCase()]:['o',f]));return o;};
const q=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const p=s=>{
const a=t(s);let i=0;
const O=v=>a[i]&&a[i][0]=='o'&&a[i][1]==v;
const j=v=>{if(!O(v))throw 0;i++;};
const b=(n,o)=>()=>{let x=n();while(a[i]&&a[i][0]=='o'&&o.includes(a[i][1])){const y=a[i++][1];x=['b',y,x,n()];}return x;};
const r=()=>{
const z=a[i++];
if(!z)throw 0;
if(z[0]=='n'||z[0]=='s')return['l',z[1]];
if(z[0]=='r'){
const g=z[1].split(':'),h=q(g[0]);
if(g.length<2)return['c',h[0],h[1]];
const u=q(g[1]);
return['g',Math.min(h[0],u[0]),Math.min(h[1],u[1]),Math.max(h[0],u[0]),Math.max(h[1],u[1])];
}
if(z[0]=='w'){
if(O('(')){
i++;
const y=[];
while(!O(')')){y.push(m());if(O(','))i++;}
j(')');
return['f',z[1],y];
}
return z[1]=='TRUE'?['l',true]:z[1]=='FALSE'?['l',false]:['w',z[1]];
}
if(z[1]=='('){const y=m();j(')');return y;}
throw 0;
};
const u=()=>O('-')||O('+')?['u',a[i++][1],u()]:r();
const y=()=>{let x=u();while(O('%')){i++;x=['p',x];}return x;};
const m=b(b(b(b(b(y,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
const v=m();if(a[i])throw 0;return v;
};
const G=(n,a)=>{
if(n[0]=='c'||n[0]=='g')a.push(n);
else if(n[0]=='b'){G(n[2],a);G(n[3],a);}
else if(n[0]=='u'||n[0]=='p')G(n[n[0]=='u'?2:1],a);
else if(n[0]=='f')for(const x of n[2])G(x,a);
};
const w=s=>{
const A=new Map(),o=[];
for(const l of s.split('\n')){
const m=/^([A-Z][1-9]\d{0,2})\t(.*)$/.exec(l);
if(!m)continue;
const c=m[1].charCodeAt(0)-64,r=+m[1].slice(1),d=m[2],x={k:r*32+c,c,r,f:m[1]};
if(d[0]=='='){x.s=p(d.slice(1));o.push(x);}
else x.v=d[0]=="'"?d.slice(1):d=='TRUE'?true:d=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(d)?+d:d;
A.set(x.k,x);
}
const h=[...A.values()].filter(x=>x.s),Y=new Map();
for(const f of h){
const a=[];
G(f.s,a);
const n=new Set();
for(const u of a){
if(u[0]=='c'){const v=A.get(u[2]*32+u[1]);if(v&&v.s)n.add(v.k);}
else for(const v of h)if(v.c>=u[1]&&v.c<=u[3]&&v.r>=u[2]&&v.r<=u[4])n.add(v.k);
}
Y.set(f.k,[...n]);
}
const Z=new Set();
for(const f of h){
const st=[...Y.get(f.k)],seen=new Set(st);
while(st.length){
const x=st.pop();
if(x===f.k){Z.add(f.k);break;}
for(const y of Y.get(x))if(!seen.has(y)){seen.add(y);st.push(y);}
}
}
const g=(c,r)=>{
const x=A.get(r*32+c);
if(!x)return null;
if(!x.s)return x.v;
if(Z.has(x.k))return E('#CIRC!');
if(x.v===undefined){const v=z(x.s);x.v=v===null?0:v;}
return x.v;
};
const y=n=>n[0]=='g'?n.slice(1):n[0]=='c'?[n[1],n[2],n[1],n[2]]:null;
const H=a=>{const o=[];for(let r=a[1];r<=a[3];r++)for(let c=a[0];c<=a[2];c++)o.push(g(c,r));return o;};
const M=a=>{
const o=[];
for(const n of a){
const x=y(n);
if(x){for(const v of H(x)){if(e(v))return v;if(typeof v=='number')o.push(v);}}
else{const v=N(z(n));if(e(v))return v;o.push(v);}
}
return o;
};
const Q=(a,m)=>{const x=M(a);if(e(x))return x;let s=m>1?(x.length?x[0]:0):0;for(const v of x)s=m<2?s+v:m===2?v<s?v:s:v>s?v:s;return m===0?F(s):m===1?(x.length?F(s/x.length):E('#DIV/0!')):s;};
const U=(a,l)=>{
if(a.length<1||a.length>2)return E(A1);
const n=T(z(a[0]));if(e(n))return n;
const x=a.length===2?W(N(z(a[1]))):1;if(e(x))return x;
if(x<0)return E(A1);
return l?n.slice(0,x):x===0?'':n.slice(-x);
};
const J=(a,n)=>{
if(a.length!==1)return E(A1);
let x=N(z(a[0]));if(e(x))return x;
x=Math.floor(x);
if(x<61||x>2958465)return E(A2);
const s=new Date((x-25569)*864e5).toISOString();
return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][n];
};
const K={
SUM:a=>Q(a,0),
AVERAGE:a=>Q(a,1),
MIN:a=>Q(a,2),
MAX:a=>Q(a,3),
COUNT:a=>{
let n=0;
for(const x of a){
const q=y(x);
if(q){for(const v of H(q))if(typeof v=='number')n++;continue;}
const v=z(x);
if(typeof v=='number')n++;
else if(typeof v=='boolean'||(typeof v=='string'&&!e(N(v))))n++;
}
return n;
},
IF:a=>{
if(a.length<2||a.length>3)return E(A1);
const c=B(z(a[0]));if(e(c))return c;
return c?z(a[1]):a.length===3?z(a[2]):false;
},
VLOOKUP:a=>{
if(a.length<3||a.length>4)return E(A1);
const v=z(a[0]);if(e(v))return v;if(v===null)return E(A4);
const x=y(a[1]);if(!x)return E(A1);
const c=W(N(z(a[2])));if(e(c))return c;
const d=a.length===4?B(z(a[3])):true;if(e(d))return d;
if(c<1||c>x[2]-x[0]+1)return E(c<1?A1:A5);
const f=L(v,H([x[0],x[1],x[0],x[3]]),d?1:0);
return f<0?E(A4):g(x[0]+c-1,x[1]+f);
},
INDEX:a=>{
if(a.length<2||a.length>3)return E(A1);
const x=y(a[0]);if(!x)return E(A1);
let r=W(N(z(a[1])));if(e(r))return r;
let c=a.length===3?W(N(z(a[2]))):1;if(e(c))return c;
if(a.length<3&&x[1]===x[3]&&x[2]>x[0]){c=r;r=1;}
if(r<1||c<1||r>x[3]-x[1]+1||c>x[2]-x[0]+1)return E(r<1||c<1?A1:A5);
return g(x[0]+c-1,x[1]+r-1);
},
MATCH:a=>{
if(a.length<2||a.length>3)return E(A1);
const v=z(a[0]);if(e(v))return v;if(v===null)return E(A4);
const x=y(a[1]);if(!x)return E(A1);
let n=a.length===3?W(N(z(a[2]))):1;if(e(n))return n;n=Math.sign(n);
if(x[1]!==x[3]&&x[0]!==x[2])return E(A4);
const f=L(v,H(x),n);
return f<0?E(A4):f+1;
},
CONCAT:a=>{
let s='';
for(const x of a){
const q=y(x);
for(const v of q?H(q):[z(x)]){const n=T(v);if(e(n))return n;s+=n;}
}
return s;
},
LEFT:a=>U(a,true),
RIGHT:a=>U(a,false),
LEN:a=>{
if(a.length!==1)return E(A1);
const n=T(z(a[0]));return e(n)?n:n.length;
},
DATE:a=>{
if(a.length!==3)return E(A1);
const n=a.map(x=>W(N(z(x))));for(const v of n)if(e(v))return v;
if(n[0]<1900||n[0]>9999)return E(A2);
const s=Math.floor(Date.UTC(n[0],n[1]-1,n[2])/864e5+25569);
return s<61||s>2958465||s!==s?E(A2):s;
},
YEAR:a=>J(a,0),
MONTH:a=>J(a,1),
DAY:a=>J(a,2),
};
const O=(o,a,b)=>{
if(o=='&'){const s=T(a);if(e(s))return s;const n=T(b);return e(n)?n:s+n;}
if(o[0]==='='||o[0]==='<'||o[0]==='>'){
if(e(a))return a;if(e(b))return b;
const x=C(a,b);
return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o];
}
const x=N(a);if(e(x))return x;
const y=N(b);if(e(y))return y;
if(o==='^'){
if(x===0&&y===0)return E(A2);
if(x===0&&y<0)return E('#DIV/0!');
const n=Math.pow(x,y);
return Number.isNaN(n)?E(A2):F(n);
}
return o==='+'?F(x+y):o==='-'?F(x-y):o==='*'?F(x*y):y===0?E('#DIV/0!'):F(x/y);
};
const z=n=>{
switch(n[0]){
case 'l':return n[1];
case 'c':return g(n[1],n[2]);
case 'g':return E(A1);
case 'w':return E('#NAME?');
case 'u':{
const v=z(n[2]);
if(n[1]==='+')return v;
const x=N(v);
return e(x)?x:-x||0;
}
case 'p':{
const x=N(z(n[1]));
return e(x)?x:x/100;
}
case 'f':return K[n[1]]?K[n[1]](n[2]):E('#NAME?');
case 'b':return O(n[1],z(n[2]),z(n[3]));
}
};
const Y2=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return o.map(x=>x.f+'\t'+Y2(g(x.c,x.r))+'\n').join('');
};
for(const i of fs.readdirSync(I).sort()){
const d=O+'/'+i;
fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/values.txt',w(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')));
}
