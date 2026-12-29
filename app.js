"use strict";
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5;
const H=str=>{let a=0x811c9dc5,b=0x01000193;for(let i=0;i<str.length;i++){a^=str.charCodeAt(i);a=Math.imul(a,16777619)>>>0;b=Math.imul(b^a,2246822519)>>>0}
  return '0x'+a.toString(16).padStart(8,'0')+b.toString(16).padStart(8,'0')};
const KEY='iou-protocol-proto-v1';

/* ---------- catalogues ---------- */
const SK={translation:['Орчуулга','Translation'],design:['График дизайн','Graphic design'],data:['Дата оруулга','Data entry'],
  support:['Хэрэглэгчийн үйлчилгээ','Customer support'],photo:['Гэрэл зураг','Photography'],accounting:['Нягтлан бодох','Accounting'],
  driving:['Жолоо барих','Driving'],delivery:['Хүргэлт','Delivery'],tutor:['Хичээл заах','Tutoring'],web:['Вэб хөгжүүлэлт','Web development'],
  sales:['Борлуулалт','Sales'],social:['Сошиал контент','Social content'],repairs:['Засвар, барилга','Repairs'],catering:['Хоол бэлтгэл','Catering']};
const DAYS=['mon','tue','wed','thu','fri','sat','sun'];
const DAYL={mon:['Да','Mon'],tue:['Мя','Tue'],wed:['Лх','Wed'],thu:['Пү','Thu'],fri:['Ба','Fri'],sat:['Бя','Sat'],sun:['Ня','Sun']};
const CITY={ub:['Улаанбаатар','Ulaanbaatar'],dar:['Дархан','Darkhan'],erd:['Эрдэнэт','Erdenet'],remote:['Зайнаас','Remote']};
const CRED={degree:['Диплом','Degree'],work:['Ажлын туршлага','Work experience'],role:['Албан тушаал','Position'],cert:['Гэрчилгээ','Certificate']};
const ISSUERS=['МУИС','ШУТИС','Юнивишн','Хаан Банк','British Council','Номин Холдинг'];
const CONSENT=[
 ['skills',['Ур чадвар','Skills'],['Таны ур чадвар, түвшин. Ажлын санал хайхад үндсэн өгөгдөл.','Your skills and levels. The core input for gig matching.']],
 ['cred',['Боловсрол, туршлага (SBT)','Education & experience (SBT)'],['Диплом, ажлын туршлага, албан тушаалын шилжүүлэх боломжгүй баталгаа.','Non-transferable proof of degrees, jobs and positions.']],
 ['loc',['Байршил','Location'],['Хот. Ойр байршлын ажлыг санал болгоход. GPS-ийн яг цэг биш.','Your city, to suggest nearby work. Not live GPS.']],
 ['avail',['Чөлөөт цаг','Availability'],['Ажиллах өдөр, долоо хоногийн цаг.','Days and weekly hours you can work.']],
 ['net',['Сүлжээ','Network'],['Холбоо, нийтлэг танилууд. Танилын нийтэлсэн ажил өндөр оноо авна.','Connections and mutuals. Gigs from people you know rank higher.']]];
const PEOPLE={
 p1:{n:'Сарнай Ганбат',r:['HR менежер · Номин Трединг','HR manager · Nomin Trading'],co:'Номин Трединг',city:'ub',knows:['p2','p3','p6']},
 p2:{n:'Билгүүн Оюун',r:['Фрийлансер дизайнер','Freelance designer'],co:'Билгүүн Студи',city:'ub',knows:['p1','p6','p7']},
 p3:{n:'Хулан Төмөр',r:['Нягтлан бодогч','Accountant'],co:'Хулан Консалтинг',city:'ub',knows:['p1','p8']},
 p4:{n:'Анужин Эрдэнэ',r:['Математикийн багш · Дархан','Maths teacher · Darkhan'],co:'Анужин Сургалт',city:'dar',knows:['p3','p5']},
 p5:{n:'Мөнхбат Лхагва',r:['Логистикийн менежер · Эрдэнэт','Logistics manager · Erdenet'],co:'Эрдэнэт Лоджистик',city:'erd',knows:['p4']},
 p6:{n:'Золбоо Дорж',r:['Маркетинг менежер','Marketing manager'],co:'Монгол Маркетинг',city:'ub',knows:['p1','p2','p7']},
 p7:{n:'Нандин Сүх',r:['Гэрэл зурагчин','Photographer'],co:'Нандин Студи',city:'ub',knows:['p2','p6']},
 p8:{n:'Тэнгис Алтан',r:['Стартап үүсгэн байгуулагч','Startup founder'],co:'Тэнгис Дэливери',city:'ub',knows:['p3','p5']}};
const GIGS0=[
 ['g1',['Англи-Монгол гэрээний орчуулга (20 хуудас)','EN–MN contract translation (20 pages)'],'p1',['translation'],'degree','remote',8,[],450000,5],
 ['g2',['Онлайн дэлгүүрийн барааны дата оруулга','Online shop product data entry'],'p6',['data'],null,'remote',10,[],280000,4],
 ['g3',['Дуудлагын төвийн оройн ээлж','Evening call-centre shift'],'p1',['support'],null,'ub',15,['mon','tue','wed','thu','fri'],520000,14],
 ['g4',['Ресторан цэсний гэрэл зураг','Restaurant menu photography'],'p7',['photo'],null,'ub',6,['sat'],350000,1],
 ['g5',['Сарын нягтлангийн тайлан бэлтгэх','Prepare monthly accounting report'],'p3',['accounting','data'],null,'remote',12,[],600000,7],
 ['g6',['Амралтын өдрийн хүргэлтийн жолооч','Weekend delivery driver'],'p8',['delivery','driving'],null,'ub',16,['sat','sun'],400000,14],
 ['g7',['9-р ангийн математикийн онлайн хичээл','Online maths tutoring, grade 9'],'p4',['tutor'],null,'remote',6,['mon','wed','fri'],300000,30],
 ['g8',['Вэбсайтын контент оруулах','Website content entry'],'p2',['web','data'],null,'remote',10,[],380000,6],
 ['g9',['Instagram контентийн төлөвлөгөө','Instagram content plan'],'p6',['social','design'],null,'remote',8,[],420000,10],
 ['g10',['Дархан дахь агуулахын тооллого','Warehouse stocktake in Darkhan'],'p5',['data'],null,'dar',20,['mon','tue','wed'],450000,3],
 ['g11',['Хөрөнгө оруулалтын тайлан орчуулах','Investor report translation'],'p8',['translation','accounting'],'degree','remote',10,[],700000,10],
 ['g12',['Амралтын өдрийн борлуулалтын туслах','Weekend sales assistant'],'p1',['sales','support'],null,'ub',12,['sat','sun'],360000,14],
 ['g13',['Эрдэнэт дэх оффисын засвар','Office refit in Erdenet'],'p5',['repairs'],null,'erd',30,['mon','tue','wed','thu','fri'],500000,12]
].map(a=>({id:a[0],t:a[1],poster:a[2],employer:PEOPLE[a[2]].co,skills:a[3],req:a[4],city:a[5],hours:a[6],days:a[7],pay:a[8],dur:a[9]}));

