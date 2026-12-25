// Generated from the game page by tools/engine.mjs. Do not edit.
const FILES='abcdefgh';
const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
const NAME={p:'البيدق',n:'الحصان',b:'الفيل',r:'القلعة',q:'الوزير',k:'الملك'};
const GLYPH={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
const DIR={n:[-33,-31,-18,-14,14,18,31,33],b:[-17,-15,15,17],r:[-16,-1,1,16],q:[-17,-16,-15,-1,1,15,16,17]};
DIR.k=DIR.q;
const PST={
p:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
r:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]};
const KE=[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
const GR=[
{k:'best',t:'أفضل حركة',max:15,sc:100,msg:'ممتاز، هذه أفضل حركة في الوضع الحالي.'},
{k:'good',t:'جيدة',max:50,sc:85,msg:'حركة جيدة وقريبة جدًا من الأفضل.'},
{k:'inac',t:'غير دقيقة',max:120,sc:60,msg:'حركة مقبولة لكنها غير دقيقة، كان هناك خيار أفضل.'},
{k:'mis',t:'خطأ',max:280,sc:30,msg:'خطأ: هذه الحركة تعطي الخصم أفضلية واضحة.'},
{k:'blun',t:'خطأ فادح',max:Infinity,sc:5,msg:'خطأ فادح: هذه الحركة تخسر مادة كبيرة أو تسمح بهجوم حاسم.'}];
const bd=s=>`<bdi dir="ltr">${s}</bdi>`;
const TIPS=[
`في الافتتاح سيطر على مربعات المركز ${bd('e4')} و ${bd('d4')} و ${bd('e5')} و ${bd('d5')}.`,
'أخرج الأحصنة والفيلة قبل الوزير، ولا تحرك نفس القطعة مرتين بدون سبب.',
'بيّت ملكك مبكرًا ليكون في أمان وتتصل القلاع ببعضها.',
'قبل أن تتحرك، انظر لكل قطعة عند الخصم: ماذا تهدد الآن؟'];
const MATE=100000,INF=1e9,STOP={};
const CRM={116:3,119:1,112:2,4:12,7:4,0:8};
let B,turn,cr,ep,half,K,U,deadline=Infinity,nodes=0;
let pc='w',level='mid',warn=true,hist=[],keys=[],A=null,legalNow=[],sel=null,hintStep=0,hintsUsed=0,arrows=[],over=null,busy=false,pending=null,prevA=null,promoC=null;
const col=c=>c<'a'?'w':'b';
const typ=c=>c.toLowerCase();
const opp=c=>c==='w'?'b':'w';
const sqn=s=>FILES[s&7]+(8-(s>>4));
const uci=m=>sqn(m.f)+sqn(m.t)+(m.pr||'');
const same=(a,b)=>a.f===b.f&&a.t===b.t&&(a.pr||'')===(b.pr||'');
const key=()=>B.join(',')+turn+cr+ep;
function reset(){B=Array(128).fill('');const bk='rnbqkbnr';for(let f=0;f<8;f++){B[f]=bk[f];B[16+f]='p';B[96+f]='P';B[112+f]=bk[f].toUpperCase()}turn='w';cr=15;ep=-1;half=0;K={w:116,b:4};U=[]}
function snap(){return{B:B.slice(),turn,cr,ep,half,K:{w:K.w,b:K.b},U:U.slice()}}
function restore(s){B=s.B;turn=s.turn;cr=s.cr;ep=s.ep;half=s.half;K=s.K;U=s.U}
function attacked(sq,by){
 const w=by==='w',P=w?'P':'p',N=w?'N':'n',Kc=w?'K':'k',Bc=w?'B':'b',R=w?'R':'r',Q=w?'Q':'q';
 for(const d of w?[15,17]:[-15,-17]){const s=sq+d;if(!(s&0x88)&&B[s]===P)return true}
 for(const d of DIR.n){const s=sq+d;if(!(s&0x88)&&B[s]===N)return true}
 for(const d of DIR.k){const s=sq+d;if(!(s&0x88)&&B[s]===Kc)return true}
 for(const d of DIR.b){let s=sq+d;while(!(s&0x88)){const c=B[s];if(c){if(c===Bc||c===Q)return true;break}s+=d}}
 for(const d of DIR.r){let s=sq+d;while(!(s&0x88)){const c=B[s];if(c){if(c===R||c===Q)return true;break}s+=d}}
 return false}
function attackers(sq,by){
 const a=[],is=(c,t)=>c&&col(c)===by&&typ(c)===t;
 for(const d of by==='w'?[15,17]:[-15,-17]){const s=sq+d;if(!(s&0x88)&&is(B[s],'p'))a.push(100)}
 for(const d of DIR.n){const s=sq+d;if(!(s&0x88)&&is(B[s],'n'))a.push(320)}
 for(const d of DIR.k){const s=sq+d;if(!(s&0x88)&&is(B[s],'k'))a.push(5000)}
 for(const d of DIR.q){const dg=DIR.b.includes(d);let s=sq+d;while(!(s&0x88)){const c=B[s];if(c){if(col(c)===by){const t=typ(c);if(t==='q'||(dg?t==='b':t==='r'))a.push(VAL[t])}break}s+=d}}
 return a}
function gen(caps){
 const ms=[],us=turn,them=opp(us);
 for(let sq=0;sq<120;sq++){
  if(sq&0x88){sq+=7;continue}
  const c=B[sq];if(!c||col(c)!==us)continue;const t=typ(c);
  if(t==='p'){
   const d=us==='w'?-16:16,r=sq>>4,st=us==='w'?6:1,pr=us==='w'?1:6,one=sq+d;
   if(!B[one]){if(r===pr){for(const p of 'qrbn')ms.push({f:sq,t:one,p:c,pr:p})}else if(!caps){ms.push({f:sq,t:one,p:c});if(r===st&&!B[one+d])ms.push({f:sq,t:one+d,p:c,fl:'b'})}}
   for(const x of [d-1,d+1]){const to=sq+x;if(to&0x88)continue;const o=B[to];
    if(o&&col(o)===them){if(r===pr){for(const p of 'qrbn')ms.push({f:sq,t:to,p:c,c:o,pr:p})}else ms.push({f:sq,t:to,p:c,c:o})}
    else if(to===ep)ms.push({f:sq,t:to,p:c,c:us==='w'?'p':'P',fl:'e'})}
  }else{
   const sl=t==='b'||t==='r'||t==='q';
   for(const d of DIR[t]){let to=sq+d;while(!(to&0x88)){const o=B[to];if(o){if(col(o)===them)ms.push({f:sq,t:to,p:c,c:o});break}if(!caps)ms.push({f:sq,t:to,p:c});if(!sl)break;to+=d}}
   if(t==='k'&&!caps){
    if(us==='w'&&sq===116){
     if(cr&1&&!B[117]&&!B[118]&&B[119]==='R'&&!attacked(116,'b')&&!attacked(117,'b')&&!attacked(118,'b'))ms.push({f:116,t:118,p:c,fl:'k'});
     if(cr&2&&!B[115]&&!B[114]&&!B[113]&&B[112]==='R'&&!attacked(116,'b')&&!attacked(115,'b')&&!attacked(114,'b'))ms.push({f:116,t:114,p:c,fl:'q'})}
    if(us==='b'&&sq===4){
     if(cr&4&&!B[5]&&!B[6]&&B[7]==='r'&&!attacked(4,'w')&&!attacked(5,'w')&&!attacked(6,'w'))ms.push({f:4,t:6,p:c,fl:'k'});
     if(cr&8&&!B[3]&&!B[2]&&!B[1]&&B[0]==='r'&&!attacked(4,'w')&&!attacked(3,'w')&&!attacked(2,'w'))ms.push({f:4,t:2,p:c,fl:'q'})}
   }
  }
 }
 return ms}
function make(m){
 U.push(cr,ep,half);const us=turn;
 B[m.f]='';B[m.t]=m.pr?(us==='w'?m.pr.toUpperCase():m.pr):m.p;
 if(m.fl==='e')B[m.t+(us==='w'?16:-16)]='';
 else if(m.fl==='k'){B[m.t-1]=B[m.t+1];B[m.t+1]=''}
 else if(m.fl==='q'){B[m.t+1]=B[m.t-2];B[m.t-2]=''}
 if(typ(m.p)==='k')K[us]=m.t;
 cr&=~((CRM[m.f]|0)|(CRM[m.t]|0));
 ep=m.fl==='b'?(m.f+m.t)>>1:-1;
 half=(typ(m.p)==='p'||m.c)?0:half+1;
 turn=opp(us)}
function unmake(m){
 turn=opp(turn);const us=turn;
 half=U.pop();ep=U.pop();cr=U.pop();
 B[m.f]=m.p;
 if(m.fl==='e'){B[m.t]='';B[m.t+(us==='w'?16:-16)]=m.c}else B[m.t]=m.c||'';
 if(m.fl==='k'){B[m.t+1]=B[m.t-1];B[m.t-1]=''}
 else if(m.fl==='q'){B[m.t-2]=B[m.t+1];B[m.t+1]=''}
 if(typ(m.p)==='k')K[us]=m.f}
function legal(){const us=turn,th=opp(us);return gen(false).filter(m=>{make(m);const ok=!attacked(K[us],th);unmake(m);return ok})}
const inCheck=()=>attacked(K[turn],opp(turn));
function evaluate(){
 let s=0,mat=0;
 for(let q=0;q<120;q++){if(q&0x88){q+=7;continue}const c=B[q];if(c){const t=typ(c);if(t!=='p'&&t!=='k')mat+=VAL[t]}}
 const end=mat<=2600;
 for(let q=0;q<120;q++){if(q&0x88){q+=7;continue}const c=B[q];if(!c)continue;const t=typ(c),r=q>>4,f=q&7;
  if(col(c)==='w'){const i=r*8+f;s+=VAL[t]+(t==='k'&&end?KE[i]:PST[t][i])}
  else{const i=(7-r)*8+f;s-=VAL[t]+(t==='k'&&end?KE[i]:PST[t][i])}}
 return turn==='w'?s:-s}
function order(ms){for(const m of ms)m.o=(m.c?1000+10*VAL[typ(m.c)]-VAL[typ(m.p)]/10:0)+(m.pr==='q'?900:0);ms.sort((a,b)=>b.o-a.o)}
function qs(a,b,ply){
 if((++nodes&2047)===0&&performance.now()>deadline)throw STOP;
 const sp=evaluate();if(sp>=b)return sp;if(sp>a)a=sp;
 const ms=gen(true);order(ms);const us=turn,th=opp(us);
 for(const m of ms){make(m);if(attacked(K[us],th)){unmake(m);continue}const s=-qs(-b,-a,ply+1);unmake(m);if(s>=b)return s;if(s>a)a=s}
 return a}
function ab(d,a,b,ply){
 if((++nodes&2047)===0&&performance.now()>deadline)throw STOP;
 if(half>=100)return 0;
 const us=turn,th=opp(us),chk=attacked(K[us],th);
 if(d<=0){if(chk&&ply<10)d=1;else return qs(a,b,ply)}
 const ms=gen(false);order(ms);let best=-INF,n=0;
 for(const m of ms){make(m);if(attacked(K[us],th)){unmake(m);continue}n++;const s=-ab(d-1,-b,-a,ply+1);unmake(m);if(s>best){best=s;if(s>a){a=s;if(a>=b)break}}}
 if(!n)return chk?-MATE+ply:0;
 return best}
function scoreAll(depth,ms){order(ms);let best=-INF;const out=[];for(const m of ms){make(m);const s=-ab(depth-1,-INF,best>-INF?-(best-500):INF,1);unmake(m);out.push({m,s});if(s>best)best=s}out.sort((x,y)=>y.s-x.s);return out}
function analyse(maxD){
 const ms=legal();if(!ms.length)return[];const sv=snap();let res=null;deadline=performance.now()+1600;
 for(let d=maxD;d>=1&&!res;d--){try{res=scoreAll(d,ms.slice())}catch(e){if(e!==STOP)throw e;restore(sv);deadline=Infinity}}
 deadline=Infinity;return res}
function think(ms,maxD,time){
 const sv=snap();deadline=performance.now()+time;let best=null,prev=null;
 for(let d=1;d<=maxD;d++){
  try{order(ms);if(prev){ms.splice(ms.indexOf(prev),1);ms.unshift(prev)}let a=-INF,bm=null;
   for(const m of ms){make(m);const s=-ab(d-1,-INF,-a,1);unmake(m);if(s>a){a=s;bm=m}}
   best={m:bm,s:a};prev=bm;if(a>MATE-500)break}
  catch(e){if(e!==STOP)throw e;restore(sv);break}}
 deadline=Infinity;return best}
function san(m,ms){
 const t=typ(m.p);let s='';
 if(m.fl==='k')s='O-O';else if(m.fl==='q')s='O-O-O';else{
  if(t!=='p'){s=t.toUpperCase();const am=ms.filter(x=>x.p===m.p&&x.t===m.t&&x.f!==m.f);if(am.length){const sf=am.some(x=>(x.f&7)===(m.f&7)),sr=am.some(x=>(x.f>>4)===(m.f>>4));s+=!sf?FILES[m.f&7]:!sr?String(8-(m.f>>4)):sqn(m.f)}}
  if(m.c){if(t==='p')s+=FILES[m.f&7];s+='x'}s+=sqn(m.t);if(m.pr)s+='='+m.pr.toUpperCase()}
 make(m);if(inCheck())s+=legal().length?'+':'#';unmake(m);return s}
function hanging(s){const p=B[s],me=col(p),v=VAL[typ(p)],a=attackers(s,opp(me));if(!a.length)return false;if(Math.min(...a)<v)return true;return attackers(s,me).length===0}
function hangSet(c){const o=[];for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}const p=B[s];if(p&&col(p)===c&&typ(p)!=='k'&&hanging(s))o.push(s)}return o}
const on=s=>`على ${bd(sqn(s))}`;
function features(m){
 const us=turn,th=opp(us),t=typ(m.p),g=[],b=[],ply=hist.length;
 const myBefore=hangSet(us),thBefore=hangSet(th);
 if(m.c){const ct=typ(m.c),cv=VAL[ct],free=m.fl==='e'||attackers(m.t,th).length===0;
  if(free)g.push(`تكسب ${NAME[ct]} مجانًا`);else if(cv>VAL[t]+20)g.push(`تكسب ${NAME[ct]} مقابل ${NAME[t]}`);else if(cv>=VAL[t]-20)g.push(`تبادل متكافئ: ${NAME[t]} مقابل ${NAME[ct]}`);else b.push(`تأخذ ${NAME[ct]} ب${NAME[t]}، لكنه محمي فتخسر الفرق`)}
 if(m.fl==='k'||m.fl==='q')g.push('تبييت يؤمّن الملك ويُدخل القلعة في اللعب');
 if(m.pr)g.push(`ترقية البيدق إلى ${NAME[m.pr]}`);
 if(ply<20&&(t==='n'||t==='b')&&(m.f>>4)===(us==='w'?7:0))g.push(`تطوّر ${NAME[t]} من الصف الخلفي`);
 if(t==='p'&&[51,52,67,68].includes(m.t)&&!m.c)g.push('تضع بيدقًا في المركز وتسيطر على مساحة');
 if(t==='q'&&ply<12&&!m.c)b.push('إخراج الوزير مبكرًا يعرّضه للمطاردة ويضيّع الوقت');
 if(t==='k'&&!m.fl&&(cr&(us==='w'?3:12)))b.push('تحريك الملك يُفقدك حق التبييت');
 if(t==='n'&&((m.t&7)===0||(m.t&7)===7))b.push('الحصان على الطرف يتحكم بمربعات أقل');
 make(m);
 const chk=attacked(K[th],us),rep=legal().length;
 if(chk&&!rep)g.unshift('كش مات!');else if(chk)g.push('كش للملك');
 const tp=m.pr||t,goodTrade=m.c&&VAL[typ(m.c)]>=VAL[t];
 if(t!=='k'&&!m.c&&hanging(m.t))b.push(`${NAME[tp]} ${on(m.t)} يمكن أخذه الآن`);
 for(const s of hangSet(us))if(s!==m.t&&!myBefore.includes(s))b.push(`تترك ${NAME[typ(B[s])]} ${on(s)} بلا حماية`);
 for(const s of hangSet(th))if(!thBefore.includes(s))g.push(`تهدد ${NAME[typ(B[s])]} ${on(s)}`);
 unmake(m);
 return{g:g.slice(0,4),b:b.slice(0,3),mate:chk&&!rep}}
const fmt=s=>s>MATE-1000?'كش مات':s<-MATE+1000?'يُكش مات':bd((s>=0?'+':'')+(s/100).toFixed(1));
const list=(a,c)=>a.length?`<ul class="pts">${a.map(x=>`<li class="${c}">${x}</li>`).join('')}</ul>`:'';
function compChoose(){
 const ms=legal(),pick=a=>a[Math.floor(Math.random()*a.length)].m;
 if(level==='easy'){const sc=scoreAll(1,ms.slice());return pick(sc.filter(x=>x.s>=sc[0].s-(Math.random()<.3?400:150)))}
 if(level==='mid'){const sv=snap();let sc;deadline=performance.now()+900;try{sc=scoreAll(2,ms.slice())}catch(e){if(e!==STOP)throw e;restore(sv);deadline=Infinity;sc=scoreAll(1,ms.slice())}deadline=Infinity;return pick(sc.filter(x=>x.s>=sc[0].s-35))}
 return think(ms.slice(),6,1200).m}

onmessage=e=>{const{id,job,pos,lv}=e.data;level=lv;restore(pos);postMessage({id,res:job==='move'?compChoose():analyse(3)})};