/* ---------- state ---------- */
function seed(){
  const t0=Date.now();
  return {v:1,lang:'mn',role:'borrower',tab:'home',netTab:'profile',gigTab:'match',offset:0,open:{},wiz:null,banner:null,
  me:{name:'Тэмүүлэн Батбаяр',head:['Орчуулагч · Дуудлагын төвийн туршлагатай','Translator · call-centre background'],city:'ub',otw:true,
    skills:[{k:'translation',l:4},{k:'data',l:5},{k:'support',l:4},{k:'photo',l:2}],
    days:['mon','tue','wed','thu','fri','sat'],hours:15,
    creds:[{id:'c1',type:'degree',title:['Англи хэл, орчуулгын бакалавр','BA English philology & translation'],issuer:'МУИС',year:2022,hash:H('c1-degree-num')},
           {id:'c2',type:'work',title:['Дуудлагын төвийн оператор','Call-centre operator'],issuer:'Юнивишн',year:2024,hash:H('c2-work-unv')},
           {id:'c3',type:'cert',title:['IELTS 7.5','IELTS 7.5'],issuer:'British Council',year:2023,hash:H('c3-ielts')}],
    conns:['p1','p2','p3'],consent:{skills:true,cred:true,loc:true,avail:true,net:true},wallet:35000},
  gigs:GIGS0.map(g=>({...g})),apps:[],loans:[],
  posts:[{id:'f1',by:'p1',ts:t0-3*3600e3,tx:['Номин Трединг орчуулагч хайж байна. Гэрээ, хууль эрх зүйн текстийн туршлагатай хүмүүс холбогдоорой.','Nomin Trading is looking for translators. Experience with contracts and legal text preferred.'],tag:'translation',likes:12},
         {id:'f2',by:'p6',ts:t0-26*3600e3,tx:['Энэ долоо хоногт 3 шинэ богино хугацааны ажил нийтэллээ. Дата оруулга, контент.','Posted 3 new short gigs this week: data entry and content.'],tag:'data',likes:7},
         {id:'f3',by:'p7',ts:t0-50*3600e3,tx:['Ресторан цэсний зураг авалтад туслах хүн хэрэгтэй байна.','Need someone to assist on a restaurant menu shoot.'],tag:'photo',likes:4}],
  liked:{},ledger:[],usage:[],emp:{},
  form:{post:'',credTitle:'',credType:'degree',credIssuer:'МУИС',skillAdd:'sales',gTitle:'',gPay:'300000',gHours:'8',gCity:'remote',gSkills:[],gDays:[]},
  lender:[ // illustrative sample portfolio
    {n:'Нарангэрэл Б.',p:500000,gig:310000,wal:90000,out:230000,st:'ok'},
    {n:'Тулга Э.',p:800000,gig:120000,wal:340000,out:420000,st:'ok'},
    {n:'Мөнх-Эрдэнэ Д.',p:300000,gig:0,wal:60000,out:300000,st:'late'},
    {n:'Оюунаа С.',p:1200000,gig:540000,wal:200000,out:610000,st:'ok'},
    {n:'Ганзориг Л.',p:400000,gig:180000,wal:220000,out:0,st:'closed'}]};
}
let S; try{const raw=localStorage.getItem(KEY); S=raw?JSON.parse(raw):seed(); if(!S||S.v!==1) S=seed()}catch(e){S=seed()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=(mn,en)=>S.lang==='mn'?mn:en;
const P2=a=>S.lang==='mn'?a[0]:a[1];
const now=()=>Date.now()+S.offset*DAY;
const money=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,' ')+'₮';
const fd=ts=>{const d=new Date(ts);return S.lang==='mn'?d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0'):d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
const ago=ts=>{const h=Math.max(1,Math.round((now()-ts)/3600e3));return h<24?L(h+' цагийн өмнө',h+'h ago'):L(Math.round(h/24)+' өдрийн өмнө',Math.round(h/24)+'d ago')};
const initials=n=>n.split(' ').map(x=>x[0]).slice(0,2).join('');
function log(type,text){
  const prev=S.ledger.length?S.ledger[S.ledger.length-1].hash:'0x00000000';
  const e={ts:now(),type,text,prev};e.hash=H(prev+type+text[0]+e.ts);S.ledger.push(e);
}
function used(fields,why){S.usage.unshift({ts:now(),f:fields,w:why});S.usage=S.usage.slice(0,30)}
let toastT;function toast(m){const el=$('#toast-slot');el.innerHTML='<div class="toast" role="status">'+esc(m)+'</div>';clearTimeout(toastT);toastT=setTimeout(()=>el.innerHTML='',2600)}

/* ---------- matching (consent-aware) ---------- */
function match(g){
  const me=S.me,c=me.consent;
  if(!c.skills) return null;                       // no skills data shared => no personalised matching
  const parts=[];
  const add=(k,max,on,r,d)=>parts.push({k,max,on,r,d});
  // skills
  let got=0;g.skills.forEach(k=>{const s=me.skills.find(x=>x.k===k);if(s)got+=s.l>=3?1:.6});
  const nHave=g.skills.filter(k=>me.skills.some(x=>x.k===k)).length;
  add('skills',40,true,got/g.skills.length,L(nHave+'/'+g.skills.length+' ур чадвар таарсан',nHave+'/'+g.skills.length+' required skills match'));
  // credentials
  if(!c.cred) add('cred',15,false,0,'');
  else if(!g.req) add('cred',15,true,.8,L('Тусгай шаардлагагүй','No credential required'));
  else{const has=me.creds.some(x=>x.type===g.req);add('cred',15,true,has?1:0,has?L('Диплом SBT-ээр баталгаажсан','Degree verified via SBT'):L('Диплом шаардлагатай, олдсонгүй','Degree required, not found'))}
  // location
  if(!c.loc) add('loc',15,false,0,'');
  else if(g.city==='remote') add('loc',15,true,1,L('Зайнаас ажиллана','Works remotely'));
  else add('loc',15,true,g.city===me.city?1:0,g.city===me.city?L('Таны хотод','In your city'):L(P2(CITY[g.city])+' дахь ажил','Job is in '+P2(CITY[g.city])));
  // availability
  if(!c.avail) add('avail',15,false,0,'');
  else{const dayF=g.days.length?g.days.filter(d=>me.days.includes(d)).length/g.days.length:1;const hrF=Math.min(1,me.hours/g.hours);
    add('avail',15,true,dayF*.6+hrF*.4,L(g.hours+' цаг/7х · '+Math.round(dayF*100)+'% өдөр давхцана',g.hours+' h/wk · '+Math.round(dayF*100)+'% days overlap'))}
  // network
  if(!c.net) add('net',15,false,0,'');
  else{const direct=me.conns.includes(g.poster);const mutual=!direct&&PEOPLE[g.poster].knows.some(k=>me.conns.includes(k));
    add('net',15,true,direct?1:mutual?.5:0,direct?L('Таны холбоо нийтэлсэн','Posted by your connection'):mutual?L('Нийтлэг танил байна','You share a mutual'):L('Холбоогүй','No connection'))}
  const on=parts.filter(p=>p.on),max=on.reduce((a,p)=>a+p.max,0),pts=on.reduce((a,p)=>a+p.max*p.r,0);
  return {score:Math.round(pts/max*100),parts};
}
const PN={skills:['Ур чадвар','Skills'],cred:['Боловсрол','Credentials'],loc:['Байршил','Location'],avail:['Чөлөөт цаг','Availability'],net:['Сүлжээ','Network']};
function activeLoan(){return S.loans.find(l=>l.status==='active')}
function lstate(l){
  const total=l.total,paid=l.gig+l.wal,out=Math.max(0,total-paid),inst=total/l.term;
  const el=Math.floor((now()-l.start)/(30*DAY)),dueCnt=Math.min(l.term,el),overdue=Math.max(0,dueCnt*inst-paid);
  const idx=Math.min(l.term,Math.floor(paid/inst+1e-6)+1);
  return {total,paid,out,inst,overdue:overdue<1?0:overdue,nextDue:l.start+idx*30*DAY*1,nextAmt:Math.max(0,Math.min(out,idx*inst-paid)),dueCnt};
}
function ranked(){
  const l=activeLoan(),ls=l&&lstate(l);
  return S.gigs.filter(g=>g.status!=='paid'||g.by==='app').map(g=>{
    const m=match(g);let rank=m?m.score:0;
    if(m&&ls&&ls.out>0) rank+=Math.min(20,g.pay/Math.max(1,ls.nextAmt)*10);
    return {g,m,rank};
  }).sort((a,b)=>b.rank-a.rank);
}
function openGigs(){return ranked().filter(x=>!appOf(x.g.id)&&!x.g.taken)}
const appOf=id=>S.apps.find(a=>a.gid===id);
function potential(){const m=ranked().filter(x=>x.m&&x.m.score>=50&&!x.g.taken).slice(0,3);return m.reduce((a,x)=>a+x.g.pay,0)}
function limit(){const p=potential();return Math.max(100000,Math.min(3000000,Math.round((100000+p*.8)/10000)*10000))}
function profileScore(){const m=S.me;return Math.min(100,Math.round(m.skills.length*9+m.creds.length*12+m.conns.length*5+m.days.length*2+(m.otw?6:0)))}

/* ---------- ui bits ---------- */
const ICON={home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',loan:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',gig:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',net:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',priv:'<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[k]+'</svg>';
const logo='<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><polygon points="10,2 20,2 28,10 28,20 20,28 10,28 2,20 2,10" fill="var(--accent)"/><path d="M10 10h10M15 10v10M10 20h10" stroke="var(--on-accent)" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
function ring(v){const c=v>=75?'var(--mint)':v>=50?'var(--accent)':'var(--muted)',r=21,C=2*Math.PI*r;
  return '<div class="ring" role="img" aria-label="'+L('Тохирох оноо ','Match score ')+v+'%"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="'+r+'" fill="none" stroke="var(--surface2)" stroke-width="5"/><circle cx="26" cy="26" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+(C*v/100).toFixed(1)+' '+C.toFixed(1)+'"/></svg><b>'+v+'</b></div>'}
const lvl=n=>'<span class="lvl" aria-label="'+n+'/5">'+[1,2,3,4,5].map(i=>'<i class="'+(i<=n?'f':'')+'"></i>').join('')+'</span>';
const toggle=(on,act,arg,label)=>'<button class="toggle" role="switch" aria-checked="'+on+'" aria-label="'+esc(label)+'" data-act="'+act+'" data-arg="'+arg+'"></button>';

/* ---------- views: shell ---------- */
function header(){
  const R=[['about',L('Танилцуулга','About')],['borrower',L('Зээлдэгч','Borrower')],['lender',L('Зээлдүүлэгч','Lender')],['employer',L('Ажил олгогч','Employer')]];
  return '<header class="top"><div class="top-in"><button class="brand" data-act="role" data-arg="about" aria-label="'+L('Нүүр хуудас','Home page')+'">'+logo+'<div>Earnback<small>'+L('Зээл · Ажил · Сүлжээ','Loan · Gigs · Network')+'</small></div></button>'+
   '<div class="seg" role="group" aria-label="'+L('Дүр','Role')+'">'+R.map(r=>'<button data-act="role" data-arg="'+r[0]+'" aria-pressed="'+(S.role===r[0])+'">'+r[1]+'</button>').join('')+'</div>'+
   '<div class="seg" role="group" aria-label="Language"><button data-act="lang" data-arg="mn" aria-pressed="'+(S.lang==='mn')+'">МН</button><button data-act="lang" data-arg="en" aria-pressed="'+(S.lang==='en')+'">EN</button></div>'+
   '<button class="ghost" data-act="theme" aria-label="'+L('Харагдац солих','Switch theme')+'">'+L('Харагдац','Theme')+'</button></div></header>';
}
function footer(){
  return '<div class="foot"><span>'+L('Прототип. Бодит мөнгө, блокчэйн, KYC ашиглаагүй. Бүх мэдээлэл дуурайлгасан.','Prototype. No real money, blockchain or KYC. All data is simulated.')+'</span>'+
  '<span>'+L('Огноо: ','Date: ')+fd(now())+'</span><button class="ghost" data-act="time">+30 '+L('хоног','days')+'</button><button class="ghost" data-act="reset">'+L('Дахин эхлүүлэх','Reset demo')+'</button></div>';
}
const NAVS=[['home','home',['Нүүр','Home']],['loan','loan',['Зээл','Loan']],['gigs','gig',['Ажил','Gigs']],['net','net',['Сүлжээ','Network']],['priv','priv',['Нууцлал','Privacy']]];

/* ---------- borrower: home ---------- */
function vHome(){
  const l=activeLoan(),ls=l&&lstate(l),top=ranked().filter(x=>x.m&&!appOf(x.g.id)&&!x.g.taken).slice(0,3),sc=profileScore();
  let h='';
  if(S.banner==='loan'){h+='<div class="banner good"><div><b>'+L('Зээл олгогдлоо.','Loan disbursed.')+'</b> '+L('Таны профайлд тохирсон ажлуудыг доор харуулж байна.','Gigs matched to your profile are shown below.')+'</div><button class="btn sm" data-act="tab" data-arg="gigs">'+L('Ажлууд руу','See gigs')+'</button></div>'}
  if(ls&&ls.overdue>0){h+='<div class="banner bad"><div><b>'+L('Төлөлт хоцорсон: ','Payment overdue: ')+money(ls.overdue)+'</b><br>'+L('Хурдан нөхөх боломжтой ажлуудыг эхэнд нь гаргалаа. Торгууль нэмэгдээгүй.','Fastest ways to catch up are listed first. No penalty added.')+'</div><button class="btn sm" data-act="tab" data-arg="gigs">'+L('Ажил харах','Find gigs')+'</button></div>'}
  h+='<div class="panel"><div class="spread"><div class="row"><div class="avatar">'+esc(initials(S.me.name))+'</div><div><h2>'+L('Сайн уу, ','Hi, ')+esc(S.me.name.split(' ')[0])+'</h2><div class="muted">'+esc(P2(S.me.head))+'</div></div></div></div>'+
   '<div class="kpis" style="margin-top:16px"><div class="kpi"><small>'+L('Хэтэвч','Wallet')+'</small><b>'+money(S.me.wallet)+'</b></div>'+
   '<div class="kpi"><small>'+L('Зээлийн үлдэгдэл','Loan balance')+'</small><b>'+(ls?money(ls.out):'—')+'</b></div>'+
   '<div class="kpi"><small>'+L('Дараагийн төлөлт','Next payment')+'</small><b>'+(ls&&ls.out>0?money(ls.nextAmt):'—')+'</b><small>'+(ls&&ls.out>0?fd(ls.nextDue):'')+'</small></div>'+
   '<div class="kpi"><small>'+L('Профайлын оноо','Profile score')+'</small><b>'+sc+'/100</b></div></div></div>';
  if(ls){const pg=l.gig/ls.total*100,pw=l.wal/ls.total*100;
    h+='<div class="panel"><div class="ph"><h3>'+L('Зээлийн явц','Repayment progress')+'</h3><span class="chip '+(ls.overdue?'bad':'on')+'">'+(ls.overdue?L('Хоцорсон','Overdue'):L('Хэвийн','On track'))+'</span></div>'+
     '<div class="bar" role="img" aria-label="'+L('Төлөгдсөн','Repaid')+' '+Math.round(pg+pw)+'%"><i class="b-gig" style="width:'+pg+'%"></i><i class="b-wal" style="width:'+pw+'%"></i></div>'+
     '<div class="legend" style="margin-top:10px"><span><i class="b-gig"></i>'+L('Ажлын орлогоос ','From gigs ')+money(l.gig)+'</span><span><i class="b-wal"></i>'+L('Хэтэвчээс ','From wallet ')+money(l.wal)+'</span><span>'+L('Авто төлөлт ','Auto-repay ')+l.share+'%</span></div></div>';
  } else h+='<div class="panel"><div class="ph"><h3>'+L('Зээл авахад бэлэн','Ready to borrow')+'</h3><button class="btn" data-act="tab" data-arg="loan">'+L('Зээл авах','Get a loan')+'</button></div><p class="muted">'+L('Таны профайлаар боломжит лимит: ','Your current limit based on profile: ')+'<b>'+money(limit())+'</b></p></div>';
  h+='<div class="panel"><div class="ph"><h3>'+L('Танд тохирсон ажлууд','Gigs matched to you')+'</h3><button class="ghost" data-act="tab" data-arg="gigs">'+L('Бүгдийг харах','View all')+'</button></div>'+
    (S.me.consent.skills?(top.length?top.map(x=>gigCard(x,false)).join(''):'<p class="muted">'+L('Одоогоор нээлттэй ажил алга.','No open gigs right now.')+'</p>'):'<p class="muted">'+L('Ур чадварын мэдээлэл хуваалцаагүй тул тохирсон санал гаргаагүй. Нууцлал хэсэгт өөрчилж болно.','Skills are not shared, so no personalised offers. You can change this under Privacy.')+'</p>')+'</div>';
  h+='<div class="panel"><div class="ph"><h3>'+L('Бүртгэлийн дэвтэр','Activity ledger')+'</h3><span class="chip">'+L('дуурайлгасан хэш гинж','simulated hash chain')+'</span></div>'+
    (S.ledger.length?'<div class="led">'+S.ledger.slice(-5).reverse().map(e=>'<div><span>'+fd(e.ts)+'</span><span>'+esc(P2(e.text))+'</span><span class="hh">'+e.hash+' ← '+e.prev+'</span></div>').join('')+'</div>':'<p class="muted">'+L('Зээл, ажил, төлөлт энд хэш гинжээр бүртгэгдэнэ.','Loans, gigs and payments are recorded here as a hash chain.')+'</p>')+'</div>';
  return h;
}

/* ---------- gig card ---------- */
function gigCard(x,showStatus){
  const g=x.g,m=x.m,a=appOf(g.id),open=S.open[g.id];
  const mine=g.skills.map(k=>'<span class="chip '+(S.me.skills.some(s=>s.k===k)&&S.me.consent.skills?'on':'')+'">'+esc(P2(SK[k]))+'</span>').join(' ');
  const loan=activeLoan(),ls=loan&&lstate(loan);
  const covers=ls&&ls.nextAmt>0?Math.min(100,Math.round(g.pay*loan.share/100/ls.nextAmt*100)):0;
  let act='';
  if(!a) act='<button class="btn sm" data-act="apply" data-arg="'+g.id+'">'+L('Хүсэлт илгээх','Apply')+'</button>';
  else act=statusChip(a.st)+(a.st==='accepted'?' <button class="btn sm" data-act="submitwork" data-arg="'+g.id+'">'+L('Ажил хүлээлгэх','Submit work')+'</button>':'');
  let h='<div class="gig"><div style="min-width:0"><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:flex-start">'+(m?ring(m.score):'')+'<div style="min-width:0"><h3>'+esc(P2(g.t))+'</h3><div class="muted">'+esc(g.employer)+' · '+esc(P2(CITY[g.city]))+' · '+g.hours+L(' цаг/7х',' h/wk')+' · '+g.dur+L(' хоног',' days')+'</div></div></div>'+
   '<div class="row" style="margin-top:8px;gap:6px">'+mine+(g.req?'<span class="chip acc">'+L('Диплом шаардлагатай','Degree required')+'</span>':'')+(covers>0?'<span class="chip warn">'+L('Төлөлтийн '+covers+'%-ийг нөхнө','Covers '+covers+'% of next payment')+'</span>':'')+'</div></div>'+
   '<div style="text-align:right;display:grid;gap:8px;justify-items:end"><div class="pay">'+money(g.pay)+'</div><div class="row" style="justify-content:flex-end">'+act+'</div>'+(m?'<button class="chip" style="border:0" data-act="why" data-arg="'+g.id+'" aria-expanded="'+!!open+'">'+L('Яагаад тохирсон бэ?','Why this match?')+'</button>':'')+'</div>';
  if(open&&m) h+='<div class="why">'+m.parts.map(p=>'<div class="pt'+(p.on?'':' off')+'"><span>'+P2(PN[p.k])+'</span><div class="bar"><i style="width:'+(p.on?p.r*100:0)+'%;background:var(--accent)"></i></div><b>'+(p.on?Math.round(p.r*p.max)+'/'+p.max:'—')+'</b><span class="d">'+(p.on?esc(p.d):L('Зөвшөөрөөгүй тул ашиглаагүй','Not shared, so not used'))+'</span></div>').join('')+'</div>';
  return h+'</div>';
}
function statusChip(s){const m={applied:['Хүсэлт илгээсэн','Applied','acc'],accepted:['Батлагдсан','Accepted','on'],submitted:['Шалгаж байна','In review','warn'],paid:['Төлөгдсөн','Paid','on']}[s];return '<span class="chip '+m[2]+'">'+L(m[0],m[1])+'</span>'}

/* ---------- borrower: gigs ---------- */
function vGigs(){
  const r=ranked(),mineApps=S.apps.map(a=>({a,g:S.gigs.find(g=>g.id===a.gid)}));
  const tabs=[['match',L('Танд тохирсон','For you')],['all',L('Бүх ажил','All gigs')],['mine',L('Миний ажил ('+S.apps.length+')','My gigs ('+S.apps.length+')')]];
  let h='<div class="panel"><div class="ph"><h2>'+L('Ажлын зах зээл','Gig market')+'</h2><div class="seg">'+tabs.map(t=>'<button data-act="gigtab" data-arg="'+t[0]+'" aria-pressed="'+(S.gigTab===t[0])+'">'+t[1]+'</button>').join('')+'</div></div>';
  const l=activeLoan(),ls=l&&lstate(l);
  if(ls&&ls.out>0&&S.gigTab==='match') h+='<div class="banner" style="margin-bottom:12px"><div>'+L('Ажлын орлогын ','')+'<b>'+l.share+'%</b>'+L(' нь зээлийн төлөлтөд автоматаар орно. Дараагийн төлөлт ','  of gig pay goes to your loan automatically. Next payment ')+'<b>'+money(ls.nextAmt)+'</b>.</div></div>';
  if(S.gigTab==='mine'){
    h+=mineApps.length?mineApps.map(({a,g})=>{const x={g,m:match(g)};const st=['applied','accepted','submitted','paid'];const idx=st.indexOf(a.st);
      return gigCard(x,true).replace('<div class="gig">','<div class="gig"><div class="steps" style="grid-column:1/-1">'+st.map((s,i)=>'<span class="'+(i<idx?'done':i===idx?(s==='paid'?'done':'cur'):'')+'">'+L(['Хүсэлт','Батлагдсан','Шалгаж байна','Төлөгдсөн'][i],['Applied','Accepted','In review','Paid'][i])+'</span>').join('')+'</div>')}).join(''):'<p class="muted">'+L('Хүсэлт илгээсэн ажил алга.','You have not applied to any gigs yet.')+'</p>';
  } else {
    const list=r.filter(x=>!appOf(x.g.id)&&!x.g.taken);
    if(S.gigTab==='match'&&!S.me.consent.skills) h+='<p class="muted">'+L('Ур чадварын мэдээлэл хуваалцаагүй тул хувийн санал гарахгүй. "Бүх ажил" хэсгээс гараар хайж болно.','Skills are not shared, so no personalised offers. Browse manually under "All gigs".')+'</p>';
    else h+=list.length?list.filter(x=>S.gigTab==='all'||x.m&&x.m.score>=40).map(x=>gigCard(x,false)).join(''):'<p class="muted">'+L('Нээлттэй ажил алга.','No open gigs.')+'</p>';
  }
  return h+'</div>';
}

/* ---------- borrower: loan ---------- */
function vLoan(){
  const l=activeLoan(),ls=l&&lstate(l);let h='';
  if(l){
    h+='<div class="panel"><div class="ph"><h2>'+L('Идэвхтэй зээл','Active loan')+'</h2><span class="chip '+(ls.overdue?'bad':'on')+'">'+(ls.overdue?L('Хоцорсон','Overdue'):L('Хэвийн','On track'))+'</span></div>'+
     '<div class="kpis"><div class="kpi"><small>'+L('Олгосон','Principal')+'</small><b>'+money(l.principal)+'</b></div><div class="kpi"><small>'+L('Нийт төлөх','Total to repay')+'</small><b>'+money(ls.total)+'</b></div><div class="kpi"><small>'+L('Үлдэгдэл','Balance')+'</small><b>'+money(ls.out)+'</b></div><div class="kpi"><small>'+L('Сар бүр','Monthly')+'</small><b>'+money(ls.inst)+'</b></div></div>'+
     '<div class="bar" style="margin:16px 0 8px"><i class="b-gig" style="width:'+l.gig/ls.total*100+'%"></i><i class="b-wal" style="width:'+l.wal/ls.total*100+'%"></i></div>'+
     '<div class="legend"><span><i class="b-gig"></i>'+L('Ажлаас ','Gigs ')+money(l.gig)+'</span><span><i class="b-wal"></i>'+L('Хэтэвчээс ','Wallet ')+money(l.wal)+'</span></div>'+
     '<div class="row" style="margin-top:16px"><button class="btn" data-act="payinst" '+(S.me.wallet<=0?'disabled':'')+'>'+L('Дараагийн төлөлт төлөх (','Pay next instalment (')+money(Math.min(ls.nextAmt,S.me.wallet))+')</button><button class="btn alt" data-act="payfull" '+(S.me.wallet<ls.out?'disabled':'')+'>'+L('Бүтнээр хаах','Pay off in full')+'</button></div>'+
     '<div class="field" style="margin-top:16px"><label class="field">'+L('Ажлын орлогоос автоматаар төлөх хувь: ','Share of gig pay sent to loan: ')+'<b id="shareVal">'+l.share+'%</b><input type="range" min="0" max="80" step="5" value="'+l.share+'" data-input="loanshare" aria-label="'+L('Авто төлөлтийн хувь','Auto-repay share')+'"></label></div></div>';
  } else h+=wizard();
  const closed=S.loans.filter(x=>x.status==='closed');
  if(closed.length) h+='<div class="panel"><h3>'+L('Хаагдсан зээлүүд','Closed loans')+'</h3>'+closed.map(c=>'<div class="spread muted"><span>'+fd(c.start)+'</span><span>'+money(c.principal)+'</span></div>').join('')+'</div>';
  return h;
}
function quote(P,n){const total=P*(1+.02*n);return {total,inst:total/n}}
function wizard(){
  const w=S.wiz;
  if(!w){const lim=limit();
    return '<div class="panel"><h2 style="margin-bottom:6px">'+L('Зээл авах','Get a loan')+'</h2><p class="muted" style="margin-bottom:14px">'+L('Лимит нь таны профайл, тохирох ажлын боломжоос хамаарна. Мэдээлэл хуваалцахгүй бол суурь лимит ₮100 000.','Your limit depends on your profile and the gigs you could earn from. Without sharing data, the base limit is ₮100,000.')+'</p>'+
     '<div class="kpis"><div class="kpi"><small>'+L('Таны лимит','Your limit')+'</small><b>'+money(lim)+'</b></div><div class="kpi"><small>'+L('Орлогын боломж (шилдэг 3 ажил)','Earning potential (top 3 gigs)')+'</small><b>'+money(potential())+'</b></div><div class="kpi"><small>'+L('Хүү','Interest')+'</small><b>2.0%</b><small>'+L('сар бүр, энгийн','per month, flat')+'</small></div></div>'+
     '<div style="margin-top:16px"><button class="btn" data-act="wizstart">'+L('Зээл хүсэх','Start application')+'</button></div></div>'}
  const lim=limit(),q=quote(w.amt,w.term),pot=potential();
  const stepsL=[L('Хэмжээ','Amount'),L('Зөвшөөрөл','Consent'),L('Баталгаажуулах','Confirm')];
  let h='<div class="panel"><div class="ph"><h2>'+L('Зээлийн хүсэлт','Loan application')+'</h2><div class="steps">'+stepsL.map((s,i)=>'<span class="'+(i<w.step?'done':i===w.step?'cur':'')+'">'+s+'</span>').join('')+'</div></div>';
  if(w.step===0){
    h+='<div class="grid"><label class="field">'+L('Дүн: ','Amount: ')+'<b id="wAmt" style="color:var(--fg);font-size:16px">'+money(w.amt)+'</b><input type="range" min="50000" max="'+lim+'" step="10000" value="'+Math.min(w.amt,lim)+'" data-input="wamt" aria-label="'+L('Зээлийн дүн','Amount')+'"></label>'+
     '<label class="field">'+L('Хугацаа: ','Term: ')+'<b id="wTerm" style="color:var(--fg);font-size:16px">'+w.term+L(' сар',' months')+'</b><input type="range" min="1" max="12" step="1" value="'+w.term+'" data-input="wterm" aria-label="'+L('Хугацаа','Term')+'"></label></div>'+
     '<div class="kpis" style="margin-top:16px"><div class="kpi"><small>'+L('Сар бүрийн төлөлт','Monthly payment')+'</small><b id="qInst">'+money(q.inst)+'</b></div><div class="kpi"><small>'+L('Нийт төлөх','Total to repay')+'</small><b id="qTot">'+money(q.total)+'</b></div><div class="kpi"><small>'+L('Ажлаар нөхөх боломж','Gig coverage')+'</small><b id="qCov">'+(S.me.consent.skills?Math.min(100,Math.round(pot/Math.max(1,q.total)*100))+'%':'—')+'</b><small>'+L('нийт төлөлтөөс','of total repayment')+'</small></div></div>';
  }
  if(w.step===1){
    h+='<label class="field" style="margin-bottom:12px">'+L('Ажлын орлогоос автоматаар төлөх хувь: ','Share of gig pay sent to the loan: ')+'<b id="wShare" style="color:var(--fg);font-size:16px">'+w.share+'%</b><input type="range" min="0" max="80" step="5" value="'+w.share+'" data-input="wshare"></label>'+
     '<div class="banner" style="margin-bottom:8px"><div>'+L('Хэрэв хүсвэл мэдээллээ хуваалцаж болно, заавал биш. Хуваалцсанаар ажлын санал, өндөр лимит авна. Хуваалцахгүй ч зээл олгогдоно.','Sharing is optional. It unlocks gig offers and a higher limit. The loan works without it.')+'</div></div>'+
     CONSENT.map(c=>'<div class="sw"><div><b>'+P2(c[1])+'</b><div class="muted">'+P2(c[2])+'</div></div>'+toggle(S.me.consent[c[0]],'consent',c[0],P2(c[1]))+'</div>').join('');
  }
  if(w.step===2){
    const sh=CONSENT.filter(c=>S.me.consent[c[0]]).map(c=>P2(c[1]));
    h+='<div class="kpis"><div class="kpi"><small>'+L('Олгох','You receive')+'</small><b>'+money(w.amt)+'</b></div><div class="kpi"><small>'+L('Хугацаа','Term')+'</small><b>'+w.term+L(' сар',' mo')+'</b></div><div class="kpi"><small>'+L('Сар бүр','Monthly')+'</small><b>'+money(q.inst)+'</b></div><div class="kpi"><small>'+L('Нийт','Total')+'</small><b>'+money(q.total)+'</b></div></div>'+
     '<div class="panel" style="background:var(--surface2);border:0;margin-top:14px"><h3>'+L('Нөхцөлийг энгийнээр','The terms in plain words')+'</h3><ul style="margin:8px 0 0;padding-left:18px;display:grid;gap:4px"><li>'+L('Хуваалцсан мэдээлэл: ','Data shared: ')+'<b>'+(sh.length?sh.join(', '):L('байхгүй','none'))+'</b>.</li><li>'+L('Мэдээллийг барьцаалахгүй, зарахгүй. Хүссэн үедээ Нууцлал хэсгээс хаана.','Your data is not collateral and is never sold. Turn it off any time under Privacy.')+'</li><li>'+L('Ажлын орлогын '+w.share+'% зээлд автоматаар орно. Хүссэн үедээ өөрчилнө.','Gig pay: '+w.share+'% goes to the loan automatically. You can change this any time.')+'</li><li>'+L('Төлөлт хоцорвол торгууль нэмэхгүй, харин ажлын санал түрүүлж гарна.','Late payments add no penalty here. Catch-up gigs are surfaced first.')+'</li></ul></div>';
  }
  h+='<div class="row" style="margin-top:16px;justify-content:space-between"><button class="btn alt" data-act="'+(w.step===0?'wizcancel':'wizback')+'">'+(w.step===0?L('Болих','Cancel'):L('Буцах','Back'))+'</button><button class="btn" data-act="'+(w.step===2?'wizconfirm':'wiznext')+'">'+(w.step===2?L('Зээл авах','Take the loan'):L('Үргэлжлүүлэх','Continue'))+'</button></div></div>';
  return h;
}

/* ---------- borrower: network ---------- */
function vNet(){
  const tabs=[['profile',L('Профайл','Profile')],['feed',L('Мэдээ','Feed')],['people',L('Холбоо','Connections')]];
  let h='<div class="panel"><div class="ph"><h2>'+L('Сошиал сүлжээ','Social network')+'</h2><div class="seg">'+tabs.map(t=>'<button data-act="nettab" data-arg="'+t[0]+'" aria-pressed="'+(S.netTab===t[0])+'">'+t[1]+'</button>').join('')+'</div></div><p class="muted">'+L('Профайл, нийтлэл, холбоо нь ажлын тохирлын оноонд нөлөөлнө (зөвшөөрсөн тохиолдолд).','Profile, posts and connections feed the match score (when shared).')+'</p></div>';
  const m=S.me,F=S.form;
  if(S.netTab==='profile'){
    h+='<div class="panel"><div class="row"><div class="avatar" style="width:56px;height:56px;font-size:18px">'+esc(initials(m.name))+'</div><div style="flex:1;min-width:0"><h2>'+esc(m.name)+'</h2><div class="muted">'+esc(P2(m.head))+'</div></div>'+
      '<button class="chip '+(m.otw?'on':'')+'" data-act="otw" aria-pressed="'+m.otw+'">'+(m.otw?L('Ажил хайж байна','Open to work'):L('Ажил хайхгүй','Not looking'))+'</button></div>'+
      '<div class="grid" style="margin-top:16px"><label class="field">'+L('Хот','City')+'<select data-change="city">'+['ub','dar','erd'].map(c=>'<option value="'+c+'"'+(m.city===c?' selected':'')+'>'+P2(CITY[c])+'</option>').join('')+'</select></label>'+
      '<label class="field">'+L('Долоо хоногт ажиллах цаг: ','Weekly hours: ')+'<b id="hrVal" style="color:var(--fg)">'+m.hours+'</b><input type="range" min="2" max="40" value="'+m.hours+'" data-input="hours"></label></div>'+
      '<div style="margin-top:14px" class="muted">'+L('Ажиллах өдрүүд','Available days')+'</div><div class="row" style="gap:6px;margin-top:6px">'+DAYS.map(d=>'<button class="chip" aria-pressed="'+m.days.includes(d)+'" data-act="day" data-arg="'+d+'">'+P2(DAYL[d])+'</button>').join('')+'</div></div>';
    h+='<div class="panel"><div class="ph"><h3>'+L('Ур чадвар','Skills')+'</h3><span class="muted">'+L('Түвшин солих бол дарна','Tap a skill to change its level')+'</span></div><div class="row" style="gap:8px">'+m.skills.map(s=>'<span class="chip acc" style="padding:4px 4px 4px 12px"><button style="border:0;background:none;padding:0;font-weight:600;color:inherit" data-act="lvl" data-arg="'+s.k+'" aria-label="'+esc(P2(SK[s.k]))+' '+s.l+'/5">'+esc(P2(SK[s.k]))+lvl(s.l)+'</button><button style="border:0;background:none;padding:0 6px;color:inherit" data-act="rmskill" data-arg="'+s.k+'" aria-label="'+L('Устгах','Remove')+'">×</button></span>').join('')+'</div>'+
      '<div class="row" style="margin-top:14px"><select id="skillAdd" data-bind="skillAdd" style="width:auto;min-width:180px">'+Object.keys(SK).filter(k=>!m.skills.some(s=>s.k===k)).map(k=>'<option value="'+k+'"'+(F.skillAdd===k?' selected':'')+'>'+P2(SK[k])+'</option>').join('')+'</select><button class="btn sm" data-act="addskill">'+L('Нэмэх','Add')+'</button></div></div>';
    h+='<div class="panel"><div class="ph"><h3>'+L('Soulbound баталгаа','Soulbound credentials')+'</h3><span class="chip on">'+L('Шилжүүлэх, зарах боломжгүй','Non-transferable')+'</span></div><div class="grid">'+m.creds.map(c=>'<div class="sbt"><div class="row" style="justify-content:space-between"><span class="chip acc">'+P2(CRED[c.type])+'</span><span class="muted">'+c.year+'</span></div><b>'+esc(P2(c.title))+'</b><span class="muted">'+L('Баталсан: ','Verified by: ')+esc(c.issuer)+'</span><span class="h">'+c.hash+'</span></div>').join('')+'</div>'+
      '<div class="grid" style="margin-top:16px;align-items:end"><label class="field">'+L('Төрөл','Type')+'<select data-bind="credType">'+Object.keys(CRED).map(k=>'<option value="'+k+'"'+(F.credType===k?' selected':'')+'>'+P2(CRED[k])+'</option>').join('')+'</select></label>'+
      '<label class="field">'+L('Нэр','Title')+'<input type="text" data-bind="credTitle" value="'+esc(F.credTitle)+'" placeholder="'+L('жнь: Нягтлан бодох бакалавр','e.g. BA Accounting')+'"></label>'+
      '<label class="field">'+L('Баталгаажуулагч','Issuer')+'<select data-bind="credIssuer">'+ISSUERS.map(i=>'<option'+(F.credIssuer===i?' selected':'')+'>'+i+'</option>').join('')+'</select></label>'+
      '<button class="btn" data-act="mint">'+L('Баталгаа үүсгэх','Mint credential')+'</button></div><p class="muted" style="margin-top:8px">'+L('Прототип: баталгаажуулагч байгууллагын хариуг дуурайлгана.','Prototype: the issuer’s confirmation is simulated.')+'</p></div>';
  }
  if(S.netTab==='feed'){
    h+='<div class="panel"><textarea data-bind="post" placeholder="'+L('Ажил, ур чадвар, туршлагаа хуваалцаарай…','Share work, skills or experience…')+'" aria-label="'+L('Шинэ нийтлэл','New post')+'">'+esc(F.post)+'</textarea><div class="spread" style="margin-top:10px"><span class="muted">'+L('Нийтлэл таны сүлжээнд харагдана.','Visible to your network.')+'</span><button class="btn sm" data-act="post">'+L('Нийтлэх','Post')+'</button></div></div>';
    h+='<div class="panel">'+S.posts.slice().sort((a,b)=>b.ts-a.ts).map(p=>{const by=p.by==='me'?{n:m.name,r:m.head}:PEOPLE[p.by];
      return '<div class="post"><div class="avatar">'+esc(initials(by.n))+'</div><div style="min-width:0"><div><b>'+esc(by.n)+'</b> <span class="muted">· '+esc(P2(by.r))+' · '+ago(p.ts)+'</span></div><p style="margin:4px 0 8px;overflow-wrap:anywhere">'+esc(P2(p.tx))+'</p><div class="row">'+(p.tag?'<span class="chip">'+esc(P2(SK[p.tag]))+'</span>':'')+'<button class="chip '+(S.liked[p.id]?'acc':'')+'" data-act="like" data-arg="'+p.id+'" aria-pressed="'+!!S.liked[p.id]+'">♥ '+(p.likes+(S.liked[p.id]?1:0))+'</button></div></div></div>'}).join('')+'</div>';
  }
  if(S.netTab==='people'){
    const conn=Object.keys(PEOPLE).filter(id=>m.conns.includes(id)),sug=Object.keys(PEOPLE).filter(id=>!m.conns.includes(id));
    const row=(id,c)=>{const p=PEOPLE[id],mu=p.knows.filter(k=>m.conns.includes(k)).length;return '<div class="spread" style="padding:10px 0;border-top:1px solid var(--line)"><div class="row" style="flex-wrap:nowrap"><div class="avatar">'+esc(initials(p.n))+'</div><div style="min-width:0"><b>'+esc(p.n)+'</b><div class="muted">'+esc(P2(p.r))+(mu&&!c?' · '+L(mu+' нийтлэг танил',mu+' mutual'):'')+'</div></div></div>'+(c?'<span class="chip on">'+L('Холбогдсон','Connected')+'</span>':'<button class="btn sm alt" data-act="connect" data-arg="'+id+'">'+L('Холбогдох','Connect')+'</button>')+'</div>'};
    h+='<div class="panel"><h3>'+L('Таны холбоо ('+conn.length+')','Your connections ('+conn.length+')')+'</h3>'+conn.map(id=>row(id,true)).join('')+'</div><div class="panel"><h3>'+L('Танихыг хүсэж магадгүй','People you may know')+'</h3>'+sug.map(id=>row(id,false)).join('')+'</div>';
  }
  return h;
}

/* ---------- borrower: privacy ---------- */
function vPriv(){
  const on=CONSENT.filter(c=>S.me.consent[c[0]]).length;
  return '<div class="panel"><div class="ph"><h2>'+L('Нууцлал, зөвшөөрөл','Privacy & consent')+'</h2><span class="chip '+(on?'on':'')+'">'+on+'/5 '+L('хуваалцаж байна','shared')+'</span></div>'+
   '<p class="muted" style="margin-bottom:8px">'+L('Таны мэдээлэл зөвхөн тохирох ажил олоход хэрэглэгдэнэ. Барьцаа биш, зарагдахгүй. Тус бүрийг хүссэн үедээ асааж, унтрааж болно.','Your data is only used to find matching gigs. It is not collateral and is never sold. Switch each item on or off any time.')+'</p>'+
   CONSENT.map(c=>'<div class="sw"><div><b>'+P2(c[1])+'</b><div class="muted">'+P2(c[2])+'</div></div>'+toggle(S.me.consent[c[0]],'consent',c[0],P2(c[1]))+'</div>').join('')+
   '<div style="margin-top:12px"><button class="btn alt" data-act="revoke">'+L('Бүгдийг хаах','Turn everything off')+'</button></div></div>'+
   '<div class="panel"><h3>'+L('Таны мэдээлэл хаана ашиглагдсан','Where your data was used')+'</h3>'+(S.usage.length?S.usage.slice(0,8).map(u=>'<div class="spread" style="padding:8px 0;border-top:1px solid var(--line)"><span>'+esc(P2(u.w))+'<br><span class="muted">'+u.f.map(f=>P2(f)).join(', ')+'</span></span><span class="muted">'+fd(u.ts)+'</span></div>').join(''):'<p class="muted">'+L('Одоогоор ашиглалт алга.','No use yet.')+'</p>')+'</div>';
}

/* ---------- employer ---------- */
function vEmployer(){
  const F=S.form;
  let h='<div class="panel"><h2 style="margin-bottom:12px">'+L('Ажил нийтлэх','Post a gig')+'</h2><div class="grid"><label class="field">'+L('Гарчиг','Title')+'<input type="text" data-bind="gTitle" value="'+esc(F.gTitle)+'" placeholder="'+L('жнь: Лого дизайн','e.g. Logo design')+'"></label>'+
   '<label class="field">'+L('Төлбөр (₮)','Pay (₮)')+'<input type="number" min="10000" step="10000" data-bind="gPay" value="'+esc(F.gPay)+'"></label>'+
   '<label class="field">'+L('Цаг/7х','Hours/wk')+'<input type="number" min="1" max="40" data-bind="gHours" value="'+esc(F.gHours)+'"></label>'+
   '<label class="field">'+L('Байршил','Location')+'<select data-bind="gCity">'+Object.keys(CITY).map(c=>'<option value="'+c+'"'+(F.gCity===c?' selected':'')+'>'+P2(CITY[c])+'</option>').join('')+'</select></label></div>'+
   '<div class="muted" style="margin-top:12px">'+L('Шаардлагатай ур чадвар','Required skills')+'</div><div class="row" style="gap:6px;margin-top:6px">'+Object.keys(SK).map(k=>'<button class="chip" aria-pressed="'+F.gSkills.includes(k)+'" data-act="gskill" data-arg="'+k+'">'+P2(SK[k])+'</button>').join('')+'</div>'+
   '<div class="muted" style="margin-top:12px">'+L('Өдрүүд (хоосон бол уян хатан)','Days (empty = flexible)')+'</div><div class="row" style="gap:6px;margin-top:6px">'+DAYS.map(d=>'<button class="chip" aria-pressed="'+F.gDays.includes(d)+'" data-act="gday" data-arg="'+d+'">'+P2(DAYL[d])+'</button>').join('')+'</div>'+
   '<div style="margin-top:16px"><button class="btn" data-act="postgig">'+L('Нийтлэх','Publish gig')+'</button></div></div>';
  const withApp=S.gigs.filter(g=>appOf(g.id)||g.mine);
  h+='<div class="panel"><div class="ph"><h2>'+L('Хүсэлтүүд','Applications')+'</h2><span class="chip">'+L('Демо: бүх ажил олгогчийн өмнөөс','Demo: acts for every employer')+'</span></div>';
  h+=withApp.length?withApp.map(g=>{const a=appOf(g.id),m=match(g),c=S.me.consent;
    const cv=a?[P2(SK[S.gigs.find(x=>x.id===g.id).skills[0]])]:[];
    return '<div class="gig"><div style="min-width:0"><h3>'+esc(P2(g.t))+'</h3><div class="muted">'+esc(g.employer)+' · '+money(g.pay)+'</div>'+
     (a?'<div class="row" style="margin-top:10px;flex-wrap:nowrap"><div class="avatar">'+esc(initials(S.me.name))+'</div><div style="min-width:0"><b>'+esc(S.me.name)+'</b> '+(m&&c.skills?'<span class="chip on">'+L('Тохирол ','Match ')+m.score+'%</span>':'')+'<div class="muted">'+
       [c.skills?S.me.skills.map(s=>P2(SK[s.k])).join(', '):null,c.cred?S.me.creds.map(x=>P2(CRED[x.type])+' ✓').join(', '):null,c.loc?P2(CITY[S.me.city]):null,c.avail?S.me.hours+L(' цаг/7х',' h/wk'):null].filter(Boolean).join(' · ')+'</div><div class="muted" style="font-size:12px">'+L('Зөвхөн зээлдэгчийн зөвшөөрсөн талбар харагдана. +2 бусад хүсэлт.','Only fields the borrower shared are visible. +2 other applicants.')+'</div></div></div>':'<p class="muted" style="margin-top:6px">'+L('Одоогоор хүсэлт ирээгүй. Зээлдэгч харж байна.','No applications yet. It is visible to borrowers.')+'</p>')+'</div>'+
     '<div style="display:grid;gap:8px;justify-items:end">'+(a?statusChip(a.st):'<span class="chip">'+L('Нээлттэй','Open')+'</span>')+(a&&a.st==='applied'?'<button class="btn sm" data-act="accept" data-arg="'+g.id+'">'+L('Сонгох','Accept')+'</button>':'')+(a&&a.st==='submitted'?'<button class="btn sm" data-act="paygig" data-arg="'+g.id+'">'+L('Батлах, төлөх','Approve & pay')+'</button>':'')+'</div></div>'}).join(''):'<p class="muted">'+L('Зээлдэгчийн дүрээр ажилд хүсэлт илгээгээд энд ирнэ.','Switch to Borrower, apply to a gig, and it shows up here.')+'</p>';
  return h+'</div>';
}

/* ---------- lender ---------- */
function vLender(){
  const rows=S.lender.map(r=>({...r}));
  S.loans.forEach(l=>{const s=lstate(l);rows.unshift({n:S.me.name.split(' ')[0]+' '+S.me.name.split(' ')[1][0]+'. ('+L('та','you')+')',p:l.principal,gig:l.gig,wal:l.wal,out:Math.max(0,s.out),st:l.status==='closed'?'closed':s.overdue?'late':'ok'})});
  const tot=rows.reduce((a,r)=>({p:a.p+r.p,g:a.g+r.gig,w:a.w+r.wal,o:a.o+r.out,late:a.late+(r.st==='late'?r.out:0)}),{p:0,g:0,w:0,o:0,late:0});
  const rep=tot.g+tot.w;
  const mx=Math.max(...rows.map(r=>r.gig+r.wal+r.out));
  let h='<div class="panel"><div class="ph"><h2>'+L('Зээлийн багц','Loan portfolio')+'</h2><span class="chip">'+L('Жишээ багц + таны зээл','Sample portfolio + your loan')+'</span></div><div class="kpis">'+
   '<div class="kpi"><small>'+L('Олгосон','Disbursed')+'</small><b>'+money(tot.p)+'</b></div><div class="kpi"><small>'+L('Эргэн төлөгдсөн','Repaid')+'</small><b>'+money(rep)+'</b></div>'+
   '<div class="kpi"><small>'+L('Ажлын орлогоос','Repaid via gigs')+'</small><b>'+(rep?Math.round(tot.g/rep*100):0)+'%</b></div><div class="kpi"><small>'+L('Хоцорсон үлдэгдэл','Overdue balance')+'</small><b>'+money(tot.late)+'</b></div></div></div>';
  h+='<div class="panel"><h3>'+L('Зээлдэгч тус бүрийн төлөлтийн эх үүсвэр','Repayment source by borrower')+'</h3><div style="display:grid;gap:12px">'+rows.map(r=>{const t=r.gig+r.wal+r.out;return '<div><div class="spread"><span>'+esc(r.n)+'</span><span class="muted">'+money(t)+'</span></div><div class="bar" style="width:'+(t/mx*100)+'%;margin-top:4px"><i class="b-gig" style="width:'+r.gig/t*100+'%"></i><i class="b-wal" style="width:'+r.wal/t*100+'%"></i></div></div>'}).join('')+
   '</div><div class="legend" style="margin-top:14px"><span><i class="b-gig"></i>'+L('Ажлаас','Gigs')+'</span><span><i class="b-wal"></i>'+L('Хэтэвчээс','Wallet')+'</span><span><i style="background:var(--surface2);border:1px solid var(--line)"></i>'+L('Үлдэгдэл','Outstanding')+'</span></div></div>';
  h+='<div class="panel"><h3>'+L('Зээлдэгчид','Borrowers')+'</h3><div class="tw"><table><thead><tr><th>'+L('Нэр','Name')+'</th><th>'+L('Олгосон','Principal')+'</th><th>'+L('Төлсөн','Repaid')+'</th><th>'+L('Үлдэгдэл','Balance')+'</th><th>'+L('Төлөв','Status')+'</th></tr></thead><tbody>'+
   rows.map(r=>'<tr><td>'+esc(r.n)+'</td><td>'+money(r.p)+'</td><td>'+money(r.gig+r.wal)+'</td><td>'+money(r.out)+'</td><td><span class="chip '+(r.st==='late'?'bad':r.st==='closed'?'':'on')+'">'+(r.st==='late'?L('Хоцорсон','Overdue'):r.st==='closed'?L('Хаагдсан','Closed'):L('Хэвийн','On track'))+'</span></td></tr>').join('')+'</tbody></table></div>'+
   '<p class="muted" style="margin-top:10px">'+L('Лендерт зөвхөн төлөлтийн төлөв харагдана. Зээлдэгчийн ур чадвар, сүлжээ, байршил харагдахгүй.','Lenders see repayment status only. Borrower skills, network and location are not visible.')+'</p></div>';
  return h;
}

/* ---------- about / home page ---------- */
const AB={share:30};
const tx=(x,y,s,txt,w,fill,anchor)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" font-weight="'+(w||500)+'" fill="'+(fill||'var(--fg)')+'"'+(anchor?' text-anchor="'+anchor+'"':'')+' font-family="Inter,sans-serif">'+txt+'</text>';
const miniRing=(cx,cy,v)=>'<circle cx="'+cx+'" cy="'+cy+'" r="12" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="'+cx+'" cy="'+cy+'" r="12" fill="none" stroke="var(--mint)" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(v*.754).toFixed(1)+' 75.4" transform="rotate(-90 '+cx+' '+cy+')"/>'+tx(cx,cy+3.5,9,v,800,'var(--fg)','middle');
function heroArt(){
  const gc=(y,v,name,pay,dim)=>'<g'+(dim?' opacity=".55"':'')+'><rect x="166" y="'+y+'" width="148" height="52" rx="10" fill="var(--surface2)"/>'+miniRing(190,y+26,v)+tx(212,y+23,11,name,600)+tx(212,y+40,11,pay,800,'var(--accent)')+'</g>';
  const coin=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--coin)"/><circle cx="'+x+'" cy="'+y+'" r="'+(r-5)+'" fill="none" stroke="#7a4e00" stroke-opacity=".35" stroke-width="1.5"/>'+tx(x,y+r*.34,r*.95,'₮',800,'#6b4300','middle');
  return '<svg class="ab-art" viewBox="0 0 480 400" role="img" aria-label="'+L('Утасны дэлгэц дээр зээл болон тохирсон ажлууд харагдаж байна','A phone screen showing a loan and matched gigs')+'">'+
  '<circle cx="240" cy="200" r="176" fill="var(--accent-soft)"/>'+
  '<path d="M112 296Q150 262 166 232" stroke="var(--accent)" stroke-width="2" fill="none" stroke-dasharray="4 5"/>'+
  '<path d="M350 118Q334 134 316 148" stroke="var(--mint)" stroke-width="2" fill="none" stroke-dasharray="4 5"/>'+
  '<path d="M346 292Q330 280 316 262" stroke="var(--mint)" stroke-width="2" fill="none" stroke-dasharray="4 5"/>'+
  '<rect x="150" y="26" width="180" height="348" rx="30" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><rect x="215" y="36" width="50" height="6" rx="3" fill="var(--line)"/>'+
  tx(168,72,13,'Earnback',800)+
  '<rect x="166" y="84" width="148" height="80" rx="14" fill="var(--accent)"/>'+tx(180,106,10,L('Зээл · 3 сар','Loan · 3 months'),600,'var(--on-accent)')+tx(180,134,20,'₮500 000',800,'var(--on-accent)')+
  '<rect x="180" y="146" width="120" height="6" rx="3" fill="var(--on-accent)" opacity=".3"/><rect x="180" y="146" width="44" height="6" rx="3" fill="var(--on-accent)"/>'+
  gc(178,94,L('Орчуулга','Translation'),'₮450 000')+gc(238,88,L('Дата оруулга','Data entry'),'₮280 000')+gc(298,71,L('Дуудлагын төв','Call centre'),'₮520 000',true)+
  coin(84,118,26)+coin(50,190,15)+coin(412,214,18)+
  '<rect x="342" y="84" width="68" height="50" rx="11" fill="var(--mint)"/><path d="M362 84v-7a5 5 0 015-5h20a5 5 0 015 5v7" stroke="var(--mint)" stroke-width="5" fill="none"/><path d="M342 106h68" stroke="var(--on-accent)" stroke-width="2.5" opacity=".7"/><rect x="368" y="101" width="16" height="10" rx="3" fill="var(--on-accent)"/>'+
  '<path d="M70 300L126 346M70 300L44 350M126 346L44 350" stroke="var(--accent)" stroke-width="2" opacity=".6"/>'+
  [[70,300,17],[126,346,13],[44,350,11]].map(n=>'<circle cx="'+n[0]+'" cy="'+n[1]+'" r="'+n[2]+'" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.5"/><circle cx="'+n[0]+'" cy="'+(n[1]-n[2]*.2)+'" r="'+(n[2]*.28)+'" fill="var(--accent)"/><path d="M'+(n[0]-n[2]*.5)+' '+(n[1]+n[2]*.5)+'a'+(n[2]*.5)+' '+(n[2]*.4)+' 0 011 0" stroke="var(--accent)" stroke-width="2" fill="none"/>').join('')+
  '<path d="M372 268l30 10v22c0 18-13 30-30 36-17-6-30-18-30-36v-22z" fill="var(--surface)" stroke="var(--mint)" stroke-width="3"/><path d="M358 304l10 10 18-20" stroke="var(--mint)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
  '</svg>';
}
function stepArt(i){
  const wrap=b=>'<svg viewBox="0 0 200 120" role="img" aria-hidden="true">'+b+'</svg>';
  if(i===0) return wrap('<rect x="30" y="20" width="140" height="80" rx="12" fill="var(--accent)"/>'+tx(44,44,10,L('Зээл','Loan'),600,'var(--on-accent)')+tx(44,70,20,'₮500 000',800,'var(--on-accent)')+'<rect x="44" y="82" width="112" height="5" rx="2.5" fill="var(--on-accent)" opacity=".3"/><circle cx="108" cy="84.5" r="7" fill="var(--on-accent)"/>');
  if(i===1){const row=(y,on,w)=>'<rect x="30" y="'+y+'" width="140" height="24" rx="8" fill="var(--surface)" stroke="var(--line)"/><rect x="40" y="'+(y+8)+'" width="'+w+'" height="8" rx="4" fill="var(--line)"/><rect x="132" y="'+(y+6)+'" width="28" height="12" rx="6" fill="'+(on?'var(--mint)':'var(--line)')+'"/><circle cx="'+(on?153:139)+'" cy="'+(y+12)+'" r="4.5" fill="#fff"/>';
    return wrap(row(18,true,62)+row(48,true,48)+row(78,false,70));}
  if(i===2){const g=(y,v,w)=>'<rect x="112" y="'+y+'" width="78" height="28" rx="8" fill="var(--surface)" stroke="var(--line)"/><rect x="138" y="'+(y+9)+'" width="'+w+'" height="8" rx="4" fill="var(--line)"/><circle cx="125" cy="'+(y+14)+'" r="8" fill="none" stroke="var(--mint)" stroke-width="3"/>'+tx(125,y+17,7,v,800,'var(--fg)','middle');
    return wrap('<path d="M58 60L112 32M58 60L112 62M58 60L112 92" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 4"/>'+g(18,94,34)+g(48,87,42)+g(78,71,28)+'<circle cx="40" cy="60" r="20" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/><circle cx="40" cy="55" r="6" fill="var(--accent)"/><path d="M28 72a12 9 0 0124 0" fill="var(--accent)"/>');}
  return wrap('<circle cx="100" cy="24" r="14" fill="var(--coin)"/>'+tx(100,30,16,'₮',800,'#6b4300','middle')+'<path d="M100 40v14M100 54L62 74M100 54L138 74" stroke="var(--muted)" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="30" y="82" width="42" height="22" rx="6" fill="var(--mint)"/>'+tx(51,97,10,'30%',800,'var(--on-accent)','middle')+'<rect x="76" y="82" width="94" height="22" rx="6" fill="var(--accent)"/>'+tx(123,97,10,L('Танд 70%','You 70%'),800,'var(--on-accent)','middle'));
}
function chartGigs(){
  const inst=quote(500000,3).inst;
  let rows=ranked().filter(x=>!x.g.taken).slice(0,5);
  if(!rows.length) rows=S.gigs.slice(0,5).map(g=>({g,m:null}));
  const mx=Math.max(inst*1.15,...rows.map(x=>x.g.pay));
  return '<div class="ab-card" style="gap:4px"><div class="ph"><h3>'+L('Нэг ажил, нэг сарын төлөлт','One gig vs one monthly payment')+'</h3><span class="tag">'+L('Демо профайл','Demo profile')+'</span></div><p class="muted">'+L('Танд тохирсон шилдэг ажлуудын төлбөр, ₮500 000 зээлийн сарын төлөлттэй (3 сар) харьцуулав.','Pay for the best-matched gigs next to the monthly payment on a ₮500,000, 3-month loan.')+'</p>'+
   rows.map(x=>'<div class="cr" role="img" aria-label="'+esc(P2(x.g.t))+' '+money(x.g.pay)+'"><div class="cl"><span>'+esc(P2(x.g.t))+'</span>'+(x.m?'<span class="chip on">'+L('Тохирол ','Match ')+x.m.score+'</span>':'')+'</div><div class="ct"><i style="width:'+x.g.pay/mx*100+'%"></i><u style="left:'+inst/mx*100+'%"></u></div><b>'+money(x.g.pay)+'</b></div>').join('')+
   '<div class="legend" style="margin-top:8px"><span><i style="background:var(--c1)"></i>'+L('Ажлын төлбөр','Gig pay')+'</span><span><i style="background:none;border-left:2px dashed var(--c2);width:0;height:12px;border-radius:0;margin-right:8px"></i>'+L('Сарын төлөлт ','Monthly payment ')+money(inst)+'</span></div></div>';
}
function chartPortfolio(){
  const t=S.lender.reduce((a,r)=>({g:a.g+r.gig,w:a.w+r.wal,o:a.o+r.out}),{g:0,w:0,o:0}),all=t.g+t.w+t.o,rep=t.g+t.w;
  return '<div class="ab-card" style="gap:4px"><div class="ph"><h3>'+L('Төлөлт хаанаас орж ирдэг вэ','Where repayments come from')+'</h3><span class="tag">'+L('Жишээ өгөгдөл','Sample data')+'</span></div><p class="muted">'+L('Жишээ багц (5 зээлдэгч) дахь нийт дүн.','Total across the sample portfolio of 5 borrowers.')+'</p>'+
   '<div class="big" style="margin:10px 0 2px">'+Math.round(t.g/rep*100)+'%</div><p class="muted" style="margin-bottom:12px">'+L('төлөгдсөн дүнгийн ажлын орлогоос орсон хувь','of repaid money came from gig income')+'</p>'+
   '<div class="stack" role="img" aria-label="'+L('Ажлаас','Gigs')+' '+money(t.g)+', '+L('хэтэвчээс','wallet')+' '+money(t.w)+', '+L('үлдэгдэл','outstanding')+' '+money(t.o)+'"><i title="'+money(t.g)+'" style="flex:'+t.g/all+';background:var(--mint)"></i><i title="'+money(t.w)+'" style="flex:'+t.w/all+';background:var(--accent)"></i><i title="'+money(t.o)+'" style="flex:'+t.o/all+';background:var(--surface2);box-shadow:inset 0 0 0 1px var(--line)"></i></div>'+
   '<div class="sgrid"><span><i style="background:var(--mint)"></i>'+L('Ажлаас ','Gigs ')+money(t.g)+'</span><span><i style="background:var(--accent)"></i>'+L('Хэтэвчээс ','Wallet ')+money(t.w)+'</span><span><i style="background:var(--surface2);box-shadow:inset 0 0 0 1px var(--line)"></i>'+L('Үлдэгдэл ','Outstanding ')+money(t.o)+'</span></div></div>';
}
function chartWeights(){
  const w=[['skills',40,'--c1'],['cred',15,'--c2'],['loc',15,'--c3'],['avail',15,'--c4'],['net',15,'--c5']];
  return '<div class="ab-card" style="gap:4px"><h3>'+L('Тохирлын оноо юунаас бүрдэх вэ','What makes up the match score')+'</h3><p class="muted">'+L('100 онооны хуваарилалт. Хуваалцаагүй мэдээлэл тооцогдохгүй.','How the 100 points are split. Data you do not share is left out.')+'</p>'+
   '<div class="stack" style="margin-top:14px" role="img" aria-label="'+w.map(x=>P2(PN[x[0]])+' '+x[1]).join(', ')+'">'+w.map(x=>'<i title="'+P2(PN[x[0]])+' '+x[1]+'" style="flex:'+x[1]+';background:var('+x[2]+')"></i>').join('')+'</div>'+
   '<div class="sgrid">'+w.map(x=>'<span><i style="background:var('+x[2]+')"></i>'+P2(PN[x[0]])+' <b>'+x[1]+'</b></span>').join('')+'</div></div>';
}
function chartSplit(){
  const pay=450000,tot=quote(500000,3).total,toL=pay*AB.share/100;
  return '<div class="ab-card" style="gap:4px"><div class="ph"><h3>'+L('Нэг ажлын төлбөр хаашаа явах вэ','Where one gig payout goes')+'</h3><span class="tag">'+L('Туршаад үз','Try it')+'</span></div><p class="muted">'+L('₮450 000-ын ажил дууссаны дараа, ₮500 000 зээлтэй (нийт ₮530 000) үед.','After a ₮450,000 gig, on a ₮500,000 loan (₮530,000 to repay in total).')+'</p>'+
   '<label class="field" style="margin-top:12px">'+L('Зээлд автоматаар орох хувь: ','Share sent to the loan: ')+'<b id="abShare" style="color:var(--fg);font-size:16px">'+AB.share+'%</b><input type="range" min="0" max="80" step="5" value="'+AB.share+'" data-input="absplit" aria-label="'+L('Зээлд орох хувь','Share to loan')+'"></label>'+
   '<div class="stack" style="margin-top:14px"><i id="abBL" style="flex:'+Math.max(AB.share,.01)+';background:var(--mint)"></i><i id="abBY" style="flex:'+(100-AB.share)+';background:var(--accent)"></i></div>'+
   '<div class="sgrid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"><span><i style="background:var(--mint)"></i><span><span class="muted">'+L('Зээлд','To loan')+'</span><br><b id="abL">'+money(toL)+'</b></span></span><span><i style="background:var(--accent)"></i><span><span class="muted">'+L('Танд','To you')+'</span><br><b id="abY">'+money(pay-toL)+'</b></span></span><span><i style="background:var(--surface2);box-shadow:inset 0 0 0 1px var(--line)"></i><span><span class="muted">'+L('Зээлийн үлдэгдэл','Loan balance left')+'</span><br><b id="abB">'+money(tot-toL)+'</b></span></span></div></div>';
}
function updSplit(){
  const pay=450000,tot=quote(500000,3).total,toL=pay*AB.share/100,set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
  set('abShare',AB.share+'%');set('abL',money(toL));set('abY',money(pay-toL));set('abB',money(tot-toL));
  const a=document.getElementById('abBL'),b=document.getElementById('abBY');if(a)a.style.flex=Math.max(AB.share,.01);if(b)b.style.flex=100-AB.share;
}
function vAbout(){
  const card=(ic,t,d)=>'<div class="ab-card"><div class="ab-ic">'+svg(ic)+'</div><h3>'+t+'</h3><p class="muted">'+d+'</p></div>';
  const steps=[[L('Зээлээ сонго','Pick a loan'),L('Дүн, хугацаагаа сонгоно. Хүү ил тод, сард 2%.','Choose amount and term. The rate is shown up front: 2% a month.')],
    [L('Юу хуваалцахаа шийд','Decide what to share'),L('Ур чадвар, байршил, чөлөөт цаг гэх мэтийг тус бүрд нь асааж, унтраана. Заавал биш.','Switch skills, location, free time and more on or off, one by one. Optional.')],
    [L('Танд тохирох ажил ирнэ','Get matched gigs'),L('Зээл олгогдмогц таны профайлд тохирсон ажлууд 0–100 оноотой гарна.','Once the loan is paid out, gigs that fit your profile appear with a 0–100 score.')],
    [L('Ажиллаад төл','Work and repay'),L('Ажлын төлбөрийн сонгосон хувь зээлд автоматаар орно. Үлдэгдэл нь танд.','The share you chose goes to the loan automatically. The rest is yours.')]];
  const role=(r,ic,t,d,b)=>'<div class="ab-card">'+'<div class="ab-ic">'+svg(ic)+'</div><h3>'+t+'</h3><p class="muted">'+d+'</p><div><button class="btn alt sm" data-act="goto" data-arg="'+r+'">'+b+'</button></div></div>';
  return '<div class="ab">'+
  '<section class="ab-hero"><div><span class="chip acc" style="margin-bottom:14px">'+L('Зээл · Ажил · Сүлжээ','Loan · Gigs · Network')+'</span><h1>'+L('Зээл авбал, төлөх ажил дагаж ирнэ.','Take a loan. Get the work to repay it.')+'</h1>'+
   '<p>'+L('Earnback нь зээл, ажлын зах зээл, мэргэжлийн сүлжээг нэг дор нэгтгэсэн платформ. Зээл авмагц таны ур чадвар, туршлага, байршил, чөлөөт цагт тохирсон богино хугацааны ажлын санал ирж, төлбөрийн нэг хэсэг нь зээлийг автоматаар хаана.','Earnback brings a loan app, a gig market and a professional network into one place. Once you borrow, short gigs that match your skills, experience, location and free time arrive, and part of each payout repays the loan automatically.')+'</p>'+
   '<div class="row"><button class="btn lg" data-act="demo">'+L('Демог туршиж үзэх','Try the demo')+'</button><button class="btn alt lg" data-act="scrollto" data-arg="ab-how">'+L('Яаж ажилладаг вэ','How it works')+'</button></div></div>'+heroArt()+'</section>'+
  '<section class="ab-sec"><h2>'+L('Асуудал ба шийдэл','The problem and the fix')+'</h2><div class="ab-ps">'+
   '<div class="ab-card bad"><h3>'+L('Одоо','Today')+'</h3><p>'+L('Зээлдэгч зээлээ төлж чадахгүй бол зээлдүүлэгч орлогоо алдаж, ажилтан нь хүндрэлд орно. Зээлдэгч өөрөө ч стрессэд орно.','When a borrower cannot repay, the lender loses income and staff are put in a hard spot. The borrower is stressed too.')+'</p></div>'+
   '<div class="ab-card good"><h3>Earnback</h3><p>'+L('Зээлийн хамт төлөх арга замыг нь өгнө: профайлд нь тохирсон ажил, танилуудаас ирэх санал, автомат төлөлт.','We hand over the way to repay along with the loan: gigs that fit the profile, offers from people they know, and automatic repayment.')+'</p></div></div></section>'+
  '<section class="ab-sec"><h2>'+L('Нэг платформ, гурван хэсэг','One platform, three parts')+'</h2><div class="ab-three">'+
   card('loan',L('Зээл','Loan'),L('Дүн, хугацаа, хүү ил тод. Лимит нь таны ажлын боломжоос хамаарна.','Amount, term and rate are clear. Your limit reflects the work you could earn.'))+
   card('gig',L('Ажлын зах зээл','Gig market'),L('Ажил олгогчид богино хугацааны ажил нийтэлнэ. Танд тохирохыг нь оноотойгоор харуулна.','Employers post short gigs. You see the ones that fit, each with a score.'))+
   card('net',L('Мэргэжлийн сүлжээ','Professional network'),L('Профайл, баталгаажсан диплом, туршлага, танилууд нь итгэл болж, тохирлын оноонд нөлөөлнө.','Your profile, verified credentials and connections build trust and lift your score.'))+'</div></section>'+
  '<section class="ab-sec" id="ab-how"><h2>'+L('Яаж ажилладаг вэ','How it works')+'</h2><p class="ab-lead">'+L('Зээл авснаас эхлээд төлж дуустал дөрвөн алхам.','Four steps, from borrowing to the last payment.')+'</p><div class="ab-steps">'+
   steps.map((s,i)=>'<div class="ab-step">'+stepArt(i)+'<div><small>'+L('Алхам ','Step ')+(i+1)+'</small><h3>'+s[0]+'</h3><p class="muted">'+s[1]+'</p></div></div>').join('')+'</div></section>'+
  '<section class="ab-sec"><h2>'+L('Тоогоор харвал','See it in numbers')+'</h2><p class="ab-lead">'+L('Тоонууд нь энэ демо дахь жишээ профайл, жишээ зээлээс гарсан. Бодит зах зээлийн статистик биш.','The numbers come from this demo’s sample profile and sample loans, not from real market statistics.')+'</p><div class="ab-charts">'+chartGigs()+chartSplit()+chartPortfolio()+chartWeights()+'</div></section>'+
  '<section class="ab-sec"><h2>'+L('Хэнд юу өгөх вэ','What each side gets')+'</h2><div class="ab-three">'+
   role('borrower','net',L('Зээлдэгч','Borrower'),L('Зээл авч, ажлаар төлнө. Мэдээллээ өөрөө удирдана.','Borrow, then repay through work. You control your own data.'),L('Зээлдэгчээр үзэх','View as borrower'))+
   role('lender','loan',L('Зээлдүүлэгч','Lender'),L('Эргэн төлөлт тогтвортой болно. Зөвхөн төлөлтийн төлөв харагдана.','Repayment gets steadier. You see repayment status only.'),L('Зээлдүүлэгчээр үзэх','View as lender'))+
   role('employer','gig',L('Ажил олгогч','Employer'),L('Ур чадвар нь баталгаажсан хүмүүсийг хурдан олно.','Find people with verified skills quickly.'),L('Ажил олгогчоор үзэх','View as employer'))+'</div></section>'+
  '<section class="ab-sec"><div class="ab-card" style="padding:24px"><div class="ab-ic">'+svg('priv')+'</div><h2 style="font-size:22px">'+L('Таны мэдээлэл таных','Your data stays yours')+'</h2>'+
   '<ul class="ab-list">'+[L('Мэдээллийг барьцаалахгүй, зарахгүй.','Your data is never held as collateral and never sold.'),L('Ур чадвар, байршил, чөлөөт цаг гэх мэтийг тус бүрд нь асааж, унтрааж болно.','Skills, location, free time and the rest each have their own on/off switch.'),L('Хаана ашигласан нь Нууцлал хэсэгт бүртгэгдэнэ.','Every use is logged under Privacy.'),L('Юу ч хуваалцахгүй ч зээл авч болно, харин лимит бага, ажлын санал гарахгүй.','You can borrow without sharing anything, with a lower limit and no gig offers.')].map(x=>'<li>'+x+'</li>').join('')+'</ul></div></section>'+
  '<section class="ab-cta"><h2>'+L('Өөрөө туршаад үзээрэй','Try it yourself')+'</h2><p>'+L('Жишээ профайлаар зээл аваад, ажилд хүсэлт илгээж, төлөлт хэрхэн орохыг хараарай. Бодит мөнгө ашиглахгүй.','Take a sample loan, apply to a gig and watch the repayment land. No real money is used.')+'</p><button class="btn lg" data-act="demo">'+L('Демог эхлүүлэх','Start the demo')+'</button></section>'+
  '</div>';
}

/* ---------- render ---------- */
function render(){
  const y=window.scrollY;
  let main='';
  if(S.role==='borrower'){
    const V={home:vHome,loan:vLoan,gigs:vGigs,net:vNet,priv:vPriv}[S.tab]||vHome;
    main='<div class="shell"><nav class="nav" aria-label="'+L('Үндсэн цэс','Main')+'">'+NAVS.map(n=>'<button data-act="tab" data-arg="'+n[0]+'"'+(S.tab===n[0]?' aria-current="page"':'')+'>'+svg(n[1])+'<span>'+P2(n[2])+'</span></button>').join('')+'</nav><main class="main">'+V()+footer()+'</main></div>';
  } else main='<div class="shell solo"><main class="main">'+(S.role==='about'?vAbout():S.role==='lender'?vLender():vEmployer())+footer()+'</main></div>';
  $('#app').innerHTML=header()+main;
  document.documentElement.lang=S.lang==='mn'?'mn':'en';
  window.scrollTo(0,window.__top?0:y);window.__top=0;save();
}

/* ---------- actions ---------- */
function disburse(){
  const w=S.wiz,q=quote(w.amt,w.term);
  S.loans.push({id:'L'+(S.loans.length+1),principal:w.amt,term:w.term,total:q.total,start:now(),share:w.share,gig:0,wal:0,status:'active'});
  S.me.wallet+=w.amt;S.wiz=null;S.banner='loan';
  const sh=CONSENT.filter(c=>S.me.consent[c[0]]).map(c=>c[1]);
  if(sh.length) used(sh,['Зээл олгосны дараа ажил тохируулсан','Matched gigs after loan approval']);
  log('loan',['Зээл олгов '+money(w.amt),'Loan disbursed '+money(w.amt)]);
  S.tab='home';
}
function payLoan(l,amt,src){
  const s=lstate(l);amt=Math.min(amt,s.out);if(amt<=0)return 0;
  l[src]+=amt;if(lstate(l).out<1){l.status='closed';log('loan',['Зээл бүрэн хаагдлаа','Loan fully repaid']);toast(L('Зээл бүрэн хаагдлаа','Loan fully repaid'))}
  return amt;
}
const A={
 role(a){S.role=a;window.__top=1},
 goto(a){S.role=a;S.tab='home';window.__top=1},demo(){S.role='borrower';S.tab='loan';window.__top=1},
 scrollto(a){const e=document.getElementById(a);if(e)e.scrollIntoView({behavior:'smooth',block:'start'});return false},lang(a){S.lang=a},
 theme(){const c=document.documentElement.getAttribute('data-theme');const n=c==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem(KEY+'-theme',n)}catch(e){}},
 tab(a){S.tab=a;if(a!=='home')S.banner=null},nettab(a){S.netTab=a},gigtab(a){S.gigTab=a},
 why(a){S.open[a]=!S.open[a]},
 time(){S.offset+=30;toast(L('Огноо 30 хоногоор урагшиллаа','Moved forward 30 days'))},
 reset(){try{localStorage.removeItem(KEY)}catch(e){}const th=S.theme;S=seed();S.role='about';toast(L('Демо шинэчлэгдлээ','Demo reset'))},
 wizstart(){S.wiz={step:0,amt:Math.min(500000,limit()),term:3,share:30}},
 wizcancel(){S.wiz=null},wizback(){S.wiz.step--},wiznext(){S.wiz.step++},wizconfirm(){disburse();toast(L('Зээл олгогдлоо','Loan disbursed'))},
 consent(a){S.me.consent[a]=!S.me.consent[a];if(S.wiz)S.wiz.amt=Math.min(S.wiz.amt,limit());toast(L('Зөвшөөрөл шинэчлэгдлээ','Consent updated'))},
 revoke(){Object.keys(S.me.consent).forEach(k=>S.me.consent[k]=false);toast(L('Бүх хуваалцалт хаагдлаа','All sharing turned off'))},
 payinst(){const l=activeLoan(),s=lstate(l),amt=Math.min(s.nextAmt,S.me.wallet);if(amt<=0)return;S.me.wallet-=payLoan(l,amt,'wal');log('pay',['Хэтэвчээс төлөлт '+money(amt),'Wallet payment '+money(amt)]);toast(L('Төлөлт хийгдлээ','Payment made'))},
 payfull(){const l=activeLoan(),s=lstate(l);if(S.me.wallet<s.out)return;S.me.wallet-=payLoan(l,s.out,'wal');log('pay',['Зээлийг бүтнээр хаалаа','Paid in full'])},
 apply(a){const g=S.gigs.find(x=>x.id===a),c=S.me.consent;S.apps.push({gid:a,st:'applied'});
   const sh=CONSENT.filter(x=>c[x[0]]).map(x=>x[1]);used(sh.length?sh:[['Юу ч хуваалцаагүй','Nothing shared']],['Ажилд хүсэлт илгээв: '+g.t[0],'Applied to: '+g.t[1]]);
   toast(L('Хүсэлт илгээгдлээ. Ажил олгогч зөвхөн зөвшөөрсөн мэдээллийг харна.','Applied. The employer sees only the data you shared.'))},
 submitwork(a){S.apps.find(x=>x.gid===a).st='submitted';toast(L('Ажил хүлээлгэж өглөө','Work submitted'))},
 accept(a){appOf(a).st='accepted';S.gigs.find(g=>g.id===a).taken=true;toast(L('Сонгогдлоо','Accepted'))},
 paygig(a){const ap=appOf(a),g=S.gigs.find(x=>x.id===a);ap.st='paid';g.taken=true;
   const l=activeLoan();let toLoan=0;if(l){const s=lstate(l);toLoan=payLoan(l,Math.min(g.pay*l.share/100,s.out),'gig')}
   S.me.wallet+=g.pay-toLoan;
   log('gig',['Ажил төлөгдөв '+money(g.pay)+(toLoan?' · зээлд '+money(toLoan):''),'Gig paid '+money(g.pay)+(toLoan?' · to loan '+money(toLoan):'')]);
   toast(L('Төлбөр хийгдлээ'+(toLoan?': зээлд '+money(toLoan):''),'Paid'+(toLoan?': '+money(toLoan)+' went to the loan':'')))},
 otw(){S.me.otw=!S.me.otw},
 day(a){const d=S.me.days;S.me.days=d.includes(a)?d.filter(x=>x!==a):[...d,a]},
 lvl(a){const s=S.me.skills.find(x=>x.k===a);s.l=s.l%5+1},
 rmskill(a){S.me.skills=S.me.skills.filter(x=>x.k!==a)},
 addskill(){const k=$('#skillAdd')&&$('#skillAdd').value;if(!k||S.me.skills.some(s=>s.k===k))return;S.me.skills.push({k,l:3});S.form.skillAdd='';toast(L('Ур чадвар нэмэгдлээ','Skill added'))},
 mint(){const F=S.form;if(!F.credTitle.trim()){toast(L('Нэрээ оруулна уу','Enter a title'));return}
   const c={id:'c'+(S.me.creds.length+1)+Date.now(),type:F.credType,title:[F.credTitle.trim(),F.credTitle.trim()],issuer:F.credIssuer,year:new Date(now()).getFullYear()};c.hash=H(c.id+c.type+c.issuer+c.title[0]);
   S.me.creds.push(c);F.credTitle='';log('sbt',['Soulbound баталгаа үүсгэв: '+c.title[0],'Soulbound credential minted: '+c.title[0]]);toast(L('Баталгаа үүслээ','Credential minted'))},
 connect(a){S.me.conns.push(a);toast(L('Холбогдлоо. Тохирлын оноо шинэчлэгдсэн.','Connected. Match scores updated.'))},
 post(){const t=S.form.post.trim();if(!t)return;S.posts.unshift({id:'m'+Date.now(),by:'me',ts:now(),tx:[t,t],tag:null,likes:0});S.form.post='';toast(L('Нийтлэгдлээ','Posted'))},
 like(a){S.liked[a]=!S.liked[a]},
 gskill(a){const s=S.form.gSkills;S.form.gSkills=s.includes(a)?s.filter(x=>x!==a):[...s,a]},
 gday(a){const s=S.form.gDays;S.form.gDays=s.includes(a)?s.filter(x=>x!==a):[...s,a]},
 postgig(){const F=S.form;if(!F.gTitle.trim()||!F.gSkills.length){toast(L('Гарчиг болон ур чадвар сонгоно уу','Add a title and at least one skill'));return}
   S.gigs.unshift({id:'u'+Date.now(),t:[F.gTitle.trim(),F.gTitle.trim()],poster:'p1',employer:L('Миний компани','My company'),skills:[...F.gSkills],req:null,city:F.gCity,hours:Math.max(1,+F.gHours||8),days:[...F.gDays],pay:Math.max(10000,+F.gPay||300000),dur:7,mine:true});
   F.gTitle='';F.gSkills=[];F.gDays=[];toast(L('Ажил нийтлэгдлээ. Зээлдэгчдэд тохирлоор харагдана.','Gig published. Matched borrowers will see it.'))}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el||el.disabled)return;const f=A[el.dataset.act];if(!f)return;if(f(el.dataset.arg)!==false)render()});
document.addEventListener('input',e=>{
  const t=e.target;if(t.dataset.bind){S.form[t.dataset.bind]=t.type==='number'||t.tagName==='SELECT'||t.tagName==='TEXTAREA'||t.type==='text'?t.value:t.value;save();return}
  const k=t.dataset.input;if(!k)return;const v=+t.value;
  if(k==='wamt'||k==='wterm'){const w=S.wiz;if(k==='wamt')w.amt=v;else w.term=v;const q=quote(w.amt,w.term);
    $('#wAmt').textContent=money(w.amt);$('#wTerm').textContent=w.term+L(' сар',' months');$('#qInst').textContent=money(q.inst);$('#qTot').textContent=money(q.total);
    if(S.me.consent.skills)$('#qCov').textContent=Math.min(100,Math.round(potential()/q.total*100))+'%'}
  if(k==='absplit'){AB.share=v;updSplit();return}
  if(k==='wshare'){S.wiz.share=v;$('#wShare').textContent=v+'%'}
  if(k==='loanshare'){activeLoan().share=v;$('#shareVal').textContent=v+'%'}
  if(k==='hours'){S.me.hours=v;$('#hrVal').textContent=v}
  save();
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.change==='city'){S.me.city=t.value;render()}
  if(t.dataset.input==='hours'||t.dataset.input==='wshare'||t.dataset.input==='loanshare')save();
  if(t.dataset.bind&&t.tagName==='SELECT'&&['gCity','credType','credIssuer'].includes(t.dataset.bind)){S.form[t.dataset.bind]=t.value}});
try{const th=localStorage.getItem(KEY+'-theme');if(th)document.documentElement.setAttribute('data-theme',th)}catch(e){}
S.role='about';
render();
