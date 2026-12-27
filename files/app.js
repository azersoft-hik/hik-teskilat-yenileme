"use strict";
const UI_VER=120; /* 120: ARXİVDƏ DÜZƏLİŞ — il arxivinə baxışda «✎ Düzəlişə icazə ver»: ərizə və məktublar, tədbirlər, təlimlər, protokollar, plenumlar, aktlar və müqavilələrdə dəyişiklik həmin ilin arxivinə yazılır (əvvəlcə ehtiyat nüsxə; hər düzəliş «İl arxivi» jurnalında); üzvlər, ilk təşkilatlar, komitələr surət kimi bağlı qalır. Ərizə №-si arxivdəki nömrələri də sayır (arxivdən sonra keçən ilin tarixi ilə yazılan ərizəyə təkrar № verilmir). 119: il arxivi — (1) Hesabatda il bağlananda keçmiş ilin maddi yardım bağlantıları pozulmur (ərizələr geri «Baxılır» olmur, ardıcıllıqdan asılı deyil); (2) «Üzvlük haqqı 2%» bağlanmış illərin rəqəmlərini də göstərir (il siyahısında); (3) «Arxivə köçür»də üzvlər, ilk təşkilatlar və komitələrin həmin günkü surəti arxivə yazılır (DB.arch[il].snap), arxiv baxışında o surət görünür; arxivdə «RB formaları» tabı gizlidir. 118: Üzvlər siyahısında «Yaş üzrə» süzgəci. 117: istehsalat təqvimi — 2027 rəsmi (NK 16.12.2026, № 418); 2028 və sonrakı illər özü qurulur (layihə) + «Rəsmi təsdiqlə». 116: «Ərizə və məktublar»da «+ Fayl əlavə et» (qeydin faylları, jurnalda 📎, Excel-də «Fayllar»). 115: «Xaric olunanlar»da sağ sütun «Xaric tarixi» (təyinat altında kiçik). 114: «Üzvlər → Xaric olunanlar» xaric tarixinə görə (yenilər yuxarıda, tarixsizlər sonda). 111: reyestrlərin yuxarı panelindən təkrar «📎 Fayl əlavə et» düyməsi götürüldü (formadakı «+ Fayl əlavə et» və sürüşdürmə qalır). 110: 110: iki qol birləşdirildi — iş kompüterinin 101–109-u + evin telefon baxış rejimi (VIEW, ?baxis=1) və PT_RED təmizliyi (GitHub 101–102). Telefon: yazma bağlı, formalar/düymələr gizli, RB formaları və Parametrlər tabı yoxdur. 109: üzv xaric əsası «öz ərizəsi» → ƏM 68.2 «a» (RB «İşdən azad» formasında 68.2 a). 108: ekranda rəngli fonlar Maliyyədəki kimi (açıq rejimdə; çap və tünd rejim dəyişmir). 107: «Üzvlük haqqı 2%» ilk açılışda məlumatı olan son ayı göstərir (cari ay boşdursa). 106: alt düymə «Maaş və 2%» → «Üzvlük haqqı 2%». 105: «RK-da qalan» orta faizlərlə — RK-ya ödəyəndən 100%−p40 (60%), birbaşa RB-yə ödəyəndən DB.duesRbPct (standart 50%, səhifədə dəyişir). 104: «Maaş və 2%» — «RK-da qalan» sütunu (RK-ya ödəyən: 100%−p40; birbaşa RB-yə: RB-dən mədaxil ÷ köçürülən, yazılmayıbsa ≈ p60). 103: «Maaş və 2%» — bir məbləğ sütunu (Hara ödənilib və RB-yə çatan götürüldü). 102: «Maaş və 2%»dən maaş fondu sütunu götürüldü. 101: «Maaş və 2%» — üzvlük haqqı Hesabatdan (hm_dues), təşkilatlar üzrə aylıq; maaş fondu hesablanır. ekran hissəsinin versiyası — hər yeniləmədə artırılır */

/* 108: rəngli fonlar — Maliyyədəki kimi (yalnız ekranda, açıq rejimdə) */
try{if(!document.getElementById("colCss")){const st=document.createElement("style");st.id="colCss";st.textContent=`@media screen and (prefers-color-scheme:light){
body{background:#cfe0e4!important}
.card{background:#f6fafb}
table.reg thead th{background:#c6dde2;color:#12464f}
table.reg tbody tr:nth-child(even):not(.sel):not(.ret){background:#eaf3f5}
table.reg tbody tr:hover:not(.sel){background:#dcecef}
.dues-t td{background:#e3eef0}
}`;document.head.appendChild(st)}}catch(e){}
/* ================= MİHİ RK-idarəetmə — Həmkarlar İttifaqı rayon komitəsinin təşkilati işi ================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>{const n=Number(v);return isFinite(n)?n:0};
/* Ümumi siyahıda (ÜMUMİ SİYAHI-PT) qırmızı ilə işarələnmiş — işdən azad olunanlar */
const PT_RED=[]; /* 08.12.2026 (yeniləmə 102): şəxsi məlumatlar koddan çıxarıldı — artıq lazım deyil */
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const todayISO=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const dmy=s=>{if(!s)return"";const m=String(s).match(/^(\d{4})-(\d{2})-(\d{2})/);return m?`${m[3]}.${m[2]}.${m[1]}`:String(s)};
const normName=s=>String(s??"").replace(/\s+/g," ").trim();
const lc=s=>normName(s).toLocaleLowerCase("az");
const nkey=s=>lc(s).replace(/\b(qızı|oğlu)\b/g,"").replace(/[.,]/g," ").split(" ").filter(Boolean).slice(0,3).join(" ");
const normFin=s=>String(s??"").toUpperCase().replace(/[^0-9A-Z]/g,"");
const plural=(n,w)=>`${n} ${w}`;
const MONTHS=["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"];
function xlDate(v){
  if(v==null||v==="")return"";
  if(typeof v==="number"&&window.XLSX){const d=XLSX.SSF.parse_date_code(v);if(d&&d.y)return`${d.y}-${String(d.m).padStart(2,"0")}-${String(d.d).padStart(2,"0")}`;return""}
  if(v instanceof Date&&!isNaN(v))return`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`;
  const s=String(v).trim();let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return`${m[1]}-${m[2].padStart(2,"0")}-${m[3].padStart(2,"0")}`;
  m=s.match(/^(\d{1,2})[.\/\-\s]+(\d{1,2})[.\/\-\s]+0?(\d{4})$/);if(!m)return"";
  let a=+m[1],b=+m[2],d,mo;if(a>12){d=a;mo=b}else if(b>12){mo=a;d=b}else{d=a;mo=b}
  if(mo<1||mo>12||d<1||d>31)return"";return`${m[3]}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`}
const yearsBetween=(a,b)=>{if(!a)return null;const[y1,m1,d1]=a.split("-").map(Number),[y2,m2,d2]=b.split("-").map(Number);return y2-y1-((m2<m1||(m2===m1&&d2<d1))?1:0)};
const ageOf=b=>yearsBetween(b,todayISO());
/* Təqaüd yaşı (65) tamam olanlar qırmızı göstərilir */
const RET_AGE=65,isRet=b=>{const x=ageOf(b);return x!=null&&x>=RET_AGE};
const retName=(n,b)=>isRet(b)?`<span class="retn" title="Təqaüd yaşı (${RET_AGE}) tamam olub — ${ageOf(b)} yaş">${n}</span> <span class="retb">${ageOf(b)} yaş · təqaüd</span>`:n;
try{if(!document.getElementById("retCss")){const st=document.createElement("style");st.id="retCss";st.textContent=".retn{color:#c62828!important;font-weight:700}.retb{display:inline-block;font-size:.72em;font-weight:600;color:#fff;background:#c62828;border-radius:9px;padding:0 7px;line-height:1.6;vertical-align:1px;white-space:nowrap}tr.ret td{background:rgba(198,40,40,.06)}.retd{color:#c62828;font-weight:700}@media print{.retn,.retd{color:#b00000!important}.retb{border:1px solid #b00000;color:#b00000;background:none}}";document.head.appendChild(st)}}catch(e){}
const fmtSize=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";

/* ---------- state ---------- */
const DEF_ORG="Mədəniyyət İşçiləri Həmkarlar İttifaqı Şəmkir Rayon Komitəsi";
/* İlk təşkilatlar: açar sözlər üzv siyahısındakı «Struktur bölmə» ilə tutuşdurulur (birinci uyğun gələn götürülür) */
const ORG_SEED=[
  ["Şəmkir rayon Mədəniyyət Mərkəzi","mədəniyyət mərkəz, mədəniyyət evi, folklor evi, klub"],
  ["Şəmkir rayon Mərkəzləşdirilmiş Kitabxana Sistemi","kitabxana, mks"],
  ["Şəmkir Uşaq Gənclər İdman İdarəsi və Məktəbi (UGİİ + UGİM)","uşaq gənclər idman, ugii, u.g.i.i, ugim, gənclər və idman"],
  ["Şəmkir şəhər Uşaq Musiqi Məktəbi","musiqi"],
  ["Şəmkir rayon Heydər Əliyev Mərkəzi","heydər əliyev"],
  ["Qədim Şəmkir Şəhər Dövlət Tarix-Mədəniyyət Qoruğu","qoruğ"],
  ["Şəmkir rayon Tarix Diyarşünaslıq Muzeyi","diyarşünaslıq muzey"],
  ["Şəmkir rayon Çənlibel Xalq Tətbiqi Sənət Muzeyi","çənlibel"],
  ["MİHİ Şəmkir Rayon Komitəsi","mihi, rayon komitəsi","Rayon komitəsi"]];
/* «Rayon komitəsi» — MİHİ RK aparatı: siyahıda nömrəsiz göstərilir və ilk təşkilatların sayına daxil edilmir */
const ORG_ST=["Fəaliyyətdədir","Qoşulacaq","Rayon komitəsi"];
const isRK=o=>o.state==="Rayon komitəsi";
const orgActive=o=>!isRK(o)&&(o.state||"Fəaliyyətdədir")!=="Qoşulacaq";
const BODY_ORDER=["Rayon komitəsinin üzvləri","Rəyasət Heyəti (İcrayə komitəsi)","Təftiş komissiyası","Maddi yardım üzrə komissiya","Gender bərabərliyi komissiyası","Əməyin mühafizəsi komissiyası","Gənclərlə iş üzrə komissiya","Fərdi əmək mübahisələri üzrə komissiya","Mədəni-kütləvi işlər üzrə komissiya","Hüquq məsələləri üzrə komissiya"];
let DB={v:1,org:DEF_ORG,chair:"",mem:[],bodies:[],orgs:[],events:[],evPlans:[],prots:[],plens:[],acts:[],contracts:[],letters:[]};
const UI={tab:"home",mem:{view:"in",org:"",st:"",g:"",age:"",q:"",sel:null,draft:null},body:{sel:null,person:null},vet:{},
  orgs:{sel:null,q:""},events:{sel:null,q:"",y:""},prots:{sel:null,q:"",y:""},plens:{sel:null,q:"",y:""},acts:{sel:null,q:"",y:""},contracts:{sel:null,q:"",y:""},trainings:{sel:null,q:"",y:""}};
const HAS_API=!!window.api;
/* yeniləmə 101: telefon baxış rejimi — mobil/index.html bu səhifəni «?baxis=1» ilə açır. Yalnız oxumaq; məlumat telefonun brauzerindədir */
const VIEW=!HAS_API&&/[?&]baxis=1\b/.test(location.search);if(VIEW)document.documentElement.classList.add("baxis");
const okYear=v=>!v||(v>="1900-01-01"&&v<="2100-12-31");
function load(){let d=null;try{d=HAS_API?window.api.load():JSON.parse(localStorage.getItem("hik-teskilat")||"null")}catch(e){}
  if(d)DB={...DB,...d};
  if(!DB.orgs.length)DB.orgs=ORG_SEED.map(([name,keys,state])=>({id:newId(),name,keys,state:state||"Fəaliyyətdədir",chair:"",phone:"",founded:"",note:"",files:[]}));
  /* köhnə versiya: MİHİ RK UGİİ ilə birləşdirilmişdisə — ayırmaq */
  const mix=DB.orgs.find(o=>/^MİHİ/.test(o.name)&&/ugii/.test(o.keys||""));
  if(mix){mix.keys="mihi, rayon komitəsi";mix.state="Rayon komitəsi";mix.name="MİHİ Şəmkir Rayon Komitəsi";if(/UGİİ/.test(mix.note||""))mix.note="";
    if(!DB.orgs.some(o=>/ugii/.test(o.keys||""))){const[n,k]=ORG_SEED[2];DB.orgs.splice(DB.orgs.indexOf(mix),0,{id:newId(),name:n,keys:k,state:"Fəaliyyətdədir",chair:"",phone:"",founded:"",note:"",files:[]})}}
  if(!DB.contracts)DB.contracts=[];
  if(!DB.acts)DB.acts=[]; /* yeniləmə 61: Aktlar */
  if(!DB.trainings)DB.trainings=[]; /* yeniləmə 91: Təlimlər (RB «Təlim, kurs, seminar» reyestri) */
  /* Şəmkir RK-nin istəyi ilə bir dəfəlik: Excel vərəqindən gəlmiş köhnə xaric siyahısı silinir (əvvəl ehtiyat nüsxə). Başqa təşkilatlara toxunmur */
  if(!VIEW&&!DB.outCut1&&/şəmkir/.test(lc(DB.org))){const keep=DB.mem.filter(m=>!(m.out&&/^Excel:/.test(m.outNote||"")));
    if(keep.length<DB.mem.length){if(HAS_API)window.api.snapshot("xaric-excel-silinmeden-once");DB.mem=keep}DB.outCut1=1;persist()}
  /* bir dəfəlik: ümumi siyahıda qırmızı olanlar (işdən azad) «xaric olunanlar» siyahısına */
  if(!VIEW&&!DB.ptFired2&&/şəmkir/.test(lc(DB.org))&&DB.mem.length){if(HAS_API)window.api.snapshot("isden-azad-oncesi");const R=applyFired(PT_RED);DB.ptFired2=todayISO();persist();
    setTimeout(()=>toast(`İşdən azad olunanlar qeyd edildi: ${R.add} nəfər əlavə olundu, ${R.upd} nəfər xaric edildi`),1200)}
  DB.mem.forEach(memDerive);
  /* il yazılarkən səhvən yadda qalmış tarixləri təmizləmək (məs. 0002-09-01) */
  for(const b of DB.bodies)if(b.elected&&!okYear(b.elected))b.elected=""}
const PT_NOTE="Ümumi siyahı: işdən azad olunub";
function applyFired(L,onlyAdd){const byFin=new Map(DB.mem.filter(m=>m.fin).map(m=>[normFin(m.fin),m])),byName=new Map(DB.mem.map(m=>[nkey(m.name),m]));let add=0,upd=0,same=0;
  for(const r0 of L){const r={...r0,name:normName(r0.name),fin:normFin(r0.fin)};const ex=(r.fin&&byFin.get(r.fin))||byName.get(nkey(r.name));
    if(ex){if(ex.out||onlyAdd){same++;continue}ex.out=true;ex.outDate=ex.outDate||"";ex.outNote=ex.outNote||PT_NOTE;ex.ptRed=1;for(const k of["fin","birth","gender"])if(!ex[k]&&r[k])ex[k]=r[k];upd++}
    else{const m=memDerive({name:r.name,fin:r.fin,gender:r.gender||"",birth:r.birth||"",hired:r.hired||"",unit:r.unit||"",pos:"",edu:"",status:"",dis:r.dis||"",shehid:r.shehid||"",vet:r.vet||"",war:r.war||"",aid:r.aid||"",pens:r.pens||"",
      out:true,outDate:"",outBasis:"",outNote:PT_NOTE,ptRed:1,id:newId(),no:""});DB.mem.push(m);byName.set(nkey(m.name),m);if(m.fin)byFin.set(m.fin,m);add++}}
  memVer++;return{add,upd,same}}
/* «ÜMUMİ SİYAHI-PT» formatlı Excel: Ad / Soyad / Ata adı ayrı sütunlarda, qırmızı rəngli sətirlər — işdən azad olunanlar */
function parsePT(wb){const out=[];const yn=v=>/^b/i.test(String(v||"").trim())?"Bəli":(String(v||"").trim()?"Xeyr":"");
  for(const sn of wb.SheetNames){const ws=wb.Sheets[sn];if(!ws||!ws["!ref"])continue;const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:"",blankrows:true});
    const hi=rows.findIndex(r=>r&&r.some(c=>lc(c)==="ad")&&r.some(c=>lc(c)==="soyad"));if(hi<0)continue;const H=rows[hi].map(c=>lc(c));const col=re=>H.findIndex(h=>re.test(h));
    const C={ad:H.indexOf("ad"),soy:H.indexOf("soyad"),ata:col(/^ata/),fin:col(/fin/),birth:col(/doğum/),g:col(/cins/),unit:col(/işəgötürənin adı/),hired:col(/müqavilə/),dis:col(/^əlillik/),shehid:col(/şəhid/),vet:col(/veteran/),war:col(/müharibə/),aid:col(/ünvanlı/),pens:col(/pensiya/)};
    const R0=XLSX.utils.decode_range(ws["!ref"]).s.r;
    for(let i=hi+1;i<rows.length;i++){const r=rows[i];if(!r)continue;const g=k=>C[k]>=0?r[C[k]]:"";if(!String(g("soy")).trim()||!String(g("ad")).trim())continue;
      let red=false;for(let c=0;c<4&&!red;c++){const st=(ws[XLSX.utils.encode_cell({r:i+R0,c})]||{}).s;red=!!(st&&st.patternType==="solid"&&st.fgColor&&/^(FF)?FF0000$/i.test(st.fgColor.rgb||""))}
      out.push({red,name:normName(`${g("soy")} ${g("ad")} ${g("ata")}`),fin:normFin(g("fin")),birth:xlDate(g("birth")),gender:lc(g("g")),unit:normName(g("unit")),hired:xlDate(g("hired")),
        dis:yn(g("dis")),shehid:yn(g("shehid")),vet:yn(g("vet")),war:yn(g("war")),aid:yn(g("aid")),pens:yn(g("pens"))})}
    if(out.length)break}
  return out}
function persist(){if(ARCV){if(ARCE&&ARC_ETABS.includes(UI.tab))return arcPersist();toast("Arxivə yalnız baxılır — dəyişiklik yadda saxlanmır");return false}const j=JSON.stringify(DB);if(HAS_API){if(!window.api.save(j)){toast("Yadda saxlanmadı!");return false}}else{try{localStorage.setItem("hik-teskilat",j)}catch(e){}}letBridgeOut();return true}
/* ===== yeniləmə 72: İL ARXİVİ — yeni ildə köhnə illərin BİTMİŞ qeydləri DB.arch[il]-ə köçür (eyni məlumat faylında, silinmir).
   Arxivə gedən: baxılıb qurtarmış ərizələr, icra olunmuş/ləğv edilmiş tədbirlər, protokollar, plenumlar, aktlar, müddəti bitmiş müqavilələr, köhnə plan faylları.
   Həmişə qalan: üzvlər, ilk təşkilatlar, komitələr, ayarlar, «Maaş və 2%», baxılan ərizələr, icra olunmamış tədbirlər, qüvvədə olan müqavilələr.
   Arxivə baxış: DB müvəqqəti surətlə əvəz olunur, persist()/guard() bağlıdır — heç nə yazılmır, fayl silinmir. */
const ARC_KEYS=["letters","events","evPlans","prots","plens","acts","contracts","trainings"];
const ARC_LBL={letters:"ərizə/məktub",events:"tədbir",evPlans:"plan faylı",prots:"protokol",plens:"plenum",acts:"akt",contracts:"müqavilə",trainings:"təlim"};
let ARCV=null,ARC_REAL=null;
/* ===== yeniləmə 120: ARXİVDƏ DÜZƏLİŞ =====
   Arxiv baxışında «✎ Düzəlişə icazə ver» (təsdiq + ehtiyat nüsxə) → ARCE=true: guard() və persist() yalnız ARC_ETABS tablarında açılır;
   persist() baxış surətindəki ARC_KEYS siyahılarını real faylın DB.arch[il]-inə yazır (arcPersist), fərq jurnala (arch[il].edits) düşür.
   Üzvlər, ilk təşkilatlar, komitələr (surət) və digər tablar bağlı qalır; körpülər (letBridgeOut) arxivdən yazılmır. */
let ARCE=false,ARC_BASE=null;const ARC_SNAPPED={};
const ARC_ETABS=["letters","events","trainings","prots","plens","acts","contracts"];
const arcStab=v=>JSON.stringify(v,(k,x)=>x&&typeof x==="object"&&!Array.isArray(x)?Object.keys(x).filter(q=>q[0]!=="_").sort().reduce((o,q)=>{o[q]=x[q];return o},{}):x); /* «_» ilə başlayan sahələr (məs. _bal — ekran üçün hesablanmış qalıq) müqayisəyə girmir */
const arcLists=()=>{const o={};for(const k of ARC_KEYS)o[k]=JSON.parse(JSON.stringify(DB[k]||[]));return o};
const arcYearOf=(k,x)=>String(k==="events"?(x.dateTo||x.date||""):k==="contracts"?(x.dateTo||""):k==="evPlans"?(x.year||""):(x.date||"")).slice(0,4);
const arcStamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return`${todayISO()} ${p(d.getHours())}:${p(d.getMinutes())}`};
function arcDiff(B,N){const P=[],L=[];let n=0,off=0;
  const one=(k,x)=>`${ARC_LBL[k]} ${x.no?"№ "+x.no:String(x.title||x.name||x.subject||x.org||"").slice(0,50)}${x.date?" ("+dmy(x.date)+")":""}`.trim();
  for(const k of ARC_KEYS){const bm=new Map((((B||{})[k])||[]).map(x=>[x.id,x])),nm=new Map((N[k]||[]).map(x=>[x.id,x]));let a=0,c=0,d=0;
    for(const[id,x]of nm){const o=bm.get(id);if(!o){a++;L.push("＋ "+one(k,x))}else if(arcStab(o)!==arcStab(x)){c++;L.push("✎ "+one(k,o))}else continue;const y=arcYearOf(k,x);if(/^\d{4}$/.test(y)&&y!==String(ARCV))off++}
    for(const[id,x]of bm)if(!nm.has(id)){d++;L.push("− "+one(k,x))}
    if(a||c||d){n+=a+c+d;const q=[];if(a)q.push(a+" əlavə");if(c)q.push(c+" düzəliş");if(d)q.push(d+" silindi");P.push(`${ARC_LBL[k]}: ${q.join(", ")}`)}}
  return{n,txt:P.join("; "),off,list:L.slice(0,8),more:Math.max(0,L.length-8)}}
function arcPersist(){const R=ARC_REAL,y=ARCV,T=R&&R.arch&&R.arch[y];if(!T){toast("Arxiv tapılmadı — dəyişiklik yadda saxlanmadı");return false}
  const N=arcLists(),d=arcDiff(ARC_BASE,N);if(!d.n)return true;
  const old={},oE=T.edits,oA=T.editedAt;for(const k of ARC_KEYS)old[k]=T[k];
  for(const k of ARC_KEYS)if(N[k].length||T[k])T[k]=N[k];
  T.editedAt=todayISO();T.edits=[...(T.edits||[]),{at:arcStamp(),txt:d.txt,list:d.list,more:d.more}].slice(-80);
  let ok=true;try{const j=JSON.stringify(R);if(HAS_API)ok=!!window.api.save(j);else localStorage.setItem("hik-teskilat",j)}catch(e){ok=false}
  if(!ok){for(const k of ARC_KEYS){if(old[k]===undefined)delete T[k];else T[k]=old[k]}if(oE===undefined)delete T.edits;else T.edits=oE;if(oA===undefined)delete T.editedAt;else T.editedAt=oA;toast("Yadda saxlanmadı!");return false}
  ARC_BASE=arcLists();
  if(d.off)setTimeout(()=>toast(`Diqqət: ${d.off} qeydin tarixi ${y}-ci ilə aid deyil — o, ${y}-ci ilin arxivində qalır`),3400);
  return true}
function arcEditOn(){if(!ARCV||ARCE||VIEW)return;if(!licOk()){toast(licMsg());return}
  if(!confirm(`${ARCV}-ci ilin arxivində düzəlişə icazə verilsin?\n\n• Ərizə və məktublar, tədbirlər, təlimlər, protokollar, plenumlar, aktlar və müqavilələrdə dəyişiklik BİRBAŞA ${ARCV}-ci ilin arxivinə yazılacaq. Əvvəlcə ehtiyat nüsxə çıxarılır, hər düzəliş «İl arxivi» jurnalında qalır.\n• Üzvlər, ilk təşkilatlar və komitələr burada dəyişdirilmir (onlar surətdir) — onları cari ildə düzəldin.\n• RB-yə artıq göndərilmiş məlumatı dəyişirsinizsə, RB-də də düzəltmək lazımdır.`))return;
  if(HAS_API&&!ARC_SNAPPED[ARCV]){ARC_SNAPPED[ARCV]=1;try{window.api.snapshot("arxiv-"+ARCV+"-duzelisinden-once")}catch(e){}} /* proqramın bir açılışında hər il üçün bir nüsxə */
  ARC_BASE=arcLists();ARCE=true;if(!ARC_ETABS.includes(UI.tab))UI.tab=(DB.letters||[]).length?"letters":"prots";render();toast(`${ARCV}-ci ilin arxivində düzəliş açıqdır`)}
function arcEditOff(){if(!ARCE)return;ARCE=false;ARC_BASE=null;render();toast("Düzəliş bağlandı — arxivə yenə yalnız baxılır")}
const arcCut=()=>`${new Date().getFullYear()}-01-01`;
function arcPick(cut){const out={},put=(d,k,x)=>{const y=String(d).slice(0,4);if(!/^\d{4}$/.test(y))return;const Y=out[y]||(out[y]={});(Y[k]||(Y[k]=[])).push(x)};
  for(const x of DB.letters||[])if(x.date&&x.date<cut&&x.status!=="Baxılır")put(x.date,"letters",x);
  for(const x of DB.events||[]){const e=x.dateTo||x.date;if(!x.ongoing&&e&&e<cut&&(x.status==="İcra olunub"||x.status==="Ləğv edilib"))put(e,"events",x)}
  for(const k of["prots","plens","acts","trainings"])for(const x of DB[k]||[])if(x.date&&x.date<cut)put(x.date,k,x);
  for(const x of DB.contracts||[])if(x.dateTo&&x.dateTo<cut)put(x.dateTo,"contracts",x);
  const goEv=new Set(Object.values(out).flatMap(Y=>(Y.events||[]).map(e=>e.id)));
  for(const p of DB.evPlans||[]){const y=+p.year||0;if(!y||String(y)>=cut.slice(0,4))continue;if((DB.events||[]).some(e=>e.planId===p.id&&!goEv.has(e.id)))continue;put(`${y}-12-31`,"evPlans",p)}
  return out}
const arcCount=Y=>ARC_KEYS.reduce((a,k)=>a+((Y&&Y[k])||[]).length,0);
const arcList=Y=>ARC_KEYS.filter(k=>Y&&(Y[k]||[]).length).map(k=>`${Y[k].length} ${ARC_LBL[k]}`).join(", ");
/* 119: «Arxivə köçür» basılan günün üzvlər, ilk təşkilatlar və komitələr siyahısının surəti keçən ilin arxivinə yazılır (bir dəfə; sonrakı köçürmələr onu dəyişmir).
   «Geri qaytar» surəti DB.arcKeep-də saxlayır, yenidən köçürəndə həmin surət qayıdır. Baxışda (arcOpen) cari siyahıların yerinə bu surət göstərilir. */
const ARC_SNAP=["mem","orgs","bodies"];
const arcPrevY=()=>String(new Date().getFullYear()-1);
function arcSnapPut(A){const y=arcPrevY(),T=A[y];if(!T||T.snap)return;const K=(DB.arcKeep||{})[y];
  if(K){T.snap=K;delete DB.arcKeep[y];if(!Object.keys(DB.arcKeep).length)delete DB.arcKeep;return}
  const S={at:todayISO()};for(const k of ARC_SNAP)S[k]=JSON.parse(JSON.stringify(DB[k]||[]));T.snap=S}
const arcSnapOf=y=>{const R=ARC_REAL||DB;return((R.arch||{})[y]||{}).snap||null};
function arcRun(){if(ARCV||!guard())return;const P=arcPick(arcCut()),ys=Object.keys(P).sort();if(!ys.length){toast("Arxivə köçürüləsi bitmiş köhnə qeyd yoxdur");return}
  if(HAS_API)try{window.api.snapshot("il-arxivinden-once")}catch(e){}
  const A=DB.arch||(DB.arch={});let n=0;
  for(const y of ys){const T=A[y]||(A[y]={});for(const k of ARC_KEYS){const L=P[y][k]||[];if(!L.length)continue;const ids=new Set(L.map(x=>x.id));T[k]=[...(T[k]||[]),...L];DB[k]=(DB[k]||[]).filter(x=>!ids.has(x.id));n+=L.length}T.at=todayISO()}
  arcSnapPut(A);
  for(const k of["events","prots","plens","acts","contracts"])if(UI[k]){UI[k].sel=null;UI[k].y=""}LS.edit=null;
  DB.arcSnooze="";commit(`${n} qeyd arxivə köçürüldü (${ys.join(", ")}). Baxmaq: Parametrlər → İl arxivi`)}
function arcUndo(y){if(ARCV||!guard())return;const T=(DB.arch||{})[y];if(!T)return;
  if(!confirm(`${y}-ci ilin arxivi (${arcList(T)}) yenidən cari siyahılara qaytarılsın?`))return;
  if(HAS_API)try{window.api.snapshot("arxiv-qaytarmadan-once")}catch(e){}
  for(const k of ARC_KEYS){const L=T[k]||[];if(!L.length)continue;const have=new Set((DB[k]||[]).map(x=>x.id));DB[k]=[...(DB[k]||[]),...L.filter(x=>!have.has(x.id))]}
  if(T.snap)(DB.arcKeep=DB.arcKeep||{})[y]=T.snap; /* 119: surət itmir — yenidən köçürəndə qayıdır */
  delete DB.arch[y];DB.arcSnooze=todayISO();commit(`${y}-ci ilin qeydləri cari siyahılara qaytarıldı`)}
function arcOpen(y){const T=(DB.arch||{})[y];if(!T||ARCV)return;ARC_REAL=DB;const V=JSON.parse(JSON.stringify(DB));delete V.arch;delete V.arcKeep;
  for(const k of ARC_KEYS)V[k]=JSON.parse(JSON.stringify(T[k]||[]));
  if(T.snap)for(const k of ARC_SNAP)if(Array.isArray(T.snap[k]))V[k]=JSON.parse(JSON.stringify(T.snap[k])); /* 119: üzvlər, ilk təşkilatlar, komitələr — arxivə köçürülən günün surəti */
  DB=V;ARCV=y;ARCE=false;ARC_BASE=null;memVer++;
  for(const k of["events","prots","plens","acts","contracts"])if(UI[k]){UI[k].sel=null;UI[k].draft=null;UI[k].y=""}LS.edit=null;LS.draft=null;
  UI.tab=(T.letters||[]).length?"letters":"prots";render();window.scrollTo(0,0)}
function arcClose(){if(!ARCV)return;DB=ARC_REAL;ARC_REAL=null;ARCV=null;ARCE=false;ARC_BASE=null;memVer++;
  for(const k of["events","prots","plens","acts","contracts"])if(UI[k]){UI[k].sel=null;UI[k].draft=null;UI[k].y=""}LS.edit=null;LS.draft=null;UI.tab="settings";render()}
function arcBarHTML(){if(ARCV){const snapTxt=(s=>s?`Üzvlər, ilk təşkilatlar və komitələr — <b>${esc(dmy(s.at))}</b> vəziyyəti.`:"Üzvlər, ilk təşkilatlar və komitələr — bu günkü vəziyyət (bu arxivdə onların surəti yoxdur).")(arcSnapOf(ARCV));
    if(ARCE)return`<div class="notice" style="background:#fdecea;border:2px solid #c0392b;margin-bottom:12px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><b style="font-size:1.05em">✎ ARXİV: ${esc(ARCV)}-ci il — DÜZƏLİŞ AÇIQDIR</b><span>Ərizə və məktublar, tədbirlər, təlimlər və sənədlərdə dəyişiklik birbaşa ${esc(ARCV)}-ci ilin arxivinə yazılır və jurnalda qeyd olunur.<br>${snapTxt} Onlar burada dəyişdirilmir.</span><span style="flex:1"></span><button class="btn" type="button" id="arcLock">🔒 Düzəlişi bağla</button><button class="btn primary" type="button" id="arcExit">← Cari ilə qayıt</button></div>`;
    return`<div class="notice" style="background:#fff4d6;border:2px solid #d99a00;margin-bottom:12px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><b style="font-size:1.05em">📁 ARXİV: ${esc(ARCV)}-ci il</b><span>Yalnız baxış — burada dəyişiklik yadda saxlanmır. Çap və Excel-ə çıxarmaq olar.<br>${snapTxt}</span><span style="flex:1"></span>${VIEW?"":`<button class="btn" type="button" id="arcEdit" title="Arxivdəki qeyddə lazım olan dəyişikliyi etmək üçün">✎ Düzəlişə icazə ver</button>`}<button class="btn primary" type="button" id="arcExit">← Cari ilə qayıt</button></div>`}
  if(UI.tab!=="home"||!licOk())return"";const now=todayISO();if(DB.arcSnooze&&DB.arcSnooze>now)return"";
  const P=arcPick(arcCut()),ys=Object.keys(P).sort();if(!ys.length)return"";
  return`<section class="card" style="border:2px solid #d99a00;background:#fffaf0"><h2>📁 Yeni il: ${new Date().getFullYear()}</h2>
    <p>Köhnə ilin (${ys.join(", ")}) bitmiş qeydlərini arxivə köçürək ki, cari siyahılar təzə başlasın: <b>${ys.map(y=>arcList(P[y])).join("; ")}</b>.</p>
    <p class="hint">Heç nə silinmir: arxivə istənilən vaxt <b>Parametrlər → İl arxivi</b>ndən baxmaq, lazım olsa geri qaytarmaq olar. Üzvlər, ilk təşkilatlar, komitələr, baxılan ərizələr, icra olunmamış tədbirlər və qüvvədə olan müqavilələr yerində qalır.</p>
    ${ys.includes(arcPrevY())&&!arcSnapOf(arcPrevY())?`<p class="hint">Üzvlər, ilk təşkilatlar və komitələrin <b>bu günkü</b> siyahısının surəti də ${arcPrevY()}-ci ilin arxivinə yazılır (arxivə baxanda o görünəcək) — yeni ilə aid üzv dəyişikliklərini yazmazdan əvvəl köçürün.</p>`:""}
    <div class="form-actions"><button class="btn primary" type="button" id="arcDo">Arxivə köçür</button><button class="btn" type="button" id="arcLater">Sonra (7 gün)</button></div></section>`}
function arcSetHTML(){const A=(ARC_REAL||DB).arch||{},ys=Object.keys(A).sort().reverse(),P=ARCV?{}:arcPick(arcCut()),n=Object.values(P).reduce((a,Y)=>a+arcCount(Y),0);
  const J=ys.flatMap(y=>(A[y].edits||[]).map(e=>({y,...e}))).sort((a,b)=>String(b.at).localeCompare(String(a.at))).slice(0,40);
  return`<section class="card"><h2>📁 İl arxivi</h2><p class="hint">Yeni ildə köhnə illərin bitmiş qeydləri (ərizələr, tədbirlər, protokollar, plenumlar, aktlar, müddəti bitmiş müqavilələr) arxivə köçür və cari siyahılara qarışmır. Arxiv eyni məlumat faylında və ehtiyat nüsxələrdə saxlanır, fayllar yerində qalır. Arxivdəki qeyddə dəyişiklik lazım olsa: «Bax» → yuxarıda «✎ Düzəlişə icazə ver».</p>
    ${ys.length?`<table class="reg"><tbody>${ys.map(y=>`<tr><td><b>${esc(y)}</b></td><td>${esc(arcList(A[y]))}${A[y].snap?` · üzvlər, təşkilatlar, komitələr: ${esc(dmy(A[y].snap.at))} surəti`:""}${A[y].editedAt?` · <b style="color:#c0392b">düzəliş edilib ${esc(dmy(A[y].editedAt))}</b>`:""}</td><td class="nowrap">${ARCV?(String(y)===String(ARCV)?'<span class="mut">açıqdır</span>':""):`<button class="btn" type="button" data-arcv="${esc(y)}">Bax</button> <button class="btn ghost" type="button" data-arcu="${esc(y)}">Geri qaytar</button>`}</td></tr>`).join("")}</tbody></table>${J.length?`<details style="margin-top:8px"><summary style="cursor:pointer">Arxivdə düzəlişlər jurnalı (${J.length})</summary><table class="reg" style="margin-top:6px"><tbody>${J.map(e=>`<tr><td class="nowrap">${esc(e.y)} · ${esc(dmy(String(e.at).slice(0,10)))} ${esc(String(e.at).slice(11))}</td><td>${esc(e.txt||"")}${(e.list||[]).length?`<div class="mut" style="font-size:.9em">${e.list.map(esc).join("<br>")}${e.more?`<br>… və daha ${e.more}`:""}</div>`:""}</td></tr>`).join("")}</tbody></table></details>`:""}`:'<p class="mut">Arxiv hələ boşdur.</p>'}
    ${ARCV?"":`<div class="form-actions" style="margin-top:10px"><button class="btn${n?" primary":""}" type="button" id="arcDo2"${n?"":" disabled"}>${n?`Köhnə illərin bitmiş qeydlərini arxivə köçür (${n})`:"Arxivə köçürüləsi köhnə qeyd yoxdur"}</button></div>`}</section>`}
function bindArc(){$("#arcExit")?.addEventListener("click",arcClose);$("#arcEdit")?.addEventListener("click",arcEditOn);$("#arcLock")?.addEventListener("click",arcEditOff);$("#arcDo")?.addEventListener("click",arcRun);$("#arcDo2")?.addEventListener("click",arcRun);
  $("#arcLater")?.addEventListener("click",()=>{if(!guard())return;const d=new Date();d.setDate(d.getDate()+7);DB.arcSnooze=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;commit("7 gündən sonra yenə xatırladılacaq")});
  $$("[data-arcv]").forEach(b=>b.onclick=()=>arcOpen(b.dataset.arcv));$$("[data-arcu]").forEach(b=>b.onclick=()=>arcUndo(b.dataset.arcu))}
/* Hesabata: maddi yardımla bağlı ərizələrin RB statusu («göndərildi» orada özü işarələnir) */
function letBridgeOut(){try{localStorage.setItem("ht_gf",JSON.stringify(gfCfg()))}catch(e){}try{localStorage.setItem("ht_orgs",JSON.stringify({t:Date.now(),list:(DB.orgs||[]).filter(o=>o&&o.name&&(o.state||"Fəaliyyətdədir")!=="Qoşulacaq").map(o=>({name:o.name,rk:isRK(o)?1:0}))}))}catch(e){} /* yeniləmə 99: Hesabatın «RB-yə ayırmalar» 100% cədvəli üçün ilk təşkilatlar */try{const F=DB.gfForms||{},o={};for(const k of["aid","sd"])if(F[k]&&F[k].id)o[k]={id:F[k].id,map:F[k].map};localStorage.setItem("ht_gfforms",JSON.stringify(o))}catch(e){}try{localStorage.setItem("ht_letrb",JSON.stringify((DB.letters||[]).filter(x=>x.aidKey).map(x=>({aidKey:x.aidKey,gfSent:x.gfSent||""}))))}catch(e){}try{localStorage.setItem("ht_mem",JSON.stringify({t:Date.now(),list:(DB.mem||[]).filter(m=>m&&m.name).map(m=>({id:m.id||("n:"+m.name),name:m.name||"",unit:m.unit||"",pos:m.pos||"",fin:m.fin||"",birth:m.birth||"",hired:m.hired||"",edu:m.edu||"",st:m.status||"",out:!!m.out,od:m.outDate||"",org:(()=>{try{const o=memOrg(m);return o?o.name:""}catch(e){return""}})()}))}))}catch(e){} /* yeniləmə 112: üzvün ilk təşkilatı Hesabata (maddi yardım süzgəci) */ /* yeniləmə 78: Hesabat üzvləri buradan götürür */try{localStorage.setItem("ht_prots",JSON.stringify((DB.prots||[]).filter(p=>p&&p.date).map(p=>({d:p.date,b:p.body||""}))))}catch(e){} /* yeniləmə 88: maddi yardımın qərar tarixi üçün (Hesabat) */try{localStorage.setItem("ht_letn",JSON.stringify({let:(DB.letters||[]).filter(x=>!letRbOk(x)).length,rb:(DB.bodies||[]).filter(rbInForm).reduce((a,b)=>a+(b.people||[]).filter(p=>rbNeed(b,p)).length,0)}))}catch(e){}}

/* ---------- lisenziya ---------- */
/* Telefon / brauzer versiyası (WEB): lisenziya açarı brauzerdə yoxlanılır, cihaz kodu brauzerdə saxlanılır */
const WEB=!HAS_API;if(WEB)document.documentElement.classList.add("web");
const LIC_PUB_RAW="+b7VMkUF8iAXePA9g8IRQFHFEVpOyhmMoxsh4ModHQA=";
const lsGetK=k=>{try{return localStorage.getItem(k)||""}catch(e){return""}},lsSetK=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function webMid(){let v=lsGetK("ht_mid");if(!/^[0-9A-F]{4}(-[0-9A-F]{4}){3}$/.test(v)){v=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,"0")).join("").toUpperCase().match(/.{4}/g).join("-");lsSetK("ht_mid",v)}return v}
function webLic(key){const mid=webMid();let today=todayISO();const seen=lsGetK("ht_seen");if(seen>today)today=seen;else lsSetK("ht_seen",today);
  key=String(key||"").replace(/\s+/g,"");if(!key)return{status:"none",today,mid};
  const m=key.match(/^HTS1\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/);if(!m)return{status:"invalid",reason:/^HIK1\./.test(key)?"hik":"format",today,mid};
  const ub=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((s.length+3)%4)),c=>c.charCodeAt(0));
  let p;try{const data=ub(m[1]);if(!window.nacl||!nacl.sign.detached.verify(data,ub(m[2]),Uint8Array.from(atob(LIC_PUB_RAW),c=>c.charCodeAt(0))))return{status:"invalid",reason:"sign",today,mid};
    p=JSON.parse(new TextDecoder().decode(data))}catch(e){return{status:"invalid",reason:"format",today,mid}}
  if(p.p!=="HIK-teskilat"||!p.until)return{status:"invalid",reason:"format",today,mid};if(!p.mid)return{status:"invalid",reason:"nomid",today,mid};
  if(p.mid!==mid)return{status:"invalid",reason:"othermachine",today,mid};
  return{status:today>p.until?"expired":(p.from&&today<p.from?"notyet":"ok"),org:p.org||"",from:p.from||"",until:p.until,id:p.id||"",demo:!!p.demo,today,mid}}
let LIC=HAS_API?window.api.licGet():webLic(lsGetK("ht_lic"));
/* telefonda confirm() pəncərəsi işləməyə bilər: eyni düyməni ikinci dəfə basmaq təsdiq sayılır */
if(WEB){let pend=null,pt=0;window.confirm=msg=>{const now=Date.now();if(pend===msg&&now-pt<8000){pend=null;return true}pend=msg;pt=now;toast(String(msg).split("\n")[0]+" — təsdiq üçün düyməni yenidən basın");return false}}
/* mətn soruşmaq üçün səhifədaxili pəncərə (prompt() əvəzinə) */
function askText(title,def,cb){const md=document.createElement("div");md.className="lic-modal";
  md.innerHTML=`<div class="lic-box" role="dialog" aria-modal="true"><h2>${esc(title)}</h2><input id="askIn" class="ask-in" value="${esc(def||"")}"><div class="form-actions"><button class="btn primary" type="button" id="askOk">Yadda saxla</button><button class="btn" type="button" id="askNo">Ləğv et</button></div></div>`;
  document.body.append(md);const i=md.querySelector("#askIn");i.focus();i.select();const done=v=>{md.remove();if(v!=null&&v.trim())cb(v)};
  md.querySelector("#askOk").onclick=()=>done(i.value);md.querySelector("#askNo").onclick=()=>done(null);i.onkeydown=e=>{if(e.key==="Enter")done(i.value);if(e.key==="Escape")done(null)}}
const licOk=()=>LIC.status==="ok";
const licMsg=()=>LIC.status==="notyet"?`Lisenziya hələ qüvvəyə minməyib — ${dmy(LIC.from)}-dən başlayır.`:LIC.status==="expired"&&LIC.demo?"Demo müddəti bitib — dəyişiklik etmək bağlıdır. Tam lisenziya üçün AzerSoft LLC ilə əlaqə saxlayın.":LIC.status==="expired"?"Lisenziyanın müddəti bitib — dəyişiklik etmək bağlıdır.":"Proqram lisenziyasızdır — dəyişiklik etmək bağlıdır. «Parametrlər» bölməsində açarı daxil edin.";
function guard(){if(VIEW){toast("Telefon versiyası — yalnız baxış");return false}if(ARCV){if(!ARCE){toast("Arxivdə dəyişiklik üçün yuxarıdakı «✎ Düzəlişə icazə ver» düyməsini basın");return false}
  if(!ARC_ETABS.includes(UI.tab)){toast("Arxivdə yalnız ərizə və məktublar, tədbirlər, təlimlər və sənədlər düzəldilir — üzvlər, ilk təşkilatlar və komitələr surətdir");return false}}
  if(licOk())return true;toast(licMsg());return false}
function commit(msg){if(!guard())return false;const ok=persist();if(ok&&msg)toast(msg);render();return ok}

/* ---------- toast ---------- */
let tT;function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>el.classList.remove("on"),3200)}

/* ---------- üzvlər: köməkçi ---------- */
const memKey=m=>normFin(m.fin)+"|"+nkey(m.name);
const active=()=>DB.mem.filter(m=>!m.out);
let _mIdx=null,_mIdxVer=-1,memVer=0;
function memByKey(name){if(_mIdxVer!==memVer){_mIdx=new Map();for(const m of DB.mem){const k=nkey(m.name);if(!_mIdx.has(k)||(_mIdx.get(k).out&&!m.out))_mIdx.set(k,m)}_mIdxVer=memVer}return _mIdx.get(nkey(name))||null}
/* Adın yazılışı bir az fərqlidirsə (Mehtiyev / Mehdiyev, Fərzail / Fərzayıl): ad eyni, soyad və ata adında cəmi 1–2 hərf fərq */
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
let _fz=new Map(),_fzv=-1;
function memMatch(name,fin){const exact=memByKey(name);if(exact)return{m:exact,fuzzy:false};
  if(fin){const f=normFin(fin);const byFin=DB.mem.find(m=>m.fin===f);if(byFin)return{m:byFin,fuzzy:true}}
  if(_fzv!==memVer){_fz=new Map();_fzv=memVer}const k=nkey(name);if(_fz.has(k))return _fz.get(k);
  const[s0,...rest]=k.split(" ");let res=null;
  if(s0&&rest.length){const c=DB.mem.filter(m=>{const mk=nkey(m.name),[,...mr]=mk.split(" ");return mr[0]===rest[0]&&lev(mk,k)<=2});
    const act=c.filter(m=>!m.out);const one=act.length===1?act[0]:c.length===1?c[0]:null;if(one)res={m:one,fuzzy:true}}
  _fz.set(k,res);return res}
function orgOf(text){const t=lc(text);if(!t)return null;const head=lc(String(text).split(/[,\n]/)[0]);
  for(const pass of[head,t])for(const o of DB.orgs){const ks=String(o.keys||"").split(",").map(k=>lc(k)).filter(Boolean);if(ks.some(k=>pass.includes(k)))return o}
  return null}
/* Üzvə ilk təşkilat əl ilə (və ya təşkilatın öz Excel-i ilə) təyin olunubsa, o əsas götürülür; yoxsa struktur bölməyə görə */
const memOrg=m=>(m.orgId&&DB.orgs.find(o=>o.id===m.orgId))||orgOf(m.unit);
const orgName=m=>{const o=memOrg(m);return o?o.name:"Digər"};
function eduLevel(e){const t=lc(e);if(!t)return"Qeyd olunmayıb";if(/^ali|^magistr|^bakalavr/.test(t))return"Ali";if(/orta ixtisas|kollec|texnikum|tibb məktəbi|musiqi məktəbi|pedaqoji məktəb/.test(t))return"Orta ixtisas";
  if(/peşə/.test(t))return"Peşə";
  /* səviyyə yazılmayıb, ali məktəbin adı yazılıb («Naxçıvan Dövlət Universiteti») */
  if(!/natamam/.test(t)&&/universitet|institut|akademiya|konservatoriya/.test(t))return"Ali";if(/ümumi|orta|natamam/.test(t))return"Ümumi orta";return"Digər"}
const EXIT_BASIS=[
  "Əmək Məcəlləsi, maddə 68.2, «a» bəndi — işçinin təşəbbüsü ilə (öz ərizəsi)",
  "Əmək Məcəlləsi, maddə 70 — işəgötürənin təşəbbüsü ilə",
  "Əmək Məcəlləsi, maddə 70, «a» bəndi — müəssisənin ləğvi",
  "Əmək Məcəlləsi, maddə 70, «b» bəndi — işçilərin sayının və ya ştatın ixtisarı",
  "Əmək Məcəlləsi, maddə 70, «c» bəndi — peşə hazırlığının vəzifəyə uyğun olmaması",
  "Əmək Məcəlləsi, maddə 70, «ç» bəndi — əmək vəzifələrinin yerinə yetirilməməsi / kobud pozulması",
  "Əmək Məcəlləsi, maddə 73 — əmək müqaviləsinin müddətinin bitməsi",
  "Əmək Məcəlləsi, maddə 74 — tərəflərin iradəsindən asılı olmayan hallar",
  "Həmkarlar ittifaqı üzvlüyündən öz ərizəsi ilə çıxma",
  "Pensiyaya çıxma",
  "Vəfat"];
/* 109: öz ərizəsi ilə çıxma — RB formasındakı kimi ƏM 68.2 «a» (əvvəl «maddə 69» yazılırdı; köhnə qeydlər memDerive-də çevrilir) */
const EXIT_OLD69="Əmək Məcəlləsi, maddə 69 — işçinin təşəbbüsü ilə (öz ərizəsi)";
const STATUSES=["Veteran","Qazi","Şəhid ailəsi","Əlil","Müharibə iştirakçısı","Çoxuşaqlı ana"];
/* «Statusu» xanasında bir neçə status ola bilər: «Qazi, ilk HİT Sədri» */
const stLow=s=>String(s||"").trim().toLocaleLowerCase("az");
const statusParts=st=>{const seen=new Set();return String(st||"").split(/[,;\/]+/).map(x=>x.trim()).filter(Boolean).map(p=>STATUSES.find(s=>stLow(s)===stLow(p))||p).filter(p=>{const k=stLow(p);if(seen.has(k))return false;seen.add(k);return true})};
/* ilk təşkilatın sədri: kartda əl ilə yazılıbsa o, yoxdursa üzvlərdən «ilk HİT Sədri» statusu olanlar */
const isChairSt=p=>/h[iı]t\s*sədr/.test(stLow(p));
const isOrgChair=m=>statusParts(m.status).some(isChairSt);
const orgChair=o=>o.chair||active().filter(m=>isOrgChair(m)&&memOrg(m)?.id===o.id).map(m=>m.name).join(", ");
const statusOthers=(st,cur)=>statusParts(st).filter(p=>stLow(p)!==stLow(cur));
function bodiesOf(m){const k=nkey(m.name),r=[];for(const b of DB.bodies)for(const p of b.people)if(nkey(p.name)===k)r.push({b,p});return r}
/* Təhsil qısa: «Ali», «Orta ixtisas», «Ümumi təhsil», «Kollec», «İlk peşə» … (mətnin vergülə qədər hissəsi) */
function eduShort(e){const t=normName(String(e||"").split(/[,;(]/)[0]);if(!t)return"";const l=lc(t);
  if(/^ali\b/.test(l))return"Ali";if(/^natamam ali/.test(l))return"Natamam ali";if(/^orta ixtisas/.test(l))return"Orta ixtisas";if(/^ilk peşə|^peşə/.test(l))return"İlk peşə";
  if(/^ümumi|^tam orta|^orta təhsil|^orta$/.test(l))return"Ümumi təhsil";if(/^qeyri-ali/.test(l))return"Qeyri-ali";if(/magistr/.test(l))return"Ali (magistr)";if(/bakalavr/.test(l))return"Ali (bakalavr)";
  /* səviyyə yazılmayıb, müəssisənin adı yazılıb: növünə görə */
  const all=lc(e);if(/peşə/.test(all))return"İlk peşə";if(/universitet|institut|akademiya|konservatoriya|incəsənət/.test(all))return"Ali";if(/kollec/.test(all))return"Kollec";if(/texnikum|tibb məktəbi|musiqi məktəbi|pedaqoji məktəb/.test(all))return"Orta ixtisas";
  return t.length>24?t.slice(0,22)+"…":t[0].toLocaleUpperCase("az")+t.slice(1)}
/* Orqanda vəzifəyə görə sıra: Sədr, Sədr müavini, Katib, sonra üzvlər (öz ardıcıllığı ilə) */
const roleRank=r=>{const l=lc(r);return/^sədr$/.test(l)?0:/^sədr(in)? müavin/.test(l)?1:/^katib/.test(l)?2:3};
const sortPeople=L=>L.map((p,i)=>[p,i]).sort((a,b)=>roleRank(a[0].role)-roleRank(b[0].role)||a[1]-b[1]).map(x=>x[0]);
/* Komissiya üzvlərinin boş xanalarını «Üzvlər» siyahısından doldurmaq */
function fillFromMembers(bodies){let n=0,p=0;for(const b of bodies)for(const x of b.people){const mm=memMatch(x.name,x.fin),m=mm&&mm.m;if(!m)continue;let ch=false;
    const set=(k,v)=>{if(!String(x[k]||"").trim()&&v){x[k]=v;n++;ch=true}};
    set("fin",m.fin);set("birth",m.birth);set("work",orgName(m)!=="Digər"?orgName(m):normName(String(m.unit||"").split(/[,\n]/)[0]));set("pos",m.pos);set("edu",eduShort(m.edu));set("phone",m.phone);if(ch)p++}
  return{n,p}}
const personView=p=>{const mm=memMatch(p.name,p.fin),m=mm&&mm.m;return{m,fuzzy:!!(mm&&mm.fuzzy),fin:p.fin||(m&&m.fin)||"",birth:p.birth||(m&&m.birth)||"",edu:p.edu||(m&&eduLevel(m.edu)!=="Qeyd olunmayıb"?m.edu:"")||"",
  work:p.work||(m&&m.unit)||"",pos:p.pos||(m&&m.pos)||""}};

/* ================= Excel idxal ================= */
function readWb(file){return file.arrayBuffer().then(b=>XLSX.read(b,{type:"array",cellDates:false}))}
/* Reyestr forması üçün əlavə sütunlar. Xanadakı cavab «Bəli»/«Xeyr» kimi oxunur; tanınmayan və boş xana boş qalır */
const MEM_YN=[["dis","Əlillik"],["war","Müharibə əlilliyi"],["shehid","Şəhid ailəsi"],["vet","Veteran"],["poor","Aztəminatlı ailə"],["aid","Ünvanlı sosial yardım"],["pens","Yaşa görə pensiya"]];
/* «Statusu» sütunundan reyestr xanaları: Şəhid ailəsi, Veteran (Qazi, müharibə iştirakçısı daxil), Əlil. Ayrıca yazılmış cavab dəyişdirilmir */
const MEM_ST=[["shehid",/şəhid/],["vet",/veteran|qazi|müharibə iştirak/],["war",/müharibə əlil/],["dis",/əlil/]];
/* yeniləmə 113: «Yaşa görə pensiya» təvəllüddən özü dolur — 65 yaş (RET_AGE) tamamdırsa «Bəli», deyilsə «Xeyr»; 65-dən kiçik əlil/müharibə əlilində boş (əlilliyə görə pensiya ola bilər — əl ilə).
   Xaric olunanda yaş xaric tarixinə görə. Avtomatik dəyər m.pensAuto=1 ilə işarələnir və yaş dəyişdikcə yenilənir; əl ilə seçilmiş (və ya Excel-dən gələn) dəyərə toxunulmur */
function pensAutoVal(m){if(!m||!m.birth)return"";const ref=m.out&&m.outDate?m.outDate:todayISO();const a=yearsBetween(m.birth,ref);if(a==null||isNaN(a))return"";
  if(a>=RET_AGE)return"Bəli";if(m.dis==="Bəli"||m.war==="Bəli")return"";return"Xeyr"}
function memDerive(m){if(m.outBasis===EXIT_OLD69)m.outBasis=EXIT_BASIS[0];const s=lc(m.status);for(const[k,re]of MEM_ST)if(!m[k])m[k]=re.test(s)?"Bəli":"Xeyr";
  if(!m.pens||m.pensAuto){const v=pensAutoVal(m);if(v){m.pens=v;m.pensAuto=1}else if(m.pensAuto){m.pens="";delete m.pensAuto}}return m}
const ynVal=v=>{const s=lc(v).replace(/[.!]+$/,"");if(/^(bəli|beli|hə|he|var|yes|\+|1)$/.test(s))return"Bəli";if(/^(xeyr|xeir|yox|no|-|–|—|0)$/.test(s))return"Xeyr";return""};
function parseMembers(wb){const out=[];
  for(const sn of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:true,defval:""});
    const hi=rows.findIndex(r=>r&&r.some(c=>/soyad/i.test(String(c)))&&r.some(c=>/^\s*f[iİı]n\s*$/i.test(String(c))));if(hi<0)continue;
    const H=rows[hi].map(c=>lc(c));const col=re=>H.findIndex(h=>re.test(h));
    const C={no:col(/^№|^n[oº]/),unit:col(/struktur|bölmə|iş yeri/),pos:col(/vəzifə/),name:col(/soyad/),g:col(/cins/),fin:col(/^f[iı]n/),birth:col(/təvəllüd|doğum/),edu:col(/təhsil/),hired:col(/təyinat|işə qəbul/),st:H.findIndex(h=>/status/.test(h)&&!/üzvlük|əlil|şəhid|veteran/.test(h)),
      war:col(/müharibə.*əlil/),dis:H.findIndex(h=>/əlil/.test(h)&&!/müharibə/.test(h)),shehid:col(/şəhid/),vet:col(/veteran/),poor:col(/aztəminat/),aid:col(/ünvanlı|sosial yardım/),pens:col(/pensiya|müavinət/),phone:col(/telefon|əlaqə/),el:H.findIndex(isElHead),term:col(/seçil\S*\s*müddət|müddət/),rvN:col(/neçə dəfə/),rvY:col(/seçildiyi il|seçilmə illəri/),rvB:col(/iş əsas/)}; /* 91: Rəhbər Vəzifələr Reyestri sütunları */
    out.rbCols=[...new Set([...(out.rbCols||[]),...MEM_YN.filter(([k])=>C[k]>=0).map(x=>x[1]),...(C.phone>=0?["Telefon"]:[]),...(C.el>=0?["Seçilmə tarixi"]:[]),...(C.term>=0?["Seçilmə müddəti"]:[]),...(C.rvN>=0?["Neçə dəfə seçilib"]:[]),...(C.rvY>=0?["Seçildiyi illər"]:[]),...(C.rvB>=0?["İş əsası"]:[])])];
    /* Xaric olunanlar vərəqi yüklənmir: siyahı yeni yüklənən gündən başlayır, xaric yalnız proqramda qeyd olunur */
    if(/ləğv|xaric|çıx/i.test(sn)){out.rbSkip=[...(out.rbSkip||[]),sn];continue}
    const isOut=false;
    for(const r of rows.slice(hi+1)){const g=k=>C[k]>=0?r[C[k]]:"";const name=normName(g("name"));if(!name||/soyad/i.test(name))continue;
      const gen=lc(g("g"));
      /* yalnız doldurulmuş xanalar: boş xana əl ilə yazılmış məlumatı silmir */
      const extra={};for(const[k]of MEM_YN){const v=ynVal(g(k));if(v)extra[k]=v;else if(normName(g(k)))out.rbBad=(out.rbBad||0)+1}const tel=normName(g("phone"));if(tel)extra.phone=tel;const el=elDate(g("el"));if(el)extra.elected=el;const tm=normName(g("term"));if(tm)extra.term=/^\d+$/.test(tm)?tm+" il":tm;{const n=normName(g("rvN"));if(n)extra.rvTimes=n;const y=normName(g("rvY"));if(y)extra.rvYears=y;const b=lc(g("rvB"));if(/ödəniş|maaş|ştat/.test(b))extra.rvBasis="Ödənişli";else if(/ictimai/.test(b))extra.rvBasis="İctimai əsaslı"}
      out.push({...extra,_yn:Object.keys(extra).filter(k=>MEM_YN.some(x=>x[0]===k)),no:Number(g("no"))||"",unit:normName(g("unit")),pos:normName(g("pos")),name,gender:/^q/.test(gen)?"qadın":/^k/.test(gen)?"kişi":"",fin:normFin(g("fin")),
        birth:xlDate(g("birth")),edu:normName(g("edu")),hired:xlDate(g("hired")),status:normName(g("st")),out:isOut,outDate:"",outNote:isOut?"Excel: «"+sn+"» vərəqi":""})}}
  out.forEach(memDerive);return out}
const BODY_MAP=[[/komitə/i,0],[/rəyasət|icrayə/i,1],[/təftiş/i,2],[/maddi/i,3],[/gender/i,4],[/əməyin|mühafiz/i,5],[/gənc/i,6],[/fərdi|mübahisə/i,7],[/məd|kütl/i,8],[/hüquq/i,9]];
/* Seçilmə tarixi müxtəlif yazıla bilər: «15.03.2024», «15.03.2024-cü il», «15 mart 2024», «SEÇİLMƏ TARIXI» başlığı və s. */
const azFold=s=>lc(s).replace(/ı/g,"i").replace(/ə/g,"e").replace(/ş/g,"s").replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ö/g,"o").replace(/ü/g,"u");
const isElHead=s=>{const t=azFold(s);return t.length<45&&(/tarix/.test(t)||/^secilib/.test(t))&&!/tevell|dogum|teyinat|qebul|bitme|bitdiyi|ise |xaric|cixma/.test(t)};
function elDate(v){if(v==null||v==="")return"";let d=xlDate(v);if(!d){const s=String(v);let m=s.match(/(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})/);if(m)d=xlDate(m[0]);else{m=lc(s).match(/(\d{1,2})\s+([a-zəöüğışç]+)\s+(\d{4})/);if(m){const mi=MONTHS.findIndex(x=>m[2].startsWith(x.slice(0,3)));if(mi>=0)d=`${m[3]}-${String(mi+1).padStart(2,"0")}-${m[1].padStart(2,"0")}`}}}return d&&okYear(d)?d:""}
function parseBodies(wb){const res=[];
  for(const sn of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:true,defval:""});
    const data=rows.filter(r=>r&&typeof r[0]==="number"&&typeof r[1]==="string"&&r[1].trim());if(!data.length)continue;
    const title=normName((rows.slice(0,3).flat().find(c=>typeof c==="string"&&c.trim().length>8&&!/^№|soyad/i.test(c))||""));
    const mp=BODY_MAP.find(([re])=>re.test(sn));const name=mp?BODY_ORDER[mp[1]]:(title||sn);
    let elected="";const dm=title.match(/(\d{1,2})\s+([A-Za-zƏəÖöÜüĞğİıŞşÇç]+)\s+(\d{4})/);if(dm){const mi=MONTHS.indexOf(lc(dm[2]));if(mi>=0)elected=`${dm[3]}-${String(mi+1).padStart(2,"0")}-${dm[1].padStart(2,"0")}`}
    /* Reyestr üçün əlavə sütunlar başlığa görə tapılır: seçilmə tarixi, müddəti, cins, statuslar */
    const X={},firstData=rows.indexOf(data[0]);const XR=[["elected",/seçil\S*\s*tarix|seçki\s*tarix/],["term",/müddət/],["gender",/^cins/],["war",/müharibə.*əlil/],["dis",/əlil/],["shehid",/şəhid/],["vet",/veteran/],["poor",/aztəminat/],["aid",/ünvanlı|sosial yardım/],["pens",/pensiya|müavinət/]];
    let topEl="",topTerm="";rows.slice(0,firstData).forEach(row=>(row||[]).forEach((c,i)=>{if(typeof c!=="string"||!c.trim())return;const t=lc(c);const hit=isElHead(c)?XR[0]:XR.find(([,re])=>re.test(t));if(!hit)return;
      /* «Seçilmə tarixi: 15.03.2024» başlıqda və ya yanındakı xanada yazıla bilər */
      const after=normName(c.split(/[:：]/).slice(1).join(":"));const nx=row[i+1];
      if(hit[0]==="elected"&&(elDate(after)||elDate(c)||elDate(nx))){topEl=elDate(after)||elDate(c)||elDate(nx);return}
      if(hit[0]==="term"&&(after||/^\d+(\s*(il|ay))?$/i.test(normName(nx)))){topTerm=after||String(nx);return}
      if(!(hit[0] in X))X[hit[0]]=i}));
    /* Başlıq tanınmasa: bütün sətirlərdə eyni tarix yazılmış sütun seçilmə tarixidir (təvəllüd hamıda eyni olmur) */
    if(!("elected" in X)&&!topEl&&data.length>1){const w=Math.max(...data.map(r=>r.length));for(let i=4;i<w;i++){if(Object.values(X).includes(i))continue;const V=data.map(r=>elDate(r[i]));if(V.every(Boolean)&&new Set(V).size===1){X.elected=i;break}}}
    const skip=new Set(Object.values(X));const termOf=v=>{const s=normName(v);return/^\d+$/.test(s)?s+" il":s};
    const people=data.map(r=>{const p={id:newId(),name:normName(r[1]).replace(/\s+(qızı|oğlu)$/i,""),work:normName(r[2]),pos:normName(r[3]),phone:"",birth:"",fin:"",edu:"",role:""};
      if("elected" in X){const v=elDate(r[X.elected]);if(v)p.elected=v}if("term" in X){const v=termOf(r[X.term]);if(v)p.term=v}
      if("gender" in X){const g=lc(r[X.gender]);if(/^q/.test(g))p.gender="qadın";else if(/^k/.test(g))p.gender="kişi"}
      for(const k of["war","dis","shehid","vet","poor","aid","pens"])if(k in X){const v=ynVal(r[X[k]]);if(v)p[k]=v}
      for(const[ci,v]of r.map((v,i)=>[i,v]).slice(4)){if(skip.has(ci))continue;if(v===""||v==null)continue;
        if(typeof v==="number"){if(!p.birth)p.birth=xlDate(v);continue}
        const s=normName(v);
        if(/^(sədr|üzv|katib|sədr müavini|sədrin müavini)$/i.test(s))p.role=s[0].toLocaleUpperCase("az")+s.slice(1).toLocaleLowerCase("az");
        else if((s.match(/\d/g)||[]).length>=7&&/^[\d\s()+-]+$/.test(s))p.phone=s;
        else if(/^[0-9A-Z]{7}$/.test(s))p.fin=s;
        else if(/^(ali|orta|ümumi|peşə|natamam|magistr)/i.test(s))p.edu=s;
        else if(xlDate(s)&&!p.birth)p.birth=xlDate(s)}
      return p});
    const prev=DB.bodies.find(b=>b.name===name);
    if(!elected)elected=topEl||(people.find(p=>p.elected)||{}).elected||"";const fileTerm=termOf(topTerm)||(people.find(p=>p.term)||{}).term||"";
    if(prev)for(const p of people){const q=prev.people.find(x=>nkey(x.name)===nkey(p.name));if(q&&q.rbSent){p.rbSent=q.rbSent;if(q.rbSig)p.rbSig=q.rbSig}}
    res.push({id:prev?prev.id:newId(),name,elected:elected||(prev&&prev.elected)||"",note:"",people,...(prev&&prev.rbOrgan?{rbOrgan:prev.rbOrgan}:{}),...(fileTerm||(prev&&prev.rbTerm)?{rbTerm:fileTerm||prev.rbTerm}:{}),...(Object.keys(X).length?{xlCols:Object.keys(X)}:{})})}
  res.sort((a,b)=>{const i=BODY_ORDER.indexOf(a.name),j=BODY_ORDER.indexOf(b.name);return(i<0?99:i)-(j<0?99:j)});
  return res}

/* ================= İstehsalat təqvimi (5 günlük iş həftəsi) =================
   2026 — rəsmi (Əmək Nazirliyi Kollegiyasının qərarı, Nazirlər Kabinetinin 02.12.2025 tarixli 362 nömrəli qərarı).
   2027 — rəsmi (Nazirlər Kabinetinin 16.12.2026 tarixli 418 nömrəli qərarı).
   2028 və sonrası — calCfg özü qurur (LAYİHƏ): Ramazan/Qurban hicri təqvimlə (Umm əl-Qura), köçürmələr calMoved ilə (ƏM 105).
   «Rəsmi təsdiqlə» → DB.calOff[il]={no,date,at,ramazan,qurban,off}. İstifadəçi düzəlişləri DB.calEdits-də saxlanılır. */
const CAL_FIXED=[["01-01","Yeni il bayramı"],["01-02","Yeni il bayramı"],["01-20","Ümumxalq Hüzn Günü"],["03-08","Beynəlxalq Qadınlar Günü"],["03-20","Novruz bayramı"],["03-21","Novruz bayramı"],["03-22","Novruz bayramı"],["03-23","Novruz bayramı"],["03-24","Novruz bayramı"],["05-09","Faşizm üzərində Qələbə Günü"],["05-28","Müstəqillik Günü"],["06-15","Azərbaycan Xalqının Milli Qurtuluş Günü"],["06-26","Silahlı Qüvvələr Günü"],["11-08","Zəfər Günü"],["11-09","Dövlət Bayrağı Günü"],["12-31","Dünya Azərbaycanlılarının Həmrəyliyi Günü"]];
const CAL_YEARS={
  2026:{official:true,src:"Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi Kollegiyasının qərarı; Nazirlər Kabinetinin 02.12.2025 tarixli 362 nömrəli qərarı",ramazan:["03-20","03-21"],qurban:["05-27","05-28"],off:["03-09","03-25","03-26","03-27","03-30","05-11","05-29","11-10"],six:"25, 26 mart, 29 may, 10 noyabr"},
  2027:{official:true,src:"Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi Kollegiyasının qərarı; Nazirlər Kabinetinin 16.12.2026 tarixli 418 nömrəli qərarı",ramazan:["03-09","03-10"],qurban:["05-16","05-17"],off:["01-04","03-25","03-26","05-10","05-18","06-28"],six:"25 mart, 10, 18 may"}};
const CAL_MIN=2026,CAL_HC={};
const calMd=t=>new Date(t).toISOString().slice(5,10);
/* hicri 1–2 şəvval (Ramazan) və 10–11 zilhiccə (Qurban); bir ildə iki dəfə də düşə bilər */
function calHicri(y){if(CAL_HC[y])return CAL_HC[y];const r={ramazan:[],qurban:[]};
  try{const f=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{month:"numeric",day:"numeric",timeZone:"UTC"});
    if(f.resolvedOptions().calendar==="islamic-umalqura")for(let t=Date.UTC(y,0,1);t<Date.UTC(y+1,0,1);t+=864e5){
      const p=f.formatToParts(t),g=k=>+p.find(x=>x.type===k).value,m=g("month"),d=g("day");
      if(m===10&&d<3)r.ramazan.push(calMd(t));else if(m===12&&(d===10||d===11))r.qurban.push(calMd(t))}}catch(e){}
  return CAL_HC[y]=r}
/* köçürülən istirahət günləri: bayram şənbə/bazara və ya başqa bayrama düşəndə növbəti iş gününə; ilin sonunda yer qalmasa növbəti ilə keçir (over) */
function calMoved(y,ramazan,qurban,carry){const s=Date.UTC(y,0,1),e=Date.UTC(y+1,0,1),all=[...CAL_FIXED.map(x=>x[0]),...ramazan,...qurban],H=new Set(all),off=new Set();let over=0;
  const we=t=>new Date(t).getUTCDay()%6===0;
  const put=t=>{while(t<e&&(we(t)||H.has(calMd(t))||off.has(calMd(t))))t+=864e5;if(t<e)off.add(calMd(t));else over++};
  for(let i=0;i<carry;i++)put(s);
  for(const md of [...H].sort()){if(md==="01-20")continue;const t=Date.parse(y+"-"+md);let n=all.filter(x=>x===md).length-1+(we(t)?1:0);while(n-->0)put(t+864e5)}
  return{off:[...off].sort(),over}}
function calCarry(y){const p=y-1,c=CAL_YEARS[p]||(DB.calOff||{})[p]||calHicri(p);return calMoved(p,c.ramazan,c.qurban,0).over}
function calCfg(y){y=+y;if(CAL_YEARS[y])return CAL_YEARS[y];if(!(y>=CAL_MIN&&y<2170))return null;
  const o=(DB.calOff||{})[y];if(o)return{official:true,user:true,src:`Nazirlər Kabinetinin ${o.date?dmy(o.date)+" tarixli ":""}${o.no?o.no+" nömrəli ":""}qərarı (proqramda təsdiqlənib: ${dmy(o.at)})`,ramazan:o.ramazan,qurban:o.qurban,off:o.off};
  const h=calHicri(y);return{official:false,ramazan:h.ramazan,qurban:h.qurban,off:calMoved(y,h.ramazan,h.qurban,calCarry(y)).off}}
const calList=()=>{const to=Math.max(2032,+todayISO().slice(0,4)+5),a=[];for(let i=CAL_MIN;i<=to;i++)a.push(i);return a};
const CAL_TYPES={work:"İş günü",short:"Qısaldılmış iş günü",hol:"Bayram (qeyri-iş günü)",off:"İstirahət günü"};
const CAL_WD=["B.e.","Ç.a.","Ç.","C.a.","C.","Ş.","B."];
const CAL_NORMS=[40,36,24];
const pad2=n=>String(n).padStart(2,"0");
const calIl=y=>`${y}-${{0:"cu",1:"ci",2:"ci",3:"cü",4:"cü",5:"ci",6:"cı",7:"ci",8:"ci",9:"cu"}[y%10]}`;
const calQ=q=>`${q}-${q>2?"cü":"ci"} rüb`;
function calDays(y){const c=calCfg(y),edits=DB.calEdits||{},map=new Map(),hol=new Map();
  const add=(md,n)=>{hol.set(md,[...(hol.get(md)||[]),n])};
  CAL_FIXED.forEach(([md,n])=>add(md,n));c.ramazan.forEach(md=>add(md,"Ramazan bayramı"));c.qurban.forEach(md=>add(md,"Qurban bayramı"));
  for(let d=new Date(Date.UTC(y,0,1));d.getUTCFullYear()===y;d=new Date(d.getTime()+864e5)){
    const m=d.getUTCMonth(),md=`${pad2(m+1)}-${pad2(d.getUTCDate())}`,iso=`${y}-${md}`,wd=(d.getUTCDay()+6)%7;
    let t=wd>=5?"off":"work",names=[],edited=false;
    if(hol.has(md)){t="hol";names=hol.get(md)}else if(c.off.includes(md)){t="off";names=["Köçürülmüş istirahət günü"]}
    const e=edits[iso];if(e){t=e.t;names=e.n?[e.n]:(e.t===("hol")||e.t==="off"?names:[]);edited=true}
    map.set(iso,{iso,m,d:d.getUTCDate(),wd,t,names,edited})}
  /* bayramdan bir gün əvvəlki iş günü 1 saat qısaldılır; əl ilə «İş günü» seçilibsə toxunulmur */
  for(const x of map.values()){if(x.t!=="work"||x.edited)continue;
    const nx=map.get(new Date(Date.UTC(y,x.m,x.d+1)).toISOString().slice(0,10));
    if(nx&&nx.t==="hol"){x.t="short";x.names=["Bayramqabağı: 1 saat qısa"]}}
  return map}
function calStats(map){const rows=MONTHS.map(()=>({cal:0,work:0,rest:0,short:0}));
  for(const x of map.values()){const r=rows[x.m];r.cal++;if(x.t==="work"||x.t==="short"){r.work++;if(x.t==="short")r.short++}else r.rest++}
  /* saatlar onda birlərlə tam ədəd kimi toplanır, yuvarlaqlaşdırma xətası olmasın */
  const hrs=(r,w)=>(r.work*w*2-r.short*10)/10;
  const sum=a=>a.reduce((s,r)=>({cal:s.cal+r.cal,work:s.work+r.work,rest:s.rest+r.rest,short:s.short+r.short}),{cal:0,work:0,rest:0,short:0});
  return{rows,sum,hrs}}
const calYear=()=>{const y=UI.cal&&UI.cal.y;if(calCfg(y))return y;const n=+todayISO().slice(0,4);return calCfg(n)?n:CAL_MIN};
const calNum=v=>String(Math.round(v*10)/10).replace(".",",");
const calWhen=iso=>{const[,m,d]=iso.split("-");return`${+d} ${MONTHS[+m-1]}`};
function calHolidayList(map){const g=[];g.moved=[];
  for(const x of map.values()){if(x.t!=="hol"&&!(x.t==="off"&&x.names.length))continue;
    const prev=new Date(Date.UTC(+x.iso.slice(0,4),x.m,x.d-1)).toISOString().slice(0,10);
    for(const n of x.names){if(n==="Köçürülmüş istirahət günü"){g.moved.push(x.iso);continue}
      const ex=g.find(q=>q.n===n&&q.to===prev);if(ex)ex.to=x.iso;else g.push({n,from:x.iso,to:x.iso})}}
  return g}
function calHTML(){const y=calYear(),c=calCfg(y),map=calDays(y),{rows,sum,hrs}=calStats(map),T=sum(rows),today=todayISO(),ed=DB.calEdits||{};
  const edN=Object.keys(ed).filter(k=>k.startsWith(y+"-")).length;
  const next=[...map.values()].find(x=>x.iso>=today&&x.t==="hol");
  const mt=(l,v,s)=>`<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div><div class="s">${s}</div></div>`;
  const month=(mi)=>{const L=[...map.values()].filter(x=>x.m===mi),r=rows[mi];
    return`<div class="cal-m"><h3>${MONTHS[mi][0].toLocaleUpperCase("az")+MONTHS[mi].slice(1)}</h3><div class="cal-g">${CAL_WD.map((w,i)=>`<span class="cal-wd${i>4?" we":""}">${w}</span>`).join("")}${"<span></span>".repeat(L[0].wd)}${L.map(x=>{
      const tip=`${dmy(x.iso)} — ${[CAL_TYPES[x.t],...x.names].filter((v,i,a)=>a.indexOf(v)===i).join(" · ")}${x.edited?" (əl ilə düzəldilib)":""}`;
      return`<button type="button" class="cal-d ${x.t}${x.iso===today?" today":""}${x.edited?" ed":""}" data-day="${x.iso}" title="${esc(tip)}">${x.d}</button>`}).join("")}</div>
      <div class="cal-f">${r.work} iş günü · ${calNum(hrs(r,40))} saat</div></div>`};
  const row=(l,r,cls)=>`<tr${cls?` class="${cls}"`:""}><td>${l}</td><td class="n">${r.cal}</td><td class="n">${r.work}</td><td class="n">${r.rest}</td>${CAL_NORMS.map(w=>`<td class="n">${calNum(hrs(r,w))}</td>`).join("")}</tr>`;
  const Q=[0,1,2,3].map(q=>sum(rows.slice(q*3,q*3+3)));
  const tbody=[0,1,2,3].map(q=>[0,1,2].map(i=>row(MONTHS[q*3+i][0].toLocaleUpperCase("az")+MONTHS[q*3+i].slice(1),rows[q*3+i])).join("")+row(calQ(q+1),Q[q],"cal-q")).join("")+row(`${calIl(y)} il`,T,"cal-t");
  const G=calHolidayList(map);
  const range=g=>g.from===g.to?calWhen(g.from):`${+g.from.slice(8)}–${calWhen(g.to)}`;
  const moved=G.moved.map(calWhen);
  const shorts=[...map.values()].filter(x=>x.t==="short").map(x=>calWhen(x.iso));
  return`<div class="kpis">${mt("İş günü",T.work,`${calIl(y)} il, 5 günlük həftə`)}${mt("Qeyri-iş günü",T.rest,"istirahət və bayram günləri")}${mt("İllik norma",calNum(hrs(T,40))+" saat",`orta ayda ${calNum(Math.round(hrs(T,40)/12*100)/100)} saat`)}${mt("Növbəti bayram",next?calWhen(next.iso):"—",next?esc(next.names.join(", ")):"bu il qalmayıb")}</div>
  ${c.official?"":`<div class="notice"><b>${calIl(y)} il layihədir, rəsmi deyil.</b> Nazirlər Kabinetinin ${calIl(y)} il qərarı adətən əvvəlki ilin dekabrında çıxır. Ramazan, Qurban və köçürülmüş günləri proqram hesablayıb, dəyişə bilər. Qərar çıxanda «Rəsmi təsdiqlə» düyməsini basın.</div>`}
  <section class="card printable cal-card" data-ptitle="İstehsalat təqvimi ${y}">
    <h2>${calIl(y)} ilin istehsalat təqvimi${c.official?"":" (layihə)"}</h2>
    <div class="reg-tools cal-tools"><label>İl <select id="calY">${calList().map(k=>`<option value="${k}"${k===y?" selected":""}>${k}${calCfg(k).official?"":" (layihə)"}</option>`).join("")}</select></label><button class="btn" type="button" id="calXl">Excel-ə çıxar</button>${c.official?"":`<button class="btn primary" type="button" id="calOff">Rəsmi təsdiqlə</button>`}${c.user?`<button class="btn ghost" type="button" id="calUnoff">Təsdiqi götür</button>`:""}${edN?`<button class="btn ghost" type="button" id="calReset">Düzəlişləri sil (${edN})</button>`:""}</div>
    <div class="cal-leg"><span><i class="work"></i>İş günü</span><span><i class="short"></i>Qısaldılmış (1 saat az)</span><span><i class="off"></i>İstirahət</span><span><i class="hol"></i>Bayram</span></div>
    <div class="cal-grid">${MONTHS.map((_,i)=>month(i)).join("")}</div>
    <p class="hint cal-hint">Günü dəyişmək üçün üstünə klikləyin.</p>
    <div class="cal-bot"><div style="overflow-x:auto"><h3>Aylar üzrə iş vaxtı norması</h3><table class="reg cal-tb"><thead><tr><th>Dövr</th><th class="n">Təqvim</th><th class="n">İş</th><th class="n">Qeyri-iş</th>${CAL_NORMS.map(w=>`<th class="n">${w} saat</th>`).join("")}</tr></thead><tbody>${tbody}</tbody></table></div>
    <div><h3>Bayram və qeyri-iş günləri</h3><ul class="cal-hl">${G.map(g=>`<li><b>${range(g)}</b> — ${esc(g.n)}</li>`).join("")}</ul>
      ${moved.length?`<p><b>Köçürülmüş istirahət günləri:</b> ${moved.join(", ")}.</p>`:""}
      ${shorts.length?`<p><b>1 saat qısaldılmış iş günləri:</b> ${shorts.join(", ")}.</p>`:""}
      <p class="hint">Səsvermə günü qabağı iş günü də 1 saat qısaldılır: belə gün elan olunsa, əl ilə qeyd edin.${c.six?` 6 günlük iş həftəsində köçürülmüş günlər azdır: ${c.six}.`:""}${c.official?` Mənbə: ${esc(c.src)}.`:""}</p></div></div>
  </section>
  <dialog id="calDlg" class="cal-dlg"></dialog>`}
function bindCal(){const y=calYear();
  $("#calY").onchange=e=>{UI.cal={y:+e.target.value};render()};
  $("#calXl").onclick=()=>{const map=calDays(y),{rows,sum,hrs}=calStats(map),nm=(i)=>MONTHS[i][0].toLocaleUpperCase("az")+MONTHS[i].slice(1);
    const line=(l,r)=>[l,r.cal,r.work,r.rest,...CAL_NORMS.map(w=>hrs(r,w))];
    const R=[];for(let q=0;q<4;q++){for(let i=0;i<3;i++)R.push(line(nm(q*3+i),rows[q*3+i]));R.push(line(calQ(q+1),sum(rows.slice(q*3,q*3+3))))}R.push(line("İl üzrə",sum(rows)));
    const days=[...map.values()].filter(x=>x.t!=="work"&&!(x.t==="off"&&!x.names.length)).map(x=>[dmy(x.iso),CAL_WD[x.wd],CAL_TYPES[x.t],x.names.join(", ")]);
    const tag=calCfg(y).official?"":" (layihə)";
    exportSheets([{name:"Norma",title:`${calIl(y)} ilin istehsalat təqvimi${tag}`,head:["Dövr","Təqvim günü","İş günü","Qeyri-iş günü",...CAL_NORMS.map(w=>`${w} saatlıq həftə`)],rows:R,w:[14,12,10,14,18,18,18]},{name:"Xüsusi günlər",title:`${y}: bayram, köçürülmüş və qısaldılmış günlər${tag}`,head:["Tarix","Gün","Növü","Qeyd"],rows:days,w:[12,6,24,44]}],`İstehsalat təqvimi ${y}`)};
  $("#calUnoff")?.addEventListener("click",()=>{if(!guard()||!confirm(`${calIl(y)} ilin rəsmi təsdiqi götürülsün? Təqvim yenə «layihə» olacaq.`))return;delete DB.calOff[y];commit("Təsdiq götürüldü")});
  $("#calOff")?.addEventListener("click",()=>{const c=calCfg(y),dlg=$("#calDlg"),st=a=>a.filter((_,i)=>i%2===0);
    const f=(k,l,a)=>(a.length?a:[""]).map((md,i)=>`<div class="fld"><label for="${k}${i}">${l} — 1-ci gün</label><input type="date" id="${k}${i}" class="${k}" min="${y}-01-01" max="${y}-12-30" value="${md?y+"-"+md:""}"></div>`).join("");
    dlg.innerHTML=`<form method="dialog" id="calF"><h3>${calIl(y)} il — rəsmi qərarla təsdiq</h3>
      <p class="hint">Bayram tarixlərini qərarla tutuşdurun. Köçürülən günləri proqram bu tarixlərə görə yenidən hesablayır.</p>
      ${f("calRm","Ramazan bayramı",st(c.ramazan))}${f("calQb","Qurban bayramı",st(c.qurban))}
      <div class="fld"><label for="calNo2">Qərarın nömrəsi</label><input id="calNo2" placeholder="məs. 418"></div>
      <div class="fld"><label for="calDt">Qərarın tarixi</label><input type="date" id="calDt"></div>
      <p class="hint" id="calMv"></p>
      <div class="form-actions"><button class="btn primary" type="button" id="calOk2">Təsdiqlə</button><button class="btn ghost" type="button" id="calNo">Bağla</button></div></form>`;
    const rd=k=>{const v=[...dlg.querySelectorAll("."+k)].map(i=>i.value);if(v.some(x=>!x||+x.slice(0,4)!==y))return null;return v.flatMap(x=>[x.slice(5),calMd(Date.parse(x)+864e5)])};
    const get=()=>{const r=rd("calRm"),q=rd("calQb");return r&&q?{ramazan:r,qurban:q,off:calMoved(y,r,q,calCarry(y)).off}:null};
    const sh=()=>{const g=get();$("#calMv").textContent=g?"Köçürülən istirahət günləri: "+(g.off.map(m=>calWhen(y+"-"+m)).join(", ")||"yoxdur")+". Qərarda fərqlidirsə, təsdiqdən sonra təqvimdə günün üstünə klikləyib düzəldin.":"Bayram tarixlərini yazın."};
    dlg.querySelectorAll(".calRm,.calQb").forEach(i=>i.oninput=sh);sh();
    $("#calNo").onclick=()=>dlg.close();
    $("#calOk2").onclick=()=>{if(!guard())return;const g=get();if(!g){toast("Ramazan və Qurban bayramının tarixini yazın");return}
      const no=$("#calNo2").value.replace(/^\s*№\s*/,"").trim();if(!no){toast("Qərarın nömrəsini yazın");$("#calNo2").focus();return}
      DB.calOff=DB.calOff||{};DB.calOff[y]={no,date:$("#calDt").value,at:todayISO(),...g};dlg.close();commit(`${calIl(y)} ilin təqvimi təsdiqləndi`)};
    dlg.showModal()});
  $("#calReset")?.addEventListener("click",()=>{if(!confirm(`${calIl(y)} il üzrə əl ilə edilmiş bütün düzəlişlər silinsin?`))return;for(const k of Object.keys(DB.calEdits||{}))if(k.startsWith(y+"-"))delete DB.calEdits[k];commit("Düzəlişlər silindi")});
  $$("#view .cal-d").forEach(b=>b.onclick=()=>{const iso=b.dataset.day,x=calDays(y).get(iso),e=(DB.calEdits||{})[iso],dlg=$("#calDlg");
    dlg.innerHTML=`<form method="dialog" id="calF"><h3>${dmy(iso)}, ${CAL_WD[x.wd]}</h3>
      <div class="fld"><label for="calT">Günün növü</label><select id="calT">${Object.entries(CAL_TYPES).map(([k,l])=>`<option value="${k}"${x.t===k?" selected":""}>${l}</option>`).join("")}</select></div>
      <div class="fld"><label for="calN">Adı (istəyə görə)</label><input id="calN" value="${esc(e?e.n||"":"")}" placeholder="${esc(x.names.join(", "))}"></div>
      <div class="form-actions"><button class="btn primary" type="button" id="calOk">Saxla</button>${e?`<button class="btn" type="button" id="calDef">Əvvəlki hala qaytar</button>`:""}<button class="btn ghost" type="button" id="calNo">Bağla</button></div></form>`;
    const done=m=>{dlg.close();commit(m)};
    $("#calNo").onclick=()=>dlg.close();
    $("#calDef")?.addEventListener("click",()=>{delete DB.calEdits[iso];done("Gün əvvəlki halına qaytarıldı")});
    $("#calOk").onclick=()=>{if(!guard())return;DB.calEdits=DB.calEdits||{};DB.calEdits[iso]={t:$("#calT").value,n:normName($("#calN").value)};done("Yadda saxlandı")};
    dlg.showModal()})}

/* ================= Maaş və 2% (İlk təşkilatlar bölməsi) =================
   (101-dən: rəqəmlər Hesabatdan gəlir — aşağıya bax.) Əvvəl: hər təşkilat və ay üçün maaş məbləği yazılırdı.
   Saxlanılan yalnız maaş məbləğidir: DB.dues["YYYY-MM"][orgId]. Hesablama qəpiklə aparılır, cəm yuvarlaqlaşdırılmış 2%-lərin cəmidir. */
const DUES_RATE=2;
const duesPct=v=>Math.round(Math.round(v*100)*DUES_RATE/100)/100;
const duesMoney=v=>{const[a,b]=Math.abs(v).toFixed(2).split(".");return(v<0?"-":"")+a.replace(/\B(?=(\d{3})+$)/g," ")+","+b};
function duesParse(s){let t=String(s??"").replace(/[\s ]/g,"");if(!t)return null;
  const c=t.lastIndexOf(","),d=t.lastIndexOf(".");
  if(c>=0&&d>=0)t=c>d?t.replace(/\./g,"").replace(",","."):t.replace(/,/g,"");else t=t.replace(",",".");
  if(!/^\d+(\.\d+)?$/.test(t))return NaN;return Math.round(+t*100)/100}
const duesCap=s=>s[0].toLocaleUpperCase("az")+s.slice(1);
/* 107: ilk açılışda — Hesabatda məlumatı olan son ay (cari aydan sonra deyil) */
const duesState=()=>{if(!UI.dues){const now=todayISO().slice(0,7);let m=now;try{const S=JSON.parse(localStorage.getItem("hm_dues")||"null");const ks=Object.keys((S&&S.m)||{}).filter(k=>k<=now&&(S.m[k]||[]).length).sort();if(ks.length&&!ks.includes(now))m=ks[ks.length-1]}catch(e){}UI.dues={m,view:"m"}}return UI.dues};
/* 101: rəqəmlər Hesabatdan gəlir (localStorage «hm_dues»): hər ay hansı ilk HİT-dan nə qədər üzvlük haqqı (maaşdan tutulan 2%) gəlib.
   k:"rb" — birbaşa RB-yə (Hesabat → RB-yə ayırmalar → 100% cədvəli), k:"rk" — RK-ya (1.1B mədaxili; RB-yə 40%). 
   Hesabatdakı ad təşkilata özü bağlanır (duesMatch); bağlanmayanlar üçün seçim — DB.duesMap {ad: orgId}. Köhnə əl ilə yazılmış DB.dues istifadə olunmur (silinmir). */
function duesSrc(){try{return JSON.parse(localStorage.getItem("hm_dues")||"null")}catch(e){return null}}
const duesFold=s=>String(s||"").toLocaleLowerCase("az").replace(/[«»"“”'().,+\-–]/g," ").replace(/\s+/g," ").trim();
function duesMatch(n){const M=DB.duesMap||{};if(M[n]&&DB.orgs.some(o=>o.id===M[n]))return M[n];
  const f=duesFold(n);if(!f||f==="—")return null;const toks=f.split(" ").filter(Boolean),raw=String(n).split(/[\s.]+/).filter(Boolean);
  const cand=DB.orgs.filter(o=>!/qoşulacaq/i.test(o.status||"")).map(o=>{const nf=duesFold(o.name),W=nf.split(" ");
    if(nf===f)return{o,s:3};
    const par=(String(o.name).match(/\(([^)]*)\)/)||[])[1];if(par&&duesFold(par).split(" ").includes(f))return{o,s:3};
    const acr=t=>{for(let i=0;i<W.length;i++){let k=0,j=i;while(j<W.length&&k<t.length&&W[j][0]===t[k]){k++;j++}if(k===t.length)return 2}
      const cat=W.join(" ");let p=cat.indexOf(" "+t[0]);if(cat.startsWith(t[0]))p=0;if(p<0)return 0;let q=p;for(const ch of t){q=cat.indexOf(ch,q);if(q<0)return 0;q++}return 1};
    let sc=2;for(let i=0;i<toks.length;i++){const t=toks[i],isA=raw[i]&&raw[i].length<=5&&raw[i]===raw[i].toLocaleUpperCase("az")&&/\p{Lu}/u.test(raw[i]);
      const pre=W.some(w=>w.startsWith(t.slice(0,Math.max(1,Math.min(5,t.length)))));if(pre&&!isA)continue;const a=isA?acr(t):0;if(a){sc=Math.min(sc,a);continue}if(pre)continue;return null}
    return{o,s:sc}}).filter(Boolean).sort((a,b)=>b.s-a.s);
  if(!cand.length)return null;if(cand[1]&&cand[1].s===cand[0].s)return null;return cand[0].o.id}
/* il üçün: {mk:{orgId:{a,k}}}, bağlanmayan adlar */
function duesData(y){const S=duesSrc(),out={},un=new Map();if(!S||!S.m)return{S,out,un,p40:0.4};
  for(const[mk,L]of Object.entries(S.m)){if(!mk.startsWith(String(y)))continue;for(const r of L){const id=duesMatch(r.n);
    if(!id){un.set(r.n,(un.get(r.n)||0)+num(r.a));continue}const o=(out[mk]=out[mk]||{})[id]=(out[mk]||{})[id]||{a:0,k:r.k,ks:new Set(),rk:0,rb:0};o.a=Math.round((o.a+num(r.a))*100)/100;o[r.k==="rb"?"rb":"rk"]+=num(r.a);o.ks.add(r.k)}}
  const yr=(S.ys&&S.ys[String(y)])||{}; /* 119: hər ilin öz faizləri (Hesabat 74-dən) */
  return{S,out,un,p40:num(yr.p40)||num(S.p40)||0.4,p60:num(yr.p60)||num(S.p60)||0.6,mi:S.mi||{}}}
/* 104: RK-da qalan — RK-ya ödəyəndən (1−p40); birbaşa RB-yə ödəyəndən RB-nin qaytardığı pay: 100% cədvəlində «RB-dən mədaxil» yazılıbsa i÷o, yoxsa təxmini p60 */
/* 105: istifadəçi — orta hesabla: RK-ya birbaşa köçürüləndən 60% (=100%−p40), RB-yə köçürülənlərdən 50% (DB.duesRbPct) */
const duesRbPct=()=>{const v=Number(DB.duesRbPct);return isFinite(v)&&v>=0&&v<=100&&DB.duesRbPct!==""&&DB.duesRbPct!=null?v:50};
function duesKeep(D,mk,v){if(!v)return{k:0,ap:false};const k=v.rk*(1-D.p40)+v.rb*duesRbPct()/100;return{k:Math.round(k*100)/100,ap:false}}
function duesRows(D){const used=new Set();for(const o of Object.values(D.out))Object.keys(o).forEach(id=>used.add(id));
  return DB.orgs.filter(o=>(orgActive(o)&&!isRK(o))||used.has(o.id)).map(o=>({id:o.id,name:o.name,num:!isRK(o)}))}
const duesKind=v=>!v?"":v.ks.size>1?"qarışıq":v.ks.has("rb")?"birbaşa RB-yə":"RK-ya";
const duesRB=(v,p40)=>!v?0:v.ks.size>1||v.ks.has("rb")?v.a:Math.round(v.a*p40*100)/100;
const duesSum=L=>L.reduce((s,v)=>s+Math.round((v||0)*100),0)/100;
function duesHTML(){const S=duesState(),y=S.m.slice(0,4),mi=+S.m.slice(5)-1,D=duesData(y);
  const yrs=[...new Set([+todayISO().slice(0,4),+y,D.S&&D.S.year,...Object.keys((D.S&&D.S.m)||{}).filter(k=>(D.S.m[k]||[]).length).map(k=>+k.slice(0,4))].filter(Boolean))].sort((a,b)=>a-b); /* 119: Hesabatda bağlanmış illər də */
  const tools=`<div class="reg-tools dues-tools">${S.view==="m"?`<button class="btn" type="button" id="dPrev" aria-label="Əvvəlki ay">‹</button><label>Ay <select id="dMon">${MONTHS.map((n,i)=>`<option value="${i}"${i===mi?" selected":""}>${duesCap(n)}</option>`).join("")}</select></label>`:""}
    <label>İl <select id="dYear">${yrs.map(v=>`<option${v===+y?" selected":""}>${v}</option>`).join("")}</select></label>${S.view==="m"?`<button class="btn" type="button" id="dNext" aria-label="Növbəti ay">›</button>`:""}
    <button class="btn" type="button" id="dView">${S.view==="m"?"İl üzrə cədvəl":"Ay üzrə"}</button><button class="btn" type="button" id="dXl">Excel-ə çıxar</button></div>`;
  const P=Math.round(D.p40*100);
  const noSrc=!D.S?`<div class="warn">Rəqəmlər Hesabatdan gəlir — Hesabatı (📊) bir dəfə açın.</div>`:"";
  const unH=D.un.size?`<div class="warn">Hesabatdakı bu adlar heç bir ilk təşkilata bağlanmadı — seçin: ${[...D.un.keys()].map(n=>`<div style="margin-top:6px">«${esc(n)}» → <select class="dues-map" data-n="${esc(n)}"><option value="">— seçin —</option>${DB.orgs.filter(o=>!isRK(o)).map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join("")}</select></div>`).join("")}</div>`:"";
  const hint=`<p class="hint"><b>RK-da qalan</b> (orta hesabla): RK-ya birbaşa ödəyən təşkilatdan — ${100-P}% (${P}% RB-yə köçürülür); birbaşa RB-yə ödəyəndən — <label style="display:inline">${"<"}input id="dRbPct" class="num" inputmode="decimal" style="width:52px;text-align:right;padding:2px 4px" value="${duesRbPct()}">%</label> (RB-nin geri qaytardığı orta pay; dəyişib Enter basın). Üzvlük haqqı — maaşdan tutulan ${DUES_RATE}%. Rəqəmlər <b>Hesabatdan</b> gəlir, burada dəyişdirilmir: birbaşa RB-yə ödəyənlər — Hesabat → RB-yə ayırmalar → «2. Respublika Birliyi ilə 100% hesablaşma»; RK-ya ödəyənlər — «Üzvlük haqqı — birbaşa (ilk HİT-lardan)» mədaxilləri.</p>`;
  if(S.view==="y"){const rows=duesRows(D),ms=MONTHS.map((_,i)=>`${y}-${String(i+1).padStart(2,"0")}`);let n=0;const YK=S.yk!=="a";
    const val=(m,id)=>{const v=D.out[m]?.[id];return!v?{x:0,ap:false}:YK?(q=>({x:q.k,ap:q.ap}))(duesKeep(D,m,v)):{x:v.a,ap:false}};
    const cell=(v,c="",ap=false)=>`<td class="n${c}"${ap?` style="font-style:italic;color:#777" title="təxmini — RB-dən mədaxil hələ yazılmayıb"`:""}>${v?(ap?"≈":"")+duesMoney(v):""}</td>`;
    const tot=ms.map(m=>duesSum(rows.map(r=>val(m,r.id).x)));
    return`<section class="card printable" data-ptitle="Üzvlük haqqı (maaşdan ${DUES_RATE}%) — ${y}"><h2>${y}-ci il: ${YK?"hər təşkilatdan RK-da qalan":`ilk təşkilatlardan üzvlük haqqı (maaşdan ${DUES_RATE}%)`}</h2>${tools}<div class="reg-tools"><button class="btn${YK?" primary":""}" type="button" id="dYk" data-v="k">RK-da qalan</button><button class="btn${YK?"":" primary"}" type="button" id="dYa" data-v="a">Üzvlük haqqı (${DUES_RATE}%)</button></div>${noSrc}${unH}
      <div class="dues-wrap"><table class="reg dues-y"><thead><tr><th>Təşkilat</th>${MONTHS.map((m,i)=>`<th class="n"><button type="button" class="dues-m" data-m="${ms[i]}" title="${duesCap(m)} ayını aç">${duesCap(m).slice(0,3)}</button></th>`).join("")}<th class="n">Cəmi</th></tr></thead>
      <tbody>${rows.map(r=>{const V=ms.map(m=>val(m,r.id)),vals=V.map(q=>q.x);return`<tr><td>${r.num?++n+". ":""}${esc(r.name)}</td>${V.map(q=>cell(q.x,"",q.ap)).join("")}${cell(duesSum(vals)," b",V.some(q=>q.ap))}</tr>`}).join("")}
      <tr class="dues-t"><td>Cəmi</td>${tot.map(v=>cell(v)).join("")}${cell(duesSum(tot))}</tr></tbody></table></div>${hint}</section>`}
  const rows=duesRows(D),M=D.out[S.m]||{};let n=0,anyAp=false;const T={a:[],k:[]};
  const body=rows.map(r=>{const v=M[r.id],a=v?v.a:0,q=duesKeep(D,S.m,v);T.a.push(a);T.k.push(q.k);if(q.ap&&q.k)anyAp=true;
    return`<tr><td>${r.num?++n:""}</td><td>${esc(r.name)}</td><td class="n">${a?duesMoney(a):"—"}</td><td class="n"${q.ap?` style="font-style:italic;color:#777" title="təxmini — RB-dən mədaxil hələ yazılmayıb"`:""}><b>${q.k?(q.ap?"≈":"")+duesMoney(q.k):""}</b></td></tr>`}).join("");
  return`<section class="card printable" data-ptitle="Üzvlük haqqı — ${duesCap(MONTHS[mi])} ${y}"><h2>${duesCap(MONTHS[mi])} ${y}: ilk təşkilatlardan üzvlük haqqı (maaşdan ${DUES_RATE}%)</h2>${tools}${noSrc}${unH}
    <div class="dues-wrap"><table class="reg dues-m-t"><thead><tr><th>№</th><th>Təşkilat</th><th class="n">Üzvlük haqqı (${DUES_RATE}%), ₼</th><th class="n">RK-da qalan, ₼</th></tr></thead>
    <tbody>${body}<tr class="dues-t"><td></td><td>Cəmi</td><td class="n">${duesMoney(duesSum(T.a))}</td><td class="n">${anyAp?"≈":""}${duesMoney(duesSum(T.k))}</td></tr></tbody></table></div>${hint}</section>`}
function bindDues(){const S=duesState(),go=m=>{S.m=m;render()};
  const shift=d=>{const dt=new Date(Date.UTC(+S.m.slice(0,4),+S.m.slice(5)-1+d,1));go(dt.toISOString().slice(0,7))};
  $("#dPrev")?.addEventListener("click",()=>shift(-1));$("#dNext")?.addEventListener("click",()=>shift(1));
  $("#dMon")?.addEventListener("change",e=>go(`${S.m.slice(0,4)}-${String(+e.target.value+1).padStart(2,"0")}`));
  $("#dYear").onchange=e=>go(`${e.target.value}-${S.m.slice(5)}`);
  $("#dView").onclick=()=>{S.view=S.view==="m"?"y":"m";render()};
  $$("#view .dues-m").forEach(b=>b.onclick=()=>{S.view="m";go(b.dataset.m)});
  [$("#dYk"),$("#dYa")].forEach(b=>b&&(b.onclick=()=>{S.yk=b.dataset.v;render()}));
  const rp=$("#dRbPct");if(rp){rp.onchange=()=>{const v=Number(String(rp.value).replace(",","."));if(!isFinite(v)||v<0||v>100){toast("0–100 arası faiz yazın");rp.value=duesRbPct();return}if(!guard())return;DB.duesRbPct=v;if(persist()){toast(`Birbaşa RB-yə ödəyənlərdən RK-da qalan: ${v}%`);render()}};rp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();rp.blur()}}}
  $$("#view .dues-map").forEach(sel=>sel.onchange=()=>{if(!sel.value||!guard())return;DB.duesMap=DB.duesMap||{};DB.duesMap[sel.dataset.n]=sel.value;if(persist()){toast("Bağlandı");render()}});
  $("#dXl").onclick=()=>{const y=S.m.slice(0,4),D=duesData(y),rows=duesRows(D),ms=MONTHS.map((_,i)=>`${y}-${String(i+1).padStart(2,"0")}`),hd=["Təşkilat",...MONTHS.map(duesCap),"Cəmi"];
    const sheet=(name,title,f)=>{const R=rows.map(r=>{const a=ms.map(m=>{const v=D.out[m]?.[r.id];return v?f(Object.assign({},v,{_m:m})):""});return[r.name,...a,duesSum(a)]});
      const T=["Cəmi",...hd.slice(1).map((_,i)=>duesSum(R.map(x=>x[i+1])))];return{name,title,head:hd,rows:[...R,T],w:[40,...hd.slice(1).map(()=>11)]}};
    exportSheets([sheet("RK-da qalan",`${y}: hər təşkilatdan RK-da qalan (orta hesabla: RK-ya ödəyəndən ${Math.round((1-D.p40)*100)}%, RB-yə ödəyəndən ${duesRbPct()}%), manat`,v=>duesKeep(D,v._m,v).k),sheet("Üzvlük haqqı",`${y}: ilk təşkilatlardan üzvlük haqqı (maaşdan ${DUES_RATE}%), manat`,v=>v.a)],`Üzvlük haqqı ${y}`)}}
window.addEventListener("storage",e=>{if(e.key==="hm_dues"&&document.querySelector("#view .dues-wrap"))render()});

/* ================= render ================= */

/* ================= Ərizə və məktublar (RB «Müraciətlərin reyestri» forması ilə) =================
   Yeniləmə 46: hər şey bir dəfə yazılır.
   • RB xanaları əsas sahələrdən özü hesablanır (Kimdən, üzvlük, sosial status, mövzu, gecikmə, icraçı…).
     Yalnız əl ilə dəyişdirilən RB xanası ayrıca saxlanır (rec.gfo) — qalanları həmişə təzə hesablanır.
   • «Nəticə» RB-nin «İcra xarakteri», «İcra olunub?», «İcra tarixi», «İcra nəticəsi», «Yönləndirilib?» xanalarını özü doldurur.
   • Hesabatda (HİK-maliyyə) maddi yardım yazılanda həmin şəxsin baxılan ərizəsi özü «Maddi yardım verildi» olur. */
const GFO={"KOM": ["Abşeron rayon komitəsi MİHİ", "Ağcabədi rayon komitəsi MİHİ", "Ağdam rayon komitəsi MİHİ", "Ağdaş rayon komitəsi MİHİ", "Ağstafa rayon komitəsi MİHİ", "Ağsu rayon komitəsi MİHİ", "Astara rayon komitəsi MİHİ", "Balakən rayon komitəsi MİHİ", "Bərdə rayon komitəsi MİHİ", "Beyləqan rayon komitəsi MİHİ", "Biləsuvar rayon komitəsi MİHİ", "Cəbrayıl rayon komitəsi MİHİ", "Cəlilabad rayon komitəsi MİHİ", "Daşkəsən rayon komitəsi MİHİ", "Füzuli rayon komitəsi MİHİ", "Gədəbəy rayon komitəsi MİHİ", "Gəncə şəhər komitəsi MİHİ", "Goranboy rayon komitəsi MİHİ", "Göyçay rayon komitəsi MİHİ", "Göygöl rayon komitəsi MİHİ", "Hacıqabul rayon komitəsi MİHİ", "İmişli rayon komitəsi MİHİ", "İsmayıllı rayon komitəsi MİHİ", "Kəlbəcər rayon komitəsi MİHİ", "Kürdəmir rayon komitəsi MİHİ", "Laçın rayon komitəsi MİHİ", "Lənkəran rayon komitəsi MİHİ", "Lerik rayon komitəsi MİHİ", "Masallı rayon komitəsi MİHİ", "Mingəçevir şəhər komitəsi MİHİ", "Naftalan şəhər komitəsi MİHİ", "Neftçala rayon komitəsi MİHİ", "Oğuz rayon komitəsi MİHİ", "Qax rayon komitəsi MİHİ", "Qazax rayon komitəsi MİHİ", "Qəbələ rayon komitəsi MİHİ", "Qobustan rayon komitəsi MİHİ", "Quba rayon komitəsi MİHİ", "Qubadlı rayon komitəsi MİHİ", "Qusar rayon komitəsi MİHİ", "Saatlı rayon komitəsi MİHİ", "Sabirabad rayon komitəsi MİHİ", "Şabran rayon komitəsi MİHİ", "Salyan rayon komitəsi MİHİ", "Şamaxı rayon komitəsi MİHİ", "Samux rayon komitəsi MİHİ", "Şəki şəhər komitəsi MİHİ", "Şəmkir rayon komitəsi MİHİ", "Şirvan şəhər komitəsi MİHİ", "Siyəzən rayon komitəsi MİHİ", "Sumqayıt şəhər komitəsi MİHİ", "Şuşa rayon komitəsi MİHİ", "Tərtər rayon komitəsi MİHİ", "Tovuz rayon komitəsi MİHİ", "Ucar rayon komitəsi MİHİ", "Xaçmaz rayon komitəsi MİHİ", "Xızı rayon komitəsi MİHİ", "Xocalı rayon komitəsi MİHİ", "Xocavənd rayon komitəsi MİHİ", "Yardımlı rayon komitəsi MİHİ", "Yevlax rayon komitəsi MİHİ", "Zaqatala rayon komitəsi MİHİ", "Zəngilan rayon komitəsi MİHİ", "Zərdab rayon komitəsi MİHİ"], "IQT": ["Abşeron_Xızı", "Gəncə_Daşkəsən", "Şəki_Zaqatala", "Lənkəran_Astara", "Quba_Xaçmaz", "Mərkəzi_Aran", "Qarabağ", "Şərqi_Zəngəzur", "Dağlıq_Şirvan", "Naxçıvan", "Bakı", "Qazax_Tovuz", "Mil_Muğan", "Şirvan_Salyan", "Qeyd_olunmayıb"], "RAY": ["Abşeron", "Ağcabədi", "Ağdam", "Ağdərə", "Ağdaş", "Ağstafa", "Ağsu", "Astara", "Babək", "Balakən", "Bərdə", "Beyləqan", "Biləsuvar", "Binəqədi", "Cəbrayıl", "Culfa", "Cəlilabad", "Daşkəsən", "Füzuli", "Goranboy", "Göyçay", "Göygöl", "Gədəbəy", "Gəncə", "Hacıqabul", "Xaçmaz", "Xankəndi", "Xocalı", "Xocavənd", "Xırdalan", "Xızı", "Xətai", "Xəzər", "İmişli", "İsmayıllı", "Kəlbəcər", "Kəngərli", "Kürdəmir", "Laçın", "Lerik", "Lənkəran", "Masallı", "Mingəçevir", "Naftalan", "Naxçıvan", "Neftçala", "Nizami", "Nərimanov", "Nəsimi", "Oğuz", "Ordubad", "Pirallahı", "Qax", "Qazax", "Qaradağ", "Qobustan", "Quba", "Qubadlı", "Qusar", "Qəbələ", "Sabirabad", "Sabunçu", "Saatlı", "Salyan", "Samux", "Siyəzən", "Sumqayıt", "Suraxanı", "Sədərək", "Şabran", "Şahbuz", "Şamaxı", "Şirvan şəhəri", "Şuşa", "Şəki", "Şəmkir", "Şərur", "Tovuz", "Tərtər", "Ucar", "Yardımlı", "Yasamal", "Yevlax", "Zaqatala", "Zəngilan", "Zərdab"], "L_EXEC": ["Məlumat üçün", "İcra üçün"], "L_TYPE": ["Ərizə", "Şikayət", "Təklif"], "L_FORM": ["İlkin", "Təkrar", "Eyni məzmunlu"], "L_APPL": ["Vətəndaş (Üzv olan)", "Vətəndaş (Üzv olmayan)", "Üzvlük müəyyən deyil", "Digər"], "L_GOV": ["Az.Resp. PA.", "Az.Resp. MM.", "Az.Resp. NK.", "Az.Resp. Konst.Məhkəmə.", "Az.Resp. Ali Məhkəmə", "Digər təşkilatlardan", "AHİK-dən", "Vətəndaşdan"], "L_SOC": ["Əlil", "Şəhid ailəsi", "Qazi", "Yoxdur", "Müəyyən olunmamış"], "L_TOPIC": ["Əmək_hüquqlarının_pozulması", "Maddi_yardımın_verilməsi", "Yollayışların_verilməsi", "Əmək_münasibətləri_ilə_bağlı", "Üzvlüklə_bağlı", "Tabe_təşkilatların_fəaliyyəti_ilə_bağlı", "Üzv_təşkilatların_fəaliyyəti_ilə_bağlı", "Digər"], "L_CHAN": ["Məktub", "Elektron məktub", "Telefon (Q/X)", "Teleqram", "Faks", "Digər", "Poçt (Kuryer)", "Əlbəəl", "RSD"], "L_RES": ["Həll olunub", "Qismən təmin edilib", "Rədd edilib (əsassız sayılıb)", "Müvafiq izahat verilib", "Dövlət proqramlarında icrası nəzərdə tutulub", "Aidiyyəti üzrə müraciət etmələri tövsiyə olunmuş", "Baxılmaq üçün aidiyyəti təşkilatlara göndərilib", "Baxılmamış saxlanılıb", "İcradadır"], "L_REDIR": ["Dövlət Miqrasiya Xidməti", "Elm və Təhsil Nazirliyi", "Mədəniyyət Nazirliyi", "Milli Arxiv İdarəsi", "Müdafiə Sənayesi Nazirliyi", "Daxili İşlər Nazirliyi", "Diasporla İş üzrə Dövlət Komitəsi", "Dini Qurumlarla İş üzrə Dövlət Komitəsi", "Dövlət Gömrük Komitəsi", "Dövlət Sərhəd Xidməti", "Dövlət Statistika Komitəsi", "Dövlət Şəhərsalma və Arxitektura Komitəsi", "Dövlət Təhlükəsizliyi Xidməti", "Ədliyyə Nazirliyi", "Ekologiya və Təbii Sərvətlər Nazirliyi", "Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi", "Energetika Nazirliyi", "Gənclər və İdman Nazirliyi", "Kənd Təsərrüfatı Nazirliyi", "MaliyyəNazirliyi", "MüdafiəNazirliyi", "Qaçqınlarınvə Məcburi Köçkünlərin işləri Üzrə Dövlət Komitəsi", "QidaTəhlükəsizliyiAgentliyi", "Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi", "Səfərbərlik və Hərbi Xidmətə Çağırış Üzrə Dövlət Xidməti", "Səhiyyə Nazirliyi", "Xarici İşlər Nazirliyi", "Xüsusi Dövlət Mühafizə Xidməti", "Fövqaladə Hallar Nazirliyi", "Azərbaycan Dövlət Su Ehtiyatları Agentliyi", "Dövlət Vergi Xidməti", "Kiçikvə Orta Biznesin İnkişafı Agentliyi", "Əmlak Məsələləri Dövlət Xidməti", "Baş Prokurorluq", "Dövlət Reklam Agentliyi", "İcbari Tibbi Sığorta üzrə Dövlət Agentliyi", "TƏBİB", "Antiinhisar və İstehlak Bazarına Nəzarət Dövlət Agentliyi", "Bakı Şəhər İcra Hakimiyyəti", "Mərkəzi Bank", "Digər"]};
const GF_LET="e/1FAIpQLSc4bbSldYR4z6OYbSZpJAfgFivOU3pgUluSGwn01gjcNQRuqQ";
const GF_DEF={kom:"Şəmkir rayon komitəsi MİHİ",iqt:"Qazax_Tovuz",ray:"Şəmkir",resp:"",tel:""};
const gfCfg=()=>({...GF_DEF,...(DB.gf||{})});
const YN=["Bəli","Xeyr"];
const L_CHAN_OPTS=[["Əlbəəl","Əlbəəl"],["Elektron məktub","Elektron"],["Poçt (Kuryer)","Poçt"],["Telefon (Q/X)","Telefon"]];
const gopt=(arr,v,ph)=>(ph!==undefined?`<option value="">${esc(ph)}</option>`:"")+arr.map(x=>`<option${x===v?" selected":""}>${esc(x)}</option>`).join("");
const gopt2=(pairs,v)=>pairs.map(([k,t])=>`<option value="${esc(k)}"${k===v?" selected":""}>${esc(t)}</option>`).join("")+(v&&!pairs.some(([k])=>k===v)?`<option selected>${esc(v)}</option>`:"");
function gfLink(pairs){const p=new URLSearchParams(),M=gfxMap("let");p.set("usp","pp_url");for(let[k,v]of pairs){if(v===undefined||v===null||v==="")continue;if(M){k=M[k];if(!k)continue}p.append("entry."+k,String(v))}
  return`https://docs.google.com/forms/d/${gfxId("let")}/viewform?${p.toString()}`}
/* ================= Formaların linkləri (yeniləmə 55): RB linki dəyişəndə istifadəçi özü yeni linki verir =================
   Yeni formanın sualları oxunur (formRead), köhnə xanalar sualların adına görə yeni xanalarla uyğunlaşdırılır.
   Hesabatın formaları (aid, sd) localStorage «ht_gfforms» ilə Hesabata ötürülür. */
const GFX={
  let:{t:"Təşkilat və Vətəndaş müraciətləri",w:"Ərizə və məktublar, RB növbəsi",def:GF_LET,f:[
    [1261436718,3,"Sədri olduğunuz Rayon / Şəhər komitəsini seçin","Rayon komitəsi"],[541207369,2,"Hesabat dövründə daxil olan sənəd var?","Sənəd varmı"],
    [1836694870,9,"Daxil olduğu tarix","Daxil olma tarixi"],[1184053138,2,"Müraciətin icra xarakteri","İcra xarakteri"],
    [1796112804,0,"Müraciətin tərəfinizdən qeydiyyata alındığı nömrə","Qeydiyyat №"],[1171862990,0,"Müraciətə cavab verilən sənədin nömrəsi (Varsa)","Cavab sənədinin №"],
    [1858809159,0,"Daxil olan müraciətin üzərindəki nömrəsi (Varsa)","Müraciətin üzərindəki №"],[508904544,2,"Müraciətin növü","Növü"],
    [895438845,2,"Müraciətin daxil olub Təşkilat və ya Vətəndaş tərəfindən","Kimdən daxil olub"],[959870274,0,"Müraciətin daxil olduğu təşkilatın adını qeyd edin","Təşkilatın adı"],
    [1805540356,0,"Müraciət ünvanlayan vətəndaşın Adını Soyadını Ata adını qeyd edin","Vətəndaşın A.S.A."],[1117940643,0,"Müraciət ünvanlayan vətəndaşın işlədiyi qurumun adını qeyd edin","Vətəndaşın iş yeri"],
    [839151805,2,"Müraciətin forması","Müraciətin forması"],[1870792035,0,"Eyni məzmunlu müraciətin (ilkin daxil olan sənədin) nömrəsi","Eyni məzmunlu müraciətin №"],
    [1805195862,2,"Müraciət edən haqqında məlumat","Müraciət edən"],[1355920833,2,"Dövlət Orqanını adı (HİT-ə baxılmaq üçün müraciəti ünvanlayan Dövlət Orqanı)","Dövlət orqanı"],
    [1968140404,2,"Müraciət edənin sosial statusu","Sosial status"],[536973363,2,"Müraciətin mövzusu (mahiyyəti)","Mövzu"],
    [1803198737,2,"Müraciətin daxil olduğu Iqtisadi rayon","İqtisadi rayon"],[496982106,3,"Müraciətin daxil olduğu şəhər/rayon","Rayon / şəhər"],
    [1465693307,2,"Müraciətin daxil olduğu kanal","Kanal"],[940296090,1,"Müraciətin qısa məzmunu və tələbi","Qısa məzmun"],
    [1907193013,9,"Son icra tarixi","Son icra tarixi"],[1035690461,2,"Sənədin icrası Uzadılıbmı?","Uzadılıbmı"],[422074987,9,"Uzadılmış icra tarixi","Uzadılmış icra tarixi"],
    [1645583521,2,"Sənəd icra olunubmu?","İcra olunubmu"],[1845496876,9,"İcra olunduğu tarix","İcra tarixi"],[238999008,2,"Sənədin icrası gecikibmi?","Gecikibmi"],
    [1878988137,0,"Gecikmə varsa səbəbini qısa formada (sənəd gecikibsə)","Gecikmənin səbəbi"],[570982102,0,"Sənədin İcraçısının Adı Soyadı Ata adı","İcraçı"],
    [365151360,2,"İcra nəticəsi","İcra nəticəsi"],[1694223730,2,"Sənəd baxılmaq üçün digər quruma yönləndirilibmi?","Yönləndirilibmi"],
    [1875116610,2,"Sənəd yönləndirilmiş qurumu seçin","Yönləndirilmiş qurum"],[576664805,1,"Qeyd (Varsa)","Qeyd"]]},
  aid:{t:"Maddi yardım reyestri",w:"Hesabat → Maddi yardım",def:"e/1FAIpQLSc0VvvLxZnvUHndxem3Zj29Ws7qSgVMfqg6M66mgoZfAogn_A",f:[
    [1939611843,null,"Sədri olduğunuz Rayon / Şəhər komitəsini seçin","Rayon komitəsi",/komitə/],[1574752793,null,"Komitənin statusu","Status (Şəhər/Rayon/İlk)",/status|səviyyə/],
    [1620127740,null,"Maddi yardımın verilmə əsası","Əsas",/əsas|təşəbbüs/],[857251659,null,"Maddi yardım alan şəxsin soyadı adı atasının adı","Alanın A.S.A.",/soyad|ata ?ad/],
    [1758916841,null,"Cinsi","Cinsi",/cins/],[499566886,9,"Doğum tarixi","Doğum tarixi",/doğum|təvəllüd/],[634560310,null,"FİN kodu","FİN",/\bfin\b|fərdi identifik/],
    [1737834263,null,"Həmkarlar ittifaqı üzvüdürmü","Üzvlük",/üzv/],[1821568140,null,"İşlədiyi müəssisə təşkilatın adı","İş yeri",/müəssisə|iş yeri|işlədiyi/],
    [1520630494,null,"Vəzifəsi","Vəzifə",/vəzifə/],[8382289,9,"Müraciət tarixi","Müraciət tarixi",/müraciət/],[756085820,null,"Müraciətin nömrəsi","Müraciətin №",/nömrə|№/],
    [2059320186,null,"Maddi yardımın səbəbi","Səbəb",/səbəb/],[2024510151,null,"Səbəbin qısa izahı","İzah",/izah|məzmun/],[616281675,null,"Təsdiqedici sənədlər","Sənədlər",/sənəd/],
    [1874737903,null,"Maddi yardımın məbləği AZN","Məbləğ",/məbləğ|azn|manat/],[1899185917,null,"Maliyyə mənbəyi","Mənbə",/mənbə|vəsait/],
    [654176471,9,"Qərar tarixi","Qərar tarixi",/qərar|protokol/],[1723986893,9,"Ödəniş tarixi","Ödəniş tarixi",/ödəniş|verilmə|verildiyi/],
    [471159671,null,"Ödəniş forması","Ödəniş forması",/ödəniş|nağd|köçürmə/],[564085939,null,"Qərar verən orqan","Qərar verən orqan",/orqan|heyət|komissiya/],
    [501498966,0,"Maddi yardım alan şəxsin Həmkarlar İttifaqı təşkilatında vəzifəsi (varsa)","HİT vəzifəsi",/ittifaqı təşkilatında vəzifə/]]},
  sd:{t:"Sosial Dəstək reyestri",w:"Hesabat → Sosial dəstək",def:"e/1FAIpQLSdAO9aKHEtj01XGz7A2NzSdS2wh-R-1NVn_Q3PvPDLrgW0kGA",f:[
    [787747936,null,"Sədri olduğunuz Rayon / Şəhər komitəsini seçin","Rayon komitəsi",/komitə/],[941321339,null,"Sosial dəstək olubmu","Dəstək olubmu",/olubmu|olub mu|varmı/],
    [988617397,null,"Sosial dəstəyin səbəbi","Səbəb",/səbəb/],[1238758205,null,"Sosial dəstəyin növü","Növ",/növ/],[1373277107,null,"Geniş izah","Geniş izah",/izah/],
    [591431937,null,"Dəstəyin tipi Fərdi Qrup","Tip (Fərdi/Qrup)",/tip|fərdi.*qrup/],[760711123,null,"Fərdi şəxsin soyadı adı atasının adı","Şəxsin A.S.A.",/soyad|ata ?ad|a\.?s\.?a/],
    [199794161,null,"Qrup təşkilatın adı","Təşkilatın adı",/təşkilat/],[1796061124,null,"Dəstək göstərilən şəxs sayı","Şəxs sayı",/say/],
    [1916592443,null,"Dəstəyin dəyəri AZN","Dəyər (AZN)",/dəyər|məbləğ|azn/],[1765828656,null,"Bakı şəhəri rayonlar","Bakı rayonu",/bakı/],
    [332334897,null,"İqtisadi rayon","İqtisadi rayon",/iqtisadi/],[2113315567,null,"Şəhər rayon","Rayon / şəhər",/(şəhər|rayon)/],
    [1754570462,9,"Verilmə tarixi","Verilmə tarixi",/tarix/],[946154358,null,"Əlaqə nömrəsi","Əlaqə nömrəsi",/əlaqə|telefon/],
    [1272960173,null,"Cavabdeh şəxsin adı soyadı ata adı","Cavabdeh şəxs",/cavabdeh|məsul/],[1385621108,null,"Qeyd","Qeyd",/^qeyd/]]},
  /* yeniləmə 93 (02.12): RB «Ümumi hesabatlıq reyestri»ni YENİ forma ilə əvəz edib (köhnə …Sfsr70kI… bağlıdır). Yeni forma — düzəliş forması:
     düzəlişin növü (1 üzv sayı / 2 HİK sədri / 3 ləğv / 4 yeni təşkilat) + RB-nin 721 təşkilatlıq «sıra» siyahısı. Xanalar 02.12 built-in browser ilə oxundu. */
  gh:{t:"Ümumi hesabatlıq reyestri",w:"İlk təşkilatlar: sədr, üzv sayı, ləğv, yeni təşkilat",def:"e/1FAIpQLSe98x5z2YdAki8wxoXef199cEGyp3ZFdDmTz7BaDFzDVtjzuA",f:[
    [433432389,2,"Düzəlişin növünü seçin","Düzəlişin növü",/düzəlişin növü/],[2052864362,3,"Düzəliş etmək istədiyiniz sıranı seçin","Sıra (üzv sayı)",/sıranı seçin/],
    [1559492051,0,"Sahə üzrə işləyənələrin sayı","İşləyənlərin sayı",/işləyən/],[376303089,0,"Həmkarlar ittifaqları üzvlərinin sayı","Üzvlərin sayı",/üzvlərinin sayı/],
    [1665142845,3,"Düzəliş etmək istədiyiniz sıranı seçin","Sıra (sədr)",/sıranı seçin/],[296467794,0,"Rəhbəri","Rəhbər",/^rəhbəri$/],[233633779,3,"Cins","Cins",/^cins/],
    [2012879901,0,"Rəhbər-Doğum tarixi","Rəhbərin doğum tarixi",/doğum/],[278642966,3,"Rəhbərin iş əsasları (ödənişli və ya ictimai)","İş əsası",/iş əsas/],
    [1743717853,0,"Rəhbərin əlaqə nömrəsi (iş)","Telefon (iş)",/nömrəsi \(iş\)|nömrəsi iş/],[1022468427,0,"Rəhbərin əlaqə nömrəsi mobil","Telefon (mobil)",/mobil/],
    [106906703,3,"Düzəliş etmək istədiyiniz sıranı seçin","Sıra (ləğv)",/sıranı seçin/],[1645835497,0,"Təşkilatın ləğv olunma tarixi (gün, ay,il)","Ləğv tarixi",/ləğv olunma tarixi/],
    [556719603,0,"İlk-Hİ Təşkilatın Adı","Yeni təşkilatın adı",/ilk.*təşkilatın adı/]]},
  /* yeniləmə 75: «İşdən azad edilmiş Hİ üzvlərinin reyestri» (25.11 oxundu, Vahid formadakı link). Mənbə: Üzvlər → Xaric olunanlar */
  /* yeniləmə 91: 30.11 built-in browser ilə oxundu (FB_PUBLIC_LOAD_DATA_) */
  tl:{t:"Təlim, kurs, seminarlarda iştirak",w:"Tədbirlər planı → Təlimlər",def:"e/1FAIpQLSfAvFfsrjhfaWQcHxJjmAS66xhfjBFU-b7tE-_dZWx7Kmg6OA",f:[
    [1699861456,3,"Sədri olduğunuz Rayon / Şəhər komitəsini seçin","Rayon komitəsi",/komitə/],[1130563132,0,"Sədrin adı soyadı ata adı","Sədr",/sədrin/],[1557149711,0,"Əlaqə nömrəniz","Əlaqə nömrəsi",/əlaqə/],
    [1867230415,2,"Hesabat dövründə siz tərəfdən üzvlər üçün kurs, təlim, seminar və s. təşkil olunubmu?","Təşkil olunubmu",/təşkil olunubmu/],[940515320,0,"Tədbirdə iştirak etmiş HİT üzvünün adı, soyadı, atasının adı","İştirakçı",/iştirak etmiş/],
    [1849343313,2,"İştirakçının cinsi","Cinsi",/cins/],[128492276,9,"İştirakçının doğum tarixi","Doğum tarixi",/doğum/],[167494225,0,"İşlədiyi təşkilatın adı","İş yeri",/təşkilatın adı/],[737237578,0,"İşlədiyi təşkilatda vəzifəsi","Vəzifə",/təşkilatda vəzifəsi/],
    [435834551,0,"Həmkarlar İttifaqı təşkilatında vəzifəsi (varsa)","HİT vəzifəsi",/ittifaqı təşkilatında vəzifə/],[238978758,9,"Həmkarlar İttifaqı təşkilatında fəaliyyətə başlama tarixi (varsa)","Başlama tarixi (HİT)",/başlama tarixi \(varsa/],
    [389059224,0,"İştirak etdiyi tədbirin adı","Tədbirin adı",/tədbirin adı/],[696486706,2,"Tədbirin formatı","Format",/formatı/],[1249018785,2,"Tədbirin növü","Növ",/növü/],[64439773,1,"Tədbirin (kursun, təlimin, seminarın və s.) mövzusu","Mövzu",/mövzusu/],
    [1685262233,9,"Tədbirin (kursun, təlimin, seminarın və s.) başlama tarixi","Başlama",/başlama tarixi/],[1731545598,9,"Tədbirin (kursun, təlimin, seminarın və s.) bitmə tarixi","Bitmə",/bitmə/],
    [495313739,0,"Tədbirin (kursun, təlimin, seminarın və s.) keçirildiyi ölkə","Ölkə",/ölkə/],[576705605,2,"Tədbirin (kursun, təlimin, seminarın və s.) Keçirildiyi yer-Rayon/Şəhər","Rayon/şəhər",/rayon\/şəhər/],
    [1169266963,0,"Təşkilatçı","Təşkilatçı",/təşkilatçı/],[1268138739,2,"İştirak forması","İştirak forması",/iştirak forması/],[498526515,2,"Sertifikat (Bəli/Xeyr)","Sertifikat",/^sertifikat \(/],
    [736821411,2,"Sertifikatın növü (Varsa)","Sertifikatın növü",/sertifikatın növü/],[256374272,2,"İştirakın məqsədi","Məqsəd",/məqsəd/],[1821416031,2,"Tədbirin nəticəsi","Nəticə",/nəticə/],
    [514555206,2,"Xərclərin qarşılanması","Xərclər",/xərc/],[1591500991,1,"Qeyd","Qeyd",/^qeyd/]]},
  rv:{t:"Rəhbər Vəzifələr Reyestri",w:"İlk təşkilatlar → sədrlər",def:"e/1FAIpQLSeysYTkYcO5l0Th4zFJ_cMar-gpBwZX8HjqGmNCTB_CyMsaxg",f:[
    [713304493,3,"Rayon, Şəhər - Hİ Təşkilatın Adı","Rayon komitəsi",/təşkilatın adı/],[1069722245,0,"Müəssisənin / Təşkilatın üzv sayını qeyd edin","Üzv sayı",/üzv sayı/],[1402286295,0,"Əlaqə nömrəniz","Əlaqə nömrəsi",/əlaqə/],
    [1600183254,0,"Sədrin adı, soyadı, atasının adı","Sədr",/sədrin adı/],[1887682025,9,"Doğum tarixi","Doğum tarixi",/doğum/],[494418182,2,"Cinsi","Cinsi",/cins/],[2119903290,2,"Təhsil səviyyəsi","Təhsil",/təhsil/],
    [277644802,0,"İşlədiyi müəssisənin / təşkilatın adı","İş yeri",/işlədiyi müəssisənin/],[14550544,0,"İşlədiyi müəssisədə/təşkilatda vəzifəsi","Vəzifə",/müəssisədə\/təşkilatda vəzifə/],[1748376759,2,"HİT-də tutduğu vəzifə","HİT vəzifəsi",/tutduğu vəzifə/],
    [323970053,0,"Neçə dəfə sədr vəzifəsinə seçilmisiniz?","Neçə dəfə",/neçə dəfə/],[325643793,0,"Sədr seçildiyiniz illər","İllər",/seçildiyiniz illər/],[218693797,9,"Sədr seçildiyiniz son tarixi qeyd edin","Son seçilmə",/son tarix/],
    [1867760387,2,"HİT-də rəhbər vəzifəlinin iş əsasları (ödənişli və ya ictimai)","İş əsası",/iş əsasları/],[1890184351,2,"Əlillik statusu","Əlillik",/^əlillik/],[1339251955,2,"Şəhid ailəsi statusu","Şəhid ailəsi",/şəhid/],
    [903155332,2,"Veteran statusu","Veteran",/veteran/],[1850586921,2,"Aztəminatlı ailə","Aztəminatlı",/aztəminat/],[1982136230,2,"Müharibə əlilliyi","Müharibə əlilliyi",/müharibə/],
    [1743543078,2,"Ünvanlı Dövlət Sosial Yardım alan","Ünvanlı yardım",/ünvanlı/],[263039322,2,"Yaşa görə pensiya və ya müavinət","Pensiya",/pensiya/]]},
  out:{t:"İşdən azad edilmiş Hİ üzvlərinin reyestri",w:"Üzvlər → Xaric olunanlar",def:"e/1FAIpQLScH7j428U01NhroFqmtcb1nLBYarJwG40qE1DwZOtepHdAjyA",f:[
    [1485710170,3,"Sədri olduğunuz Rayon / Şəhər komitəsini seçin","Rayon komitəsi",/komitə/],[2106465526,2,"Hesabat dövründə üzvlər arasında işdən azad olunan var?","İşdən azad olunan varmı",/azad olunan var/],
    [1074532478,0,"Üzvün - adı, soyadı və atasının adı","Ad, soyad, ata adı",/soyad|ata/],[569713268,2,"Üzvün cinsi","Cinsi",/cins/],[820653553,9,"Üzvün doğum tarixi","Doğum tarixi",/doğum/],
    [943420655,2,"Təhsil səviyyəsi","Təhsil",/təhsil/],[1857317640,0,"İşlədiyi müəssisə/təşkilatın adı","İş yeri",/təşkilatın adı/],[2977097,0,"İşlədiyi müəssisə/təşkilatda vəzifəsi","Vəzifə",/vəzifə/],
    [446763160,2,"İşdən çıxarılma ilə bağlı işə götürənin həmkarlar ittifaqına müraciəti Var/Yoxdur","İşəgötürənin müraciəti",/müraciəti/],
    [1217131807,9,"İşdən azadedilmə tarixi","Azadedilmə tarixi",/azadedilmə tarix|azad edilmə tarix/],[1077147940,3,"İşdən azadedilmə əsası (ƏM maddəsi)","ƏM maddəsi",/əsas/],
    [1854375669,3,"İşə xitam verilmə səbəbi","Xitam səbəbi",/xitam/],[360181523,2,"Əlillik statusu","Əlillik",/^əlillik/],[1670277439,2,"Şəhid ailəsi statusu","Şəhid ailəsi",/şəhid/],
    [808841329,2,"Veteran statusu","Veteran",/veteran/],[952171479,2,"Aztəminatlı ailə","Aztəminatlı",/aztəminat/],[1539225008,2,"Müharibə əlilliyi","Müharibə əlilliyi",/müharibə/],
    [773772041,2,"Ünvanlı Dövlət Sosial Yardım alan","Ünvanlı yardım",/ünvanlı/],[651370814,2,"Yaşa görə pensiya və ya müavinət","Pensiya",/pensiya/]]}};
const gfxGet=k=>(DB.gfForms&&DB.gfForms[k])||null;
const gfxId=k=>{const o=gfxGet(k);return o&&o.id?o.id:GFX[k].def};
const gfxMap=k=>{const o=gfxGet(k);return o&&o.map?o.map:null};
const gxN=s=>String(s||"").toLocaleLowerCase("az").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const gxT=s=>[...new Set(gxN(s).split(" ").filter(w=>w.length>2&&!/^(varsa|edin|seçin|üçün|olan)$/.test(w)).map(w=>w.slice(0,5)))];
const gxDice=(A,B)=>{if(!A.length||!B.length)return 0;const S=new Set(B);return 2*A.filter(w=>S.has(w)).length/(A.length+B.length)};
/* Google Forms FB_PUBLIC_LOAD_DATA_ → suallar */
function gxItems(d){return((d&&d[1]&&d[1][1])||[]).filter(it=>Array.isArray(it[4])&&it[4][0]&&it[4][0][0]).map(it=>({e:+it[4][0][0],ty:it[3],t:String(it[1]||"")}))}
function gxMatch(spec,items){const P=[];
  for(const[e,ty,t,lab,re]of spec.f){const A=gxT(t),nt=gxN(t);
    for(const it of items){if(ty===9&&it.ty!==9||ty!=null&&ty!==9&&it.ty===9)continue;const n=gxN(it.t);
      let s=0;if(it.e===e)s=3;else if(n===nt)s=2;else{const dd=gxDice(A,gxT(it.t));if(dd>=0.6)s=dd;if(re&&re.test(n))s=Math.max(s,1.5)}
      if(s>0)P.push([s,e,it.e,it.t])}}
  P.sort((a,b)=>b[0]-a[0]);const map={},used=new Set(),title={};
  for(const[s,e,ne,t]of P){if(e in map||used.has(ne))continue;map[e]=ne;used.add(ne);title[e]=t}
  const miss=spec.f.filter(f=>!(f[0] in map)).map(f=>f[3]);for(const f of spec.f)if(!(f[0] in map))map[f[0]]=0;
  return{map,miss,found:spec.f.length-miss.length,total:spec.f.length,title}}
const GXS={open:false,k:null,res:null,msg:{}};
/* yeniləmə 58: köhnə EXE-də (main.js 3) formRead düzgün linki də «link deyil» sayırdı → yeni EXE lazımdır */
const gxMainOld=()=>{try{return!(HAS_API&&window.api.uiInfo&&(window.api.uiInfo().main||0)>=4)}catch(e){return true}};
const gxErr=r=>r&&r.reason==="link"&&gxMainOld()?"Proqram formanı oxuya bilmədi: bunun üçün proqramın YENİ EXE faylı lazımdır. HIK-teskilat-1.0.0 qovluğunda EXE_yarat.bat-ı işə salın, sonra yeni EXE-ni açıb yenidən yoxlayın.":(GX_ERR[r&&r.reason]||"Forma oxunmadı.");
/* ---- Vahid Hesabat Forması (yeniləmə 56): bir link → bütün formaların linkləri oradan götürülür ---- */
const GX_VAHID="https://docs.google.com/forms/d/e/1FAIpQLSdsEEjF31unVRY-xGnsRw4imm-U8spay4zzF_E-NvdIVa3ezQ/viewform";
const GX_VKEY=[[/müraciət/,"let"],[/maddi yardım/,"aid"],[/sosial dəstək/,"sd"],[/ümumi hesabat/,"gh"],[/işdən azad/,"out"],[/təlim/,"tl"],[/rəhbər/,"rv"]];
const gxVahid=()=>DB.gfVahid||GX_VAHID;
/* Vahid formanın mətnindəki <a href="…">ad</a> keçidləri */
function gxLinks(d){const out=[],seen=new Set();const walk=x=>{if(typeof x==="string"){const re=/<a\s[^>]*href="(https:\/\/(?:forms\.gle|docs\.google\.com\/forms)[^"]+)"[^>]*>([\s\S]*?)<\/a>/g;let m;
    while((m=re.exec(x))){const url=m[1].replace(/&amp;/g,"&");if(seen.has(url))continue;seen.add(url);out.push({url,text:normName(m[2].replace(/<[^>]+>/g," ").replace(/&amp;/g,"&"))})}}
  else if(Array.isArray(x))x.forEach(walk)};walk(d);return out}
const GXV={busy:false,rows:null,msg:"",at:""};
async function gxVahidCheck(auto){const raw=(!auto&&$("#gx-vahid")&&$("#gx-vahid").value.trim())||gxVahid();if(!auto)GXS.open=true;GXS.k=null;GXS.res=null;GXS.msg={};
  if(!HAS_API){GXV.msg="Formanı oxumaq yalnız kompüter proqramında işləyir.";render();return}
  if(!window.api.formRead){GXV.msg="Bunun üçün proqramın yeni EXE faylı lazımdır (EXE_yarat.bat).";render();return}
  Object.assign(GXV,{busy:true,rows:null,msg:""});if(!auto)render();
  try{const r=await window.api.formRead(raw).catch(()=>({ok:false,reason:"net"}));
    if(!r||!r.ok){GXV.msg="Vahid Hesabat Forması oxunmadı. "+gxErr(r);return}
    let d=null;try{d=JSON.parse(r.data)}catch(e){}const L=gxLinks(d);if(!L.length){GXV.msg="Bu səhifədə formaların linkləri tapılmadı. Vahid Hesabat Formasının linkini yoxlayın.";return}
    if(raw!==gxVahid()){if(raw===GX_VAHID)delete DB.gfVahid;else DB.gfVahid=raw;persist()}
    const rows=[];
    for(const l of L){const t=lc(l.text),hit=GX_VKEY.find(([re])=>re.test(t)),k=hit?hit[1]:null,row={...l,k};rows.push(row);if(!k)continue;
      const q=await window.api.formRead(l.url.replace(/\?.*$/,"")).catch(()=>({ok:false,reason:"net"}));
      if(!q||!q.ok){row.err=q&&(q.reason==="read"||q.reason==="link")?"closed":(q&&q.reason)||"net";continue} /* 59: Vahid səhifədəki link düzgündür; forma kodu tapılmırsa — bağlı formadır */
      let dd=null;try{dd=JSON.parse(q.data)}catch(e){}const items=gxItems(dd);if(!items.length){row.err="closed";continue}
      const id=(String(q.url).match(/\/forms\/d\/(e\/[\w-]+)\//)||[])[1];if(!id){row.err="link";continue}
      row.res={...gxMatch(GFX[k],items),id,url:q.url,raw:l.url,title:normName((dd&&dd[1]&&dd[1][8])||(dd&&dd[3])||"")};row.same=id===gfxId(k)&&!(GFX[k].needMap&&!gfxGet(k))}
    /* yeniləmə 73: Vahid formadan götürülən yeni linklər (xanaların ≥ yarısı uyğundursa) özü yadda saxlanır */
    const ch=rows.filter(x=>x.res&&!x.same&&x.res.found>=x.res.total/2);ch.forEach(x=>{gxSaveRes(x.k,x.res);x.same=true});
    if(ch.length){persist();toast(`Vahid formadan ${ch.length} formanın yeni linki avtomatik götürüldü`)}
    GXV.rows=rows;GXV.at=todayISO()}
  finally{GXV.busy=false;if(!auto||UI.tab==="rbf")render()}}
function gxSaveRes(k,R){DB.gfForms={...(DB.gfForms||{}),[k]:{id:R.id,url:R.url,title:R.title,map:R.map,miss:R.miss,found:R.found,total:R.total,read:todayISO()}}}
function gxVahidHTML(){const R=GXV.rows,chg=R?R.filter(x=>x.res&&!x.same&&x.res.found>=x.res.total/2):[];
  const st=x=>{if(!x.k)return`<span class="mut">proqramda hələ yoxdur</span>`;
    if(x.err)return x.err==="closed"?`<span style="color:#a14d00">forma bağlıdır — RB cavab qəbul etmir</span>`:`<span style="color:#b3261e">oxunmadı (${esc(x.err==="net"?"internet":x.err==="login"?"Google girişi tələb edir":"link səhvdir")})</span>`;
    if(x.same)return`<span style="color:#2e7d32">dəyişməyib ✓</span>`;
    return`<b style="color:#1565c0">YENİ LİNK</b> · ${x.res.found} / ${x.res.total} xana tapıldı${x.res.miss.length?` <span class="mut">(tapılmadı: ${esc(x.res.miss.join(", "))})</span>`:""}${x.res.found<x.res.total/2?` <b style="color:#b3261e">— səhv forma ola bilər, yadda saxlanmır</b>`:""}`};
  return`<div style="margin:0 0 14px;padding:10px 12px;border:1px solid var(--line);border-radius:10px">
    <b>Vahid Hesabat Forması</b> <span class="mut" style="font-size:13px">— RB-nin bütün formalarının linkləri bu səhifədədir. Proqram onları buradan özü götürür.</span>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><input id="gx-vahid" style="flex:1;min-width:240px" value="${esc(gxVahid())}">
      <button class="btn primary" type="button" id="gxVCheck"${GXV.busy?" disabled":""}>${GXV.busy?"Yoxlanır…":"Linkləri yoxla"}</button></div>
    ${GXV.msg?`<div class="form-msg err" style="display:block">${esc(GXV.msg)}</div>`:""}
    ${R?`<table style="width:100%;margin-top:8px;font-size:13px">${R.map((x,i)=>`<tr><td style="padding:3px 6px 3px 0">${esc(x.text)}</td><td style="padding:3px 0">${st(x)}</td>
        <td style="text-align:right">${x.res&&!x.same&&x.res.found>=x.res.total/2?`<button class="btn sm" type="button" data-gxv-save="${i}">Yadda saxla</button>`:""}</td></tr>`).join("")}</table>
      <div class="form-actions" style="margin-top:6px">${chg.length>1?`<button class="btn primary" type="button" id="gxVAll">Hamısını yadda saxla (${chg.length})</button>`:""}
        ${!chg.length?`<span class="mut" style="font-size:13px">Yadda saxlanacaq yeni link yoxdur.</span>`:""}<button class="btn ghost" type="button" id="gxVClose">Bağla</button></div>`:""}</div>`}
function gxVahidBind(){const b=$("#gxVCheck");if(b)b.onclick=()=>gxVahidCheck();
  $$("[data-gxv-save]").forEach(x=>x.onclick=()=>{const r=GXV.rows&&GXV.rows[+x.dataset.gxvSave];if(!r||!r.res)return;gxSaveRes(r.k,r.res);r.same=true;GXS.open=true;commit(`«${GFX[r.k].t}» — yeni link yadda saxlandı`)});
  const a=$("#gxVAll");if(a)a.onclick=()=>{const L=GXV.rows.filter(x=>x.res&&!x.same&&x.res.found>=x.res.total/2);L.forEach(x=>{gxSaveRes(x.k,x.res);x.same=true});GXS.open=true;commit(`${L.length} formanın yeni linki yadda saxlandı`)};
  const c=$("#gxVClose");if(c)c.onclick=()=>{GXV.rows=null;GXV.msg="";GXS.open=true;render()}}

const GX_ERR={link:"Bu, Google formasının linki deyil. Vahid Hesabat Formasında linkin üstündə sağ düymə → «Linki kopyala» edib buraya yapışdırın.",
  login:"Forma Google hesabına giriş tələb edir, proqram onu oxuya bilmir. Forma sahibindən (RB) girişsiz etməsini xahiş edin.",
  net:"Forma oxunmadı. İnternet bağlantısını yoxlayın.",read:"Formada sual tapılmadı. Forma bağlı ola bilər (RB cavab qəbulunu dayandırıb) — linki brauzerdə açıb yoxlayın."};
function gfxStatus(k){const o=gfxGet(k);if(!o)return"Standart link (proqramın öz linki)";
  return`Dəyişdirilib ${dmy(o.read)} · ${o.found} / ${o.total} xana uyğunlaşdırılıb`+(o.miss&&o.miss.length?` · formada özünüz doldurun: ${o.miss.join(", ")}`:"")}
function gfxHTML(){return`<div class="gfx" style="margin-top:16px;border-top:1px solid var(--line);padding-top:12px"><h3 style="margin:0 0 4px">Formaların linkləri</h3>
  <p class="mut" style="font-size:13px;margin:0 0 10px">RB formanın linkini dəyişsə, «Linkləri yoxla» basın — proqram Vahid Hesabat Formasından bütün linkləri özü götürüb yoxlayacaq.</p>${gxVahidHTML()}
  <div style="font-size:13px;margin:0 0 8px">${Object.keys(GFX).map(k=>`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:2px 0"><b>${esc(GFX[k].t)}:</b> <span class="mut">${esc(gfxStatus(k))}</span>${gfxGet(k)?`<button class="btn ghost sm" type="button" data-gfx-def="${k}">Standarta qaytar</button>`:""}</div>`).join("")}</div>
  <details${GXS.k||Object.keys(GXS.msg).length?" open":""}><summary style="cursor:pointer;font-size:13px">Ayrıca link yapışdırmaq <span class="mut">— yalnız RB linki ayrıca göndəribsə, Vahid səhifədə isə hələ köhnəsi durursa</span></summary><div style="margin-top:8px">
  ${Object.keys(GFX).map(k=>{const S=GFX[k],o=gfxGet(k),R=GXS.k===k?GXS.res:null,M=GXS.msg[k];
    return`<div style="margin:0 0 14px"><b>${esc(S.t)}</b> <span class="mut" style="font-size:13px">— ${esc(S.w)}</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="gfx-in-${k}" style="flex:1;min-width:240px" placeholder="Yeni link: https://forms.gle/… və ya https://docs.google.com/forms/…" value="${esc(R?R.raw:"")}">
        <button class="btn" type="button" data-gfx-read="${k}">Yoxla</button></div>
      ${M?`<div class="form-msg err" style="display:block">${esc(M)}</div>`:""}
      ${R?`<div class="gf-bar" style="display:block;margin-top:8px">${R.same?`<b>Bu, hazırkı formadır</b> — dəyişmək lazım deyil.`:`<b>Yeni forma: «${esc(R.title||"adsız")}»</b><br>Uyğunlaşdırılan xanalar: <b>${R.found} / ${R.total}</b>`}
        ${R.miss.length?`<br><span style="color:#a14d00">Tapılmadı (bu xanaları formada özünüz doldurarsınız): ${esc(R.miss.join(", "))}</span>`:R.same?"":"<br>Hamısı tapıldı ✓"}
        ${R.found<R.total/2&&!R.same?`<br><b style="color:#b3261e">Diqqət: xanaların yarıdan çoxu tapılmadı — bəlkə səhv forma linkidir?</b>`:""}
        <div class="form-actions" style="margin-top:8px">${R.same?"":`<button class="btn primary" type="button" data-gfx-save="${k}">Yadda saxla</button>`}<button class="btn" type="button" data-gfx-cancel>Ləğv et</button></div></div>`:""}</div>`}).join("")}
  </div></details><p class="mut" style="font-size:12px;margin:8px 0 0">«Seçkili Orqanların Reyestri» formasının linki komitə/komissiyanın «RB formasında» pəncərəsində, «Forma linki» bölməsində dəyişdirilir.</p></div>`}
function gfxBind(){gxVahidBind();
  $$("[data-gfx-read]").forEach(b=>b.onclick=async()=>{const k=b.dataset.gfxRead,raw=($("#gfx-in-"+k).value||"").trim();GXS.open=true;GXS.msg={};GXS.k=null;GXS.res=null;
    if(!raw){GXS.msg[k]="Əvvəlcə yeni linki yapışdırın.";render();return}
    if(!HAS_API){GXS.msg[k]="Formanı oxumaq yalnız kompüter proqramında işləyir.";render();return}
    if(!window.api.formRead){GXS.msg[k]="Bunun üçün proqramın yeni EXE faylı lazımdır (EXE_yarat.bat).";render();return}
    b.disabled=true;b.textContent="Oxunur…";const r=await window.api.formRead(raw).catch(()=>({ok:false,reason:"net"}));
    if(!r||!r.ok){GXS.msg[k]=gxErr(r);render();return}
    let d=null;try{d=JSON.parse(r.data)}catch(e){}const items=gxItems(d);if(!items.length){GXS.msg[k]=GX_ERR.read;render();return}
    const id=(String(r.url).match(/\/forms\/d\/(e\/[\w-]+)\//)||[])[1];if(!id){GXS.msg[k]=GX_ERR.link;render();return}
    const m=gxMatch(GFX[k],items);GXS.k=k;GXS.res={...m,raw,id,url:r.url,title:normName((d&&d[1]&&d[1][8])||(d&&d[3])||""),same:id===gfxId(k)&&m.found===m.total};render()});
  $$("[data-gfx-save]").forEach(b=>b.onclick=()=>{const k=b.dataset.gfxSave,R=GXS.res;if(!R||GXS.k!==k)return;
    if(R.found<R.total/2&&!confirm(`Xanaların çoxu (${R.total-R.found} / ${R.total}) tapılmadı — bu, səhv forma ola bilər.\n\nYenə də yadda saxlanılsın?`))return;
    DB.gfForms={...(DB.gfForms||{}),[k]:{id:R.id,url:R.url,title:R.title,map:R.map,miss:R.miss,found:R.found,total:R.total,read:todayISO()}};
    GXS.k=null;GXS.res=null;GXS.open=true;commit(`«${GFX[k].t}» forması yeniləndi`)});
  $$("[data-gfx-def]").forEach(b=>b.onclick=()=>{const k=b.dataset.gfxDef;if(!confirm(`«${GFX[k].t}» proqramın standart linkinə qaytarılsın?`))return;
    if(DB.gfForms)delete DB.gfForms[k];GXS.open=true;GXS.k=null;GXS.res=null;commit("Standart linkə qaytarıldı")});
  $$("[data-gfx-cancel]").forEach(b=>b.onclick=()=>{GXS.k=null;GXS.res=null;GXS.open=true;render()});
  const d=$("#gfxBox");if(d)d.addEventListener("toggle",()=>{GXS.open=d.open})}

/* yeniləmə 87 (29.11 istifadəçi): RB formaları HƏMİŞƏ bu Google hesabı ilə (authuser). Dəyişmək: DB.gfAcc */
const GF_ACC_DEF="farhadcafarov14@gmail.com";
const gfAcc=()=>(DB&&DB.gfAcc)||GF_ACC_DEF;
function gfWithAcc(url){try{const u=String(url||"");if(!gfExtOn())return u;if(!/^https:\/\/docs\.google\.com\/forms\//.test(u)||/[?&]authuser=/.test(u))return u;return u+(u.includes("?")?"&":"?")+"authuser="+encodeURIComponent(gfAcc())}catch(e){return url}}
function gfOpenUrl(url){url=String(url||"");if(/^https:\/\/docs\.google\.com\/forms\/.*\/viewform$/.test(url))url+="?usp=pp_url"; /* yeniləmə 94: forma pəncərəsi (main.js GF_RE) yalnız «viewform?…» qəbul edir */url=gfWithAcc(url);try{if(window.api&&window.api.formWin&&!gfExtOn()){window.api.formWin(url);return}}catch(e){}try{if(window.api&&window.api.openForm){window.api.openForm(url);return}}catch(e){}window.open(url,"_blank","noopener")}
/* yeniləmə 81 (28.11 istifadəçi): 01.10.2026-dan əvvəlki bütün qeydlər RB formalarına artıq göndərilib — növbəyə və saylara düşmür */
const RB_FROM="2026-10-01";
const rbOld=d=>!!d&&String(d).slice(0,10)<RB_FROM;
const letRbOk=x=>!!x.gfSent||(rbOld(x.date)&&!x.rbUn); /* rbUn (yeniləmə 91): «göndərilməyib» edilib — 01.10-dan əvvəlki də növbəyə düşür */
const gfBadge=x=>!x.gfSent&&rbOld(x.date)&&!x.rbUn?`<span class="st done" title="01.10.2026-dan əvvəlki qeydlər RB-yə göndərilib">RB ✓ 01.10-dək</span>`:x.gfSent?`<span class="st done" title="RB formasına göndərilib">RB ✓ ${dmy(x.gfSent)}</span>`:`<span class="st pend" title="RB formasına hələ göndərilməyib">RB —</span>`;
const gfMatch=(x,f)=>!f||(f==="sent"?letRbOk(x):!letRbOk(x));
function gfToggle(f){if(!f)return;f.querySelectorAll("[data-show]").forEach(el=>{const[k,v]=el.dataset.show.split("=");const inp=f.elements[k];el.hidden=!inp||!v.split("|").includes(inp.value)})}
function gfNeed(m){return(v,l)=>{if(v===""||v===undefined||v===null)m.push(l)}}
/* Nəticə → RB «İcra nəticəsi». Siyahıdakı ad (2-ci) yalnız ekranda göstərilir */
const LSTAT_RB=[["Baxılır","Baxılır","İcradadır"],["Maddi yardım verildi","Maddi yardım verildi","Həll olunub"],["Həll olunub","Həll olunub","Həll olunub"],
  ["Qismən təmin edilib","Qismən təmin edilib","Qismən təmin edilib"],["Cavablandırılıb","Cavablandırılıb (izahat verilib)","Müvafiq izahat verilib"],
  ["Rədd edildi","Rədd edildi","Rədd edilib (əsassız sayılıb)"],["İcraya göndərildi","Aidiyyəti quruma göndərildi","Baxılmaq üçün aidiyyəti təşkilatlara göndərilib"],
  ["Aidiyyəti üzrə tövsiyə olunub","Aidiyyəti üzrə müraciət tövsiyə olunub","Aidiyyəti üzrə müraciət etmələri tövsiyə olunmuş"],
  ["Dövlət proqramında nəzərdə tutulub","Dövlət proqramında nəzərdə tutulub","Dövlət proqramlarında icrası nəzərdə tutulub"],
  ["Baxılmamış saxlanılıb","Baxılmamış saxlanılıb","Baxılmamış saxlanılıb"],["Məlumat üçün","Məlumat üçün (icra tələb etmir)","Müvafiq izahat verilib"]];
const LSTAT=LSTAT_RB.map(x=>x[0]);
const L_RES_MAP=Object.fromEntries(LSTAT_RB.map(x=>[x[0],x[2]]));
const lStatLbl=s=>(LSTAT_RB.find(x=>x[0]===s)||[0,s])[1];
/* İstifadəçinin özünün yazdığı əlavə RB xanaları (avtomatik dəyəri yoxdur) */
const LET_DATA=["extNo","ansNo","sameNo","extDate","delayReason","redirOrg","gnote"];
/* Avtomatik hesablanan, lazım olsa əl ilə dəyişdirilə bilən RB xanaları */
const LET_AUTO=["deadline","gtype","aform","appl","gov","soc","topic","chan","extended","delayed","executor"];
/* Köhnə versiyalarda hər qeydə yazılıb donmuş xanalar (yeniləmə 46-da təmizlənir) */
const LET_OLD=["exec","gtype","aform","appl","gov","soc","topic","chan","extended","executed","execDate","delayed","executor","result","redir"];
const letFromKind=o=>o.fromKind||(o.name?"Vətəndaş":(o.from&&o.from!=="Vətəndaş"?"Təşkilat":"Vətəndaş"));
const letAidTopic=o=>o.status==="Maddi yardım verildi"||!!o.letterAid||!!o.aidKey||/yardım|yardim/.test(lc(o.summary));
function memSoc(M){if(!M)return"Yoxdur";const d=memDerive({...M});return d.shehid==="Bəli"?"Şəhid ailəsi":(d.war==="Bəli"||d.dis==="Bəli")?"Əlil":d.vet==="Bəli"?"Qazi":"Yoxdur"}
/* RB xanalarının avtomatik dəyərləri — yalnız əsas sahələrdən */
/* son icra tarixi: daxil olma tarixindən 30 gün sonra */
const LET_DAYS=30;
function letAdd(d,n){if(!/^\d{4}-\d{2}-\d{2}/.test(d||""))return"";const t=new Date(d.slice(0,10)+"T00:00:00");t.setDate(t.getDate()+n);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}
function letBaseAuto(o){const fk=letFromKind(o),M=o.name?memByKey(o.name):null,done=(o.status||"Baxılır")!=="Baxılır";
  const dl=letAdd(o.date,LET_DAYS),lim=o.extDate||(o.gfo&&o.gfo.deadline)||dl,late=!!(lim&&(done?(o.answerDate||""):todayISO())>lim);
  return{deadline:dl,gtype:o.type==="Şikayət"?"Şikayət":o.type==="Təklif"?"Təklif":"Ərizə",aform:"İlkin",
    appl:M?(M.out?"Vətəndaş (Üzv olmayan)":"Vətəndaş (Üzv olan)"):(fk==="Vətəndaş"&&o.name?"Üzvlük müəyyən deyil":"Digər"),
    gov:fk==="Vətəndaş"?"Vətəndaşdan":"Digər təşkilatlardan",soc:memSoc(M),topic:letAidTopic(o)?"Maddi_yardımın_verilməsi":"",
    chan:"Əlbəəl",extended:o.extDate?"Bəli":"Xeyr",delayed:late?"Bəli":"Xeyr",executor:gfCfg().resp||""}}
/* RB forması üçün bütün dəyərlər: avtomatik + əl ilə dəyişdirilənlər + nəticədən çıxanlar */
function letAuto(o){const a={...letBaseAuto(o),...(o.gfo||{})},st=o.status||"Baxılır",done=st!=="Baxılır";
  const D=Object.fromEntries(LET_DATA.map(k=>[k,o[k]||""]));
  return{...D,...a,fromKind:letFromKind(o),exec:st==="Məlumat üçün"?"Məlumat üçün":"İcra üçün",executed:done?"Bəli":"Xeyr",execDate:done?(o.answerDate||""):"",
    result:L_RES_MAP[st]||"",redir:st==="İcraya göndərildi"?"Bəli":"Xeyr",sameNo:a.aform==="Eyni məzmunlu"?D.sameNo:"",extDate:a.extended==="Bəli"?D.extDate:"",delayReason:a.delayed==="Bəli"?D.delayReason:""}}
function letBuild(o0){const c=gfCfg(),o={...o0,...letAuto(o0)},m=[],need=gfNeed(m);
    need(o.date,"daxil olma tarixi");need(o.no,"sənədin №");
    if(o.fromKind==="Təşkilat")need(o.from,"təşkilatın adı");
    if(o.fromKind==="Vətəndaş"){need(o.name,"vətəndaşın A.S.A.");need(o.work,"vətəndaşın iş yeri")}
    if(o.aform==="Eyni məzmunlu")need(o.sameNo,"ilkin sənədin №");
    need(o.topic,"mövzu");need(o.summary,"qısa məzmun");if(o.executed==="Bəli")need(o.execDate,"cavab tarixi");
    if(o.redir==="Bəli")need(o.redirOrg,"yönləndirilmiş qurum");if(o.extended==="Bəli")need(o.extDate,"uzadılmış icra tarixi");
    if(o.delayed==="Bəli")need(o.delayReason,"gecikmənin səbəbi");need(o.executor,"icraçı (ayarlarda «Cavabdeh şəxs»)");
    const P=[[1261436718,c.kom],[541207369,"Bəli"],[1836694870,o.date],[1184053138,o.exec],[1796112804,o.no],[1171862990,o.ansNo],[1858809159,o.extNo],
      [508904544,o.gtype],[895438845,o.fromKind]];
    if(o.fromKind==="Təşkilat")P.push([959870274,o.from]);else P.push([1805540356,o.name],[1117940643,o.work]);
    P.push([839151805,o.aform]);if(o.aform==="Eyni məzmunlu")P.push([1870792035,o.sameNo]);
    P.push([1805195862,o.appl],[1355920833,o.gov],[1968140404,o.soc],[536973363,o.topic],[1803198737,c.iqt],[496982106,c.ray],[1465693307,o.chan],
      [940296090,o.summary],[1907193013,o.deadline],[1035690461,o.extended]);
    if(o.extended==="Bəli")P.push([422074987,o.extDate]);
    P.push([1645583521,o.executed]);if(o.executed==="Bəli")P.push([1845496876,o.execDate]);
    P.push([238999008,o.delayed]);if(o.delayed==="Bəli")P.push([1878988137,o.delayReason]);
    P.push([570982102,o.executor],[365151360,o.result],[1694223730,o.redir]);if(o.redir==="Bəli")P.push([1875116610,o.redirOrg]);
    P.push([576664805,o.gnote||o.summary]); /* Qeyd: boşdursa qısa məzmun (yeniləmə 54) */
    return{url:gfLink(P),miss:m}}
/* Avtomatik xana: data-auto; əl ilə dəyişdiriləndə data-ovr="1" olur və artıq özü dəyişmir */
const aAttr=(o,k)=>` name="${k}" data-auto${o.gfo&&k in o.gfo?' data-ovr="1"':""}`;
function letGfHTML(o0){const o={...o0,...letAuto(o0)};
  return`<details class="gf"><summary>RB üçün əlavə xanalar <span class="mut" style="font-weight:400">— özü dolur, adətən dəyişmək lazım deyil</span></summary>
    <p class="mut" style="margin:0;font-size:13px">Bu xanalar yuxarıdakı məlumatdan avtomatik hesablanır. Yalnız fərqli olanda dəyişin — dəyişdirdiyiniz xana artıq özü dəyişməyəcək.
      «İcra olunub?», «İcra tarixi» və «İcra nəticəsi» <b>Nəticə</b> və <b>Cavab tarixi</b>ndən götürülür.</p>
    <div class="row2"><div class="fld"><label for="l-gtype">Formadakı növü</label><select id="l-gtype"${aAttr(o0,"gtype")}>${gopt(GFO.L_TYPE,o.gtype)}</select></div>
      <div class="fld"><label for="l-chan">Daxil olduğu kanal</label><select id="l-chan"${aAttr(o0,"chan")}>${gopt2(L_CHAN_OPTS,o.chan)}</select></div></div>
    <div class="row2"><div class="fld"><label for="l-appl">Müraciət edən haqqında</label><select id="l-appl"${aAttr(o0,"appl")}>${gopt(GFO.L_APPL,o.appl)}</select></div>
      <div class="fld"><label for="l-soc">Sosial statusu</label><select id="l-soc"${aAttr(o0,"soc")}>${gopt(GFO.L_SOC,o.soc)}</select></div></div>
    <div class="row2"><div class="fld"><label for="l-aform">Müraciətin forması</label><select id="l-aform"${aAttr(o0,"aform")}>${gopt(GFO.L_FORM,o.aform)}</select></div>
      <div class="fld" data-show="aform=Eyni məzmunlu"><label for="l-sameno">İlkin sənədin №</label><input id="l-sameno" name="sameNo" value="${esc(o0.sameNo||"")}"></div></div>
    <div class="row2"><div class="fld"><label for="l-extno">Sənədin üzərindəki №</label><input id="l-extno" name="extNo" value="${esc(o0.extNo||"")}"></div>
      <div class="fld"><label for="l-ansno">Cavab sənədinin №</label><input id="l-ansno" name="ansNo" value="${esc(o0.ansNo||"")}"></div></div>
    <div class="row2"><div class="fld"><label for="l-extended">İcra uzadılıb?</label><select id="l-extended"${aAttr(o0,"extended")}>${gopt(YN,o.extended)}</select></div>
      <div class="fld" data-show="extended=Bəli"><label for="l-extdate">Uzadılmış icra tarixi</label><input id="l-extdate" name="extDate" type="date" value="${esc(o0.extDate||"")}"></div></div>
    <div class="row2"><div class="fld"><label for="l-delayed">İcra gecikib?</label><select id="l-delayed"${aAttr(o0,"delayed")}>${gopt(YN,o.delayed)}</select></div>
      <div class="fld" data-show="delayed=Bəli"><label for="l-delayr">Gecikmənin səbəbi</label><input id="l-delayr" name="delayReason" value="${esc(o0.delayReason||"")}"></div></div>
    <div class="fld"><label for="l-executor">İcraçının A.S.A.</label><input id="l-executor"${aAttr(o0,"executor")} value="${esc(o.executor)}"></div>
    <div class="fld"><label for="l-gnote">Qeyd (RB üçün)</label><input id="l-gnote" name="gnote" value="${esc(o0.gnote||"")}" placeholder="${esc(o0.summary||"Boş qalsa, qısa məzmun yazılır")}"><span class="help">Boş qalsa, RB formasının «Qeyd» xanasına qısa məzmun özü yazılır</span></div>
  </details>`}
const LTYPES=["Ərizə","Məktub","Şikayət","Təklif","Müraciət","Digər"];
const LSORTS=[["dateD","Tarix: yenidən köhnəyə"],["dateA","Tarix: köhnədən yeniyə"],["noD","№: böyükdən kiçiyə"],["noA","№: kiçikdən böyüyə"]];
let lSort0="dateD";try{lSort0=localStorage.getItem("ht_lsort")||"dateD"}catch(e){}
const LS={noAuto:true,edit:null,confirm:null,draft:null,q:"",st:"",rb:"",pend:false,sort:lSort0};
/* ===== RB növbəsi (yeniləmə 47): RB-yə göndərilməmiş ərizələr № sırası ilə bir-birinin ardınca açılır.
   Yeni EXE-də forma proqramın öz pəncərəsində açılır, «Göndər»dən sonra ərizə özü «RB ✓» olur və növbəti ərizə həmin pəncərədə açılır.
   Köhnə EXE-də forma brauzerdə açılır, «Göndərdim → növbəti» düyməsi ilə keçilir. */
const RQ={on:false,ids:[],i:0,done:0,skip:[],closed:false,busy:false};
/* yeniləmə 89 (29.11 istifadəçi): Google proqramın pəncərəsində girişi bloklayır («brauzer təhlükəsiz deyil») → RB formaları standart olaraq
   ADİ BRAUZERDƏ açılır (farhadcafarov14 hesabı ilə, authuser). Göndərəndən sonra «Göndərdim → növbəti». Ayar: RB forma ayarları → DB.gfExt (false = proqram pəncərəsi) */
/* yeniləmə 90 (29.11 istifadəçi: «Göndərdim → növbəti» çətindir, əvvəlki kimi olsun): STANDART yenə proqramın öz pəncərəsi (girişsiz, göndərmə özü tanınır, növbəti özü açılır).
   Brauzer yalnız ayarda işarələnsə (DB.gfExt===true). */
const gfExtOn=()=>!!(DB&&DB.gfExt===true);
const HAS_FW=()=>HAS_API&&!!(window.api&&window.api.formWin)&&!gfExtOn();
const rqList=()=>{let L=letAll().filter(x=>!letRbOk(x));if(LS.st)L=L.filter(x=>x.status===LS.st);
  if(LS.q){const s=lc(LS.q);L=L.filter(x=>lc([x.no,x.from,x.name,x.fin,x.work,x.pos,x.summary].join(" ")).includes(s))}
  return L.sort(letCmp("noA"))};
const rqCur=()=>RQ.on?letAll().find(x=>x.id===RQ.ids[RQ.i]):null;
function rqStart(){if(!guard())return;const L=rqList();if(!L.length){toast("RB-yə göndəriləcək ərizə yoxdur");return}
  if(!gfCfg().resp){toast("Əvvəlcə «RB forma ayarları»nda «Cavabdeh şəxs / icraçı» xanasını doldurun və yadda saxlayın");if(UI.tab!=="rbf"){UI.tab="rbf";render()}setTimeout(gfAyarOpen,50);return}
  Object.assign(RQ,{on:true,ids:L.map(x=>x.id),i:0,done:0,skip:[],closed:false,busy:false});LS.pend=false;rqOpen()}
function gfAyarOpen(){const d=document.getElementById("gfAyar");if(!d)return;d.open=true;d.scrollIntoView({block:"center"});const i=document.getElementById("g-resp");if(i){i.focus();i.style.outline="3px solid #d9822b"}}
function rqOpen(){RQ.busy=false;
  while(RQ.i<RQ.ids.length){const rec=rqCur();if(!rec||letRbOk(rec)){RQ.i++;continue}
    const r=letBuild(rec);if(r.miss.length){RQ.skip.push(`${rec.no||"—"} (${r.miss.join(", ")})`);RQ.i++;continue}
    RQ.closed=false;LS.edit=rec.id;LS.confirm=null;LS.draft=null;gfOpenUrl(r.url);render();return}
  rqEnd(true)}
function rqSent(){const rec=rqCur();if(!rec||RQ.busy)return;RQ.busy=true;
  letPut({...rec,gfSent:todayISO()});persist();RQ.done++;RQ.i++;
  const more=RQ.ids.slice(RQ.i).some(id=>{const x=letAll().find(y=>y.id===id);return x&&!letRbOk(x)});
  if(more){toast(`✓ ${rec.no} göndərildi — növbəti açılır…`);render();setTimeout(()=>{if(RQ.on)rqOpen()},1300)}else rqEnd(true)}
function rqEnd(fin){if(!RQ.on)return;RQ.on=false;RQ.busy=false;
  const m=fin?`RB növbəsi bitdi: ${RQ.done} ərizə göndərildi`+(RQ.skip.length?`. Ötürüldü (məlumat çatmır): ${RQ.skip.join("; ")}`:""):`RB növbəsi dayandırıldı (${RQ.done} göndərildi)`;
  render();toast(m);if(RQ.skip.length&&fin)setTimeout(()=>alert(m),400);
  if(HAS_FW()&&window.api.formWinClose)setTimeout(()=>{if(!RQ.on)window.api.formWinClose()},fin?2500:0)}
function rqBarHTML(){if(!RQ.on){const n=letAll().filter(x=>!letRbOk(x)).length;
    return n?`<div class="form-actions" style="margin:6px 0;align-items:center"><span class="mut">RB-yə göndərilməyib: <b>${n}</b></span><button class="btn" type="button" id="rqGoHub" title="Bütün RB formaları bir yerdə">📤 RB formalarına keç</button></div>`:""}
  const rec=rqCur(),tot=RQ.ids.length;
  const hint=RQ.closed?"Forma pəncərəsi bağlandı. Davam etmək üçün «Formanı yenidən aç» basın.":HAS_FW()?"Formada sonda «Göndər / Отправить» basın — ərizə özü «RB ✓» olacaq və növbəti ərizə həmin pəncərədə açılacaq.":"Brauzerdə formanı göndərin, sonra burada «Göndərdim → növbəti» basın.";
  return`<div class="gf-bar ask" style="margin:6px 0"><b>RB növbəsi: ${Math.min(RQ.i+1,tot)} / ${tot}</b>${rec?` — ${esc(rec.no||"")} ${esc(rec.name||rec.from||"")}`:""} <span class="mut">(göndərildi: ${RQ.done})</span>
    <div class="mut" style="margin-top:4px">${hint}</div>
    <div class="form-actions" style="margin-top:8px"><button class="btn primary" type="button" id="rqSent">Göndərdim → növbəti</button><button class="btn" type="button" id="rqRe">Formanı yenidən aç</button><button class="btn" type="button" id="rqSkip">Atla</button><button class="btn ghost" type="button" id="rqStop">Dayandır</button></div></div>`}
if(HAS_API&&window.api.onFormSent)window.api.onFormSent(()=>{
  if(XQ.on){xqSent();return}if(RQ.on){rqSent();return}
  if(GHP.key){ghMark(GHP.key);return} /* yeniləmə 93 */
  if(LS.pend){const rec=letAll().find(x=>x.id===LS.pend);LS.pend=false;if(rec&&!rec.gfSent){letPut({...rec,gfSent:todayISO()});commit(`✓ ${rec.no}: RB formasına göndərildi`)}else render()}});
/* forma pəncərəsini bağlamaq = növbəni dayandırmaq (göndərilənlər işarəli qalır) */
if(HAS_API&&window.api.onFormClosed)window.api.onFormClosed(()=>{if(XQ.on){xqEnd(false);return}if(RQ.on)rqEnd(false);else if(LS.pend)render()});
const letAll=()=>DB.letters||(DB.letters=[]);
/* «V/48/9/26» → 48: nömrədəki ilk rəqəm qrupu */
const letNum=no=>{const m=String(no||"").match(/\d+/);return m?+m[0]:0};
const letYear=x=>(x.date||"").slice(0,4);
function letCmp(s){const byDate=(a,b)=>(a.date||"").localeCompare(b.date||"")||letNum(a.no)-letNum(b.no)||(a.createdAt||"").localeCompare(b.createdAt||"");
  const byNo=(a,b)=>letYear(a).localeCompare(letYear(b))||letNum(a.no)-letNum(b.no)||(a.date||"").localeCompare(b.date||"");
  return s==="dateA"?byDate:s==="noA"?byNo:s==="noD"?(a,b)=>byNo(b,a):(a,b)=>byDate(b,a)}
/* növbəti nömrə: «V/52/11/26» = V (Vətəndaş) və ya T (Təşkilat) / ilin sıra nömrəsi / daxil olma ayı / ilin son 2 rəqəmi.
   Sıra nömrəsi il ərzində davam edir (hər ay sıfırlanmır, V və T üçün ümumi jurnal) */
/* 120: nömrələmə və təkrar № yoxlaması üçün bütün ərizələr — cari siyahı + arxivlər (arxiv baxışında: arxivin özü + real cari siyahı + digər arxivlər) */
function letPool(){const R=ARC_REAL||DB,out=letAll().slice();if(ARCV)out.push(...(R.letters||[]));
  for(const[y,T]of Object.entries(R.arch||{}))if(!(ARCV&&String(y)===String(ARCV)))out.push(...((T&&T.letters)||[]));return out}
function nextNo(date,fk,skipId){const d=date||todayISO(),y=d.slice(0,4);let max=0;
  for(const x of letPool()){if(x.id===skipId)continue;const n=letNum(x.no);if(letYear(x)===y&&n>max)max=n}
  return`${fk==="Təşkilat"?"T":"V"}/${max+1}/${+d.slice(5,7)}/${y.slice(2)}`}
const lAge=b=>{const a=ageOf(b);return a!=null&&a>=0&&a<130?a+" yaş":""};
const statCls=s=>s==="Baxılır"?"pend":s==="Rədd edildi"||s==="Baxılmamış saxlanılıb"?"rej":s==="Məlumat üçün"?"info":"done";
/* ---------- köhnə qeydlərin bir dəfəlik çevrilməsi (yeniləmə 46) ---------- */
function letMigrate46(){if(DB.letMig46)return;const L=letAll();
  if(L.length&&HAS_API){try{window.api.snapshot("erize-46-oncesi")}catch(e){}}
  for(const x of L){
    if(!x.fromKind)x.fromKind=letFromKind(x);
    if(x.fromKind==="Vətəndaş"&&(x.from==="Vətəndaş"||x.from===x.name))x.from="";
    const old=x.result||"";
    if(old&&old!=="İcradadır"&&x.status&&!["Baxılır","Maddi yardım verildi","Məlumat üçün"].includes(x.status)&&L_RES_MAP[x.status]!==old){
      const s=LSTAT_RB.find(r=>r[2]===old&&r[0]!=="Maddi yardım verildi"&&r[0]!=="Məlumat üçün");if(s)x.status=s[0]}
    if(x.status&&x.status!=="Baxılır"&&!x.answerDate&&x.execDate)x.answerDate=x.execDate;
    const base=letBaseAuto(x),g={...(x.gfo||{})},keep=(k,ok)=>{if(x[k]&&!(k in g)&&x[k]!==base[k]&&ok)g[k]=x[k]};
    keep("aform",true);keep("chan",true);keep("topic",true);keep("soc",x.soc!=="Yoxdur");
    keep("gov",!["Vətəndaşdan","Digər təşkilatlardan"].includes(x.gov));keep("appl",base.appl==="Üzvlük müəyyən deyil"&&/^Vətəndaş/.test(x.appl||""));
    keep("executor",true);if(x.extended==="Bəli"&&!x.extDate)g.extended="Bəli";if(x.delayed==="Bəli"&&base.delayed!=="Bəli")g.delayed="Bəli";
    x.gfo=g;for(const k of LET_OLD)delete x[k]}
  DB.letMig46=1;if(L.length)persist()}
/* bir dəfəlik: əl ilə yazılmış köhnə «Son icra tarixi» götürülür — indi daxil olma tarixindən 30 gün sonra özü hesablanır */
function letMigrate46b(){if(DB.letMig46b)return;const L=letAll();if(L.some(x=>x.deadline)&&HAS_API){try{window.api.snapshot("son-icra-tarixi-oncesi")}catch(e){}}
  for(const x of L){delete x.deadline;if(x.gfo)delete x.gfo.deadline}DB.letMig46b=1;if(L.length)persist()}
/* ---------- Hesabatdan (HİK-maliyyə) maddi yardım → ərizə avtomatik «Maddi yardım verildi» ----------
   Uyğunluq: FİN (hər ikisində varsa) və ya ad-soyad; yardım ərizədən sonra, 90 gün ərzində verilib.
   Hesabatda yardım silinərsə, avtomatik qoyulmuş nəticə geri «Baxılır» olur. */
function letAidSync(){if(!HAS_API)return 0;let R=null;try{R=window.api.maliyyeAid?window.api.maliyyeAid():null}catch(e){}
  /* EXE-də «maliyyeAid» yoxdursa: Hesabatın yazdığı siyahı (ümumi localStorage, «hm_aid») */
  if(!Array.isArray(R)){try{const s=JSON.parse(localStorage.getItem("hm_aid")||"null");R=s&&Array.isArray(s.list)?s.list:null}catch(e){}}
  if(!Array.isArray(R))return 0;const A=letAll(),keys=new Set(R.map(r=>r.key)),used=new Set();let n=0,back=0,upd=0;
  /* 119: Hesabatda il bağlananda keçmiş ilin yardımları cari siyahıdan arxivə gedir — siyahıda o ildən HEÇ BİR yardım yoxdursa, bu «yardım silinib» demək deyil:
     həmin ilin bağlantıları, statusu və cavab tarixi toxunulmaz qalır. (Cari il və hələ bağlanmamış il üçün köhnə qayda: silinən yardımın ərizəsi geri qayıdır.) */
  const aidYs=new Set(R.map(r=>String(r.date||"").slice(0,4))),aidCy=todayISO().slice(0,4),aidGone=x=>{const y=String(x.aidDate||"").slice(0,4);return/^\d{4}$/.test(y)&&y<aidCy&&!aidYs.has(y)};
  /* yeniləmə 78: Hesabat üzvləri əsas proqrama keçəndə maddi yardım sətirlərinin üzv kodu dəyişir — ərizələrin bağlantısı köhnə koddan yenisinə köçürülür */
  try{const MM=JSON.parse(localStorage.getItem("hm_midmap")||"null");if(MM&&typeof MM==="object")for(const x of A){if(!x.aidKey)continue;const i=x.aidKey.indexOf("|");if(i<0)continue;
    const nv=MM[x.aidKey.slice(i+1)];if(nv&&!keys.has(x.aidKey)){const nk=x.aidKey.slice(0,i+1)+nv;if(keys.has(nk)){x.aidKey=nk;upd++}}}}catch(e){}
  for(const x of A){if(!x.aidKey)continue;
    if(keys.has(x.aidKey)){used.add(x.aidKey);const r=R.find(z=>z.key===x.aidKey);if(r&&(x.aidAmt!==r.amount||x.aidDate!==r.date)){x.aidAmt=r.amount;x.aidDate=r.date;upd++}
      /* icra (cavab) tarixi həmişə Hesabatdakı maddi yardımın tarixidir */
      if(r&&x.status==="Maddi yardım verildi"&&x.answerDate!==r.date){if(!x.aidAns){x.aidAns=1;x.aidAns0=x.answerDate||""}x.answerDate=r.date;upd++}continue}
    if(aidGone(x))continue;
    if(x.aidAuto){if(x.status==="Maddi yardım verildi"&&x.aidSt0!==undefined)x.status=x.aidSt0||"Baxılır";if(x.aidAns)x.answerDate=x.aidAns0||"";back++}
    else if(x.aidAns)x.answerDate=x.aidAns0||x.answerDate;
    for(const k of["aidKey","aidAmt","aidDate","aidAuto","aidAns","aidAns0","aidSt0"])delete x[k]}
  const add=d=>{const t=new Date(d+"T00:00:00");t.setDate(t.getDate()+90);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`};
  const cand=A.filter(x=>!x.aidKey&&x.date&&(x.status==="Maddi yardım verildi"||(x.status==="Baxılır"&&(!x.gfo||!x.gfo.topic||x.gfo.topic==="Maddi_yardımın_verilməsi")))).sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  for(const x of cand){const fin=normFin(x.fin),nk=nkey(x.name);if(!nk&&!fin)continue;const hi=add(x.date);
    const r=R.filter(z=>!used.has(z.key)&&z.date>=x.date&&z.date<=hi&&((fin&&z.fin)?normFin(z.fin)===fin:nkey(z.name)===nk)).sort((a,b)=>a.date.localeCompare(b.date))[0];
    if(!r)continue;used.add(r.key);x.aidKey=r.key;x.aidAmt=r.amount;x.aidDate=r.date;x.aidAuto=1;x.letterAid=1;
    if(x.status!=="Maddi yardım verildi"){x.aidSt0=x.status||"Baxılır";x.status="Maddi yardım verildi"}
    if(x.answerDate!==r.date){x.aidAns0=x.answerDate||"";x.answerDate=r.date;x.aidAns=1}n++}
  if(n||back)letSyncMsg=`Hesabatdan: ${n?n+" ərizə «Maddi yardım verildi» oldu":""}${n&&back?", ":""}${back?back+" ərizə geri «Baxılır» oldu":""}`;
  return n+back+upd}
let letSyncMsg="";
function letSyncNow(){if(ARCV)return false;if(!letAidSync())return false;persist();const m=letSyncMsg;letSyncMsg="";render();if(m)setTimeout(()=>toast(m),300);return true}
function letBar(rec){
  if(LS.pend===rec.id)return`<div class="gf-bar ask">${HAS_FW()?"<b>Forma ayrıca pəncərədə açıldı.</b> Səhifələri keçib yoxlayın, sonda «Göndər / Отправить» basın — göndərəndə özü işarələnəcək.":"<b>Forma brauzerdə açıldı.</b> Səhifələri «Далее» ilə keçib yoxlayın, sonda «Отправить» düyməsini basın. Göndərdinizmi?"}
    <div class="form-actions" style="margin-top:10px"><button class="btn primary" type="button" data-gf-yes>Bəli, göndərdim</button><button class="btn" type="button" data-gf-open>Formanı yenidən aç</button><button class="btn ghost" type="button" data-gf-no>Hələ yox</button></div><div class="form-msg" data-gf-msg></div></div>`;
  return`<div class="gf-bar">${rec.gfSent?`<span class="st done">RB formasına göndərilib: ${dmy(rec.gfSent)}</span>`:`<span class="st pend">RB formasına göndərilməyib</span>`}
    <button class="btn" type="button" data-gf-open>${rec.gfSent?"Formanı yenidən aç":"RB formasında aç"}</button>${rec.gfSent?`<button class="btn ghost" type="button" data-gf-undo>İşarəni götür</button>`:""}<div class="form-msg" data-gf-msg></div></div>`}
const aidLine=x=>x.aidKey?`<div class="mut" style="color:var(--brand)">💰 Hesabatda maddi yardım: <b>${fmtAzn(x.aidAmt)}</b> · ${dmy(x.aidDate)}</div>`:"";
const fmtAzn=v=>(+v||0).toFixed(2).replace(".",",")+" AZN";
function lettersHTML(){const all=letAll();const ed=LS.edit&&all.find(x=>x.id===LS.edit);const today=todayISO();
  const o=ed||LS.draft||{date:today,no:nextNo(today,"Vətəndaş"),type:"Ərizə",fromKind:"Vətəndaş",from:"",name:"",fin:"",birth:"",work:"",pos:"",summary:"",status:"Baxılır",answerDate:"",deadline:"",redirOrg:"",gfo:{}};
  const A=letAuto(o);
  let list=all.slice().sort(letCmp(LS.sort));
  if(LS.st)list=list.filter(x=>x.status===LS.st);list=list.filter(x=>gfMatch(x,LS.rb));
  if(LS.q){const s=lc(LS.q);list=list.filter(x=>lc([x.no,x.from,x.name,x.fin,x.work,x.pos,x.summary].join(" ")).includes(s))}
  const pend=all.filter(x=>x.status==="Baxılır").length;
  const opt=(arr,v)=>arr.map(x=>`<option${x===v?" selected":""}>${esc(x)}</option>`).join("");
  const body=list.length?list.map(x=>`<tr tabindex="0" data-let="${x.id}" class="${x.id===LS.edit?"sel":""}">
      <td class="num"><b>${esc(x.no||"—")}</b><div class="mut">${dmy(x.date)}</div>${fileBadge(x)}</td>
      <td>${esc(x.name||x.from||"—")}<div class="mut">${esc(x.type||"")}${x.work?" · "+esc(x.work):""}${x.pos?" · "+esc(x.pos):""}${x.from&&x.name?" · göndərən: "+esc(x.from):""}</div>${x.summary?`<div class="mut">${esc(x.summary.length>90?x.summary.slice(0,90)+"…":x.summary)}</div>`:""}${aidLine(x)}</td>
      <td><span class="st ${statCls(x.status)}">${esc(lStatLbl(x.status||""))}</span>${x.answerDate&&x.status!=="Baxılır"?`<div class="mut">${dmy(x.answerDate)}</div>`:""}<div style="margin-top:4px">${gfBadge(x)}</div></td></tr>`).join("")
    :`<tr><td colspan="3"><div class="empty"><b>${LS.q||LS.st||LS.rb?"Uyğun sənəd yoxdur":"Hələ qeydə alınmış sənəd yoxdur"}</b>${LS.q||LS.st||LS.rb?"":"Soldakı formu doldurub «Qeydə al» düyməsini basın."}</div></td></tr>`;
  const canHes=HAS_API&&window.api.openHesabat;
  return`<datalist id="memList">${active().map(m=>`<option value="${esc(m.name)}">`).join("")}</datalist><div class="split">
  <section class="card"><h2>${ed?"Sənədi düzəlt":"Daxil olan sənəd"}${ed?'<span class="badge">redaktə</span>':""}</h2>
    <p class="hint">Hər şeyi bir dəfə yazın — RB «Müraciətlərin reyestri» xanaları buradan özü dolur.</p>
    <div class="fld top-files"><label>Fayllar${ed&&(ed.files||[]).length?` (${ed.files.length})`:""}</label>${filesHTML("letters",ed)}</div>
    <form class="entry" id="lentry" novalidate>
      <div class="row2"><div class="fld"><label for="l-date">Daxil olma tarixi *</label><input id="l-date" name="date" type="date" value="${esc(o.date)}"></div>
        <div class="fld"><label for="l-no">Sənədin № *</label><input id="l-no" name="no" value="${esc(o.no)}" autocomplete="off" placeholder="Məs.: V/43/9/26"></div></div>
      <div class="row2"><div class="fld"><label for="l-type">Növü</label><select id="l-type" name="type">${opt(LTYPES,o.type)}</select></div>
        <div class="fld"><label for="l-fromkind">Kimdən daxil olub</label><select id="l-fromkind" name="fromKind">${opt(["Vətəndaş","Təşkilat"],A.fromKind)}</select></div></div>
      <div class="row2" data-show="fromKind=Təşkilat"><div class="fld"><label for="l-from">Təşkilatın adı *</label><input id="l-from" name="from" value="${esc(o.from||"")}" placeholder="Göndərən təşkilat və ya qurum"></div>
        <div class="fld"><label for="l-gov">Göndərən orqan (RB)</label><select id="l-gov"${aAttr(o,"gov")}>${gopt(GFO.L_GOV,A.gov)}</select></div></div>
      <div class="fld"><label for="l-name"><span data-show="fromKind=Vətəndaş">Soyadı, adı, ata adı *</span><span data-show="fromKind=Təşkilat">Kimin barəsində (istəyə görə)</span></label><input id="l-name" name="name" list="memList" value="${esc(o.name)}" autocomplete="off" placeholder="Üzvün adını yazmağa başlayın — məlumatları özü dolacaq"></div>
      <div class="row2"><div class="fld"><label for="l-fin">FİN</label><input id="l-fin" name="fin" value="${esc(o.fin)}" maxlength="7" autocomplete="off" spellcheck="false" style="text-transform:uppercase"></div>
        <div class="fld"><label for="l-birth">Doğum tarixi</label><input id="l-birth" name="birth" type="date" value="${esc(o.birth)}"><span class="help" id="l-age">${lAge(o.birth)}</span></div></div>
      <div class="row2"><div class="fld"><label for="l-work">İş yeri</label><input id="l-work" name="work" value="${esc(o.work)}"></div>
        <div class="fld"><label for="l-pos">Vəzifəsi</label><input id="l-pos" name="pos" value="${esc(o.pos)}" placeholder="Məs.: müdir, müəllim"></div></div>
      <div class="fld"><label for="l-summary">Qısa məzmun</label><textarea id="l-summary" name="summary" rows="2">${esc(o.summary)}</textarea></div>
      <div class="fld"><label for="l-topic">Mövzusu</label><select id="l-topic"${aAttr(o,"topic")}><option value="">— seçin —</option>${gopt2(GFO.L_TOPIC.map(t=>[t,t.replace(/_/g," ")]),A.topic)}</select>
        <span class="help">Məzmunda «yardım» sözü varsa, özü «Maddi yardımın verilməsi» seçilir.</span></div>
      <div class="row2"><div class="fld"><label for="l-status">Nəticə</label><select id="l-status" name="status">${gopt2(LSTAT_RB.map(x=>[x[0],x[1]]),o.status||"Baxılır")}</select></div>
        <div class="fld"><label for="l-ans">Cavab (icra) tarixi</label><input id="l-ans" name="answerDate" type="date" value="${esc(o.answerDate||"")}"${ed&&ed.aidKey&&o.status==="Maddi yardım verildi"?' readonly title="Hesabatdakı maddi yardımın tarixi — orada dəyişin" style="background:var(--line)"':""}>${ed&&ed.aidKey&&o.status==="Maddi yardım verildi"?'<span class="help">Hesabatdan götürülür</span>':""}</div></div>
      <div class="row2"><div class="fld"><label for="l-deadline">Son icra tarixi</label><input id="l-deadline"${aAttr(o,"deadline")} type="date" value="${esc(A.deadline||"")}"><span class="help">Daxil olma tarixindən ${LET_DAYS} gün sonra (özü dolur)</span></div>
        <div class="fld" data-show="status=İcraya göndərildi"><label for="l-redirorg">Göndərildiyi qurum</label><select id="l-redirorg" name="redirOrg">${gopt(GFO.L_REDIR,o.redirOrg||"","— seçin —")}</select></div></div>
      ${ed&&ed.aidKey?`<div class="gf-bar" style="margin-top:0">${aidLine(ed).replace('class="mut"','')}<span class="mut" style="flex-basis:100%">Nəticə Hesabatdakı maddi yardıma görə özü qoyulub.</span></div>`:""}
      ${letGfHTML(o)}
      <div class="form-msg" id="lmsg"></div>
      <div class="form-actions"><button class="btn primary" type="submit">${ed?"Yadda saxla":"Qeydə al"}</button>
        ${ed&&canHes&&ed.status==="Baxılır"?`<button class="btn" type="button" id="lAid" title="Hesabatı açır. Maddi yardımı orada həmin şəxsə yazın — ərizə özü «Maddi yardım verildi» olacaq.">📊 Hesabatda maddi yardım yaz</button>`:""}
        ${ed?`<button class="btn" type="button" id="lCancel">Bağla</button><button class="btn ${LS.confirm===LS.edit?"danger":"ghost"}" type="button" id="lDel">${LS.confirm===LS.edit?"Silinsin?"+((ed.files||[]).length?` (${ed.files.length} fayl da silinəcək)`:"")+" Təsdiqlə":"Sil"}</button>`:""}</div>
    </form>${ed?letBar(ed):'<div class="gf-bar"><span class="mut">Qeydi yadda saxladıqdan sonra onu RB formasında aça biləcəksiniz.</span></div>'}</section>
  <section class="card printable" data-ptitle="Ərizə və məktubların qeydiyyat jurnalı"><h2>Qeydiyyat jurnalı</h2>
    <div class="reg-tools" style="margin-top:10px"><input id="lq" class="srch" type="search" placeholder="Ad, FİN, № və ya iş yeri…" value="${esc(LS.q)}" aria-label="Axtar">
      <select id="lSort" aria-label="Sıralama">${gopt2(LSORTS,LS.sort)}</select></div>
    <div class="reg-tools"><select id="lst" aria-label="Nəticə"><option value="">Bütün nəticələr</option>${LSTAT_RB.map(x=>`<option value="${esc(x[0])}"${x[0]===LS.st?" selected":""}>${esc(x[1])}</option>`).join("")}</select>
      <select id="lRb" aria-label="RB statusu"><option value=""${LS.rb?"":" selected"}>RB: hamısı</option><option value="todo"${LS.rb==="todo"?" selected":""}>RB-yə göndərilməyib</option><option value="sent"${LS.rb==="sent"?" selected":""}>RB-yə göndərilib</option></select>
      <button class="btn" type="button" id="lExp">Excel-ə çıxar</button></div>${rqBarHTML()}
    <div class="sum">${list.length} sənəd${pend?` · <b>${pend}</b> baxılır`:""}</div>
    <div class="tbl-wrap"><table class="reg"><thead><tr><th class="num">№ / tarix</th><th>Kimdən</th><th>Nəticə</th></tr></thead><tbody>${body}</tbody></table></div>
    <p class="mut">Hesabat dövründə heç bir sənəd daxil olmayıbsa: <button class="btn ghost" type="button" id="lNone">RB formasını «Xeyr» cavabı ilə aç</button></p>
    <p class="mut">RB forma ayarları (komitə, rayon, cavabdeh şəxs) və formaların linkləri: <button class="btn ghost" type="button" id="lHub">📤 RB formaları</button>
      <button class="btn ghost" type="button" id="lImp" title="Köhnə HİK-hesabat proqramının ehtiyat nüsxəsindən (.json) sənədləri götürür">📥 Köhnə HİK-hesabatdan köçür</button></p>
  </section></div>`}
function readLetter(){const f=$("#lentry"),fd=new FormData(f);const g=k=>(fd.get(k)??"").toString().trim();
  const o={date:g("date"),no:g("no"),type:g("type"),fromKind:g("fromKind")||"Vətəndaş",from:normName(g("from")),name:normName(g("name")),fin:normFin(g("fin")),birth:g("birth"),
    work:g("work"),pos:normName(g("pos")),summary:g("summary"),status:g("status")||"Baxılır",answerDate:g("answerDate")};
  for(const k of LET_DATA)o[k]=g(k);
  if(o.fromKind==="Vətəndaş")o.from="";if(o.status!=="İcraya göndərildi")o.redirOrg="";
  const base=letBaseAuto(o),gfo={};
  f.querySelectorAll("[data-auto]").forEach(el=>{const k=el.name,v=String(el.value||"").trim();if(el.dataset.ovr&&v!==String(base[k]??""))gfo[k]=v});
  o.gfo=gfo;return o}
/* əsas sahə dəyişəndə: əl ilə dəyişdirilməmiş RB xanaları dərhal yenilənir */
function letAutoRefresh(){const f=$("#lentry");if(!f)return;const base=letBaseAuto(readLetter());
  f.querySelectorAll("[data-auto]").forEach(el=>{if(el.dataset.ovr)return;const v=String(base[el.name]??"");
    if(el.tagName==="SELECT"&&v&&![...el.options].some(op=>op.value===v))el.add(new Option(v,v));el.value=v});gfToggle(f)}
const letSig=o=>JSON.stringify([["date","no","type","fromKind","from","name","fin","birth","work","pos","summary","status","answerDate",...LET_DATA].map(k=>String(o[k]??"")),
  Object.keys(o.gfo||{}).sort().map(k=>[k,o.gfo[k]])]);
function letPut(rec){const A=letAll(),i=A.findIndex(x=>x.id===rec.id);i>=0?A[i]=rec:A.push(rec)}
const letSheet=()=>{const L=letAll().slice().sort(letCmp("dateA"));
  return{name:"Ərizə və məktublar",title:"Daxil olan ərizə və məktubların qeydiyyat jurnalı",head:["№","Daxil olma tarixi","Sənədin №","Növü","Kimdən","Soyadı, adı, ata adı","FİN","Doğum tarixi","İş yeri","Vəzifəsi","Qısa məzmun","Mövzu","Nəticə","Cavab tarixi","Maddi yardım (AZN)","RB-yə göndərilib","Fayllar"],
    rows:L.map((x,i)=>{const a=letAuto(x);return[i+1,dmy(x.date),x.no||"",x.type||"",a.fromKind==="Təşkilat"?x.from||"":"Vətəndaş",x.name||"",x.fin||"",dmy(x.birth),x.work||"",x.pos||"",x.summary||"",(a.topic||"").replace(/_/g," "),lStatLbl(x.status||""),dmy(x.answerDate),x.aidKey?x.aidAmt:"",dmy(x.gfSent),(x.files||[]).map(f=>f.name).join("; ")]}),
    text:[2,6],w:[5,12,12,10,22,30,9,12,28,20,40,24,22,12,12,12,30]}};
/* Köhnə HİK-hesabatın ehtiyat faylından: sənədlər id-yə görə birləşir, təkrar köçürmə ikiqat yazmır */
async function letImport(){if(!guard())return;if(!HAS_API){toast("Bu imkan yalnız kompüter proqramında işləyir");return}
  const t=await window.api.openFile();if(!t)return;let d;try{d=JSON.parse(t)}catch(e){toast("Fayl oxunmadı");return}
  const src=Array.isArray(d&&d.letters)?d.letters:null;if(!src||!d.form){toast("Bu, HİK-hesabatın ehtiyat faylı deyil");return}
  const A=letAll(),have=new Set(A.map(x=>x.id)),neu=src.filter(x=>x&&x.id&&!have.has(x.id));
  if(!confirm(`Faylda ${src.length} sənəd var. Yeni əlavə olunacaq: ${neu.length}. Artıq köçürülmüş sənədlərə toxunulmur. Davam edilsin?`))return;
  window.api.snapshot("erize-kocurulmeden-once");A.push(...neu);
  const g=d.form.gf||{};if(!DB.gf){DB.gf={};for(const k of["kom","iqt","ray","resp"])if(g[k])DB.gf[k]=g[k]}
  DB.letMig46=0;letMigrate46();letAidSync();
  commit(`${neu.length} sənəd köçürüldü`)}
/* yeniləmə 116: ərizə/məktubun faylları. Fayl seçiləndən sonra qeyd yenidən tapılır (arada RB növbəsi onu yeni obyektlə əvəz edə bilər) */
function bindLetFiles(letSave){const id=()=>LS.edit,rec=i=>letAll().find(x=>x.id===i);
  const add=async getP=>{if(!guard())return;const wasNew=!LS.edit,r=letSave(true);if(!r)return;let got=null;try{got=await getP(r.id)}catch(e){}
    const x=rec(r.id);if(!got||!got.length||!x){if(wasNew)toast(`№ ${r.no} qeydə alındı, fayl əlavə edilmədi`);render();return}
    x.files=[...(x.files||[]),...got];commit(wasNew?`№ ${x.no} qeydə alındı, ${got.length} fayl əlavə edildi`:`${got.length} fayl əlavə edildi`)};
  const pick=()=>add(i=>window.api.filesAdd(fSec("letters"),i));
  $("#fAddNew")?.addEventListener("click",pick);$("#fAdd")?.addEventListener("click",pick);
  const dz=$("#dropZone");if(dz&&HAS_API){dz.ondragover=e=>{e.preventDefault();dz.classList.add("over")};dz.ondragleave=()=>dz.classList.remove("over");
    dz.ondrop=e=>{e.preventDefault();dz.classList.remove("over");if(e.dataTransfer.files.length){const fl=e.dataTransfer.files;add(i=>window.api.filesAddDropped(fSec("letters"),i,fl))}}}
  const on=(k,fn)=>$$(`[data-${k}]`).forEach(b=>b.onclick=()=>{const r=rec(id()),fl=r&&(r.files||[])[+b.getAttribute("data-"+k)];if(fl)fn(r,fl)});
  on("fopen",async(r,fl)=>{const t=await window.api?.fileOpen(fl.rel);if(t)toast(t)});
  on("fshow",(r,fl)=>window.api?.fileShow(fl.rel));
  /* əvvəlcə formada yazılanlar saxlanılır ki, ekran yenilənəndə itməsin */
  on("frep",async(r0,fl)=>{if(!guard())return;const r=letSave(true);if(!r)return;const nf=await window.api.fileReplace(fSec("letters"),r.id,fl.rel);const x=rec(r.id);
    if(!nf||!x){render();return}x.files=(x.files||[]).map(q=>q.rel===fl.rel?nf:q);commit(`«${fl.name}» → «${nf.name}» ilə əvəz edildi`)});
  on("fdel",async(r0,fl)=>{if(!confirm(`«${fl.name}» faylı kompüterdən silinsin?`)||!guard())return;const r=letSave(true);if(!r)return;if(HAS_API)await window.api.fileDel(fl.rel);const x=rec(r.id);
    if(x)x.files=(x.files||[]).filter(q=>q.rel!==fl.rel);commit("Fayl silindi")})}
function bindLetters(){const f=$("#lentry");gfToggle(f);
  /* yeni sənəddə №: tarix və ya «Kimdən» dəyişəndə özü yenilənir — № əl ilə yazılana qədər */
  if(LS.edit)LS.noAuto=false;
  const noUpd=()=>{if(LS.edit||!LS.noAuto)return;$("#l-no").value=nextNo($("#l-date").value,$("#l-fromkind").value)};
  $("#l-no").addEventListener("input",()=>{LS.noAuto=false});
  $("#l-date").addEventListener("change",noUpd);$("#l-fromkind").addEventListener("change",noUpd);
  f.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.auto!==undefined)e.target.dataset.ovr="1";letAutoRefresh();if(!LS.edit)LS.draft=readLetter()});
  $("#l-name").addEventListener("input",e=>{const m=memByKey(e.target.value);if(!m)return;
    const set=(id,v)=>{const el=$(id);if(el&&v)el.value=v};set("#l-fin",m.fin);set("#l-birth",m.birth);set("#l-work",m.unit);set("#l-pos",m.pos);
    if(m.birth)$("#l-age").textContent=lAge(m.birth);letAutoRefresh();if(!LS.edit)LS.draft=readLetter()});
  f.addEventListener("input",e=>{if(e.target.dataset&&e.target.dataset.auto!==undefined&&e.target.tagName==="INPUT")e.target.dataset.ovr="1";
    if(e.target.name==="summary")letAutoRefresh();
    if(!LS.edit)LS.draft=readLetter();if(e.target.name==="birth")$("#l-age").textContent=lAge(e.target.value);if(e.target.name==="fin"){const p=e.target.selectionStart;e.target.value=e.target.value.toUpperCase();try{e.target.setSelectionRange(p,p)}catch(x){}}});
  /* nəticə «Baxılır»dan başqa seçiləndə cavab tarixi boşdursa — bu gün */
  $("#l-status").addEventListener("change",e=>{const a=$("#l-ans");if(a.readOnly){a.readOnly=false;a.style.background=""}if(e.target.value!=="Baxılır"&&!a.value)a.value=todayISO();if(e.target.value==="Baxılır")a.value="";letAutoRefresh()});
  /* quiet: fayl əlavə edilməzdən əvvəl formanı yadda saxlayır (ekranı yeniləmir); qeydi qaytarır, alınmasa null */
  const letSave=quiet=>{const o=readLetter(),m=$("#lmsg");const err=t=>{m.className="form-msg err";m.textContent=t;if(quiet)m.scrollIntoView({block:"center"});return null};
    const miss=[];if(!o.date)miss.push("daxil olma tarixi");if(!o.no)miss.push("sənədin №");
    if(o.fromKind==="Təşkilat"&&!o.from)miss.push("təşkilatın adı");if(o.fromKind==="Vətəndaş"&&!o.name)miss.push("soyadı, adı, ata adı");
    if(miss.length)return err((quiet?"Fayl əlavə etmək üçün əvvəlcə doldurun: ":"Doldurun: ")+miss.join(", "));
    if(o.fin&&!/^[0-9A-Z]{7}$/.test(o.fin))return err("FİN 7 hərf və rəqəmdən ibarət olmalıdır.");
    if(o.birth&&o.birth>todayISO())return err("Doğum tarixi gələcəkdə ola bilməz.");
    if(o.answerDate&&o.answerDate<o.date)return err("Cavab tarixi daxil olma tarixindən əvvəl ola bilməz.");
    const dup=letPool().find(x=>x.id!==LS.edit&&x.no===o.no&&letYear(x)===o.date.slice(0,4));
    if(dup&&f.dataset.dupOk!==o.no){f.dataset.dupOk=o.no;return err(`№ ${o.no} bu il artıq istifadə olunub. Yenə də saxlamaq üçün düyməni bir daha basın.`)}
    const prev=LS.edit&&letAll().find(x=>x.id===LS.edit);const rec={...(prev||{}),...o,id:LS.edit||newId(),updatedAt:new Date().toISOString()};
    if(!prev)rec.createdAt=rec.updatedAt;
    /* nəticəni əl ilə dəyişən — avtomatik bağlantı artıq onu geri qaytarmır */
    if(prev&&prev.aidAuto&&o.status!==prev.status){delete rec.aidAuto;delete rec.aidAns;delete rec.aidAns0;delete rec.aidSt0}
    for(const k of LET_OLD)if(!(k in o))delete rec[k];
    if(!guard())return null;letPut(rec);const was=!!LS.edit;LS.edit=rec.id;LS.confirm=null;LS.draft=null;LS.noAuto=true;letAidSync();
    if(quiet){if(!persist())return null}else commit(was?"Dəyişiklik yadda saxlandı":`№ ${rec.no} qeydə alındı`);
    if(letSyncMsg){const t=letSyncMsg;letSyncMsg="";setTimeout(()=>toast(t),3300)}
    return letAll().find(x=>x.id===rec.id)||null};
  f.addEventListener("submit",e=>{e.preventDefault();letSave(false)});
  bindLetFiles(letSave);
  $("#lCancel")?.addEventListener("click",()=>{LS.edit=null;LS.noAuto=true;LS.draft=null;LS.confirm=null;LS.pend=false;render()});
  $("#lDel")?.addEventListener("click",()=>{if(LS.confirm!==LS.edit){LS.confirm=LS.edit;render();return}if(!guard())return;const del=letAll().find(x=>x.id===LS.edit);
    if(HAS_API)for(const fl of(del&&del.files)||[])window.api.fileDel(fl.rel);DB.letters=letAll().filter(x=>x.id!==LS.edit);LS.edit=null;LS.confirm=null;LS.pend=false;commit("Sənəd silindi")});
  $("#lAid")?.addEventListener("click",()=>{const v=id=>(($("#"+id)||{}).value||"").trim();
    /* yeniləmə 60: Hesabat «Əməliyyatlar → Yeni əməliyyat» formasını 2.4.1 və bu şəxslə dolu açır (ümumi localStorage «ht_aidreq») */
    try{localStorage.setItem("ht_aidreq",JSON.stringify({ts:Date.now(),name:v("l-name"),fin:v("l-fin").toUpperCase(),birth:v("l-birth"),unit:v("l-work"),pos:v("l-pos"),no:v("l-no"),date:v("l-date"),sum:v("l-summary")}))}catch(e){}
    window.api.openHesabat();toast("Hesabatda yeni maddi yardım forması açıldı: məbləği yazıb «Əlavə et» basın — ərizə özü «Maddi yardım verildi» olacaq.")});
  const root=$("#view"),gmsg=t=>{const e=root.querySelector("[data-gf-msg]");if(e){e.className="form-msg err";e.textContent=t}};
  root.querySelector("[data-gf-open]")?.addEventListener("click",()=>{const rec=letAll().find(x=>x.id===LS.edit);if(!rec)return;
    if(letSig(readLetter())!==letSig({...rec,gfo:rec.gfo||{}})){gmsg("Əvvəlcə dəyişiklikləri «Yadda saxla» düyməsi ilə saxlayın, sonra formanı açın.");return}
    const r=letBuild(rec);if(r.miss.length){gmsg("RB forması üçün bunları doldurub yadda saxlayın: "+r.miss.join(", ")+".");return}
    gfOpenUrl(r.url);LS.pend=rec.id;render()});
  root.querySelector("[data-gf-yes]")?.addEventListener("click",()=>{const rec=letAll().find(x=>x.id===LS.edit);LS.pend=false;if(rec)letPut({...rec,gfSent:todayISO()});commit("RB formasına göndərildi kimi işarələndi")});
  root.querySelector("[data-gf-no]")?.addEventListener("click",()=>{LS.pend=false;render()});
  root.querySelector("[data-gf-undo]")?.addEventListener("click",()=>{const rec=letAll().find(x=>x.id===LS.edit);if(!rec)return;const r={...rec};delete r.gfSent;letPut(r);commit("İşarə götürüldü")});
  $("#lNone").addEventListener("click",()=>{const d=new Date(),m0=new Date(d.getFullYear(),d.getMonth()-1,1),iso=`${m0.getFullYear()}-${String(m0.getMonth()+1).padStart(2,"0")}-01`;
    if(letAll().some(x=>(x.date||"")>=iso)&&!confirm("Bu və keçən ay qeydə alınmış sənədlər var. Yenə də «Xeyr» cavabı ilə açılsın?"))return;
    gfOpenUrl(gfLink([[1261436718,gfCfg().kom],[541207369,"Xeyr"]]))});
  $("#lst").addEventListener("change",e=>{LS.st=e.target.value;render()});$("#lRb").addEventListener("change",e=>{LS.rb=e.target.value;render()});
  $("#lSort").addEventListener("change",e=>{LS.sort=e.target.value;try{localStorage.setItem("ht_lsort",LS.sort)}catch(x){}render()});
  searchBox("#lq",v=>LS.q=v);
  $("#lExp").onclick=()=>exportSheets([letSheet()],"Ərizə və məktublar");
  $("#rqGoHub")?.addEventListener("click",()=>{UI.tab="rbf";render();window.scrollTo(0,0)});$("#lHub")?.addEventListener("click",()=>{UI.tab="rbf";render();window.scrollTo(0,0)});$("#rqSent")?.addEventListener("click",rqSent);$("#rqRe")?.addEventListener("click",()=>{RQ.i=Math.min(RQ.i,RQ.ids.length);rqOpen()});
  $("#rqSkip")?.addEventListener("click",()=>{RQ.i++;rqOpen()});$("#rqStop")?.addEventListener("click",()=>rqEnd(false));$("#lImp").onclick=letImport;
  $$("#view tr[data-let]").forEach(t=>{const open=()=>{LS.edit=t.dataset.let;LS.confirm=null;LS.pend=false;render();if(innerWidth<860)$("#lentry").scrollIntoView({behavior:"smooth"})};t.addEventListener("click",open);t.addEventListener("keydown",e=>{if(e.key==="Enter")open()})})}
const TABS=[["home","Ümumi"],["mem","Üzvlər"],["bodies","Komitə və komissiyalar"],["orgs","İlk təşkilatlar"],["events","Tədbirlər planı"],["prots","Sənədlər"],["letters","Ərizə və məktublar"],["rbf","📤 RB formaları"],["settings","Parametrlər"]];
/* Alt bölmələr: səhifənin yuxarısında düymə kimi */
const SUB={orgs:[["orgs","İlk təşkilatlar"],["chairs","İlk təşkilat sədrləri"],["dues","Üzvlük haqqı 2%"]],mem:[["mem","Üzvlər"],["vet","Veteran, Qazi, Şəhid ailəsi"]],prots:[["prots","Protokollar"],["plens","Plenumlar"],["acts","Aktlar"],["contracts","Müqavilələr"]],events:[["events","Tədbirlər planı"],["trainings","Təlimlər"],["cal","İstehsalat təqvimi"]]};
const PARENT={chairs:"orgs",dues:"orgs",vet:"mem",plens:"prots",acts:"prots",contracts:"prots",cal:"events",trainings:"events"};
function subNav(cnt){const g=SUB[PARENT[UI.tab]||UI.tab];if(!g)return"";
  return`<div class="subnav" role="tablist">${g.map(([k,l])=>`<button class="subtab" role="tab" data-tab="${k}" aria-selected="${UI.tab===k}">${l}${cnt[k]?` <span class="n">${cnt[k]}</span>`:""}</button>`).join("")}</div>`}
function render(){
  if(ARCV&&UI.tab==="rbf")UI.tab="letters"; /* 119: arxivdə RB formaları açılmır (köhnə surətlə forma göndərilməsin) */
  document.documentElement.dataset.sec=PARENT[UI.tab]||UI.tab;
  $("#hdrOrg").textContent=DB.org||DEF_ORG;
  const cnt={mem:active().length,bodies:DB.bodies.length,vet:active().filter(m=>statusParts(m.status).some(p=>!isChairSt(p))).length,chairs:active().filter(isOrgChair).length,orgs:DB.orgs.filter(orgActive).length,events:DB.events.length,prots:DB.prots.length,plens:DB.plens.length,acts:(DB.acts||[]).length,contracts:DB.contracts.length,trainings:(DB.trainings||[]).length,letters:(DB.letters||[]).filter(x=>x.status==="Baxılır").length,rbf:rbxUnsent()};
  $("#tabs").innerHTML=TABS.filter(([k])=>(!VIEW||(k!=="rbf"&&k!=="settings"))&&!(ARCV&&k==="rbf")).map(([k,l])=>`<button class="tab" role="tab" data-tab="${k}" aria-selected="${UI.tab===k||PARENT[UI.tab]===k}">${l}${cnt[k]?`<span class="n">${cnt[k]}</span>`:""}</button>`).join("")+(HAS_API&&window.api.openHesabat?`<button class="tab tab-hes" type="button" style="margin-left:auto;color:#fff;font-weight:700" data-open="hesabat" title="MİHİ RK-maliyyə — gəlir və xərclər uçotu (ayrıca pəncərədə açılır)">📊 Hesabat</button>`:"");
  licBar();
  const v=$("#view");
  const R={home:homeHTML,mem:memHTML,bodies:bodiesHTML,vet:vetHTML,orgs:()=>regHTML("orgs"),events:()=>regHTML("events"),prots:()=>regHTML("prots"),plens:()=>regHTML("plens"),acts:()=>{if(!DB.acts)DB.acts=[];return regHTML("acts")},contracts:()=>regHTML("contracts"),trainings:()=>{if(!DB.trainings)DB.trainings=[];return regHTML("trainings")},cal:calHTML,chairs:chairsHTML,dues:duesHTML,letters:lettersHTML,rbf:rbfHTML,settings:settingsHTML}[UI.tab];
  v.innerHTML=arcBarHTML()+subNav(cnt)+R();
  ({home:bindHome,mem:bindMem,bodies:bindBodies,vet:bindVet,orgs:()=>bindReg("orgs"),events:()=>bindReg("events"),prots:()=>bindReg("prots"),plens:()=>bindReg("plens"),acts:()=>bindReg("acts"),contracts:()=>bindReg("contracts"),trainings:()=>bindReg("trainings"),cal:bindCal,chairs:bindChairs,dues:bindDues,letters:bindLetters,rbf:bindRbf,settings:bindSettings})[UI.tab]();
  bindArc();addPrintBtns();if(VIEW)viewTidy()}
/* yeniləmə 101: baxış rejimində yazma elementləri: yeni qeyd formaları gizlənir, açılmış qeydin xanaları bağlanır, düymələr (keçidlərdən başqa) gizlənir */
function viewTidy(){const V=$("#view");if(!V)return;
  if(VIEW&&(UI.tab==="rbf"||UI.tab==="settings")){UI.tab="home";render();return}
  V.querySelectorAll("form").forEach(f=>{const sb=f.querySelector("button[type=submit]"),t=sb?sb.textContent.trim():"";
    if(/^(Əlavə et|Qeydə al)$/.test(t)){const c=f.closest("section.card,.card");if(c)c.classList.add("vhide");else f.classList.add("vhide");return}
    f.querySelectorAll(".form-actions,button,details.gf").forEach(x=>x.classList.add("vhide"))});
  V.querySelectorAll("input,select,textarea").forEach(el=>{if(el.closest(".reg-tools")||el.type==="search"||el.classList.contains("srch"))return;el.disabled=true});
  V.querySelectorAll("button").forEach(b=>{if(b.closest(".subnav,.chips")||b.matches(".subtab,.pchip,.doc-btn,.cal-d,#arcExit,.dues-m,#dPrev,#dNext,#dView,[data-b]"))return;if(b.closest(".reg-tools")&&b.matches("#mView,#dView"))return;b.classList.add("vhide")});
  V.querySelectorAll(".files .drop,.top-files .empty-f,#lNone,#lHub,#lImp").forEach(x=>(x.closest("p")||x).classList.add("vhide"))}
try{if(VIEW){const st=document.createElement("style");st.textContent="html.baxis .vhide,html.baxis .print-btn,html.baxis .author,html.baxis #licBar{display:none!important}html.baxis input:disabled,html.baxis select:disabled,html.baxis textarea:disabled{opacity:1;color:inherit;background:transparent;border-color:transparent;-webkit-text-fill-color:currentColor;resize:none}html.baxis .tbl-wrap{overflow-x:auto}";document.head.appendChild(st)}}catch(e){}
/* lisenziya: qırmızı zolaq (yoxdur/bitib), sarı zolaq (30 gündən az qalıb), açılışda aktivləşdirmə pəncərəsi */
const licDays=()=>LIC.until&&LIC.today?Math.round((Date.parse(LIC.until)-Date.parse(LIC.today))/864e5):null;
const LIC_REASON={othermachine:"Bu açar başqa kompüter üçün yaradılıb.",hik:"Bu HİK-hesabatın açarıdır. MİHİ RK-idarəetmə üçün ayrıca açar lazımdır.",nomid:"Açarda kompüter kodu yoxdur.",sign:"Açar etibarsızdır (imza uyğun gəlmir).",format:"Açar düzgün deyil — tam köçürüldüyünü yoxlayın."};
const midHTML=()=>LIC.mid?`<div class="lic-mid"><span class="mut">${WEB?"Bu cihazın kodu":"Bu kompüterin kodu"}</span><div class="lic-mid-row"><b class="mono">${esc(LIC.mid)}</b><button class="btn" type="button" data-copymid="${esc(LIC.mid)}">Kopyala</button></div></div>`:"";
function bindMid(root){root.querySelectorAll("[data-copymid]").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copymid);toast("Kompüter kodu kopyalandı")}catch(e){toast("Kodu əl ilə köçürün: "+b.dataset.copymid)}})}
function licActivate(key){const k=String(key||"").trim();const r=HAS_API?window.api.licSet(k):webLic(k);if(r.status!=="invalid"){LIC=r;if(WEB)lsSetK("ht_lic",k.replace(/\s+/g,""))}return r}
let licDismissed=false;
function licBar(){let b=$("#licBar");if(VIEW){b&&b.remove();$("#licModal")?.remove();return}const d=licDays(),warn=licOk()&&d!=null&&(d<=30||LIC.demo);
  if(licOk()&&!warn){b&&b.remove();$("#licModal")?.remove();return}
  if(!b){b=document.createElement("div");b.id="licBar";document.body.prepend(b)}
  b.className="lic-bar"+(warn?" warn":"");
  b.innerHTML=warn&&LIC.demo?`<b>Demo versiya</b> — bitməsinə <b>${d+1} gün</b> qalıb (${dmy(LIC.until)}-dək). Tam lisenziya üçün AzerSoft LLC ilə əlaqə saxlayın. <button class="btn" type="button" id="licGo">Açar daxil et</button>`:warn?`Lisenziyanın bitməsinə <b>${d} gün</b> qalıb (${dmy(LIC.until)}). Uzatmaq üçün AzerSoft LLC ilə əlaqə saxlayın.`:`${esc(licMsg())} <button class="btn" type="button" id="licGo">Lisenziya açarı daxil et</button>`;
  $("#licGo")?.addEventListener("click",()=>{UI.tab="settings";render();setTimeout(()=>$("#lic-key")?.focus(),50)});
  if((LIC.status==="none"||LIC.status==="invalid")&&!licDismissed&&!$("#licModal")){
    const md=document.createElement("div");md.id="licModal";md.className="lic-modal";
    md.innerHTML=`<div class="lic-box" role="dialog" aria-modal="true" aria-labelledby="licT"><img src="logo.png" alt="" style="width:72px;height:72px"><h2 id="licT">Proqramı aktivləşdirin</h2>
      <p class="mut">MİHİ RK-idarəetmə AzerSoft LLC-yə məxsusdur. Lisenziya açarı almaq üçün <b>${WEB?"bu cihazın kodunu":"bu kompüterin kodunu"}</b> AzerSoft LLC-yə göndərin, aldığınız açarı aşağıya yapışdırın.</p>
      ${midHTML()}<textarea id="licModalKey" rows="4" spellcheck="false" placeholder="HTS1.…"></textarea><div class="form-msg" id="licModalMsg"></div>
      <div class="form-actions"><button class="btn primary" type="button" id="licModalGo">Aktivləşdir</button><button class="btn ghost" type="button" id="licModalLater">Yalnız baxış</button></div></div>`;
    document.body.append(md);bindMid(md);
    $("#licModalGo").onclick=()=>{const r=licActivate($("#licModalKey").value);
      if(r.status==="invalid"){const m=$("#licModalMsg");m.className="form-msg err";m.textContent=LIC_REASON[r.reason]||"Açar etibarsızdır.";return}
      md.remove();toast(r.status==="ok"?"Lisenziya aktivləşdi":r.status==="expired"?"Bu açarın müddəti artıq bitib":"Açar qəbul edildi");render()};
    $("#licModalLater").onclick=()=>{licDismissed=true;md.remove()}}}

/* ---------- Ümumi ---------- */
/* yaş qrupları — «Yaş üzrə» cədvəli və üzvlər siyahısının süzgəci üçün eyni */
const AGE_GR=[["30 yaşadək",0,29],["30–39",30,39],["40–49",40,49],["50–59",50,59],["60 və yuxarı",60,200]],NO_AGE="Təvəllüd yoxdur";
const inAge=(m,l)=>{const x=ageOf(m.birth);if(l===NO_AGE)return x==null;const g=AGE_GR.find(g=>g[0]===l);return !!g&&x!=null&&x>=g[1]&&x<=g[2]};
function barRows(list,total){const mx=Math.max(1,...list.map(x=>x[1]));
  return list.map(([l,n])=>`<tr><td>${esc(l)}</td><td class="num">${n}</td><td class="bar-c"><div class="hb"><i style="width:${(n/mx*100).toFixed(1)}%"></i></div></td><td class="num mut">${total?Math.round(n/total*100)+"%":""}</td></tr>`).join("")}
function homeHTML(){
  const A=active(),T=A.length,today=todayISO(),Y=+today.slice(0,4),M=today.slice(5,7);
  if(!DB.mem.length)return`<div class="card"><div class="empty"><b>Hələ məlumat yoxdur</b>Başlamaq üçün «Üzvlər» bölməsində üzvlərin Excel siyahısını, «Komitə və komissiyalar» bölməsində isə komissiyalar faylını yükləyin.
    <div class="form-actions" style="justify-content:center;margin-top:14px"><button class="btn primary" data-go="mem">Üzvlər siyahısını yüklə</button><button class="btn" data-go="bodies">Komissiyalar faylını yüklə</button></div></div></div>`;
  const q=A.filter(m=>m.gender==="qadın").length,k=A.filter(m=>m.gender==="kişi").length;
  const byOrg=new Map();for(const m of A){const n=orgName(m);byOrg.set(n,(byOrg.get(n)||0)+1)}
  const orgL=[...byOrg].sort((a,b)=>b[1]-a[1]);
  const ages=AGE_GR.map(([l])=>[l,A.filter(m=>inAge(m,l)).length]);
  const noAge=A.filter(m=>ageOf(m.birth)==null).length;if(noAge)ages.push(["Təvəllüd yoxdur",noAge]);
  const eduM=new Map();for(const m of A){const l=eduLevel(m.edu);eduM.set(l,(eduM.get(l)||0)+1)}
  const eduL=["Ali","Orta ixtisas","Peşə","Ümumi orta","Digər","Qeyd olunmayıb"].filter(l=>eduM.get(l)).map(l=>[l,eduM.get(l)]);
  const jub=A.filter(m=>m.birth&&[50,55,60,65,70,75,80].includes(Y-+m.birth.slice(0,4))).sort((a,b)=>a.birth.slice(5).localeCompare(b.birth.slice(5)));
  const retL=A.filter(m=>isRet(m.birth)).sort((a,b)=>a.birth.localeCompare(b.birth));
  const bday=A.filter(m=>m.birth&&m.birth.slice(5,7)===M).sort((a,b)=>a.birth.slice(8).localeCompare(b.birth.slice(8)));
  const soon=DB.events.filter(e=>!e.ongoing&&(evLate(e)||(evEnd(e)>=today&&e.status!=="İcra olunub"&&e.status!=="Ləğv edilib"))).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,8);
  const ctWarn=DB.contracts.map(c=>({c,s:ctState(c)})).filter(x=>x.s.d!=null&&x.s.d<=60).sort((a,b)=>a.s.d-b.s.d);
  const inBodies=new Set();DB.bodies.forEach(b=>b.people.forEach(p=>inBodies.add(nkey(p.name))));
  /* yoxlama */
  const finC=new Map();for(const m of DB.mem){if(m.fin)finC.set(m.fin,[...(finC.get(m.fin)||[]),m])}
  const dupF=[...finC].filter(([,l])=>l.length>1);
  const noFin=A.filter(m=>!m.fin),badFin=A.filter(m=>m.fin&&!/^[0-9A-Z]{7}$/.test(m.fin)),noBirth=A.filter(m=>!m.birth),noG=A.filter(m=>!m.gender);
  const notIn=[],fz=[];DB.bodies.forEach(b=>b.people.forEach(p=>{const mm=memMatch(p.name,p.fin);if(!mm)notIn.push({b,p});else if(mm.fuzzy&&nkey(mm.m.name)!==nkey(p.name))fz.push({b,p,m:mm.m})}));
  const outIn=[];DB.bodies.forEach(b=>b.people.forEach(p=>{const m=memByKey(p.name);if(m&&m.out)outIn.push({b,p})}));
  const chk=[[dupF.length,"Eyni FİN iki və daha çox şəxsdə",dupF.map(([f,l])=>`${f}: ${l.map(m=>esc(m.name)).join(", ")}`)],
    [notIn.length,"Komitə/komissiya üzvü üzv siyahısında tapılmadı (adın yazılışını yoxlayın)",notIn.map(x=>`${esc(x.p.name)} — ${esc(x.b.name)}`)],
    [fz.length,"Ad komissiyada və üzvlər siyahısında fərqli yazılıb («Adı düzəlt» ilə eyniləşdirin)",fz.map(x=>`${esc(x.p.name)} → ${esc(x.m.name)} — ${esc(x.b.name)}`)],
    [outIn.length,"Üzvlükdən xaric edilmiş şəxs komitə/komissiyadadır",outIn.map(x=>`${esc(x.p.name)} — ${esc(x.b.name)}`)],
    [noFin.length,"FİN yazılmayıb",noFin.map(m=>esc(m.name))],[badFin.length,"FİN 7 simvol deyil",badFin.map(m=>`${esc(m.name)} (${esc(m.fin)})`)],
    [noBirth.length,"Təvəllüd yazılmayıb",noBirth.map(m=>esc(m.name))],[noG.length,"Cinsi yazılmayıb",noG.map(m=>esc(m.name))]].filter(x=>x[0]);
  const mt=(l,v,s)=>`<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div><div class="s">${s}</div></div>`;
  const pl=m=>`<tr><td>${esc(m.name)}<div class="mut">${esc(orgName(m))}</div></td><td class="num">${dmy(m.birth)}</td><td class="num"><b>${Y-+m.birth.slice(0,4)}</b></td></tr>`;
  return`<div class="kpis">${mt("Üzvlər",T,`${DB.mem.length-T} nəfər xaric olunub`)}${mt("Qadın / kişi",`${q} / ${k}`,T?`qadınlar ${Math.round(q/T*100)}%`:"")}
    ${mt("İlk təşkilatlar",DB.orgs.filter(orgActive).length,`${new Set(A.map(m=>m.unit)).size} struktur bölmə`)}${mt("Seçkili orqanlarda",inBodies.size,`${DB.bodies.length} komitə və komissiya`)}</div>
  <div class="grid2">
    <section class="card printable" data-ptitle="Üzvlərin ilk təşkilatlar üzrə bölgüsü"><h2>İlk təşkilatlar üzrə</h2><div class="tbl-wrap"><table class="reg st-t"><thead><tr><th>Təşkilat</th><th class="num">Üzv</th><th></th><th class="num">Pay</th></tr></thead><tbody>${barRows(orgL,T)}</tbody></table></div></section>
    <div class="stack">
    <section class="card printable" data-ptitle="Üzvlərin yaş bölgüsü"><h2>Yaş üzrə</h2><table class="reg st-t"><tbody>${barRows(ages,T)}</tbody></table></section>
    <section class="card printable" data-ptitle="Üzvlərin təhsil üzrə bölgüsü"><h2>Təhsil üzrə</h2><table class="reg st-t"><tbody>${barRows(eduL,T)}</tbody></table></section></div>
    <section class="card printable" data-ptitle="${Y}-ci ildə yubileyi olan üzvlər"><h2>${Y}-ci ildə yubileylər <span class="badge">${jub.length}</span></h2><p class="hint">50, 55, 60, 65, 70, 75, 80 yaşı tamam olanlar.</p>
      <div class="tbl-wrap"><table class="reg"><thead><tr><th>S.A.A.</th><th class="num">Təvəllüd</th><th class="num">Yaş</th></tr></thead><tbody>${jub.map(pl).join("")||`<tr><td colspan="3" class="mut">Yoxdur</td></tr>`}</tbody></table></div></section>
    <section class="card printable" data-ptitle="Təqaüd yaşı (${RET_AGE}) tamam olan üzvlər"><h2 class="retd">Təqaüd yaşında (${RET_AGE}+) <span class="badge">${retL.length}</span></h2><p class="hint">${RET_AGE} yaşı tamam olmuş üzvlər — bütün siyahılarda qırmızı rənglə göstərilir.</p>
      <div class="tbl-wrap scroll-y"><table class="reg"><thead><tr><th>S.A.A.</th><th class="num">Təvəllüd</th><th class="num">Yaş</th></tr></thead><tbody>${retL.map(m=>`<tr class="ret" data-gomem="${m.id}" tabindex="0"><td><span class="retn">${esc(m.name)}</span><div class="mut">${esc(orgName(m))}</div></td><td class="num retd">${dmy(m.birth)}</td><td class="num retd">${ageOf(m.birth)}</td></tr>`).join("")||`<tr><td colspan="3" class="mut">Yoxdur</td></tr>`}</tbody></table></div></section>
    <section class="card printable" data-ptitle="Bu ay ad günü olan üzvlər"><h2>Bu ay ad günləri <span class="badge">${bday.length}</span></h2>
      <div class="tbl-wrap scroll-y"><table class="reg"><thead><tr><th>S.A.A.</th><th class="num">Təvəllüd</th><th class="num">Yaş</th></tr></thead><tbody>${bday.map(pl).join("")||`<tr><td colspan="3" class="mut">Yoxdur</td></tr>`}</tbody></table></div></section>
    <section class="card"><h2>Yaxın tədbirlər</h2>${soon.length?`<table class="reg"><tbody>${soon.map(e=>`<tr data-goev="${e.id}" tabindex="0"><td class="num">${dmy(e.date)}</td><td>${esc(e.title)}<div class="mut">${esc(e.resp||"")}</div></td><td class="nowrap"><span class="st ${evLate(e)?"rej":"pend"}">${esc(evWhen(e))}</span></td></tr>`).join("")}</tbody></table>`:`<p class="mut">Planlaşdırılmış tədbir yoxdur. «Tədbirlər planı» bölməsində əlavə edin.</p>`}</section>
    <section class="card"><h2>Müqavilələr</h2>${ctWarn.length?`<table class="reg"><tbody>${ctWarn.map(({c,s})=>`<tr data-goct="${c.id}" tabindex="0"><td>${esc(c.type||"")}${c.no?" № "+esc(c.no):""}<div class="mut">${esc(c.org||c.party||"")}</div></td><td class="num nowrap">${dmy(c.dateTo)}<div><span class="st ${s.c}">${esc(s.t)}</span></div></td></tr>`).join("")}</tbody></table>`:`<p class="mut">${DB.contracts.length?`${DB.contracts.length} müqavilə; müddəti bitən və ya 60 gün ərzində bitəcək müqavilə yoxdur.`:"Müqavilə əlavə olunmayıb. «Müqavilələr» bölməsində kollektiv müqavilə və sazişləri faylları ilə birlikdə saxlaya bilərsiniz."}</p>`}</section>
    <section class="card"><h2>Məlumatların yoxlanması</h2>${chk.length?chk.map(([n,l,items])=>`<details class="chk"><summary><span class="st pend">${n}</span> ${l}</summary><ul>${items.slice(0,60).map(i=>`<li>${i}</li>`).join("")}${items.length>60?`<li>… və daha ${items.length-60}</li>`:""}</ul></details>`).join(""):`<p class="mut">Problem tapılmadı.</p>`}</section>
  </div>`}
function bindHome(){$$("[data-go]").forEach(b=>b.onclick=()=>{UI.tab=b.dataset.go;render()});
  $$("[data-goev]").forEach(r=>r.onclick=()=>{UI.tab="events";UI.events.sel=r.dataset.goev;render()});
  $$("[data-gomem]").forEach(r=>r.onclick=()=>{UI.tab="mem";Object.assign(UI.mem,{view:"in",org:"",st:"",g:"",age:"",q:"",sel:r.dataset.gomem});render()});
  $$("[data-goct]").forEach(r=>r.onclick=()=>{UI.tab="contracts";UI.contracts.sel=r.dataset.goct;render()})}

/* ---------- Üzvlər ---------- */
function memHTML(){
  const S=UI.mem,ed=S.sel&&DB.mem.find(m=>m.id===S.sel);
  const o=ed||S.draft||{name:"",gender:"",fin:"",birth:"",unit:"",pos:"",hired:"",edu:"",status:"",out:false,outDate:"",outNote:""};
  let L=DB.mem.filter(m=>S.view==="all"||(S.view==="out"?m.out:!m.out));
  if(S.org)L=L.filter(m=>orgName(m)===S.org);if(S.st)L=L.filter(m=>S.st==="—"?!m.status:statusParts(m.status).some(p=>stLow(p)===stLow(S.st)));if(S.g)L=L.filter(m=>m.gender===S.g);if(S.age)L=L.filter(m=>inAge(m,S.age));
  const q=lc(S.q);if(q)L=L.filter(m=>lc([m.name,m.fin,m.unit,m.pos,m.status,m.edu].join(" ")).includes(q));
  /* yeniləmə 114: «Xaric olunanlar» — xaric tarixinə görə, yenilər yuxarıda, tarixsizlər sonda */
  if(S.view==="out")L.sort((a,b)=>(!a.outDate-!b.outDate)||String(b.outDate||"").localeCompare(String(a.outDate||""))||a.name.localeCompare(b.name,"az"));
  else L.sort((a,b)=>((Number(a.no)||1e9)-(Number(b.no)||1e9))||a.name.localeCompare(b.name,"az"));
  const orgs=[...new Set(DB.mem.map(orgName))].sort((a,b)=>a.localeCompare(b,"az")),sts=[...new Set(DB.mem.flatMap(m=>statusParts(m.status)))].sort((a,b)=>a.localeCompare(b,"az"));
  const sel=(id,v,opts,all)=>`<select id="${id}"><option value="">${all}</option>${opts.map(x=>`<option${x===v?" selected":""}>${esc(x)}</option>`).join("")}</select>`;
  const shown=L.slice(0,600);
  const rows=shown.map((m,i)=>`<tr tabindex="0" data-id="${m.id}" class="${m.id===S.sel?"sel":""} ${m.out?"out":""} ${!m.out&&isRet(m.birth)?"ret":""}"><td class="num">${i+1}</td>
    <td>${m.out?esc(m.name):retName(esc(m.name),m.birth)}<div class="mut">${esc(m.fin)}${m.birth?` · <span class="${!m.out&&isRet(m.birth)?"retd":""}">${dmy(m.birth)}</span>`:""}${m.status?` · <b class="sst">${esc(m.status)}</b>`:""}${m.out?' · <span class="st rej">xaric</span>'+(m.outDate?" "+dmy(m.outDate):""):""}</div>${m.out&&m.outBasis?`<div class="mut">${esc(m.outBasis)}</div>`:""}</td>
    <td>${esc(m.unit)}<div class="mut">${esc(m.pos)}</div></td><td class="num">${S.view==="out"?(m.outDate?`<b>${dmy(m.outDate)}</b>`:"—")+(m.hired?`<div class="mut">təyinat ${dmy(m.hired)}</div>`:""):dmy(m.hired)}</td></tr>`).join("");
  const B=ed?bodiesOf(ed):[];
  return`<div class="split">
  <section class="card${ed?" printable":""}" data-ptitle="Üzvün kartı — ${esc(o.name)}"><h2>${ed?"Üzvün kartı":"Yeni üzv"}</h2>
    <p class="hint">${ed?"Məlumatları dəyişib «Yadda saxla» düyməsini basın.":"Siyahıdan şəxsi seçin və ya yeni üzv əlavə edin."}</p>
    <form class="entry" id="mForm" novalidate>
      <div class="fld"><label for="m-name">Soyadı, adı, ata adı *</label><input id="m-name" name="name" value="${esc(o.name)}" autocomplete="off"></div>
      <div class="row2"><div class="fld"><label for="m-fin">FİN</label><input id="m-fin" name="fin" value="${esc(o.fin)}" maxlength="7" class="fin"></div>
        <div class="fld"><label for="m-gender">Cinsi</label><select id="m-gender" name="gender"><option value=""></option>${["qadın","kişi"].map(g=>`<option${o.gender===g?" selected":""}>${g}</option>`).join("")}</select></div></div>
      <div class="row2"><div class="fld"><label for="m-birth">Təvəllüdü</label><input id="m-birth" name="birth" type="date" value="${esc(o.birth)}"><span class="help${isRet(o.birth)?" retd":""}">${o.birth?ageOf(o.birth)+" yaş"+(isRet(o.birth)?" — təqaüd yaşı tamam olub":""):""}</span></div>
        <div class="fld"><label for="m-hired">Təyinat tarixi</label><input id="m-hired" name="hired" type="date" value="${esc(o.hired)}"></div></div>
      <div class="fld"><label for="m-unit">Struktur bölmə</label><textarea id="m-unit" name="unit" rows="2">${esc(o.unit)}</textarea></div>
      <div class="fld"><label for="m-orgId">İlk təşkilat</label><select id="m-orgId" name="orgId"><option value="">Avtomatik (struktur bölməyə görə)${!o.orgId&&o.unit?": "+esc(orgName({unit:o.unit})):""}</option>${DB.orgs.map(x=>`<option value="${x.id}"${o.orgId===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></div>
      <div class="fld"><label for="m-pos">Vəzifə</label><input id="m-pos" name="pos" value="${esc(o.pos)}"></div>
      <div class="fld"><label for="m-edu">Təhsili, təhsil müəssisəsi, ixtisası</label><textarea id="m-edu" name="edu" rows="2">${esc(o.edu)}</textarea></div>
      <div class="fld"><label for="m-status">Statusu</label><input id="m-status" name="status" list="stList" value="${esc(o.status)}" placeholder="Veteran, Qazi, Şəhid ailəsi…"><datalist id="stList">${STATUSES.map(s=>`<option>${s}</option>`).join("")}</datalist></div>
      <details class="m-rb"${MEM_YN.some(([k])=>o[k])||o.phone?" open":""}><summary>Reyestr üçün məlumatlar</summary><div class="fld"><label for="m-phone">Telefon</label><input id="m-phone" name="phone" value="${esc(o.phone||"")}"></div>
        <div class="row2 m-rb-g">${MEM_YN.map(([k,l])=>`<div class="fld"><label for="m-${k}">${l}</label><select id="m-${k}" name="${k}"><option value=""></option>${RB_YN.map(x=>`<option${o[k]===x?" selected":""}>${x}</option>`).join("")}</select></div>`).join("")}</div></details>
      <label class="chkl"><input type="checkbox" name="out" id="m-out"${o.out?" checked":""}> Üzvlükdən xaric edilib</label>
      <div class="entry" id="m-outBox"${o.out?"":" hidden"}>${(()=>{const inL=EXIT_BASIS.includes(o.outBasis||"");const other=!!o.outBasis&&!inL;return`
        <div class="fld"><label for="m-outBasis">Əmək Məcəlləsinin hansı bəndinə uyğun olaraq</label><select id="m-outBasis" name="outBasisSel"><option value="">— seçin —</option>${EXIT_BASIS.map(b=>`<option${o.outBasis===b?" selected":""}>${esc(b)}</option>`).join("")}<option value="__other"${other?" selected":""}>Digər (özünüz yazın)…</option></select>
          <input id="m-outOther" name="outBasisOther" value="${esc(other?o.outBasis:"")}" placeholder="məs.: maddə 70, «d» bəndi"${other?"":" hidden"} style="margin-top:6px"></div>`})()}
        <div class="row2"><div class="fld"><label for="m-outDate">Xaric tarixi</label><input id="m-outDate" name="outDate" type="date" value="${esc(o.outDate)}"></div>
        <div class="fld"><label for="m-outNote">Qeyd (əmr №, tarix)</label><input id="m-outNote" name="outNote" value="${esc(o.outNote)}"></div></div></div>
      ${ed?`<div class="fld"><label>Seçkili orqanlarda</label>${B.length?`<ul class="blist">${B.map(x=>`<li><a href="#" data-body="${x.b.id}">${esc(x.b.name)}</a>${x.p.role?` — <b>${esc(x.p.role)}</b>`:""}</li>`).join("")}</ul>`:`<span class="mut">Yoxdur</span>`}</div>`:""}
      <div class="form-msg" id="mMsg"></div>
      <div class="form-actions"><button class="btn primary" type="submit">${ed?"Yadda saxla":"Əlavə et"}</button>${ed?`<button class="btn" type="button" id="mClose">Bağla</button><button class="btn ghost" type="button" id="mDel">Sil</button>`:""}</div>
    </form></section>
  <section class="card printable" data-ptitle="Həmkarlar ittifaqı üzvlərinin siyahısı"><h2>Üzvlərin siyahısı</h2>
    <div class="reg-tools">
      <select id="mView"><option value="in"${S.view==="in"?" selected":""}>Üzvlər (${active().length})</option><option value="out"${S.view==="out"?" selected":""}>Xaric olunanlar (${DB.mem.length-active().length})</option><option value="all"${S.view==="all"?" selected":""}>Hamısı (${DB.mem.length})</option></select>
      ${sel("mOrg",S.org,orgs,"Bütün ilk təşkilatlar")}${sel("mSt",S.st,["—",...sts],"Bütün statuslar")}${sel("mG",S.g,["qadın","kişi"],"Cinsi: hamısı")}${sel("mAge",S.age,[...AGE_GR.map(g=>g[0]),NO_AGE],"Yaş: hamısı")}
      <input id="mq" class="srch" type="search" placeholder="Axtar: ad, FİN, vəzifə…" value="${esc(S.q)}"></div>
    <div class="reg-tools"><button class="btn" id="mImp" title="Üzvlər Excel faylı. «Ləğv edilənlər» vərəqi yüklənmir">Excel-dən yüklə</button><input type="file" id="mFile" accept=".xlsx,.xls" hidden>${DB.mem.length?`<button class="btn danger" id="mClear" title="Bütün üzv siyahısını silir. Sonra yeni Excel faylını yükləyə bilərsiniz">Siyahını sil</button>`:""}
      ${HAS_API&&window.api.hikMembers?`<button class="btn" id="mHik" title="Bu kompüterdəki HİK-hesabat proqramının «Uçot kartı» siyahısından üzvləri götürür">HİK-hesabatdan götür</button>`:""}
      <button class="btn" id="mPT" title="«ÜMUMİ SİYAHI-PT» Excel faylı: qırmızı rəngli sətirlər (işdən azad olunanlar) xaric olunanlar siyahısına əlavə edilir">İşdən azad olunanlar (ümumi siyahı)</button><input type="file" id="mPTFile" accept=".xlsx,.xls" hidden>
      <button class="btn" id="mExp">Excel-ə çıxar</button></div>
    <div class="sum"><b>${L.length}</b> nəfər${S.org?" · "+esc(S.org):""}${S.age?" · Yaş: "+esc(S.age):""}${L.length>shown.length?` · ilk ${shown.length} göstərilir, axtarışla daraldın`:""}</div>
    <div class="tbl-wrap"><table class="reg"><thead><tr><th class="num">№</th><th>S.A.A.</th><th>Struktur bölmə / vəzifə</th><th class="num">${S.view==="out"?"Xaric tarixi":"Təyinat"}</th></tr></thead><tbody>
    ${rows||`<tr><td colspan="4"><div class="empty"><b>${DB.mem.length?"Uyğun qeyd yoxdur":"Siyahı boşdur"}</b>${DB.mem.length?"":"«Excel-dən yüklə» ilə üzvlərin siyahısını yükləyin."}</div></td></tr>`}</tbody></table></div></section></div>`}
function readMemForm(){const f=new FormData($("#mForm"));const g=k=>String(f.get(k)??"").trim();
  const r={name:normName(g("name")),fin:normFin(g("fin")),gender:g("gender"),birth:g("birth"),hired:g("hired"),unit:normName(g("unit")),pos:normName(g("pos")),edu:normName(g("edu")),status:normName(g("status")),orgId:g("orgId"),phone:normName(g("phone")),dis:g("dis"),war:g("war"),shehid:g("shehid"),vet:g("vet"),poor:g("poor"),aid:g("aid"),pens:g("pens"),out:!!f.get("out"),outDate:g("outDate"),outNote:g("outNote"),
    outBasis:g("outBasisSel")==="__other"?normName(g("outBasisOther")):g("outBasisSel")};r.pensAuto=(!r.pens||r.pens===pensAutoVal(r))?1:0;return rbStFix(r)}
/* Kartda status yazılanda uyğun xana «Bəli» olur */
function rbStFix(m){const s=lc(m.status);for(const[k,re]of MEM_ST)if(re.test(s))m[k]="Bəli";return memDerive(m)}
function bindMem(){const S=UI.mem;const f=$("#mForm");
  bindRows(id=>{S.sel=id;S.draft=null;render()});
  /* yeniləmə 84: «Statusu» yazılanda/silinəndə reyestr xanaları (Şəhid ailəsi, Veteran, Müharibə əlilliyi, Əlillik) da dərhal dəyişir:
     status əlavə olunanda «Bəli», statusdan silinəndə «Xeyr» (əl ilə ayrıca seçilibsə, status ona toxunmayana qədər dəyişmir) */
  let stPrev=lc($("#m-status")?.value||"");
  const stSync=()=>{const now=lc($("#m-status").value),ch=[];for(const[k,re]of MEM_ST){const el=$("#m-"+k);if(!el)continue;const was=re.test(stPrev),is=re.test(now);
      if(is&&!was&&el.value!=="Bəli"){el.value="Bəli";ch.push(k)}else if(was&&!is&&el.value==="Bəli"){el.value="Xeyr";ch.push(k)}}
    stPrev=now;if(ch.length){const d=f.querySelector("details.m-rb");if(d)d.open=true;ch.forEach(k=>{const el=$("#m-"+k);el.style.outline="2px solid #d9822b";setTimeout(()=>el.style.outline="",1600)})}};
  $("#m-status")?.addEventListener("input",stSync);
  /* yeniləmə 113: təvəllüd / xaric / əlillik dəyişəndə «Yaşa görə pensiya» (əl ilə dəyişdirilməyibsə) özü yenilənir */
  const pensCur=()=>pensAutoVal({birth:$("#m-birth")?.value||"",out:!!$("#m-out")?.checked,outDate:$("#m-outDate")?.value||"",dis:$("#m-dis")?.value||"",war:$("#m-war")?.value||""});
  let pensPrev=pensCur();
  const pensSync=()=>{const el=$("#m-pens");if(!el)return;const v=pensCur();if((el.value===""||el.value===pensPrev)&&el.value!==v){el.value=v;el.style.outline="2px solid #d9822b";setTimeout(()=>el.style.outline="",1600)}pensPrev=v};
  for(const id of["m-birth","m-out","m-outDate","m-dis","m-war"])$("#"+id)?.addEventListener("change",pensSync);
  $("#m-status")?.addEventListener("input",()=>setTimeout(pensSync,0));
  f.oninput=e=>{if(!S.sel)S.draft=readMemForm();if(e.target.name==="out"){$("#m-outBox").hidden=!e.target.checked;if(e.target.checked&&!$("#m-outDate").value)$("#m-outDate").value=todayISO()}
    if(e.target.name==="outBasisSel"){const x=e.target.value==="__other";$("#m-outOther").hidden=!x;if(x)$("#m-outOther").focus()}if(e.target.name==="fin")e.target.value=normFin(e.target.value)};
  f.onsubmit=e=>{e.preventDefault();const o=readMemForm(),msg=$("#mMsg");
    if(!o.name){msg.className="form-msg err";msg.textContent="Soyadı, adı, ata adını yazın.";return}
    if(o.fin&&!/^[0-9A-Z]{7}$/.test(o.fin)){msg.className="form-msg err";msg.textContent="FİN 7 hərf və rəqəmdən ibarət olmalıdır.";return}
    if(!o.out){o.outDate="";o.outNote="";o.outBasis=""}
    else if(!o.outBasis){msg.className="form-msg err";msg.textContent="Üzvlükdən xaric etmə əsasını (Əmək Məcəlləsinin bəndini) seçin.";return}
    if(!guard())return;let pn=0;
    if(S.sel){const i=DB.mem.findIndex(m=>m.id===S.sel),prev=DB.mem[i];DB.mem[i]={...prev,...o};pn=propagate(prev,DB.mem[i])}else{const r={...o,id:newId(),no:""};DB.mem.push(r);S.sel=r.id;S.draft=null}
    memVer++;commit(pn?`Yadda saxlandı · komissiyalarda da yeniləndi (${pn})`:"Yadda saxlandı")};
  $("#mClose")?.addEventListener("click",()=>{S.sel=null;render()});
  $("#mDel")?.addEventListener("click",()=>{const m=DB.mem.find(x=>x.id===S.sel);if(!m||!confirm(`«${m.name}» siyahıdan silinsin?\n(Üzvlükdən xaric etmək üçün «Üzvlükdən xaric edilib» işarəsindən istifadə edin.)`))return;if(!guard())return;DB.mem=DB.mem.filter(x=>x.id!==S.sel);S.sel=null;memVer++;commit("Silindi")});
  $$("[data-body]").forEach(a=>a.onclick=e=>{e.preventDefault();UI.tab="bodies";UI.body.sel=a.dataset.body;UI.body.person=null;render()});
  for(const[id,k]of[["mView","view"],["mOrg","org"],["mSt","st"],["mG","g"],["mAge","age"]])$("#"+id).onchange=e=>{S[k]=e.target.value;render()};
  searchBox("#mq",v=>S.q=v);
  $("#mImp").onclick=()=>$("#mFile").click();
  $("#mClear")?.addEventListener("click",()=>{const n=DB.mem.length,x=DB.mem.filter(m=>m.out).length;
    if(!confirm(`Üzv siyahısı silinsin?\n${n} nəfər: ${n-x} üzv, ${x} xaric olunan.\n\nKomitə və komissiyalara, protokollara və digər bölmələrə toxunulmur. Silinmədən əvvəl ehtiyat nüsxə saxlanılır.`)||!guard())return;
    if(HAS_API)window.api.snapshot("uzvler-silinmeden-once");DB.mem=[];memVer++;S.sel=null;S.draft=null;commit("Üzv siyahısı silindi. Yeni Excel faylını yükləyin")});
  $("#mFile").onchange=async e=>{const file=e.target.files[0];e.target.value="";if(!file||!guard())return;
    let L;try{L=parseMembers(await readWb(file))}catch(x){toast("Excel faylı oxunmadı");return}
    if(!L.length){toast("Faylda «Soyadı, adı, ata adı» və «FİN» sütunları tapılmadı");return}
    const old=new Map(DB.mem.map(m=>[memKey(m),m]));let same=0;
    /* yeniləmə 85: Excel-dəki BOŞ xana proqramdakı məlumatı silmir — yalnız doldurulmuş xanalar yenilənir. «Bəli/Xeyr» xanaları yalnız Excel-də açıq yazılıbsa dəyişir */
    const YNK=new Set(MEM_YN.map(x=>x[0]));
    const next=L.map(r0=>{const{_yn,...r}=r0;const ex=old.get(memKey(r));if(!ex)return{...r,id:newId()};same++;
      const put=Object.fromEntries(Object.entries(r).filter(([k,v])=>!YNK.has(k)&&k!=="pensAuto"&&k!=="out"&&k!=="outDate"&&k!=="outNote"&&v!==""&&v!=null));
      for(const k of _yn||[])put[k]=r[k];if((_yn||[]).includes("pens"))put.pensAuto=0;
      return rbStFix({...ex,...put,id:ex.id,out:r.out||ex.out,outDate:r.out?ex.outDate:(ex.out?ex.outDate:""),outNote:r.out?(ex.outNote||r.outNote):(ex.out?ex.outNote:"")})});
    const inFile=new Set(next.map(m=>m.id));const kept=DB.mem.filter(m=>!inFile.has(m.id)&&(m.orgId||m.ptRed));next.push(...kept);
    const inN=next.filter(m=>!m.out).length-kept.filter(m=>!m.out).length,outN=next.length-kept.length-inN,gone=DB.mem.length-same-kept.length;
    if(!confirm(`Faylda: ${inN} üzv${outN?` və ${outN} xaric olunan («Ləğv edilənlər»)`:""}.\n${L.rbSkip?`Yüklənməyən vərəq: ${L.rbSkip.join(", ")}.\n`:""}${L.rbCols&&L.rbCols.length?`Reyestr sütunları tapıldı: ${L.rbCols.join(", ")}.\n`:"Reyestr sütunları tapılmadı.\n"}${L.rbBad?`DİQQƏT: ${L.rbBad} xanada «Bəli»/«Xeyr» yazılmayıb, onlar boş qalacaq.\n`:""}${DB.mem.length?`Hazırkı siyahı (${DB.mem.length}) bu faylla əvəz olunacaq; ${same} nəfər tanındı${gone>0?`, ${gone} nəfər siyahıdan çıxacaq`:""}.\nƏl ilə qeyd etdiyiniz xaric məlumatları saxlanılır.\n${kept.length?`Ayrıca yüklənmiş ilk təşkilat üzvləri (${kept.length}) saxlanılır.\n`:""}`:""}Davam edilsin?`))return;
    if(HAS_API)window.api.snapshot("uzvler-oncesi");
    DB.mem=next;if(DB.ptFired2)applyFired(PT_RED,true);memVer++;S.sel=null;S.view="in";commit(`${next.length} nəfər yükləndi`)};
  $("#mExp").onclick=()=>exportSheets([memSheet()],"Üzvlərin siyahısı");
  $("#mPT").onclick=()=>$("#mPTFile").click();
  $("#mPTFile").onchange=async e=>{const file=e.target.files[0];e.target.value="";if(!file||!guard())return;
    let L;try{L=parsePT(XLSX.read(await file.arrayBuffer(),{type:"array",cellDates:false,cellStyles:true}))}catch(x){toast("Excel faylı oxunmadı");return}
    if(!L.length){toast("Faylda «Ad», «Soyad», «Ata adı» sütunları tapılmadı");return}
    const F=L.filter(x=>x.red);if(!F.length){toast(`${L.length} nəfər oxundu, qırmızı rəngli (işdən azad) sətir tapılmadı`);return}
    if(!confirm(`${file.name}\n${L.length} nəfər, onlardan ${F.length} nəfər qırmızı rənglə (işdən azad).\n\nOnlar «Xaric olunanlar» siyahısına əlavə edilsin?`))return;
    if(HAS_API)window.api.snapshot("isden-azad-oncesi");const R=applyFired(F);S.view="out";S.sel=null;commit(`${R.add} nəfər əlavə olundu, ${R.upd} nəfər xaric edildi${R.same?`, ${R.same} nəfər artıq xaric idi`:""}`)};
  $("#mHik")?.addEventListener("click",()=>{const L=window.api.hikMembers();if(!L||!L.length){toast("HİK-hesabatda üzv siyahısı tapılmadı");return}if(!guard())return;
    const{next,upd,add}=mergeFromHik(L);
    if(!confirm(`HİK-hesabatın Uçot kartında ${L.length} nəfər var.\nYenilənəcək: ${upd}\nYeni əlavə olunacaq: ${add}\n\nCinsi və burada əl ilə yazdığınız digər məlumatlar saxlanılır. Davam edilsin?`))return;
    window.api.snapshot("hik-oncesi");DB.mem=next;memVer++;commit(`HİK-hesabatdan götürüldü: ${upd} yeniləndi, ${add} əlavə edildi`)})}

/* Üzvün adı / FİN / təvəllüdü dəyişəndə komissiyalarda, ilk təşkilatlarda və tədbirlərdə də yenilənir */
function propagate(a,b){let n=0;const k=nkey(a.name);
  for(const bd of DB.bodies)for(const p of bd.people)if(nkey(p.name)===k){
    if(a.name!==b.name){p.name=b.name;n++}
    for(const[f,v]of[["fin",b.fin],["birth",b.birth]])if(p[f]&&p[f]===a[f]&&v!==a[f]){p[f]=v;n++}}
  if(a.name!==b.name){for(const o of DB.orgs)if(nkey(o.chair)===k){o.chair=b.name;n++}for(const e of DB.events)if(nkey(e.resp)===k){e.resp=b.name;n++}}
  memVer++;return n}
/* HİK-hesabatın «Uçot kartı» siyahısından üzvləri götürmək (bu kompüterdə HİK-hesabat varsa) */
function mergeFromHik(L){const old=new Map(DB.mem.map(m=>[memKey(m),m]));const byName=new Map(DB.mem.map(m=>[nkey(m.name),m]));let upd=0,add=0;const next=DB.mem.slice();
  for(const h of L){const r={name:normName(h.name),fin:normFin(h.fin),birth:h.birth||"",unit:normName(h.unit),pos:normName(h.pos),edu:normName(h.edu),hired:h.hired||"",
      status:normName(h.sst||""),out:h.status==="Üzvlükdən xaric",outDate:h.exitDate||"",outNote:normName(h.exitBasis||"")};if(!r.name)continue;
    const ex=old.get(memKey(r))||(!r.fin&&byName.get(nkey(r.name)));
    if(ex){const i=next.indexOf(ex);next[i]={...ex,...Object.fromEntries(Object.entries(r).filter(([k,v])=>v!==""&&v!=null&&!(k==="out"&&!v&&!ex.out))),gender:ex.gender};upd++}
    else{next.push({...r,id:newId(),no:"",gender:""});add++}}
  return{next,upd,add}}

/* ---------- Komitə və komissiyalar ---------- */
/* ================= «Seçkili Orqanların Reyestri» (Google Forms): hər üzv üçün doldurulmuş forma =================
   HİK-hesabatdakı kimi: forma brauzerdə məlumatla doldurulmuş açılır, «Отправить» düyməsini istifadəçi özü basır. */
const RB_FORM="https://docs.google.com/forms/d/e/1FAIpQLSeEsD5toJ9bFRY36K_mG3UNr1c3wS37pxLZassJYm0UeNrl7Q/viewform";
const RB_E={kom:2123589413,organ:610827886,name:383472460,gender:418783316,birth:1340692376,edu:688539874,work:380120294,pos:1879360134,role:396298816,elected:1729432726,term:45502339,dis:951780494,shehid:1851206019,vet:1068990131,poor:15911477,war:1630428811,aid:2117229602,pens:195221422};
const RB_LABEL={kom:"Rayon komitəsi",organ:"Seçkili orqan",name:"Ad",gender:"Cinsi",birth:"Doğum tarixi",edu:"Təhsil",work:"İş yeri",pos:"Vəzifə",role:"Orqanda vəzifə",elected:"Seçilmə tarixi",term:"Seçilmə müddəti",dis:"Əlillik",shehid:"Şəhid ailəsi",vet:"Veteran",poor:"Aztəminatlı ailə",war:"Müharibə əlilliyi",aid:"Ünvanlı yardım",pens:"Yaşa görə pensiya",fin:"FİN",phone:"Telefon"};
const RB_ORGANS=["İlk Həmkarlar İttifaqı Təşkilatının Həmkarlar İttifaqı Komitəsi","İcraiyyə Komitəsi","Təftiş Komissiyası","Gender məsələləri üzrə Komissiya","Gənclər siyasəti üzrə Komissiya","Əməyin mühafizəsi üzrə Komissiya","Mədəni kütləvi tədbirlər üzrə Komissiya","Hüquq məsələləri üzrə Komissiya","Fərdi əmək mübahisələri üzrə Komissiya","İlk Həmkarlar İttifaqı Təşkilatının Yığıncağı","Rayon/Şəhər Komitəsinin Konfransı","Rayon/Şəhər Komitəsinin Həmkarlar İttifaqı Komitəsi"];
const RB_KOM=["BAKI ŞƏHƏRİ",...["Abşeron rayon komitəsi MİHİ", "Ağcabədi rayon komitəsi MİHİ", "Ağdam rayon komitəsi MİHİ", "Ağdaş rayon komitəsi MİHİ", "Ağstafa rayon komitəsi MİHİ", "Ağsu rayon komitəsi MİHİ", "Astara rayon komitəsi MİHİ", "Balakən rayon komitəsi MİHİ", "Bərdə rayon komitəsi MİHİ", "Beyləqan rayon komitəsi MİHİ", "Biləsuvar rayon komitəsi MİHİ", "Cəbrayıl rayon komitəsi MİHİ", "Cəlilabad rayon komitəsi MİHİ", "Daşkəsən rayon komitəsi MİHİ", "Füzuli rayon komitəsi MİHİ", "Gədəbəy rayon komitəsi MİHİ", "Gəncə şəhər komitəsi MİHİ", "Goranboy rayon komitəsi MİHİ", "Göyçay rayon komitəsi MİHİ", "Göygöl rayon komitəsi MİHİ", "Hacıqabul rayon komitəsi MİHİ", "İmişli rayon komitəsi MİHİ", "İsmayıllı rayon komitəsi MİHİ", "Kəlbəcər rayon komitəsi MİHİ", "Kürdəmir rayon komitəsi MİHİ", "Laçın rayon komitəsi MİHİ", "Lənkəran rayon komitəsi MİHİ", "Lerik rayon komitəsi MİHİ", "Masallı rayon komitəsi MİHİ", "Mingəçevir şəhər komitəsi MİHİ", "Naftalan şəhər komitəsi MİHİ", "Neftçala rayon komitəsi MİHİ", "Oğuz rayon komitəsi MİHİ", "Qax rayon komitəsi MİHİ", "Qazax rayon komitəsi MİHİ", "Qəbələ rayon komitəsi MİHİ", "Qobustan rayon komitəsi MİHİ", "Quba rayon komitəsi MİHİ", "Qubadlı rayon komitəsi MİHİ", "Qusar rayon komitəsi MİHİ", "Saatlı rayon komitəsi MİHİ", "Sabirabad rayon komitəsi MİHİ", "Şabran rayon komitəsi MİHİ", "Salyan rayon komitəsi MİHİ", "Şamaxı rayon komitəsi MİHİ", "Samux rayon komitəsi MİHİ", "Şəki şəhər komitəsi MİHİ", "Şəmkir rayon komitəsi MİHİ", "Şirvan şəhər komitəsi MİHİ", "Siyəzən rayon komitəsi MİHİ", "Sumqayıt şəhər komitəsi MİHİ", "Şuşa rayon komitəsi MİHİ", "Tərtər rayon komitəsi MİHİ", "Tovuz rayon komitəsi MİHİ", "Ucar rayon komitəsi MİHİ", "Xaçmaz rayon komitəsi MİHİ", "Xızı rayon komitəsi MİHİ", "Xocalı rayon komitəsi MİHİ", "Xocavənd rayon komitəsi MİHİ", "Yardımlı rayon komitəsi MİHİ", "Yevlax rayon komitəsi MİHİ", "Zaqatala rayon komitəsi MİHİ", "Zəngilan rayon komitəsi MİHİ", "Zərdab rayon komitəsi MİHİ"]];
/* Formanın quruluşu: Parametrlərdən/pəncərədən yeni link verilibsə DB.rbForm, yoxsa proqramdakı forma */
const RB_YN=["Bəli","Xeyr"];
const RB_DEF=(()=>{const O={kom:RB_KOM,organ:RB_ORGANS,gender:["Kişi","Qadın"],edu:["Orta","Orta ixtisas","Ali","Bakalavr","Magistr","Doktorantura","Digər"],role:["Sədr","Sədr müavini","Digər vəzifə","Seçkili orqan üzvü"],dis:RB_YN,shehid:RB_YN,vet:RB_YN,poor:RB_YN,war:RB_YN,aid:RB_YN,pens:RB_YN};
  const fields={};for(const k of Object.keys(RB_E))fields[k]={id:RB_E[k],opts:O[k]||null};return{url:RB_FORM,fields,other:[]}})();
const rbF=()=>DB.rbForm&&DB.rbForm.fields?DB.rbForm:RB_DEF;
/* Formanın sualları mətninə görə proqramın məlumatları ilə uyğunlaşdırılır. Sıra vacibdir: birinci uyğun gələn qayda götürülür */
const RB_RULES=[["name",/soyad/],["role",/(seçkili )?orqanda.*vəzifə|tutduğu vəzifə/],["organ",/seçkili (orqan|organ)/,1],["pos",/vəzifə/],["work",/müəssisə|iş yeri|işlədiyi/],["kom",/(rayon|şəhər).*komitə/,1],["gender",/cins/],["birth",/doğum|təvəllüd/],["edu",/təhsil/],["elected",/seçilmə tarix|seçildiyi tarix/],["term",/seçilmə müddət|müddət/],["war",/müharibə.*əlil/],["dis",/əlil/],["shehid",/şəhid/],["vet",/veteran/],["poor",/aztəminat/],["aid",/ünvanlı|sosial yardım/],["pens",/pensiya/],["fin",/^fin\b|\bfin\b|fərdi identifik/],["phone",/telefon|əlaqə/]];
function rbParse(data,url){const items=(data&&data[1]&&data[1][1])||[],fields={},other=[];
  for(const it of items){const type=it[3];if(![0,1,2,3,4,9].includes(type)||!it[4]||!it[4][0])continue;const title=normName(it[1]),t=lc(title),q=it[4][0],opts=Array.isArray(q[1])?q[1].map(o=>normName(o[0])).filter(Boolean):null;
    const r=RB_RULES.find(([k,re,needOpts])=>!fields[k]&&re.test(t)&&(!needOpts||(opts&&opts.length)));
    if(r)fields[r[0]]={id:q[0],opts:opts&&opts.length?opts:null,title};else if(!other.includes(title))other.push(title)}
  return{url,title:normName(data&&data[3])||normName(data&&data[1]&&data[1][8]),fields,other,read:todayISO()}}
/* Dəyər formanın variantlarında yoxdursa boş qalır: yanlış cavab yazılmır */
function rbFit(k,v){const f=rbF().fields[k];if(!f||!v)return"";if(!f.opts)return v;const l=lc(v),O=f.opts;let h=O.find(o=>lc(o)===l);if(h)return h;
  if(k==="role"&&/üzv/.test(l))h=O.find(o=>/üzv/.test(lc(o)));else if(k==="role"&&/müavin/.test(l))h=O.find(o=>/müavin/.test(lc(o)));else if(k==="role"&&/digər/.test(l))h=O.find(o=>/digər/.test(lc(o)));else h=O.find(o=>lc(o).startsWith(l)||l.startsWith(lc(o)));
  return h||""}
const rbKomOpts=()=>(rbF().fields.kom&&rbF().fields.kom.opts)||[];
const rbOrganOpts=()=>(rbF().fields.organ&&rbF().fields.organ.opts)||[];
const rbKom=()=>{const L=rbKomOpts();if(L.includes(DB.rbKom))return DB.rbKom;const o=lc(DB.org);return L.find(k=>o.includes(lc(k).split(" ")[0]))||""};
const rbOrgan=b=>{const L=rbOrganOpts();if(L.includes(b.rbOrgan))return b.rbOrgan;const n=lc(b.name);
  const R=[[/rayon komitəsi/,/(rayon|şəhər).*(həmkarlar|komitəsi$)/],[/rəyasət|icra/,/icra|rəyasət/],[/təftiş/,/təftiş/],[/maddi/,/maddi/],[/gender/,/gender/],[/gənc/,/gənc/],[/əməyin/,/əməyin/],[/mədəni/,/mədəni/],[/hüquq/,/hüquq/],[/fərdi|mübahisə/,/fərdi|mübahisə/]].find(([x])=>x.test(n));
  return R?L.find(o=>R[1].test(lc(o)))||"":""};
function rbGender(name,m){const g=lc(m&&m.gender);if(/^q/.test(g))return"Qadın";if(/^k/.test(g))return"Kişi";const s=lc(name);if(/\bqızı\b/.test(s))return"Qadın";if(/\boğlu\b/.test(s))return"Kişi";const f=s.split(" ")[0]||"";return/(ova|eva)$/.test(f)?"Qadın":/(ov|ev)$/.test(f)?"Kişi":""}
function rbEdu(e){const s=eduShort(e);return{"Ali":"Ali","Ali (magistr)":"Magistr","Ali (bakalavr)":"Bakalavr","Orta ixtisas":"Orta ixtisas","Kollec":"Orta ixtisas","Ümumi təhsil":"Orta","Natamam ali":"Digər","İlk peşə":"Digər","Qeyri-ali":"Digər"}[s]||""}
function rbRole(r){const l=lc(r);if(/^sədr$/.test(l))return"Sədr";if(/^sədr(in)? müavin/.test(l))return"Sədr müavini";if(!l||/^üzv/.test(l))return"Seçkili orqan üzvü";return"Digər vəzifə"}
/* Formanın dəyərləri. Proqramda məlumatı olmayan sual boş qalır: yanlış cavab yazmaq əvəzinə formada özünüz seçirsiniz */
function rbValues(b,p){const v=personView(p),m=v.m,st=m?lc(m.status):null,yn=(k,re)=>st===null?"":m[k]||(re.test(st)?"Bəli":"Xeyr"),unk=DB.rbUnk==="Xeyr"?"Xeyr":"",ex=k=>(m&&m[k])||unk;
  const st2=k=>p[k]||"";
  return{kom:rbKom(),organ:rbOrgan(b),name:p.name,gender:rbGender(p.name,p.gender?{gender:p.gender}:m),birth:/^\d{4}-\d{2}-\d{2}$/.test(v.birth)?v.birth:"",edu:rbEdu(v.edu),
    work:p.work||(m?(orgName(m)!=="Digər"?orgName(m):normName(String(m.unit||"").split(/[,\n]/)[0])):""),pos:v.pos,role:rbRole(p.role),elected:p.elected||b.elected||(m&&m.elected)||"",term:p.term||b.rbTerm||(m&&m.term)||"",
    dis:st2("dis")||yn("dis",/əlil/),shehid:st2("shehid")||yn("shehid",/şəhid/),vet:st2("vet")||yn("vet",/veteran|qazi|müharibə iştirak/),poor:st2("poor")||ex("poor"),war:st2("war")||yn("war",/müharibə əlil/),aid:st2("aid")||ex("aid"),pens:st2("pens")||(m&&m.pens)||(isRet(v.birth)?"":unk),fin:v.fin,phone:p.phone||(m&&m.phone)||""}}
function rbUrl(vals,p,b){const F=rbF(),u=new URLSearchParams();u.set("usp","pp_url");for(const k of Object.keys(F.fields)){const v=rbFit(k,vals[k]);if(v)u.append("entry."+F.fields[k].id,v)}
  /* 01.12: «Qeyd» xanasına proqramdakı orqanın adı və vəzifə (formada «Katib» yoxdur — «Digər vəzifə» gedir). Yalnız RB-nin indiki formasında; rbSig-ə təsir etmir */
  if(p&&/1FAIpQLSeEsD5toJ9bFRY36K_mG3UNr1c3wS37pxLZassJYm0UeNrl7Q/.test(F.url)){const rl=normName(p.role)||"Üzv";u.append("entry.2068947448",(b&&b.name?normName(b.name)+" — ":"Seçkili orqanda vəzifəsi: ")+rl[0].toLocaleUpperCase("az")+rl.slice(1))}
  return F.url+"?"+u.toString()}
/* yeniləmə 82: Seçkili Orqanlar — göndəriləndə formanın dəyərləri (rbSig) yadda qalır. Sonra şəxsin məlumatı (və ya orqanın seçki tarixi/müddəti) dəyişsə,
   o şəxs yenidən «göndərilməyib» sayılır: «dəyişib — yenidən göndərin». İşarə məlumatı silmir. */
const rbSigOf=(b,p)=>{try{const v=rbValues(b,p);delete v.kom;return JSON.stringify(v)}catch(e){return""}};
/* 01.12: göndəriləndə BOŞ olan xana (formada əl ilə seçilib) sonradan proqramda dolsa — dəyişiklik sayılmır; yalnız əvvəl dolu olan dəyər dəyişəndə/silinəndə */
const rbChanged=(b,p)=>{if(!(p.rbSent&&p.rbSig))return false;const cur=rbSigOf(b,p);if(p.rbSig===cur)return false;
  try{const o=JSON.parse(p.rbSig),n=JSON.parse(cur);for(const k of new Set([...Object.keys(o),...Object.keys(n)])){const was=o[k]||"";if(was&&was!==(n[k]||""))return true}return false}catch(e){return true}};
const rbNeed=(b,p)=>!p.rbSent||rbChanged(b,p);
const rbMarkSent=(b,p)=>{p.rbSent=todayISO();p.rbSig=rbSigOf(b,p)};
/* bir dəfəlik (28.11 istifadəçi): bütün seçkili orqan üzvləri RB-yə əl ilə göndərilib */
function rbMig82(){if(DB.rbMig82||ARCV||!licOk())return;let n=0;
  for(const b of DB.bodies||[])for(const p of b.people||[]){if(!p.rbSent){p.rbSent=todayISO();n++}if(!p.rbSig)p.rbSig=rbSigOf(b,p)}
  DB.rbMig82=todayISO();persist();if(n)setTimeout(()=>toast(`Seçkili Orqanların Reyestri: ${n} nəfər «əl ilə göndərilib» kimi işarələndi`),1600)}
/* yeniləmə 83: «Ümumi hesabatlıq reyestri» üçün dəyişikliklərin izlənməsi — ilk təşkilat sədrləri və komitə/komissiya tərkibi.
   RB-yə göndəriləndə («✓ Göndərdim») vəziyyət DB.chSnap-da yadda qalır; sonrakı fərq «dəyişiklik var — RB-yə bildirin» kimi göstərilir və izah mətni özü yazılır. */
function chSnap(){return{chairs:(DB.orgs||[]).filter(o=>(o.state||"Fəaliyyətdədir")!=="Qoşulacaq").map(o=>({id:o.id,n:o.name,c:String(orgChair(o)||"").split(/\s*,\s*/).filter(Boolean)})),
  bodies:(DB.bodies||[]).map(b=>({id:b.id,n:b.name,p:(b.people||[]).map(x=>({n:x.name,r:x.role||""}))}))}}
function chDiff(){const S=DB.chSnap;if(!S)return[];const C=chSnap(),L=[],K=n=>nkey(n);
  const outOf=n=>{const m=DB.mem.find(x=>x.out&&K(x.name)===K(n));return m?` — üzvlükdən xaric olunub${m.outDate?" "+dmy(m.outDate):""}`:""};
  for(const o of C.chairs){const s=S.chairs.find(x=>x.id===o.id)||S.chairs.find(x=>K(x.n)===K(o.n));const was=s?s.c:[];
    const rm=was.filter(n=>!o.c.some(x=>K(x)===K(n))),ad=o.c.filter(n=>!was.some(x=>K(x)===K(n)));
    if(rm.length&&ad.length)L.push(`«${o.n}»: ilk təşkilatın sədri dəyişib — ${rm.join(", ")}${rm.map(outOf).join("")} → yeni sədr ${ad.join(", ")}`);
    else if(rm.length)L.push(`«${o.n}»: sədr ${rm.join(", ")} vəzifədən çıxıb${rm.map(outOf).join("")}; yeni sədr hələ seçilməyib`);
    else if(ad.length)L.push(`«${o.n}»: yeni ilk təşkilat sədri — ${ad.join(", ")}`)}
  for(const b of C.bodies){const s=S.bodies.find(x=>x.id===b.id)||S.bodies.find(x=>K(x.n)===K(b.n));
    if(!s){if(b.p.length)L.push(`«${b.n}» yaradılıb: ${b.p.map(x=>x.n+(x.r?` (${x.r})`:"")).join(", ")}`);continue}
    const rm=s.p.filter(x=>!b.p.some(y=>K(y.n)===K(x.n))),ad=b.p.filter(x=>!s.p.some(y=>K(y.n)===K(x.n)));
    const rc=b.p.filter(x=>{const y=s.p.find(z=>K(z.n)===K(x.n));return y&&lc(y.r)!==lc(x.r)});
    if(rm.length)L.push(`«${b.n}»: tərkibdən çıxıb — ${rm.map(x=>x.n+outOf(x.n)).join(", ")}`);
    if(ad.length)L.push(`«${b.n}»: tərkibə daxil olub — ${ad.map(x=>x.n+(x.r?` (${x.r})`:"")).join(", ")}`);
    for(const x of rc){const y=s.p.find(z=>K(z.n)===K(x.n));L.push(`«${b.n}»: ${x.n} — vəzifəsi «${y.r||"Üzv"}» → «${x.r||"Üzv"}»`)}}
  for(const s of S.bodies)if(!C.bodies.some(b=>b.id===s.id||K(b.n)===K(s.n)))L.push(`«${s.n}» ləğv edilib`);
  return L}
const chText=L=>`${DB.chSnap&&DB.chSnap.at?`${dmy(DB.chSnap.at)}-dən sonrakı dəyişikliklər`:"Dəyişikliklər"}:\n${L.map((x,i)=>`${i+1}) ${x}`).join("\n")}`;
function chMig83(){if(DB.chSnap||ARCV||!licOk())return;DB.chSnap={...chSnap(),at:DB.ghSent||todayISO()};persist()}
/* ===== yeniləmə 93: YENİ «Ümumi hesabatlıq reyestri» — düzəliş forması.
   Baza DB.chSnap.chairs[] (id, n ad, c sədrlər, m üzv sayı). Fərqlər: sədr dəyişib (yeni sədr məlumatı ilə), üzv sayı dəyişib, təşkilat ləğv olunub, yeni təşkilat.
   RB «sıra» siyahısı formadan oxunur (localStorage «ht_ghrows»), ilk təşkilat ↔ sıra uyğunluğu DB.ghRow[orgId] (özü tapılır, əl ilə dəyişmək olar).
   Göndəriləndə (proqram pəncərəsində özü, brauzerdə «✓») yalnız həmin təşkilatın bazası yenilənir. Komitə/komissiya tərkibi bu formada YOXDUR — «Seçkili Orqanların Reyestri». ===== */
const GH_T={n:"1. Üzvlərin sayında dəyişiklik var",ch:"2. HİK sədrində dəyişiklik var",del:"3. Təşkilat ləğv olunub",new:"4. Yeni təşkilat əlavə olunub"};
const ghOrgs=()=>(DB.orgs||[]).filter(o=>(o.state||"Fəaliyyətdədir")!=="Qoşulacaq");
const ghCount=o=>orgStat(o).n; /* yeniləmə 96: RB cədvəlində RK sırası yalnız aparatdır (02.12 RB-də 1) — bütün üzvlər deyil */
function ghMig93(){if(ARCV||!licOk()||DB.ghMig93)return;
  if(DB.gfForms&&DB.gfForms.gh&&DB.gfForms.gh.id!==GFX.gh.def){delete DB.gfForms.gh}
  if(DB.chSnap)for(const c of DB.chSnap.chairs||[]){const o=(DB.orgs||[]).find(x=>x.id===c.id);if(c.m==null&&o)c.m=ghCount(o)}
  DB.ghMig93=todayISO();persist()}
const ghFold=s=>azFold(s).replace(/(\S)-(\S)/g,"$1$2").replace(/[-–—.«»"“”()]/g," ").replace(/\s+/g," ").trim(); /* «Diyar-Şünaslıq» = «Diyarşünaslıq» */
/* yeniləmə 96 (02.12 istifadəçinin göndərdiyi RB «Ümumi reyestr cədvəli»): baza = RB-dəki saylar → fərqlər «üzv sayı» bildirişi kimi çıxır. Yalnız Şəmkir RK, bir dəfə */
function ghMig96(){if(ARCV||!licOk()||DB.ghMig96||!DB.chSnap||!/şəmkir/.test(lc(DB.org)))return;
  const RB=[[/qoru/,18],[/mədəniyyət mərkəz/,165],[/çənlibel/,11],[/musiqi/,131],[/kitabxana/,121],[/diyar/,9],[/heydər əliyev/,21],[/gənclər idman|ugi/,35]];
  for(const c of DB.chSnap.chairs||[]){const o=(DB.orgs||[]).find(x=>x.id===c.id);if(!o)continue;if(isRK(o)){c.m=1;continue}const t=lc(o.name+" "+(o.keys||""));const h=RB.find(([re])=>re.test(t));if(h)c.m=h[1]}
  DB.ghMig96=todayISO();persist()}
function ghRowsAll(){const R=lsJ("ht_ghrows",null);return R&&R.id===gfxId("gh")&&Array.isArray(R.rows)?R.rows:null}
function ghRowsMine(){const R=ghRowsAll();if(!R)return null;const ray=ghFold(gfCfg().ray||"");const L=ray?R.filter(x=>ghFold(x).includes(ray)):[];return L.length?L:R}
let ghRowsBusy=false,ghRowsTry=0;
async function ghRowsLoad(){if(ghRowsBusy||!HAS_API||!window.api.formRead)return;ghRowsBusy=true;
  try{const r=await window.api.formRead(`https://docs.google.com/forms/d/${gfxId("gh")}/viewform`).catch(()=>null);if(!r||!r.ok)return;
    let d=null;try{d=JSON.parse(r.data)}catch(e){}const I=(d&&d[1]&&d[1][1])||[],M=gfxMap("gh"),e0=M?M[2052864362]:2052864362;
    let it=I.find(x=>x[4]&&x[4][0]&&+x[4][0][0]===+e0)||I.find(x=>x[3]===3&&x[4]&&x[4][0]&&(x[4][0][1]||[]).length>50);
    const rows=it?(it[4][0][1]||[]).map(o=>String(o[0]||"")).filter(Boolean):[];if(!rows.length)return;
    localStorage.setItem("ht_ghrows",JSON.stringify({id:gfxId("gh"),at:Date.now(),rows}));if(ghAutoRows())persist()}
  catch(e){}finally{ghRowsBusy=false;if(UI.tab==="rbf"&&!XQ.on&&!RQ.on)render()}}
/* ilk təşkilat → RB sırası: rayon komitəsi; yoxsa «Açar sözlər» (və ad) sıranın mətnində */
function ghGuess(o,L,used){const F=L.map(ghFold);
  if(isRK(o)){const i=F.findIndex(t=>/(rayon|seher) komitesi/.test(t));return i>=0?L[i]:""}
  const ph=[...String(o.keys||"").split(","),o.name].map(ghFold).filter(x=>x.length>3);let best=-1,bs=0;
  F.forEach((t,i)=>{if(used.has(L[i])||/(rayon|seher) komitesi/.test(t))return;let sc=0;for(const p of ph)if(t.includes(p))sc+=p.length;if(sc>bs){bs=sc;best=i}});
  return best>=0?L[best]:""}
function ghAutoRows(){const L=ghRowsMine();if(!L)return false;DB.ghRow=DB.ghRow||{};let ch=false;
  /* yeniləmə 96: səhv uyğunluğu təmizlə — ilk təşkilat «rayon/şəhər komitəsi» sırasında, sıra siyahıda yoxdur və ya iki təşkilat eyni sırada (RK-dən başqası silinir) */
  {const K=/(rayon|seher) komitesi/,seen=new Map(),all=ghRowsAll()||[];for(const o of ghOrgs()){const r=DB.ghRow[o.id];if(!r)continue;
    if((!isRK(o)&&K.test(ghFold(r)))||!all.includes(r)){delete DB.ghRow[o.id];ch=true;continue}
    if(seen.has(r)){const p=seen.get(r);const drop=isRK(o)?p:o;delete DB.ghRow[drop.id];ch=true;if(drop===p)seen.set(r,o);continue}seen.set(r,o)}}
  const used=new Set(Object.values(DB.ghRow));
  for(const o of ghOrgs()){if(DB.ghRow[o.id])continue;const g=ghGuess(o,L,used);if(g){DB.ghRow[o.id]=g;used.add(g);ch=true}}return ch}
const ghRowOf=id=>(DB.ghRow||{})[id]||"";
function ghItems(){const S=DB.chSnap;if(!S)return[];const K=n=>nkey(n),out=[];
  for(const o of ghOrgs()){const s=S.chairs.find(x=>x.id===o.id);const cur=String(orgChair(o)||"").split(/\s*,\s*/).filter(Boolean),row=ghRowOf(o.id),n=ghCount(o);
    if(!s){out.push({k:"new",id:o.id,org:o.name,row:"",now:n,chair:cur[0]||"",key:"new|"+o.id});continue}
    const rm=s.c.filter(x=>!cur.some(y=>K(y)===K(x))),ad=cur.filter(x=>!s.c.some(y=>K(y)===K(x)));
    if(ad.length)out.push({k:"ch",id:o.id,org:o.name,row,was:rm.join(", "),name:ad[0],key:"ch|"+o.id+"|"+K(ad[0])});
    else if(rm.length)out.push({k:"chwait",id:o.id,org:o.name,row,was:rm.join(", "),key:"cw|"+o.id});
    if(s.m!=null&&s.m!==n)out.push({k:"n",id:o.id,org:o.name,row,was:s.m,now:n,key:"n|"+o.id+"|"+n})}
  for(const s of S.chairs)if(!ghOrgs().some(o=>o.id===s.id))out.push({k:"del",id:s.id,org:s.n,row:ghRowOf(s.id),key:"del|"+s.id});
  return out}
const ghAct=it=>it.k!=="chwait";
function ghPairs(it){const T=[[433432389,GH_T[it.k]]];const mm=n=>n?memByKey(n):null;
  const gen=(n,m)=>{const g=lc(m&&m.gender);return/^q/.test(g)?"Qadın":/^k/.test(g)?"Kişi":rbGender(n,m)};
  if(it.k==="n")return[...T,[2052864362,it.row],[376303089,it.now]];
  if(it.k==="del")return[...T,[106906703,it.row]];
  const o=(DB.orgs||[]).find(x=>x.id===it.id)||{};
  /* yeniləmə 95 (istifadəçi): telefon üzv kartından (Rəhbər Vəzifələr kimi) — həm iş, həm mobil; iş əsası kartdakı «rvBasis»-dən */
  const tel=m=>(m&&m.phone)||o.phone||"",bas=m=>{const t=lc(m&&m.rvBasis);return/ictimai/.test(t)?"İctimai əsaslarla":/ödəniş/.test(t)?"Ödənişli":""};
  if(it.k==="ch"){const m=mm(it.name);return[...T,[1665142845,it.row],[296467794,it.name],[233633779,gen(it.name,m)],[2012879901,m&&m.birth?dmy(m.birth):""],[278642966,bas(m)],[1743717853,tel(m)],[1022468427,tel(m)]]}
  if(it.k==="new"){const m=mm(it.chair);return[...T,[556719603,it.org],[1706086708,it.chair],[1882694538,it.chair?gen(it.chair,m):""],[39625720,m&&m.birth?dmy(m.birth):""],[782965890,bas(m)],[1080882370,tel(m)],[662321713,tel(m)],[1316058007,gfCfg().ray||""],[962976666,o.founded?dmy(o.founded):""],[225140133,it.now]]}
  return T}
const ghMiss=it=>{const L=[];if((it.k==="n"||it.k==="ch"||it.k==="del")&&!it.row)L.push("RB-dəki sıra seçilməyib");return L};
const GHP={key:""};
function ghMark(key){const it=ghItems().find(x=>x.key===key);if(!it||!guard())return;const S=DB.chSnap,o=(DB.orgs||[]).find(x=>x.id===it.id);let s=S.chairs.find(x=>x.id===it.id);
  if(it.k==="del")S.chairs=S.chairs.filter(x=>x.id!==it.id);
  else{if(!s){s={id:it.id,n:o?o.name:it.org,c:[],m:null};S.chairs.push(s)}
    if(it.k==="ch"||it.k==="new")s.c=String(orgChair(o)||"").split(/\s*,\s*/).filter(Boolean);
    if(it.k==="n"||it.k==="new")s.m=ghCount(o);if(o)s.n=o.name}
  DB.ghSent=todayISO();(DB.ghLog=DB.ghLog||[]).push({d:todayISO(),k:it.k,org:it.org,row:it.row||""});if(DB.ghLog.length>200)DB.ghLog=DB.ghLog.slice(-200);
  GHP.key="";commit(`✓ «${it.org}» — ${GH_T[it.k].replace(/^\d\.\s*/,"")}: RB-yə göndərilib kimi qeyd olundu`)}
function ghOpen(key){const it=ghItems().find(x=>x.key===key);if(!it||!guard())return;const miss=ghMiss(it);
  if(miss.length){toast(`«${it.org}»: ${miss.join(", ")} — aşağıda «RB reyestrində sıralar» bölməsində seçin`);const d=document.getElementById("ghRows");if(d){d.open=true;d.scrollIntoView({block:"center"})}return}
  GHP.key=key;gfOpenUrl(ghUrl(ghPairs(it)));
  toast(it.k==="n"?"Forma açıldı: «Sahə üzrə işləyənlərin sayı»nı özünüz yazın, yoxlayıb «Göndər» basın":it.k==="ch"?"Forma açıldı: «iş əsası» və boş xanaları yoxlayın, sonra «Göndər»":"Forma açıldı: boş xanaları doldurub «Göndər» basın")}
function ghRowHTML(){const L=ghItems(),A=L.filter(ghAct),W=L.filter(x=>!ghAct(x)),rows=ghRowsAll(),mine=ghRowsMine();
  const lbl={n:it=>`üzv sayı: ${it.was} → <b>${it.now}</b>`,ch:it=>`sədr dəyişib: ${it.was?esc(it.was)+" → ":""}<b>${esc(it.name)}</b>`,del:()=>`<b>ləğv olunub</b> (proqramda yoxdur)`,new:it=>`<b>yeni təşkilat</b>${it.chair?` · sədr ${esc(it.chair)}`:""} · ${it.now} üzv`};
  const li=it=>`<li style="margin:3px 0">«${esc(it.org)}» — ${lbl[it.k](it)}${it.row?` <span class="mut" style="font-size:12px">(${esc(it.row.replace(/\s*–\s*/," – ").slice(0,60))})</span>`:it.k!=="new"?` <span style="color:#b3261e;font-size:12px">sıra seçilməyib</span>`:""}
    <span style="white-space:nowrap"><button class="btn primary sm" type="button" data-gh-open="${esc(it.key)}">▶ Bildir</button> <button class="btn ghost sm" type="button" data-gh-done="${esc(it.key)}" title="Formada «Göndər» basdıqdan sonra (proqram pəncərəsində özü işarələnir)">✓ Göndərdim</button></span></li>`;
  const info=`${DB.ghSent?`<span style="color:#2e7d32">son göndəriş ${dmy(DB.ghSent)}</span> · `:""}${A.length?`<b style="color:#b3261e">RB-yə bildirilməli: ${A.length}</b><ol style="margin:4px 0 0 18px;padding:0">${A.map(li).join("")}</ol>`:`<span class="mut">sədrlər və üzv sayları dəyişməyib ✓</span>`}
    ${W.map(it=>`<div class="mut" style="font-size:12px;margin-top:3px">«${esc(it.org)}»: sədr ${esc(it.was)} çıxıb — yeni sədr seçiləndə (kartda «ilk HİT Sədri») burada bildiriləcək</div>`).join("")}
    <details id="ghRows" style="margin-top:6px"><summary style="cursor:pointer;font-size:12px">RB reyestrində sıralar ${rows?`<span class="mut">(${ghOrgs().filter(o=>ghRowOf(o.id)).length} / ${ghOrgs().length} uyğunlaşdırılıb)</span>`:`<span style="color:#8a5300">— formanın siyahısı hələ oxunmayıb</span>`}</summary>
      ${rows?`<table style="font-size:12px;margin-top:4px"><tr class="mut"><td></td><td>RB siyahısındakı sıra</td><td title="RB «Ümumi reyestr cədvəli»ndəki «Həmkarlar ittifaqı üzvlərinin sayı». Proqramdakı say bundan fərqlənsə — «üzv sayı» bildirişi çıxır">RB-dəki say</td><td>proqramda</td></tr>${ghOrgs().map(o=>`<tr><td style="padding:2px 8px 2px 0">${esc(o.name)}</td><td><select data-gh-row="${o.id}" style="max-width:380px"><option value="">— seçin —</option>${(mine||[]).map(r=>`<option${r===ghRowOf(o.id)?" selected":""}>${esc(r)}</option>`).join("")}${ghRowOf(o.id)&&!(mine||[]).includes(ghRowOf(o.id))?`<option selected>${esc(ghRowOf(o.id))}</option>`:""}</select></td><td><input data-gh-m="${o.id}" type="number" min="0" style="width:70px" value="${esc(String(((DB.chSnap&&DB.chSnap.chairs.find(c=>c.id===o.id))||{}).m??""))}"></td><td class="num" style="padding-left:6px">${ghCount(o)}</td></tr>`).join("")}</table>`:""}
      <div style="margin-top:4px"><button class="btn sm" type="button" id="ghRowsLoad"${ghRowsBusy?" disabled":""}>${ghRowsBusy?"Oxunur…":"⟳ Siyahını formadan oxu"}</button></div></details>
    <div class="mut" style="font-size:12px;margin-top:3px">Komitə/komissiya tərkibi bu formada yoxdur — «Seçkili Orqanların Reyestri» ilə göndərilir.</div>`;
  return{info,act:`<button class="btn sm" type="button" id="rbxGhForm" title="Boş formanı açır (məs. başqa düzəliş üçün)">Formanı aç</button>`,n:A.length}}
function bindGh(){$$("[data-gh-open]").forEach(b=>b.onclick=()=>ghOpen(b.dataset.ghOpen));$$("[data-gh-done]").forEach(b=>b.onclick=()=>ghMark(b.dataset.ghDone));
  $$("[data-gh-row]").forEach(s=>s.onchange=()=>{if(!guard())return;DB.ghRow=DB.ghRow||{};if(s.value)DB.ghRow[s.dataset.ghRow]=s.value;else delete DB.ghRow[s.dataset.ghRow];persist();toast("Sıra yadda saxlandı");render()});
  $("#ghRowsLoad")?.addEventListener("click",()=>{ghRowsLoad();render()});
  $$("[data-gh-m]").forEach(i=>i.onchange=()=>{if(!guard()||!DB.chSnap)return;const id=i.dataset.ghM;let c=DB.chSnap.chairs.find(x=>x.id===id);const o=(DB.orgs||[]).find(x=>x.id===id);
    if(!c){c={id,n:o?o.name:"",c:String(orgChair(o)||"").split(/\s*,\s*/).filter(Boolean),m:null};DB.chSnap.chairs.push(c)}const v=i.value.trim();c.m=v===""?null:Math.max(0,parseInt(v,10)||0);persist();toast("RB-dəki say yadda saxlandı");render()});
  $("#rbxGhForm")?.addEventListener("click",()=>gfOpenUrl(`https://docs.google.com/forms/d/${gfxId("gh")}/viewform`));
  const R=lsJ("ht_ghrows",null);if(HAS_API&&window.api.formRead&&!ghRowsBusy&&Date.now()-ghRowsTry>600e3&&(!R||R.id!==gfxId("gh")||Date.now()-R.at>3*864e5)){ghRowsTry=Date.now();setTimeout(ghRowsLoad,700)}
  else if(ghAutoRows())persist()}
async function rbOpen(url){url=gfWithAcc(url);
  try{if(HAS_API&&window.api.openForm){if(await window.api.openForm(url))return true}
    else if(!HAS_API&&window.open(url,"_blank","noopener"))return true}catch(e){}
  try{await navigator.clipboard.writeText(url);toast("Link kopyalandı — brauzerdə yapışdırın");return true}catch(e){toast("Forma açılmadı");return false}}
function rbDialog(b){let pend=null,prev=null,linkMsg="";const md=document.createElement("div");md.className="lic-modal rb-modal";document.body.append(md);
  const opt=(L,v,ph)=>`<option value="">${esc(ph)}</option>`+L.map(x=>`<option${x===v?" selected":""}>${esc(x)}</option>`).join("");
  const close=()=>{md.remove();document.removeEventListener("keydown",onKey);render()};
  const onKey=e=>{if(e.key==="Escape")close()};document.addEventListener("keydown",onKey);
  const save=()=>{if(licOk())persist()};
  const rbMiss=p=>{const vals=rbValues(b,p),miss=Object.keys(rbF().fields).filter(k=>!rbFit(k,vals[k])).map(k=>RB_LABEL[k]);return miss.length?"Formada özünüz doldurun: "+miss.join(", "):"Bütün suallar doldurulacaq"};
  /* Parametr dəyişəndə düymələr yenidən yaradılmır, yoxsa eyni anda basılan düymə işləməz */
  const upd=()=>{save();md.querySelectorAll("[data-rb-miss]").forEach(el=>{const p=b.people.find(y=>y.id===el.dataset.rbMiss);if(p)el.textContent=rbMiss(p)})};
  const draw=()=>{const L=sortPeople(b.people),done=L.filter(p=>!rbNeed(b,p)).length,next=L.find(p=>rbNeed(b,p));
    md.innerHTML=`<div class="lic-box rb-box" role="dialog" aria-modal="true" aria-label="Seçkili Orqanların Reyestri">
      <div class="rb-head"><div><h2>Seçkili Orqanların Reyestri</h2><p class="mut">${esc(b.name)} · ${done} / ${L.length} göndərilib</p></div><button class="btn ghost" type="button" id="rbClose">Bağla</button></div>
      <details class="rb-link"${prev||linkMsg?" open":""}><summary>Forma linki${DB.rbForm?` · yenilənib ${dmy(DB.rbForm.read)}`:""}</summary>
        <div class="fld"><label for="rbUrlIn">Yeni formanın linkini yapışdırın</label><input id="rbUrlIn" value="${esc(prev?prev.url:rbF().url)}"></div>
        <div class="form-actions"><button class="btn" type="button" id="rbRead">Formanı oxu</button>${DB.rbForm?`<button class="btn ghost" type="button" id="rbDefault">Əvvəlki linkə qaytar</button>`:""}</div>
        ${linkMsg?`<div class="form-msg err">${esc(linkMsg)}</div>`:""}
        ${prev?`<div class="rb-prev"><b>Uyğunlaşdırılan suallar: ${Object.keys(prev.fields).length}</b><div class="mut rb-miss">${esc(Object.keys(prev.fields).map(k=>RB_LABEL[k]).join(", "))}</div>
          ${prev.other.length?`<b>Proqram doldurmayacaq (formada özünüz doldurun): ${prev.other.length}</b><div class="mut rb-miss">${esc(prev.other.join("; "))}</div>`:""}
          <div class="form-actions"><button class="btn primary" type="button" id="rbApply">Bu formanı istifadə et</button><button class="btn" type="button" id="rbCancel">Ləğv et</button></div></div>`:""}</details>
      <div class="rb-set">
        <div class="fld"><label for="rbKom">Rayon / şəhər komitəsi</label><select id="rbKom">${opt(rbKomOpts(),rbKom(),"Formada seçin")}</select></div>
        <div class="fld"><label for="rbOrg">Seçkili orqan (formada)</label><select id="rbOrg">${opt(rbOrganOpts(),rbOrgan(b),"Formada seçin")}</select></div>
        <div class="fld"><label for="rbEl">Seçilmə tarixi</label><input id="rbEl" type="date" min="1900-01-01" max="2100-12-31" value="${esc(b.elected||"")}"></div>
        <div class="fld"><label for="rbTerm">Seçilmə müddəti</label><input id="rbTerm" value="${esc(b.rbTerm||"")}" placeholder="məs.: 5 il"></div>
        <div class="fld rb-wide"><label for="rbUnk">Proqramda məlumatı olmayan suallar (aztəminatlı, ünvanlı yardım, pensiya)</label><select id="rbUnk"><option value="">Boş qalsın, formada özüm seçim</option><option value="Xeyr"${DB.rbUnk==="Xeyr"?" selected":""}>«Xeyr» yazılsın</option></select></div>
      </div>
      <p class="hint">Forma brauzerdə açılır. Səhifələri «Далее» ilə keçin, məlumatı yoxlayın, sonda «Отправить» düyməsini özünüz basın. Proqram heç nəyi özü göndərmir.</p>
      ${next?`<button class="btn primary" type="button" data-rb-open="${next.id}">Növbəti: ${esc(next.name)}</button>`:L.length?`<div class="st done">Hamısı göndərilib</div>`:`<div class="empty"><b>Bu orqanda hələ heç kim yoxdur</b></div>`}
      <div class="rb-list">${L.map((p,i)=>{return`<div class="rb-row${pend===p.id?" on":""}"><span class="num">${i+1}</span><div class="rb-who"><b>${esc(p.name)}</b> ${rbChanged(b,p)?`<span class="st pend" title="Göndəriləndən sonra məlumatı dəyişib — formanı yenidən göndərin">dəyişib — yenidən göndərin</span> <span class="mut">(əvvəl ${dmy(p.rbSent)})</span>`:p.rbSent?`<span class="st done">göndərilib ${dmy(p.rbSent)}</span>`:""}
          <div class="mut rb-miss" data-rb-miss="${p.id}">${esc(rbMiss(p))}</div>
          ${pend===p.id?`<div class="rb-ask"><b>Forma açıldı. Göndərdinizmi?</b> <button class="btn primary sm" type="button" data-rb-yes="${p.id}">Bəli, göndərdim</button> <button class="btn sm" type="button" data-rb-no>Hələ yox</button></div>`:""}</div>
          <div class="rb-act"><button class="btn sm" type="button" data-rb-open="${p.id}">${p.rbSent||pend===p.id?"Yenidən aç":"Formanı aç"}</button>${p.rbSent?`<button class="btn ghost sm" type="button" data-rb-undo="${p.id}">İşarəni götür</button>`:""}</div></div>`}).join("")}</div></div>`;
    const q=s=>md.querySelector(s),all=s=>[...md.querySelectorAll(s)];
    q("#rbClose").onclick=close;
    q("#rbRead").onclick=async()=>{linkMsg="";prev=null;const raw=q("#rbUrlIn").value.trim();
      if(!HAS_API){linkMsg="Formanı oxumaq yalnız kompüter proqramında işləyir.";draw();return}
      if(!window.api.formRead){linkMsg="Bunun üçün proqramın yeni EXE faylı lazımdır (EXE_yarat.bat).";draw();return}
      q("#rbRead").disabled=true;q("#rbRead").textContent="Oxunur…";const r=await window.api.formRead(raw).catch(()=>({ok:false,reason:"net"}));
      if(!r.ok)linkMsg={link:"Bu, formanın doldurma linki deyil. Google Forms-da «Göndər» bölməsindəki linki və ya formanı açanda ünvan sətrindəki linki yapışdırın.",login:"Forma Google hesabına giriş tələb edir, ona görə proqram onu oxuya bilmir. Forma sahibindən girişi tələb etməməsini xahiş edin.",net:"Forma oxunmadı. İnternet bağlantısını və linki yoxlayın.",read:"Linkdə forma tapılmadı. Linki yoxlayın."}[r.reason]||"Forma oxunmadı.";
      else{let d=null;try{d=JSON.parse(r.data)}catch(e){}const f=d&&rbParse(d,r.url);if(!f||!f.fields.name||Object.keys(f.fields).length<3)linkMsg="Bu formada reyestr sualları tapılmadı (ad-soyad sualı olmalıdır). Köhnə forma dəyişmədi.";else prev=f}
      draw()};
    q("#rbCancel")&&(q("#rbCancel").onclick=()=>{prev=null;draw()});
    const reset=()=>{const same=prev&&prev.url===rbF().url;if(same)return;const n=DB.bodies.reduce((s,x)=>s+x.people.filter(p=>p.rbSent).length,0);
      if(n&&confirm(`Yeni forma üçün «göndərilib» işarələri silinsin? (${n} nəfər)\n\n«OK» — hamı yenidən göndəriləcək. «Cancel» — işarələr qalır.`))for(const x of DB.bodies)for(const p of x.people)delete p.rbSent};
    q("#rbApply")&&(q("#rbApply").onclick=()=>{if(!guard())return;reset();DB.rbForm=prev;prev=null;persist();toast("Yeni forma yadda saxlandı");draw()});
    q("#rbDefault")&&(q("#rbDefault").onclick=()=>{if(!guard()||!confirm("Proqramdakı əvvəlki forma linkinə qaytarılsın?"))return;delete DB.rbForm;prev=null;persist();draw()});
    q("#rbKom").onchange=e=>{DB.rbKom=e.target.value;upd()};
    q("#rbOrg").onchange=e=>{b.rbOrgan=e.target.value;upd()};
    q("#rbEl").onchange=e=>{if(okYear(e.target.value)){b.elected=e.target.value;upd()}};q("#rbEl").onblur=e=>{if(!okYear(e.target.value))e.target.value=b.elected||""};
    q("#rbTerm").oninput=e=>{b.rbTerm=normName(e.target.value)};q("#rbTerm").onchange=upd;
    q("#rbUnk").onchange=e=>{DB.rbUnk=e.target.value;upd()};
    all("[data-rb-open]").forEach(x=>x.onclick=async()=>{const p=b.people.find(y=>y.id===x.dataset.rbOpen);if(p&&await rbOpen(rbUrl(rbValues(b,p),p,b))){pend=p.id;draw()}});
    all("[data-rb-yes]").forEach(x=>x.onclick=()=>{if(!guard())return;const p=b.people.find(y=>y.id===x.dataset.rbYes);if(p){rbMarkSent(b,p);persist()}pend=null;draw()});
    all("[data-rb-no]").forEach(x=>x.onclick=()=>{pend=null;draw()});
    all("[data-rb-undo]").forEach(x=>x.onclick=()=>{if(!guard())return;const p=b.people.find(y=>y.id===x.dataset.rbUndo);if(p){delete p.rbSent;delete p.rbSig;persist()}draw()});
  };draw()}
try{const st=document.createElement("style");st.textContent=`.rb-modal{align-items:start;overflow:auto}.rb-box{max-width:820px;justify-items:stretch;padding:22px}.rb-head{display:flex;justify-content:space-between;gap:12px;align-items:start}.rb-set{display:grid;grid-template-columns:1fr 1fr;gap:10px}.rb-set select,.rb-set input{width:100%}.rb-wide{grid-column:1/-1}.rb-list{display:grid;gap:0;border-top:1px solid var(--line)}.rb-row{display:grid;grid-template-columns:28px 1fr auto;gap:10px;padding:9px 4px;border-bottom:1px solid var(--line);align-items:start}.rb-row.on{background:var(--gold-soft)}.rb-miss{font-size:12px;margin-top:2px}.rb-ask{margin-top:6px}.ask-term{width:110px;font:inherit;padding:7px 10px;border:1px solid var(--line-strong);border-radius:8px;background:var(--surface);color:var(--ink)}.body-meta .pterm{display:none}@media print{.ask-term{display:none!important}.body-meta .pterm{display:inline}}.m-rb{border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin:6px 0}.m-rb summary{cursor:pointer;font-weight:600}.m-rb-g{grid-template-columns:1fr 1fr;margin-top:8px}.rb-link{border:1px solid var(--line);border-radius:10px;padding:10px 12px}.rb-link summary{cursor:pointer;font-weight:600}.rb-link .fld{margin-top:8px}.rb-link input{width:100%}.rb-prev{display:grid;gap:4px;margin-top:10px}.rb-act{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}@media(max-width:600px){.rb-set{grid-template-columns:1fr}.rb-row{grid-template-columns:24px 1fr}.rb-act{grid-column:2;justify-content:flex-start}}`;document.head.append(st)}catch(e){}

function bodiesHTML(){
  const S=UI.body;if(!S.sel||!DB.bodies.find(b=>b.id===S.sel))S.sel=DB.bodies[0]&&DB.bodies[0].id;
  const b=DB.bodies.find(x=>x.id===S.sel);
  const chips=DB.bodies.map(x=>`<button class="pchip" data-b="${x.id}" aria-pressed="${x.id===S.sel}">${esc(x.name)} <span class="cnum">${x.people.length}</span></button>`).join("");
  const tools=`<div class="reg-tools"><button class="btn" id="bImp" title="Komissiyalar Excel faylı: hər vərəq bir orqan/komissiya">Komissiyalar Excel-dən yüklə</button><input type="file" id="bFile" accept=".xlsx,.xls" hidden>
    <button class="btn" id="bNew">+ Yeni komissiya</button>${DB.bodies.length?`<button class="btn" id="bFill" title="Boş FİN, təvəllüd, iş yeri, vəzifə və təhsil xanalarını «Üzvlər» siyahısından doldurur">Üzvlər siyahısından doldur</button><button class="btn" id="bExp">Hamısını Excel-ə çıxar</button><button class="btn danger" id="bClear" title="Excel-dən yüklənmiş bütün komitə və komissiyaları silir">Excel-i sil</button>`:""}</div>`;
  if(!b)return`<div class="card"><h2>Komitə və komissiyalar</h2>${tools}<div class="empty"><b>Hələ heç bir komissiya yoxdur</b>«Komissiyalar Excel-dən yüklə» ilə faylınızı yükləyin və ya yeni komissiya yaradın.</div></div>`;
  const pe=S.person&&b.people.find(p=>p.id===S.person);const po=pe||{name:"",work:"",pos:"",phone:"",birth:"",fin:"",edu:"",role:"Üzv"};
  const rows=sortPeople(b.people).map((p,i)=>{const v=personView(p);const d=(own,val)=>own?esc(val):val?`<span class="from" title="Üzv siyahısından">${esc(val)}</span>`:"";
    return`<tr tabindex="0" data-id="${p.id}" class="${p.id===S.person?"sel":""} ${isRet(v.birth)?"ret":""}"><td class="num">${i+1}</td>
    <td>${retName(esc(p.name),v.birth)}${v.m?(v.m.out?' <span class="st rej">xaric</span>':"")+(v.fuzzy&&nkey(v.m.name)!==nkey(p.name)?`<div class="fz">Üzvlər siyahısında: <b>${esc(v.m.name)}</b> <button class="btn sm" type="button" data-fixname="${p.id}" title="Adı üzvlər siyahısındakı kimi yaz">Adı düzəlt</button></div>`:""):' <span class="st pend" title="Bu ad üzv siyahısında tapılmadı">siyahıda yoxdur</span>'}${v.m&&statusParts(v.m.status).length?`<div class="mut">${esc(statusParts(v.m.status).join(", "))}</div>`:""}</td>
    <td>${d(p.work,v.work&&v.m&&!p.work?orgName(v.m):v.work)}<div class="mut">${d(p.pos,v.pos)}</div></td><td class="nowrap">${esc(p.phone)}</td>
    <td class="num${isRet(v.birth)?" retd":""}">${d(p.birth,dmy(v.birth))}</td><td>${d(p.fin,v.fin)}</td><td>${d(p.edu,eduShort(v.edu))}</td><td>${p.role?`<b>${esc(p.role)}</b>`:""}</td></tr>`}).join("");
  return`<div class="chips">${chips}</div>
  <div class="split">
  <section class="card"><h2>${pe?"Şəxsin məlumatı":"Şəxs əlavə et"}</h2><p class="hint">Adı yazanda üzv siyahısından seçə bilərsiniz — FİN, təvəllüd, iş yeri avtomatik dolur.</p>
    <form class="entry" id="pForm" novalidate>
      <div class="fld"><label for="p-name">Soyadı, adı, ata adı *</label><input id="p-name" name="name" list="memList" value="${esc(po.name)}" autocomplete="off"><datalist id="memList">${active().map(m=>`<option value="${esc(m.name)}">${esc(m.pos||"")} — ${esc(orgName(m))}</option>`).join("")}</datalist></div>
      <div class="fld"><label for="p-role">Vəzifəsi orqanda</label><input id="p-role" name="role" list="roleList" value="${esc(po.role)}"><datalist id="roleList"><option>Sədr</option><option>Sədr müavini</option><option>Katib</option><option>Üzv</option></datalist></div>
      <div class="fld"><label for="p-work">Çalışdığı müəssisə</label><input id="p-work" name="work" value="${esc(po.work)}"></div>
      <div class="row2"><div class="fld"><label for="p-pos">Vəzifəsi</label><input id="p-pos" name="pos" value="${esc(po.pos)}"></div><div class="fld"><label for="p-phone">Əlaqə nömrəsi</label><input id="p-phone" name="phone" value="${esc(po.phone)}"></div></div>
      <div class="row2"><div class="fld"><label for="p-birth">Təvəllüd</label><input id="p-birth" name="birth" type="date" value="${esc(po.birth)}"></div><div class="fld"><label for="p-fin">FİN</label><input id="p-fin" name="fin" maxlength="7" class="fin" value="${esc(po.fin)}"></div></div>
      <div class="fld"><label for="p-edu">Təhsil</label><input id="p-edu" name="edu" value="${esc(po.edu)}"></div>
      <div class="form-msg" id="pMsg"></div>
      <div class="form-actions"><button class="btn primary" type="submit">${pe?"Yadda saxla":"Əlavə et"}</button>${pe?`<button class="btn" type="button" id="pClose">Bağla</button><button class="btn ghost" type="button" id="pDel">Çıxar</button>`:""}</div></form></section>
  <section class="card printable" data-ptitle="${esc(b.name)}"><h2>${esc(b.name)}</h2>
    <div class="body-meta"><span class="mut">Seçilib:</span> <input type="date" id="bElected" min="1900-01-01" max="2100-12-31" value="${esc(b.elected)}"><span class="pdate">${dmy(b.elected)||"—"}</span> <span class="mut">Müddəti:</span> <input id="bTerm" class="ask-term" value="${esc(b.rbTerm||"")}" placeholder="məs.: 5 il" aria-label="Seçilmə müddəti"><span class="pdate pterm">${esc(b.rbTerm||"—")}</span> ${DB.bodies.length>1?`<button class="btn ghost" id="bAllDates" type="button" title="Bu tarixi və müddəti tarixi və ya müddəti boş olan digər orqanlara yazır">Boş orqanlara da yaz</button>`:""} <span class="mut">${b.people.length} nəfər${b.people.find(p=>/^sədr$/i.test(p.role))?" · Sədr: <b>"+esc(b.people.find(p=>/^sədr$/i.test(p.role)).name)+"</b>":""}</span>
      <span class="push"></span><button class="btn primary" id="bRb" title="Üzvlərin məlumatını «Seçkili Orqanların Reyestri» formasına doldurur">🔗 Reyestr formasına doldur</button><button class="btn ghost" id="bRen">Adını dəyiş</button><button class="btn ghost" id="bDel">Sil</button></div>
    ${tools}
    <div class="tbl-wrap"><table class="reg"><thead><tr><th class="num">№</th><th>Soyadı, adı, ata adı</th><th>Müəssisə / vəzifə</th><th>Əlaqə</th><th class="num">Təvəllüd</th><th>FİN</th><th>Təhsil</th><th>Orqanda</th></tr></thead><tbody>
    ${rows||`<tr><td colspan="8"><div class="empty"><b>Bu orqanda hələ heç kim yoxdur</b>Soldakı formadan əlavə edin.</div></td></tr>`}</tbody></table></div>
    <p class="mut legend"><span class="from">Boz mail yazı</span> — Excel-də boş olan xana üzv siyahısından götürülüb.</p></section></div>`}
function readPerson(){const f=new FormData($("#pForm"));const g=k=>normName(f.get(k));return{name:g("name"),role:g("role"),work:g("work"),pos:g("pos"),phone:g("phone"),birth:g("birth"),fin:normFin(g("fin")),edu:g("edu")}}
function bindBodies(){const S=UI.body;
  $$("[data-b]").forEach(c=>c.onclick=()=>{S.sel=c.dataset.b;S.person=null;render()});
  $("#bImp").onclick=()=>$("#bFile").click();
  $("#bFile").onchange=async e=>{const file=e.target.files[0];e.target.value="";if(!file||!guard())return;
    let L;try{L=parseBodies(await readWb(file))}catch(x){toast("Excel faylı oxunmadı");return}
    if(!L.length){toast("Faylda komissiya üzvləri tapılmadı");return}
    if(!confirm(`Faylda ${L.length} orqan/komissiya, cəmi ${L.reduce((a,b)=>a+b.people.length,0)} qeyd tapıldı:\n\n${L.map(b=>"• "+b.name+" — "+b.people.length).join("\n")}\n\nSeçilmə tarixi tapıldı: ${L.filter(b=>b.elected).length} orqan. Seçilmə müddəti tapıldı: ${L.filter(b=>b.rbTerm).length} orqan.\n\n${DB.bodies.length?"Hazırkı komitə və komissiyalar bu faylla əvəz olunacaq. ":""}Davam edilsin?`))return;
    if(HAS_API)window.api.snapshot("komissiyalar-oncesi");
    const f=fillFromMembers(L);DB.bodies=L;S.sel=L[0].id;S.person=null;commit(`Komissiyalar yükləndi${f.n?` · ${f.n} boş xana üzv siyahısından dolduruldu`:""}`)};
  $("#bFill")?.addEventListener("click",()=>{if(!guard())return;const f=fillFromMembers(DB.bodies);if(!f.n){toast("Doldurulacaq boş xana tapılmadı");return}commit(`${f.p} nəfər üçün ${f.n} xana «Üzvlər» siyahısından dolduruldu`)});
  $("#bClear")?.addEventListener("click",()=>{const n=DB.bodies.reduce((a,b)=>a+b.people.length,0);
    if(!confirm(`Bütün komitə və komissiyalar silinsin?\n${DB.bodies.length} orqan, ${n} qeyd.\n\nÜzvlər siyahısına toxunulmur. Sonra Excel faylını yenidən yükləyə bilərsiniz.`)||!guard())return;
    if(HAS_API)window.api.snapshot("komissiyalar-silinmeden-once");DB.bodies=[];S.sel=null;S.person=null;commit("Komitə və komissiyalar silindi")});
  $("#bNew").onclick=()=>askText("Yeni komissiyanın adı","",n=>{if(!guard())return;const b={id:newId(),name:normName(n),elected:"",note:"",people:[]};DB.bodies.push(b);S.sel=b.id;S.person=null;commit("Komissiya yaradıldı")});
  $("#bExp")?.addEventListener("click",()=>exportSheets(DB.bodies.map(bodySheet),"Komitə və komissiyalar"));
  const b=DB.bodies.find(x=>x.id===S.sel);if(!b)return;
  $("#bRb").onclick=()=>rbDialog(b);
  $("#bTerm").onchange=e=>{if(!guard()){e.target.value=b.rbTerm||"";return}b.rbTerm=normName(e.target.value);const t=$(".body-meta .pterm");if(t)t.textContent=b.rbTerm||"—";persist()};
  $("#bAllDates")?.addEventListener("click",()=>{const el=$("#bElected").value,tm=normName($("#bTerm").value);if(!okYear(el)||(!el&&!tm)){toast("Əvvəlcə tarixi və ya müddəti yazın");return}if(!guard())return;
    b.elected=el;b.rbTerm=tm;let n=0;for(const x of DB.bodies)if(x!==b){let ch=false;if(el&&!x.elected){x.elected=el;ch=true}if(tm&&!x.rbTerm){x.rbTerm=tm;ch=true}if(ch)n++}
    commit(n?`${n} orqanın boş xanaları dolduruldu`:"Boş xana yoxdur")});
  /* İl yazılarkən (0002, 0020 …) tarix yadda saxlanmır və səhifə yenidən qurulmur, yoxsa yazı yarımçıq kəsilir */
  $("#bElected").onchange=e=>{const v=e.target.value;if(!okYear(v))return;if(!guard()){e.target.value=b.elected;return}b.elected=v;const pd=$(".body-meta .pdate");if(pd)pd.textContent=dmy(v)||"—";persist()};
  $("#bElected").onblur=e=>{const v=e.target.value;if(okYear(v)){if(v!==(b.elected||"")&&guard()){b.elected=v;persist();toast("Seçki tarixi yadda saxlandı")}}else{e.target.value=b.elected||"";toast("Tarixin ilini tam yazın, məsələn 2024")}};
  $("#bRen").onclick=()=>askText("Komissiyanın adı",b.name,n=>{if(!guard())return;b.name=normName(n);commit("Ad dəyişdirildi")});
  $("#bDel").onclick=()=>{if(!confirm(`«${b.name}» (${b.people.length} nəfər) silinsin?`)||!guard())return;DB.bodies=DB.bodies.filter(x=>x!==b);S.sel=null;commit("Silindi")};
  bindRows(id=>{S.person=id;render()});
  $$("[data-fixname]").forEach(btn=>btn.onclick=e=>{e.stopPropagation();if(!guard())return;const p=b.people.find(x=>x.id===btn.dataset.fixname);const v=p&&personView(p);if(!v||!v.m)return;
    const old=p.name;p.name=v.m.name;fillFromMembers([b]);for(const bd of DB.bodies)for(const q of bd.people)if(q!==p&&nkey(q.name)===nkey(old))q.name=v.m.name;commit(`Ad düzəldildi: ${v.m.name}`)});
  const f=$("#pForm");
  $("#p-name").addEventListener("change",e=>{const m=memByKey(e.target.value);if(!m)return;const set=(id,v)=>{const el=$(id);if(el&&!el.value&&v)el.value=v};
    e.target.value=m.name;set("#p-work",orgName(m));set("#p-pos",m.pos);set("#p-birth",m.birth);set("#p-fin",m.fin);set("#p-edu",eduShort(m.edu))});
  f.onsubmit=e=>{e.preventDefault();const p=readPerson();if(!p.name){$("#pMsg").className="form-msg err";$("#pMsg").textContent="Adı yazın.";return}if(!guard())return;
    if(S.person){const i=b.people.findIndex(x=>x.id===S.person);b.people[i]={...b.people[i],...p}}else b.people.push({...p,id:newId()});
    S.person=null;commit("Yadda saxlandı")};
  $("#pClose")?.addEventListener("click",()=>{S.person=null;render()});
  $("#pDel")?.addEventListener("click",()=>{const p=b.people.find(x=>x.id===S.person);if(!p||!confirm(`«${p.name}» bu orqandan çıxarılsın?`)||!guard())return;b.people=b.people.filter(x=>x!==p);S.person=null;commit("Çıxarıldı")})}

/* ---------- Veteran, Qazi, Şəhid ailəsi ---------- */
/* Bir neçə statusu olan şəxs hər statusun bölməsində göstərilir, digər statusları alt yazıda */
function vetGroups(){const g=new Map();for(const m of active())for(const p of statusParts(m.status)){if(isChairSt(p))continue;const k=stLow(p);if(!g.has(k))g.set(k,[p,[]]);g.get(k)[1].push(m)}
  const ord=s=>{const i=STATUSES.findIndex(x=>stLow(x)===stLow(s));return i<0?99:i};return[...g.values()].sort((a,b)=>ord(a[0])-ord(b[0])||a[0].localeCompare(b[0],"az"))}
function vetHTML(){const G=vetGroups(),T=new Set(G.flatMap(x=>x[1].map(m=>m.id))).size,N=G.reduce((a,x)=>a+x[1].length,0);
  return`<section class="card printable" data-ptitle="Veteran, Qazi, Şəhid ailəsi statuslu üzvlər"><h2>Veteran, Qazi, Şəhid ailəsi</h2>
    <p class="hint">Üzvlər siyahısındakı «Statusu» sütunundan avtomatik yığılır. Statusu dəyişmək üçün «Üzvlər» bölməsində şəxsin kartını açın.</p>
    <div class="reg-tools"><button class="btn" id="vExp">Excel-ə çıxar</button></div>
    <div class="sum">Cəmi <b>${T}</b> nəfər: ${G.map(([s,l])=>`${esc(s)} — <b>${l.length}</b>`).join(" · ")||"—"}${N>T?`<div class="mut">Bir neçə statusu olan şəxs hər bölmədə göstərilir, ona görə bölmələrin cəmi (${N}) nəfər sayından çoxdur.</div>`:""}</div>
    ${G.map(([s,l])=>`<h3 class="grp-h">${esc(s)} <span class="badge">${l.length}</span></h3><div class="tbl-wrap"><table class="reg"><thead><tr><th class="num">№</th><th>Soyadı, adı, ata adı</th><th>FİN</th><th class="num">Təvəllüd</th><th class="num">Yaş</th><th>İlk təşkilat / vəzifə</th></tr></thead><tbody>
      ${l.sort((a,b)=>a.name.localeCompare(b.name,"az")).map((m,i)=>`<tr tabindex="0" data-id="${m.id}" class="${isRet(m.birth)?"ret":""}"><td class="num">${i+1}</td><td>${retName(esc(m.name),m.birth)}${statusOthers(m.status,s).length?`<div class="mut">${esc(statusOthers(m.status,s).join(", "))}</div>`:""}</td><td>${esc(m.fin)}</td><td class="num${isRet(m.birth)?" retd":""}">${dmy(m.birth)}</td><td class="num${isRet(m.birth)?" retd":""}">${ageOf(m.birth)??""}</td><td>${esc(orgName(m))}<div class="mut">${esc(m.pos)}</div></td></tr>`).join("")}</tbody></table></div>`).join("")
    ||`<div class="empty"><b>Statuslu üzv yoxdur</b>Üzvlər Excel faylındakı «Statusu» sütununda Veteran, Qazi, Şəhid ailəsi yazılanlar burada görünür.</div>`}</section>`}
/* ---------- İlk təşkilat sədrləri (İlk təşkilatlar bölməsi): «ilk HİT Sədri» statusundan ---------- */
const chairList=()=>active().filter(isOrgChair).sort((a,b)=>orgName(a).localeCompare(orgName(b),"az")||a.name.localeCompare(b.name,"az"));
function chairsHTML(){const L=chairList();
  return`<section class="card printable" data-ptitle="İlk təşkilat sədrləri"><h2>İlk təşkilat sədrləri</h2>
    <p class="hint">Üzvlər siyahısında «ilk HİT Sədri» statusu olanlardan avtomatik yığılır. Dəyişmək üçün sətrə klikləyib üzvün kartında statusu düzəldin.</p>
    <div class="reg-tools"><button class="btn" id="cExp">Excel-ə çıxar</button></div>
    ${L.length?`<div class="tbl-wrap"><table class="reg"><thead><tr><th class="num">№</th><th>İlk təşkilat</th><th>Sədr (soyadı, adı, ata adı)</th><th>FİN</th><th class="num">Təvəllüd</th><th class="num">Yaş</th><th>Vəzifəsi</th></tr></thead><tbody>
    ${L.map((m,i)=>`<tr tabindex="0" data-id="${m.id}" class="${isRet(m.birth)?"ret":""}"><td class="num">${i+1}</td><td>${esc(orgName(m))}</td><td>${retName(esc(m.name),m.birth)}${statusParts(m.status).filter(p=>!isChairSt(p)).length?`<div class="mut">${esc(statusParts(m.status).filter(p=>!isChairSt(p)).join(", "))}</div>`:""}</td><td>${esc(m.fin)}</td><td class="num${isRet(m.birth)?" retd":""}">${dmy(m.birth)}</td><td class="num${isRet(m.birth)?" retd":""}">${ageOf(m.birth)??""}</td><td>${esc(m.pos)}</td></tr>`).join("")}</tbody></table></div>`
    :`<div class="empty"><b>Sədr yoxdur</b>Üzvün kartında «Statusu» xanasına «ilk HİT Sədri» yazın.</div>`}</section>`}
const chairSheet=()=>({name:"İlk təşkilat sədrləri",head:["№","İlk təşkilat","Soyadı, adı, ata adı","Əlavə status","FİN","Təvəllüd","Yaş","Struktur bölmə","Vəzifə"],rows:chairList().map((m,i)=>[i+1,orgName(m),m.name,statusParts(m.status).filter(p=>!isChairSt(p)).join(", "),m.fin,dmy(m.birth),ageOf(m.birth)??"",m.unit,m.pos]),text:[4],w:[5,40,32,18,9,11,5,40,24]});
function bindChairs(){bindRows(id=>{UI.tab="mem";UI.mem.sel=id;render()});$("#cExp").onclick=()=>exportSheets([chairSheet()],"İlk təşkilat sədrləri")}
function bindVet(){bindRows(id=>{UI.tab="mem";UI.mem.sel=id;render()});$("#vExp").onclick=()=>exportSheets([vetSheet()],"Veteran, Qazi, Şəhid ailəsi")}

/* ---------- Ümumi reyestr: İlk təşkilatlar, Tədbirlər planı, Protokollar, Plenumlar (fayllarla) ---------- */
/* Müqavilənin vəziyyəti bitmə tarixinə görə avtomatik hesablanır */
const CT_TYPES=["Kollektiv müqavilə","Saziş","Əməkdaşlıq müqaviləsi","Xidmət müqaviləsi","Digər"];
function ctState(o){if(!o.dateTo)return{t:"Müddətsiz",c:"info",d:null};const d=yearsDays(todayISO(),o.dateTo);
  if(d<0)return{t:"Müddəti bitib",c:"rej",d};if(d<=60)return{t:`${d} gün qalıb`,c:"pend",d};return{t:"Qüvvədədir",c:"done",d}}
function yearsDays(a,b){return Math.round((Date.parse(b)-Date.parse(a))/864e5)}
const TL_KIND=["Kurs","Seminar","Treninq","Forum","Digər"];
const TL_CITY=["Abşeron","Ağcabədi","Ağdam","Ağdaş","Ağdərə","Ağstafa","Ağsu","Astara","Babək","Balakən","Bərdə","Bakı","Beyləqan","Biləsuvar","Cəbrayıl","Cəlilabad","Culfa","Daşkəsən","Füzuli","Gəncə","Gədəbəy","Goranboy","Göyçay","Göygöl","Hacıqabul","Kəlbəcər","Laçın","Lerik","Lənkəran","Masallı","Mingəçevir","Naftalan","Naxçıvan","Neftçala","Oğuz","Ordubad","Qəbələ","Qax","Qazax","Qaradağ","Qobustan","Quba","Qubadlı","Qusar","Sabirabad","Saatlı","Salyan","Samux","Sədərək","Şabran","Şahbuz","Şamaxı","Şəki","Şəmkir","Şirvan şəhəri","Şərur","Siyəzən","Şuşa","Tərtər","Tovuz","Ucar","Xankəndi","Xocalı","Xocavənd","Xırdalan","Yardımlı","Yevlax","Zaqatala","Zəngilan","Zərdab"];
const TL_CERT=["İştirak sertifikatı","Uğurla başa vurma sertifikatı","Təlimi başa çatdırma sertifikatı","Akkreditə olunmuş sertifikat","Beynəlxalq sertifikat","Peşə ixtisası üzrə sertifikat","Digər"];
const TL_GOAL=["Peşə biliklərin artırılması","Yeni sahəyə yiyələnmək","Liderlik bacarıqların inkişafı","Hüquqi maarifləndirmə","Sosial dialoq və kollektiv danışıqıar üzrə təlim","Təşkilat bacarıqların inkişafı","Gənclərin inkişafı və motivasiyası","Gender bərabərliyi mövzusu üzrə iştirak","Sosial şəbəkələşmə və təcrübə mübadiləsi","Fərdi inkişaf","Motivasiya və maarifləndirmə tədbiri","Digər"];
const TL_RES=["İştirakçı yeni mövzular üzrə nəzəri və ya praktiki bilik qazandı","Əvvəlcədən məlum olan sahədə biliklər daha da dərinləşdirildi","İş və ya tədris metodlarında istifadə edilə biləcək yeni üsullar əldə olundu","Tədbir şəxsi və peşəkar inkişaf üçün stimul yaratdı","Tədbir seriyasının davamı və ya daha yüksək mərhələyə seçilmə imkanı yarandı","Digər"];
const tlPeople=o=>String(o.people||"").split(/[\r\n;]+/).map(normName).filter(Boolean);
const ACT_TYPES=["Yoxlama aktı","Təhvil-təslim aktı","Qəbul aktı","Silinmə aktı","İnventarizasiya aktı","Digər"];
const EV_ST=["Planlaşdırılıb","İcra olunub","Təxirə salınıb","Ləğv edilib"];
const REG={
  orgs:{title:"İlk təşkilatlar",one:"İlk təşkilat",sheet:"İlk Təşkilatlar",
    fields:[["name","Təşkilatın adı *","text",1],["chair","İlk təşkilatın sədri","person",0,"Boş qalsa, üzvlər siyahısında «ilk HİT Sədri» statusu olan üzv göstərilir."],["phone","Əlaqə nömrəsi"],["state","Vəziyyəti","select",0,"«Qoşulacaq» və «Rayon komitəsi» ilk təşkilatların sayına daxil edilmir; rayon komitəsi siyahıda nömrəsiz göstərilir.",ORG_ST],["founded","Yaradılma tarixi","date"],
      ["keys","Açar sözlər (üzvləri saymaq üçün)","text",0,"Struktur bölmədə bu sözlərdən biri olan üzvlər bu təşkilata aid sayılır. Vergüllə ayırın."],["note","Qeyd","area"]],
    cols:[["Təşkilat",o=>`${isRK(o)?"<b>"+esc(o.name)+"</b>":esc(o.name)}<div class="mut">${o.phone?esc(o.phone):""}</div>`],
      ["Sədr",o=>esc(orgChair(o))],["Üzv",o=>orgStat(o).n,"num"],["Qadın",o=>orgStat(o).q,"num"],["Kişi",o=>orgStat(o).k,"num"],["Fayl",o=>fileBadge(o),"num"]],
    xl:[["Təşkilatın adı",o=>o.name],["Vəziyyəti",o=>o.state||"Fəaliyyətdədir"],["Sədr",o=>orgChair(o)],["Əlaqə nömrəsi",o=>o.phone],["Yaradılma tarixi",o=>dmy(o.founded)],["Üzvlərin sayı",o=>orgStat(o).n],["Qadın",o=>orgStat(o).q],["Kişi",o=>orgStat(o).k],["Struktur bölmələr",o=>orgStat(o).u],["Qeyd",o=>o.note],["Fayllar",o=>(o.files||[]).map(f=>f.name).join("; ")]],
    sort:(a,b)=>(isRK(b)-isRK(a))||orgStat(b).n-orgStat(a).n,noNum:isRK,
    /* cəm sətirləri: ilk təşkilatlar üzrə və MİHİ RK ilə birlikdə */
    totals:L=>{const sum=(A,f)=>A.reduce((a,o)=>a+f(o),0);const T=A=>[A.length,sum(A,o=>orgStat(o).n),sum(A,o=>orgStat(o).q),sum(A,o=>orgStat(o).k),sum(A,o=>(o.files||[]).length)];
      const io=L.filter(o=>!isRK(o)),act=io.filter(orgActive),rows=[[`İlk təşkilatlar üzrə cəmi (${io.length})`,"",...T(io).slice(1)]];
      if(L.some(isRK))rows.push(["Cəmi (MİHİ RK ilə birlikdə)","",...T(L).slice(1)]);return rows},
    text:o=>[o.name,orgChair(o),o.note].join(" ")},
  events:{title:"Tədbirlər planı",one:"Tədbir",sheet:"Tədbirlər Planı",year:"date",
    fields:[["date","Tarix *","date",1],["dateTo","Bitmə tarixi (çoxgünlükdürsə)","date"],["title","Tədbirin adı *","area",1],["place","Keçiriləcəyi yer"],["resp","Məsul şəxs","person"],["part","İştirakçılar (sayı və ya kimlər)"],["status","İcra vəziyyəti","select",0,"",EV_ST],["note","Qeyd / icra haqqında","area"]],
    cols:[["Tarix",o=>`${dmy(o.date)}${o.dateTo?"<div class=mut>– "+dmy(o.dateTo)+"</div>":""}`,"num nowrap"],["Tədbir",o=>`${esc(o.title)}<div class="mut">${esc([o.place,o.resp].filter(Boolean).join(" · "))}</div>`],["Vəziyyət",o=>stBadge(o.status)+evLateBadge(o)],["Fayl",o=>fileBadge(o),"num"]],
    xl:[["Tarix",o=>dmy(o.date)],["Bitmə tarixi",o=>dmy(o.dateTo)],["Tədbirin adı",o=>o.title],["Yer",o=>o.place],["Məsul şəxs",o=>o.resp],["İştirakçılar",o=>o.part],["İcra vəziyyəti",o=>o.status||"Planlaşdırılıb"],["Qeyd",o=>o.note],["Fayllar",o=>(o.files||[]).map(f=>f.name).join("; ")]],
    sort:(a,b)=>(a.date||"").localeCompare(b.date||""),text:o=>[o.title,o.place,o.resp,o.note,o.status].join(" ")},
  prots:{title:"Protokollar",one:"Protokol",sheet:"Protokollar",year:"date",
    fields:[["no","Protokol №","text"],["date","Tarix *","date",1],["body","Hansı orqanın iclası","body"],["present","İştirak edənlər (sayı)","number"],["agenda","Gündəlik (müzakirə olunan məsələlər)","area",1],["decisions","Qəbul edilən qərarlar","area"],["note","Qeyd","area"]],
    cols:[["Protokol №",o=>esc(o.no),"num nowrap"],["Tarix",o=>dmy(o.date),"num nowrap"],["Orqan / gündəlik",o=>`${esc(o.body||"")}<div class="mut clamp">${esc(o.agenda)}</div>`],["Fayl",o=>fileBadge(o),"num"]],
    xl:[["Protokol №",o=>o.no],["Tarix",o=>dmy(o.date)],["Orqan",o=>o.body],["İştirak edənlər",o=>o.present],["Gündəlik",o=>o.agenda],["Qərarlar",o=>o.decisions],["Qeyd",o=>o.note],["Fayllar",o=>(o.files||[]).map(f=>f.name).join("; ")]],
    sort:(a,b)=>(b.date||"").localeCompare(a.date||"")||(parseInt(b.no)||0)-(parseInt(a.no)||0),text:o=>[o.no,o.body,o.agenda,o.decisions,o.note].join(" ")},
  contracts:{title:"Müqavilələr",one:"Müqavilə",sheet:"Müqavilələr",year:"date",
    fields:[["type","Növü","select",0,"",CT_TYPES],["no","Müqavilə №","text"],["date","Bağlanma tarixi *","date",1],["org","İlk təşkilat","org"],["party","Digər tərəf (işəgötürən, təşkilat)","text"],
      ["subject","Mövzusu / qısa məzmunu","area"],["dateFrom","Qüvvəyə minmə tarixi","date"],["dateTo","Bitmə tarixi","date",0,"Bitmə tarixinə 60 gün qalanda «Ümumi» bölməsində xəbərdarlıq görünür."],
      ["regNo","Qeydiyyat (№, tarix, orqan)","text"],["note","Qeyd / icrası","area"]],
    cols:[["Tarix",o=>dmy(o.date),"num nowrap"],["Müqavilə",o=>`${esc(o.type||"")}${o.no?" № "+esc(o.no):""}<div class="mut">${esc([o.org,o.party].filter(Boolean).join(" — "))}</div>`],
      ["Müddət",o=>{const st=ctState(o);return`${o.dateTo?dmy(o.dateTo):"—"}<div><span class="st ${st.c}">${esc(st.t)}</span></div>`},"nowrap"],["Fayl",o=>fileBadge(o),"num"]],
    xl:[["Növü",o=>o.type],["Müqavilə №",o=>o.no],["Bağlanma tarixi",o=>dmy(o.date)],["İlk təşkilat",o=>o.org],["Digər tərəf",o=>o.party],["Mövzusu",o=>o.subject],["Qüvvəyə minmə",o=>dmy(o.dateFrom)],["Bitmə tarixi",o=>dmy(o.dateTo)],["Vəziyyəti",o=>ctState(o).t],["Qeydiyyat",o=>o.regNo],["Qeyd",o=>o.note],["Fayllar",o=>(o.files||[]).map(f=>f.name).join("; ")]],
    sort:(a,b)=>(b.date||"").localeCompare(a.date||""),text:o=>[o.type,o.no,o.org,o.party,o.subject,o.note].join(" ")},
  acts:{title:"Aktlar",one:"Akt",sheet:"Aktlar",year:"date",
    fields:[["type","Aktın növü","select",0,"",ACT_TYPES],["no","Akt №","text"],["date","Tarix *","date",1],["org","Harada (ilk təşkilat)","org"],
      ["comm","Komissiya / tərtib edənlər","area"],["content","Məzmunu (nə müəyyən edilib) *","area",1],["result","Nəticə / təklif","area"],["note","Qeyd","area"]],
    cols:[["Akt №",o=>esc(o.no),"num nowrap"],["Tarix",o=>dmy(o.date),"num nowrap"],["Növü / məzmunu",o=>`${esc([o.type,o.org].filter(Boolean).join(" · "))}<div class="mut clamp">${esc(o.content)}</div>`],["Fayl",o=>fileBadge(o),"num"]],
    xl:[["Akt №",o=>o.no],["Tarix",o=>dmy(o.date)],["Növü",o=>o.type],["Harada",o=>o.org],["Komissiya",o=>o.comm],["Məzmunu",o=>o.content],["Nəticə / təklif",o=>o.result],["Qeyd",o=>o.note],["Fayllar",o=>(o.files||[]).map(f=>f.name).join("; ")]],
    sort:(a,b)=>(b.date||"").localeCompare(a.date||"")||(parseInt(b.no)||0)-(parseInt(a.no)||0),text:o=>[o.no,o.type,o.org,o.comm,o.content,o.result,o.note].join(" ")},
  /* yeniləmə 91: RB «Təlim (kurs, seminar və s.) tədbirlərinə cəlb olunan üzvlərin reyestri» — hər iştirakçı üçün ayrıca forma göndərilir (📤 RB formaları, 1-ci sətir) */
  trainings:{title:"Təlimlər (kurs, seminar, treninq)",one:"Təlim",sheet:"Təlimlər",year:"date",
    defs:{kind:"Seminar",fmt:"Yerli",country:"Azərbaycan",city:"Şəmkir",mode:"Əyani",cert:"Xeyr",certType:"",cost:"HİT"},
    fields:[["title","Tədbirin adı *","text",1],["kind","Tədbirin növü","select",0,"",TL_KIND],["fmt","Formatı","select",0,"",["Yerli","Beynəlxalq"]],["topic","Mövzusu *","area",1],
      ["date","Başlama tarixi *","date",1],["dateTo","Bitmə tarixi","date",0,"Bir günlükdürsə boş qoyun — başlama tarixi götürülür."],["country","Keçirildiyi ölkə","text"],["city","Keçirildiyi rayon / şəhər","select",0,"",TL_CITY],
      ["org","Təşkilatçı *","text",1,"Tədbiri təşkil edən müəssisə"],["mode","İştirak forması","select",0,"",["Əyani","Online"]],["cert","Sertifikat","select",0,"",["Xeyr","Bəli"]],["certType","Sertifikatın növü (varsa)","select",0,"",["",...TL_CERT]],
      ["goal","İştirakın məqsədi *","select",1,"",["",...TL_GOAL]],["result","Tədbirin nəticəsi *","select",1,"",["",...TL_RES]],["cost","Xərclərin qarşılanması","select",0,"",["HİT","İş yeri","Donor təşkilat","Digər"]],
      ["people","İştirakçılar (hər sətirdə bir ad) *","area",1,"Üzvlərin adını üzvlər siyahısındakı kimi yazın — cinsi, doğum tarixi, iş yeri və vəzifə oradan götürülür."],["note","Qeyd","area"]],
    cols:[["Tarix",o=>`${dmy(o.date)}${o.dateTo&&o.dateTo!==o.date?"<div class=mut>– "+dmy(o.dateTo)+"</div>":""}`,"num nowrap"],["Təlim",o=>`${esc(o.title)}<div class="mut">${esc([o.kind,o.org].filter(Boolean).join(" · "))}</div>`],["İştirakçı",o=>tlPeople(o).length,"num"],["Fayl",o=>fileBadge(o),"num"]],
    xl:[["Başlama",o=>dmy(o.date)],["Bitmə",o=>dmy(o.dateTo)],["Tədbirin adı",o=>o.title],["Növü",o=>o.kind],["Formatı",o=>o.fmt],["Mövzusu",o=>o.topic],["Ölkə",o=>o.country],["Rayon/şəhər",o=>o.city],["Təşkilatçı",o=>o.org],["İştirak forması",o=>o.mode],["Sertifikat",o=>o.cert],["Sertifikatın növü",o=>o.certType],["Məqsəd",o=>o.goal],["Nəticə",o=>o.result],["Xərclər",o=>o.cost],["İştirakçılar",o=>tlPeople(o).join("; ")],["Qeyd",o=>o.note],["Fayllar",o=>(o.files||[]).map(f=>f.name).join("; ")]],
    sort:(a,b)=>(b.date||"").localeCompare(a.date||""),text:o=>[o.title,o.topic,o.org,o.people,o.note].join(" ")},
  plens:{title:"Plenumlar",one:"Plenum",sheet:"Plenumlar",year:"date",
    fields:[["no","Plenumun №","text"],["date","Tarix *","date",1],["total","Komitə üzvlərinin sayı","number"],["present","İştirak edənlər","number"],["agenda","Gündəlik","area",1],["decisions","Qərarlar","area"],["guests","Dəvət olunanlar","area"],["note","Qeyd","area"]],
    cols:[["Plenum №",o=>esc(o.no),"num nowrap"],["Tarix",o=>dmy(o.date),"num nowrap"],["Gündəlik",o=>`<div class="clamp">${esc(o.agenda)}</div>`],["İştirak",o=>o.total?`${num(o.present)}/${num(o.total)}${quorum(o)}`:esc(o.present||""),"num nowrap"],["Fayl",o=>fileBadge(o),"num"]],
    xl:[["Plenum №",o=>o.no],["Tarix",o=>dmy(o.date)],["Komitə üzvləri",o=>o.total],["İştirak edənlər",o=>o.present],["Gündəlik",o=>o.agenda],["Qərarlar",o=>o.decisions],["Dəvət olunanlar",o=>o.guests],["Qeyd",o=>o.note],["Fayllar",o=>(o.files||[]).map(f=>f.name).join("; ")]],
    sort:(a,b)=>(b.date||"").localeCompare(a.date||""),text:o=>[o.no,o.agenda,o.decisions,o.note].join(" ")}};
const quorum=o=>{const t=num(o.total),p=num(o.present);if(!t)return"";return p*3>=t*2?' <span class="st done" title="Üzvlərin ən azı 2/3-i">kvorum</span>':' <span class="st rej" title="2/3-dən az">kvorum yoxdur</span>'};
const stBadge=s=>{s=s||"Planlaşdırılıb";return`<span class="st ${s==="İcra olunub"?"done":s==="Ləğv edilib"?"rej":s==="Təxirə salınıb"?"info":"pend"}">${esc(s)}</span>`};
const fileBadge=o=>(o.files||[]).length?`<span class="fcount" title="${esc(o.files.map(f=>f.name).join("\n"))}">📎 ${o.files.length}</span>`:"";
let _os=null,_osv=-1;
function orgStat(o){if(_osv!==memVer+DB.orgs.length*1000+DB.orgs.map(x=>x.keys).join().length){_os=new Map();_osv=memVer+DB.orgs.length*1000+DB.orgs.map(x=>x.keys).join().length}
  if(!_os.has(o.id)||_os.get(o.id).keys!==o.keys){const L=active().filter(m=>memOrg(m)===o);_os.set(o.id,{keys:o.keys,n:L.length,q:L.filter(m=>m.gender==="qadın").length,k:L.filter(m=>m.gender==="kişi").length,u:new Set(L.map(m=>m.unit)).size})}
  return _os.get(o.id)}
/* yeniləmə 66: köhnə EXE-də (main.js < 5) fayl qovluğu siyahısında «acts» yoxdur — aktların faylları «prots» qovluğunda saxlanır
   (qovluqda qeydin öz id-si ilə; rel yolu qeyddə yazılır, ona görə sonra yeni EXE-də də açılır) */
/* letters (116): main.js bölmə siyahısında yoxdur — faylları «prots» qovluğunda, qeydin öz id-si ilə (EXE lazım olmasın) */
const fSec=k=>{if(k==="trainings")return"events";if(k==="letters")return"prots";if(k!=="acts")return k;try{return HAS_API&&window.api.uiInfo&&(window.api.uiInfo().main||0)>=5?"acts":"prots"}catch(e){return"prots"}};
const DOCK={prots:1,plens:1,acts:1,contracts:1,events:1,orgs:1};
/* əl ilə sıralama (sürüşdürməklə): qeydlərdə «ord» saxlanılır; sırası verilməmiş (yeni) qeydlər yuxarıda */
const DRAGK={prots:1,plens:1};
const regSort=kind=>{const C=REG[kind];if(!DRAGK[kind]||!DB[kind].some(x=>x.ord!=null))return C.sort;
  return(a,b)=>{const x=a.ord==null,y=b.ord==null;if(x&&y)return C.sort(a,b);if(x)return -1;if(y)return 1;return a.ord-b.ord}};
function regHTML(kind){const C=REG[kind],S=UI[kind],list=DB[kind];
  const ed=S.sel&&list.find(x=>x.id===S.sel);const o=ed||S.draft||{};
  let L=list.slice();if(C.year&&S.y)L=L.filter(x=>(x[C.year]||"").startsWith(S.y));
  const q=lc(S.q);if(q)L=L.filter(x=>lc(C.text(x)).includes(q));L.sort(regSort(kind));const MAN=!!DRAGK[kind];
  const years=C.year?[...new Set(list.map(x=>(x[C.year]||"").slice(0,4)).filter(Boolean))].sort().reverse():[];
  const fld=([k,l,t="text",req,help,opts])=>{const v=o[k]??(C.defs&&k in C.defs?C.defs[k]:k==="status"?"Planlaşdırılıb":k==="state"?"Fəaliyyətdədir":k==="type"?"Kollektiv müqavilə":"");const id=`r-${k}`;
    let inp;if(t==="area")inp=`<textarea id="${id}" name="${k}" rows="${k==="title"?2:3}">${esc(v)}</textarea>`;
    else if(t==="select")inp=`<select id="${id}" name="${k}">${opts.map(x=>`<option${x===v?" selected":""}>${esc(x)}</option>`).join("")}</select>`;
    else if(t==="body")inp=`<input id="${id}" name="${k}" list="bodyList" value="${esc(v)}"><datalist id="bodyList">${["Rayon komitəsinin plenumu",...DB.bodies.map(b=>b.name)].map(x=>`<option>${esc(x)}</option>`).join("")}</datalist>`;
    else if(t==="org")inp=`<select id="${id}" name="${k}"><option value=""></option>${[...DB.orgs.map(x=>x.name),...(v&&!DB.orgs.some(x=>x.name===v)?[v]:[])].map(x=>`<option${x===v?" selected":""}>${esc(x)}</option>`).join("")}</select>`;
    else if(t==="person")inp=`<input id="${id}" name="${k}" list="memList" value="${esc(v)}" autocomplete="off">`;
    else inp=`<input id="${id}" name="${k}" type="${t==="date"?"date":t==="number"?"number":"text"}"${t==="number"?' min="0"':""} value="${esc(v)}">`;
    const au=ed&&(S.auto||[]).includes(k);
    return`<div class="fld${au?" auto":""}"><label for="${id}">${l}${au?' <span class="autob">fayldan</span>':""}</label>${inp}${help?`<span class="help">${help}</span>`:""}</div>`};
  let nn=0;const body=L.map(x=>`<tr tabindex="0" data-id="${x.id}" class="${x.id===S.sel?"sel":""}">${MAN?`<td class="drag-h" title="Sıranı dəyişmək üçün tutub yuxarı-aşağı sürüşdürün" aria-label="Sürüşdür">⠿</td>`:""}<td class="num">${C.noNum&&C.noNum(x)?"":++nn}</td>${C.cols.map(([,f,cls])=>`<td class="${cls||""}">${f(x)}</td>`).join("")}</tr>`).join("");
  const extra=kind==="orgs"&&ed?(()=>{const st=orgStat(ed);const U=new Map();active().filter(m=>memOrg(m)===ed).forEach(m=>U.set(m.unit,(U.get(m.unit)||0)+1));
    return`<details class="units"><summary>Struktur bölmələr: ${U.size} · üzvlər: ${st.n} (qadın ${st.q}, kişi ${st.k})</summary><ul>${[...U].sort((a,b)=>b[1]-a[1]).map(([u,n])=>`<li>${esc(u)} — <b>${n}</b></li>`).join("")}</ul></details>`})():"";
  const unmatched=kind==="orgs"?active().filter(m=>!memOrg(m)):[];
  return`<datalist id="memList">${active().map(m=>`<option value="${esc(m.name)}">`).join("")}</datalist><div class="split">
  <section class="card${ed&&!DOCK[kind]?" printable":""}${ed&&DOCK[kind]?" has-doc":""}" data-ptitle="${esc(C.one)}">${ed&&DOCK[kind]?`<button class="doc-btn" type="button" data-docview="${kind}:${ed.id}" title="${kind==="prots"||kind==="plens"?"Yalnız nömrə, tarix, gündəlik və qərarlar — ayrıca səhifədə":"Qeydin məlumatları — ayrıca səhifədə"}">📄 Səhifədə aç</button>`:""}<h2>${ed?C.one:"Yeni: "+C.one.toLocaleLowerCase("az")}</h2>
    <div class="fld top-files"><label>Fayllar${ed&&(ed.files||[]).length?` (${ed.files.length})`:""}</label>${filesHTML(kind,ed)}</div>
    <form class="entry" id="rForm" novalidate>${C.fields.map(fld).join("")}${extra}
      ${kind==="orgs"?(ed?`<div class="fld noweb"><label>Bu təşkilatın üzvləri</label><div class="form-actions"><button class="btn" type="button" id="oImp">Üzvlərini Excel-dən yüklə</button><input type="file" id="oFile" accept=".xlsx,.xls" hidden>${orgStat(ed).n?`<button class="btn ghost" type="button" id="oShow">Siyahıya bax (${orgStat(ed).n})</button>`:""}</div>
        <span class="help">Yeni qoşulan təşkilatın üzv siyahısı (Excel) bu təşkilata əlavə olunur; digər təşkilatların üzvlərinə toxunulmur.</span></div>`:`<div class="fld noweb"><label>Üzvlərin siyahısı</label><div class="form-actions"><button class="btn primary" type="button" id="oImp">Üzv siyahısını Excel-dən yüklə</button><input type="file" id="oFile" accept=".xlsx,.xls" hidden></div>
        <span class="help">Təşkilat avtomatik yaradılır (adı yuxarıda yazılmayıbsa, fayldan götürülür), üzvləri əlavə olunur və ilk təşkilatların sayına qoşulur.</span></div>`):""}
      <div class="form-msg" id="rMsg"></div>
      <div class="form-actions"><button class="btn primary" type="submit">${ed?"Yadda saxla":"Əlavə et"}</button>${ed?`<button class="btn" type="button" id="rClose">Bağla</button><button class="btn ghost" type="button" id="rDel">Sil</button>`:""}</div></form></section>
  <section class="card printable" data-ptitle="${esc(C.title)}"><h2>${esc(C.title)}</h2>
    <div class="reg-tools">${kind==="contracts"?`<button class="btn primary noweb" id="ctPdf" title="PDF, Word faylını seçin — yeni qeyd yaranır, xanalar fayldan doldurulur">📄 Fayldan yeni müqavilə</button>`:""}${kind==="events"?`<button class="btn primary noweb" id="evPlanImp" title="Word (.docx) və ya Excel faylındakı planı oxuyub tədbirlərə çevirir">📥 Planı fayldan yüklə</button>`:""}<button class="btn" id="rNew">+ Yeni ${esc(C.one.toLocaleLowerCase("az"))}</button>
      ${kind==="orgs"?`<button class="btn" id="oNewXl" title="Üzv siyahısı (Excel) ilə yeni ilk təşkilat yaratmaq">📥 Excel-dən yeni təşkilat</button><input type="file" id="oNewFile" accept=".xlsx,.xls" hidden>`:""}
      <button class="btn" id="rExp">Excel-ə çıxar</button></div>
    <div class="reg-tools">${C.year?`<select id="rYear"><option value="">Bütün illər</option>${years.map(y=>`<option${y===S.y?" selected":""}>${y}</option>`).join("")}</select>`:""}
      <input id="rq" class="srch" type="search" placeholder="Axtar…" value="${esc(S.q)}"></div>
    ${kind==="events"&&L.length?`<div class="sum">${EV_ST.map(s=>`${s}: <b>${L.filter(x=>(x.status||"Planlaşdırılıb")===s).length}</b>`).join(" · ")}</div>`:`<div class="sum"><b>${L.length}</b> qeyd</div>`}
    ${MAN&&L.length>1?`<div class="sum mut drag-tip">✋ Sıranı dəyişmək üçün sətrin solundakı <b>⠿</b> işarəsini tutub yuxarı-aşağı sürüşdürün.${list.some(x=>x.ord!=null)?` <button class="btn sm" type="button" id="rOrdReset" title="Əl ilə verilmiş sıranı ləğv edib tarixə görə düzür">Tarixə görə düz</button>`:""}</div>`:""}
    <div class="tbl-wrap"><table class="reg${MAN?" dragt":""}"><thead><tr>${MAN?'<th class="drag-th"></th>':""}<th class="num">№</th>${C.cols.map(([h,,cls])=>`<th class="${cls||""}">${h}</th>`).join("")}</tr></thead><tbody>
    ${body&&C.totals?`</tbody><tfoot>${C.totals(L).map(r=>`<tr class="tot"><td></td><td>${esc(r[0])}</td>${r.slice(1).map(v=>`<td class="num">${v||""}</td>`).join("")}</tr>`).join("")}</tfoot><tbody>`:""}
    ${body||`<tr><td colspan="${C.cols.length+1+(MAN?1:0)}"><div class="empty"><b>Hələ qeyd yoxdur</b>Soldakı formadan əlavə edin. Hər qeydə fayl (PDF, Word, şəkil) əlavə etmək olar.</div></td></tr>`}</tbody></table></div>
    ${kind==="events"?evPlansHTML():""}
    ${unmatched.length?`<details class="chk"><summary><span class="st pend">${unmatched.length}</span> üzv heç bir ilk təşkilata aid edilmədi</summary><ul>${[...new Set(unmatched.map(m=>m.unit))].map(u=>`<li>${esc(u)}</li>`).join("")}</ul><p class="mut">Uyğun təşkilatı açıb «Açar sözlər» xanasına bu bölmənin adından bir söz əlavə edin.</p></details>`:""}</section></div>`}
function filesHTML(kind,rec){
  if(!rec)return`<div class="files empty-f">${HAS_API?`<button class="btn" type="button" id="fAddNew">+ Fayl əlavə et</button> <span class="mut">— qeyd avtomatik yadda saxlanılacaq</span>`:"Fayl əlavə etmək yalnız proqramda (EXE) işləyir."}</div>`;
  const F=rec.files||[];
  return`<div class="files" id="dropZone">${F.map((f,i)=>`<div class="file"><span class="fn" title="${esc(f.name)}">${esc(f.name)}</span><span class="mut">${fmtSize(f.size||0)} · ${dmy((f.added||"").slice(0,10))}</span>
    <span class="fa"><button class="btn ghost sm" type="button" data-fopen="${i}">Aç</button><button class="btn ghost sm" type="button" data-fshow="${i}" title="Qovluqda göstər">Qovluq</button><button class="btn ghost sm" type="button" data-frep="${i}" title="Yeni fayl seçin — köhnəsi silinəcək">Əvəz et</button>${kind==="letters"?"":`<button class="btn ghost sm" type="button" data-fmove="${i}" title="Faylı başqa qeydə köçür">Köçür</button>`}<button class="btn ghost sm" type="button" data-fdel="${i}" title="Sil">Sil</button></span></div>`).join("")}
    <div class="drop">${HAS_API?`<button class="btn" type="button" id="fAdd">+ Fayl əlavə et</button> <span class="mut">və ya faylları bura sürüşdürün</span>`:`<span class="mut">Fayl əlavə etmək yalnız proqramda (EXE) işləyir.</span>`}</div></div>`}
function readReg(kind){const f=new FormData($("#rForm"));const o={};for(const[k,,t]of REG[kind].fields){const v=f.get(k);o[k]=t==="area"?String(v??"").trim():normName(v)}return o}
/* sətirləri tutub sürüşdürmək (siçan və barmaqla) */
function bindDrag(kind){const tb=$("#view table.dragt tbody");if(!tb)return;
  $("#rOrdReset")?.addEventListener("click",()=>{if(!guard())return;DB[kind].forEach(x=>delete x.ord);persist();toast("Tarixə görə düzüldü");render()});
  tb.querySelectorAll(".drag-h").forEach(h=>{h.addEventListener("pointerdown",e=>{if(e.button>0)return;e.preventDefault();e.stopPropagation();
    const row=h.closest("tr");const before=[...tb.querySelectorAll("tr[data-id]")].map(r=>r.dataset.id);
    row.classList.add("dragging");document.body.classList.add("drag-on");
    const move=ev=>{const rows=[...tb.querySelectorAll("tr[data-id]")].filter(r=>r!==row);let tgt=null;
      for(const r of rows){const b=r.getBoundingClientRect();if(ev.clientY<b.top+b.height/2){tgt=r;break}}
      if(tgt?row.nextElementSibling!==tgt:tb.lastElementChild!==row)tgt?tb.insertBefore(row,tgt):tb.appendChild(row);
      if(ev.clientY<60)window.scrollBy(0,-12);else if(ev.clientY>innerHeight-60)window.scrollBy(0,12)};
    const up=()=>{window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",up);
      row.classList.remove("dragging");document.body.classList.remove("drag-on");window.__dragJust=true;setTimeout(()=>window.__dragJust=false,300);
      const after=[...tb.querySelectorAll("tr[data-id]")].map(r=>r.dataset.id);if(after.join()===before.join())return;
      if(!guard()){render();return}
      /* görünən (süzülmüş) sətirlərin yeni sırasını bütün siyahıya köçürürük */
      const full=DB[kind].slice().sort(regSort(kind)).map(x=>x.id),vis=new Set(after);let k=0;
      const order=full.map(id=>vis.has(id)?after[k++]:id);order.forEach((id,i)=>{const r=DB[kind].find(x=>x.id===id);if(r)r.ord=i+1});
      persist();toast("Sıra yadda saxlandı");render()};
    window.addEventListener("pointermove",move);window.addEventListener("pointerup",up);window.addEventListener("pointercancel",up)})})}
function bindReg(kind){const C=REG[kind],S=UI[kind];
  bindRows(id=>{if(window.__dragJust){window.__dragJust=false;return}S.sel=id;S.draft=null;S.auto=[];render()});
  if(DRAGK[kind])bindDrag(kind);
  const f=$("#rForm");f.oninput=()=>{if(!S.sel)S.draft=readReg(kind)};
  /* qeydi yadda saxlamaq; uğurlu olsa qeydin özünü qaytarır */
  const AF=["prots","plens","acts","contracts"].includes(kind);
  const save=(quiet,lenient)=>{const o=readReg(kind),msg=$("#rMsg");
    const miss=C.fields.filter(([k,,,req])=>req&&!o[k]).map(([,l])=>l.replace(" *",""));
    if(miss.length&&!lenient){msg.className="form-msg err";msg.textContent=(quiet?"Fayl əlavə etmək üçün əvvəlcə doldurun: ":"Doldurun: ")+miss.join(", ");msg.scrollIntoView({block:"center"});return null}
    if(!guard())return null;const isNew=!S.sel;
    if(S.sel){const i=DB[kind].findIndex(x=>x.id===S.sel),prev=DB[kind][i];DB[kind][i]={...prev,...o};
      if(kind==="orgs"&&prev.name!==o.name)for(const c of[...DB.contracts,...(DB.acts||[])])if(c.org===prev.name)c.org=o.name}else{const r={...o,id:newId(),files:[]};DB[kind].push(r);S.sel=r.id;S.draft=null}
    if(!persist())return null;if(!quiet){toast(isNew?"Əlavə edildi — indi fayl əlavə edə bilərsiniz":"Yadda saxlandı");render()}
    return DB[kind].find(x=>x.id===S.sel)};
  /* fayl əlavə olunandan sonra: protokol/plenumda boş xanalar faylın mətnindən doldurulur */
  const finish=async(r,got)=>{r.files=[...(r.files||[]),...got];let msg=`${got.length} fayl əlavə edildi`;S.auto=[];
    if(AF){const filled=await autoFillFrom(kind,r,got);
      if(filled&&filled.length){S.auto=filled;msg=`Fayldan dolduruldu: ${filled.map(k=>AF_LABEL[k]).join(", ")} — yoxlayın`}
      else if(filled===null)msg+=" · faylın mətni oxunmadı — xanaları özünüz doldurun";
      else msg+=" · faylda doldurmaq üçün yeni məlumat tapılmadı"}
    commit(msg);const miss=C.fields.filter(([k,,,req])=>req&&!r[k]).map(([,l])=>l.replace(" *",""));
    if(miss.length){const m=$("#rMsg");if(m){m.className="form-msg err";m.textContent="Doldurun: "+miss.join(", ")}}
    /* müqavilədə titul vərəqi çox vaxt skan olur: tapılmayan xanaları formada göstəririk */
    else if(kind==="contracts"&&S.auto.length){const lack=["no"].filter(k=>!r[k]).map(k=>AF_LABEL[k]);const m=$("#rMsg");if(m&&lack.length){m.className="form-msg";m.textContent=`Faylda tapılmadı: ${lack.join(", ")} (titul vərəqi skan ola bilər). Özünüz yazın və «Yadda saxla» basın.`}}};
  const saveAndAdd=async()=>{const wasNew=!S.sel;const r=save(true,AF);if(!r)return;const got=await window.api.filesAdd(fSec(kind),r.id);
    if(got&&got.length){await finish(r,got);return}
    if(wasNew&&AF&&!C.fields.some(([k])=>k!=="type"&&String(r[k]||"").trim())){DB[kind]=DB[kind].filter(x=>x!==r);S.sel=null;persist();render();return}
    toast("Qeyd yadda saxlandı");render()};
  f.onsubmit=e=>{e.preventDefault();S.auto=[];save(false)};
  $("#fAddNew")?.addEventListener("click",saveAndAdd);
  $("#rClose")?.addEventListener("click",()=>{S.sel=null;render()});
  $("#rDel")?.addEventListener("click",async()=>{const r=DB[kind].find(x=>x.id===S.sel);if(!r)return;const n=(r.files||[]).length;
    if(!confirm(`Bu qeyd silinsin?${n?`\nOna əlavə olunmuş ${n} fayl da kompüterdən silinəcək.`:""}`)||!guard())return;
    if(HAS_API)for(const fl of r.files||[])await window.api.fileDel(fl.rel);
    DB[kind]=DB[kind].filter(x=>x!==r);S.sel=null;commit("Silindi")});
  $("#rYear")?.addEventListener("change",e=>{S.y=e.target.value;render()});
  searchBox("#rq",v=>S.q=v);
  $("#rExp").onclick=()=>exportSheets([regSheet(kind)],C.title);
  $("#rNew").onclick=()=>{S.sel=null;S.draft=null;render();$("#rForm [name]")?.focus()};
  $("#ctPdf")?.addEventListener("click",()=>{S.sel=null;S.draft=null;S.auto=[];render();$("#fAddNew")?.click()});
  if(kind==="orgs"){$("#oNewXl")?.addEventListener("click",()=>$("#oNewFile").click());$("#oNewFile")?.addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";importOrgFile(f,null)})}
  if(kind==="events")bindEvPlans();
  const rec=S.sel&&DB[kind].find(x=>x.id===S.sel);
  if(kind==="orgs")bindOrgImport(rec||null);if(!rec)return;
  /* fayl əlavə etməzdən əvvəl formada yazılanları yadda saxlayırıq ki, itməsin */
  const addFiles=async(getP)=>{if(!guard())return;const r=save(true,true)||rec;const got=await getP(r);if(!got||!got.length){render();return}await finish(r,got)};
  $("#fAdd")?.addEventListener("click",()=>addFiles(r=>window.api.filesAdd(fSec(kind),r.id)));
  const dz=$("#dropZone");if(dz&&HAS_API){dz.ondragover=e=>{e.preventDefault();dz.classList.add("over")};dz.ondragleave=()=>dz.classList.remove("over");
    dz.ondrop=e=>{e.preventDefault();dz.classList.remove("over");if(e.dataTransfer.files.length){const fl=e.dataTransfer.files;addFiles(r=>window.api.filesAddDropped(fSec(kind),r.id,fl))}}}
  $$("[data-fopen]").forEach(b=>b.onclick=async()=>{const r=await window.api?.fileOpen(rec.files[+b.dataset.fopen].rel);if(r)toast(r)});
  $$("[data-fshow]").forEach(b=>b.onclick=()=>window.api?.fileShow(rec.files[+b.dataset.fshow].rel));
  $$("[data-frep]").forEach(b=>b.onclick=async()=>{if(!guard())return;const i=+b.dataset.frep,old=rec.files[i];
    const nf=await window.api.fileReplace(fSec(kind),rec.id,old.rel);if(!nf)return;rec.files=rec.files.map((f,j)=>j===i?nf:f);commit(`«${old.name}» → «${nf.name}» ilə əvəz edildi`)});
  $$("[data-fmove]").forEach(b=>b.onclick=()=>{if(!guard())return;const fl=rec.files[+b.dataset.fmove];moveDialog(kind,rec,fl)});
  $$("[data-fdel]").forEach(b=>b.onclick=async()=>{const fl=rec.files[+b.dataset.fdel];if(!confirm(`«${fl.name}» faylı kompüterdən silinsin?`)||!guard())return;
    if(HAS_API)await window.api.fileDel(fl.rel);rec.files=rec.files.filter(x=>x!==fl);commit("Fayl silindi")})}

/* Faylı başqa bölməyə / qeydə köçürmək pəncərəsi */
const recLabel=(k,x)=>k==="orgs"?x.name:k==="events"?`${dmy(x.date)} — ${x.title||""}`:k==="contracts"||k==="acts"?`${dmy(x.date)} — ${x.type||""}${x.no?" № "+x.no:""}${x.org?" · "+x.org:""}`:`${x.no?"№ "+x.no+" · ":""}${dmy(x.date)}${x.body?" · "+x.body:""}${x.agenda?" · "+String(x.agenda).slice(0,50):""}`;
function moveDialog(kind,rec,fl){const md=document.createElement("div");md.className="lic-modal";
  const kinds=["prots","plens","acts","orgs","contracts","events"];
  const opts=k=>DB[k].slice().sort(REG[k].sort).filter(x=>x!==rec).map(x=>`<option value="${x.id}">${esc(recLabel(k,x).slice(0,110))}</option>`).join("");
  md.innerHTML=`<div class="lic-box" role="dialog" aria-modal="true"><h2>Faylı köçür</h2><p class="mut">«${esc(fl.name)}» hazırda: <b>${esc(REG[kind].one)}</b> — ${esc(recLabel(kind,rec).slice(0,80))}</p>
    <div class="fld" style="width:100%"><label for="mvKind">Hansı bölməyə</label><select id="mvKind" class="ask-in">${kinds.map(k=>`<option value="${k}"${k===kind?" selected":""}>${REG[k].title}</option>`).join("")}</select></div>
    <div class="fld" style="width:100%"><label for="mvRec">Hansı qeydə</label><select id="mvRec" class="ask-in"></select></div>
    <div class="form-msg" id="mvMsg"></div><div class="form-actions"><button class="btn primary" type="button" id="mvOk">Köçür</button><button class="btn" type="button" id="mvNo">Ləğv et</button></div></div>`;
  document.body.append(md);const fillRecs=()=>{const k=md.querySelector("#mvKind").value;const o=opts(k);md.querySelector("#mvRec").innerHTML=o||'<option value="">— bu bölmədə qeyd yoxdur —</option>'};fillRecs();
  md.querySelector("#mvKind").onchange=fillRecs;md.querySelector("#mvNo").onclick=()=>md.remove();
  md.querySelector("#mvOk").onclick=async()=>{const k=md.querySelector("#mvKind").value,id=md.querySelector("#mvRec").value;const tgt=DB[k].find(x=>x.id===id);
    if(!tgt){const m=md.querySelector("#mvMsg");m.className="form-msg err";m.textContent="Əvvəlcə həmin bölmədə qeyd yaradın və ya başqa qeyd seçin.";return}
    const nf=await window.api.fileMove(fl.rel,fSec(k),tgt.id);if(!nf){toast("Fayl köçürülmədi");return}
    rec.files=rec.files.filter(x=>x!==fl);tgt.files=[...(tgt.files||[]),nf];md.remove();
    commit(`«${nf.name}» köçürüldü: ${REG[k].one} — ${recLabel(k,tgt).slice(0,60)}`)}}

/* Yeni qoşulan ilk təşkilatın üzvlərini yükləmək: mövcud siyahıya əlavə edir / yeniləyir */
/* Üzv siyahısını (Excel) təşkilata yükləmək. org=null olduqda yeni ilk təşkilat yaradılır:
   adı formadan, yoxdursa fayldakı «Struktur bölmə»nin ən çox təkrarlanan adından, o da yoxdursa faylın adından götürülür */
function guessOrgName(L,file){const c=new Map();for(const m of L){const h=normName(String(m.unit||"").split(/[,\n]/)[0]).replace(/Mərkəzinin$/,"Mərkəzi");if(h)c.set(h,(c.get(h)||0)+1)}
  const top=[...c].sort((a,b)=>b[1]-a[1])[0];return top?top[0]:normName(String(file.name).replace(/\.[^.]+$/,"").replace(/[_]+/g," "))}
async function importOrgFile(file,org){
  if(!file||!guard())return;
  let L;try{L=parseMembers(await readWb(file))}catch(x){toast("Excel faylı oxunmadı");return}
  L=L.filter(m=>!m.out).map(({_yn,...r})=>r);
  if(!L.length){toast("Faylda «Soyadı, adı, ata adı» və «FİN» sütunları tapılmadı");return}
  let isNew=false;
  if(!org){const typed=normName($("#r-name")?.value||"");let name=typed||guessOrgName(L,file);
    const same=DB.orgs.find(o=>lc(o.name)===lc(name));
    if(same)org=same;
    else{if(!typed){const nn=prompt("Yeni ilk təşkilatın adı (fayldan götürüldü, dəyişə bilərsiniz):",name);if(nn===null)return;name=normName(nn)||name}
      const f=new FormData($("#rForm")||document.createElement("form"));const g=k=>normName(f.get(k)||"");
      org={id:newId(),name,keys:lc(name),state:"Fəaliyyətdədir",chair:g("chair"),phone:g("phone"),founded:g("founded"),note:String(f.get("note")||"").trim(),files:[]};isNew=true}}
  const byKey=new Map(DB.mem.map(m=>[memKey(m),m]));let add=0,upd=0,moved=0;const other=[];
  for(const r of L){const ex=byKey.get(memKey(r));if(ex){const was=memOrg(ex);if(was&&was!==org){moved++;other.push(`${ex.name} (${was.name})`)}upd++}else add++}
  if(!confirm(`${isNew?`Yeni ilk təşkilat yaradılacaq: «${org.name}»\n\n`:`«${org.name}» üçün `}faylda ${L.length} nəfər tapıldı.\nYeni üzv kimi əlavə olunacaq: ${add}\nYenilənəcək (artıq siyahıda olan): ${upd}${moved?`\n\nDİQQƏT: ${moved} nəfər hazırda başqa təşkilatdadır və bu təşkilata keçiriləcək:\n${other.slice(0,10).join("\n")}${moved>10?"\n…":""}`:""}\n\nDavam edilsin?`))return;
  if(HAS_API)window.api.snapshot("ilk-teskilat-oncesi");
  if(isNew)DB.orgs.push(org);
  for(const r of L){const ex=byKey.get(memKey(r));const rec={...r,unit:r.unit||org.name,orgId:org.id};
    if(ex){const i=DB.mem.indexOf(ex);DB.mem[i]={...ex,...Object.fromEntries(Object.entries(rec).filter(([,v])=>v!==""&&v!=null)),id:ex.id,gender:rec.gender||ex.gender}}
    else DB.mem.push({...rec,id:newId()})}
  memVer++;UI.orgs.sel=org.id;UI.orgs.draft=null;
  commit(isNew?`«${org.name}» yaradıldı: ${L.length} üzv. İlk təşkilatlar: ${DB.orgs.filter(orgActive).length}`:`${org.name}: ${add} əlavə edildi, ${upd} yeniləndi`)}
function bindOrgImport(org){
  $("#oShow")?.addEventListener("click",()=>{UI.tab="mem";Object.assign(UI.mem,{view:"in",org:org.name,st:"",g:"",age:"",q:"",sel:null});render()});
  $("#oImp")?.addEventListener("click",()=>$("#oFile").click());
  $("#oFile")?.addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";importOrgFile(f,org)})}

/* ---------- Parametrlər ---------- */
function settingsHTML(){const bi=HAS_API?window.api.backupInfo():null;
  const ls=LIC.status==="ok"?`<span class="st done">Aktivdir${LIC.demo?" (demo)":""}</span> ${esc(LIC.org||"")}${LIC.until?(LIC.until>="9999"?" · müddətsiz":" · "+dmy(LIC.until)+"-dək"):""}${LIC.id?` <span class="mut">· № ${esc(LIC.id)}</span>`:""}`:LIC.status==="expired"?`<span class="st rej">Müddəti bitib</span>`:LIC.status==="invalid"?`<span class="st rej">${esc(LIC_REASON[LIC.reason]||"Etibarsız açar")}</span>`:`<span class="st pend">Lisenziya yoxdur</span>`;
  return`<div class="stack narrow">
  <section class="card"><h2>Təşkilat</h2><form class="entry" id="sForm"><div class="fld"><label for="s-org">Rayon komitəsinin adı</label><input id="s-org" value="${esc(DB.org)}"></div>
    <div class="fld"><label for="s-chair">Sədr (çap üçün)</label><input id="s-chair" value="${esc(DB.chair||"")}"></div><div class="form-actions"><button class="btn primary">Yadda saxla</button></div></form></section>
  <section class="card noweb"><h2>Bütün məlumatlar Excel-də</h2><p class="hint">Komissiyalar faylınızın quruluşunda bir Excel kitabı: hər komissiya, Veteran/Qazi/Şəhid ailəsi, Üzvlərin siyahısı, İlk təşkilatlar, Tədbirlər planı, Protokollar, Plenumlar, Müqavilələr ayrıca vərəqdə.</p>
    <button class="btn primary" id="allExp">Hamısını Excel-ə çıxar</button></section>
  ${HAS_API?`<section class="card"><h2>Ehtiyat nüsxə</h2><p class="hint">Məlumatlar: <code>${esc(window.api.dataPath())}</code>. Hər gün avtomatik nüsxə saxlanılır. Fləş və ya OneDrive qovluğu seçsəniz, proqram bağlananda məlumatlar və bütün fayllar ora da köçürülür.</p>
    <p>${bi.dir?`Qovluq: <b>${esc(bi.dir)}</b>${bi.exists?"":' <span class="st rej">tapılmadı</span>'}${bi.last?` · son nüsxə: ${dmy(bi.last.slice(0,10))}`:""}`:'<span class="mut">Xarici qovluq seçilməyib.</span>'}</p>
    <div class="form-actions"><button class="btn" id="bkChoose">${bi.dir?"Qovluğu dəyiş":"Qovluq seç"}</button>${bi.dir?`<button class="btn" id="bkNow">İndi nüsxə çıxar</button><button class="btn ghost" id="bkClear">Ləğv et</button>`:""}<button class="btn ghost" id="bkOpen">Nüsxələrə bax</button><button class="btn ghost" id="fDir">Fayllar qovluğu</button><button class="btn ghost" id="restore">Nüsxədən bərpa et…</button><button class="btn ghost" id="bkJson" title="Telefona köçürmək üçün">Ehtiyat nüsxə çıxar (.json)</button></div>${window.api.syncGet?(()=>{const sg=window.api.syncGet();return`<div style="margin-top:12px;padding:10px 12px;border:1px dashed var(--line);border-radius:8px">
      <label style="display:flex;gap:8px;align-items:center;font-weight:600;cursor:pointer"><input type="checkbox" id="bkSync"${sg.on?" checked":""}${bi.dir?"":" disabled"}> İki kompüterdə işləyirəm (məs. iş və ev)</label>
      <p class="hint" style="margin:6px 0 0">Proqram bağlananda məlumat yuxarıdakı qovluğa (Google Drive) yazılır. O biri kompüterdə proqram açılanda daha yeni məlumat varsa, soruşur: «Götürülsün?» — məlumat da, əlavə fayllar da gəlir. Hər iki kompüterdə <b>eyni Drive qovluğu</b> seçilməli və bu işarə qoyulmalıdır; «Hesabat»da da ehtiyat qovluğu seçilməlidir. Bu kompüter: <b>${esc(sg.host||"")}</b>${sg.at?` · son sinxron: ${(()=>{try{const t=new Date(sg.at),p=n=>String(n).padStart(2,"0");return`${p(t.getDate())}.${p(t.getMonth()+1)}.${t.getFullYear()} ${p(t.getHours())}:${p(t.getMinutes())}`}catch(e){return""}})()}`:""}${sg.from?` · son götürülən: ${esc(sg.from)}`:""}${bi.dir?"":" · <b>Əvvəlcə qovluq seçin.</b>"}</p></div>`})():""}</section>`:`<section class="card"><h2>Məlumatlar (telefon)</h2>
    <p class="hint">Məlumatlar yalnız bu telefonun brauzerində saxlanılır. Kompüterdəki məlumatları köçürmək üçün: kompüterdə <b>Parametrlər → Ehtiyat nüsxə → «Ehtiyat nüsxə çıxar (.json)»</b>, alınan <b>HT_ehtiyat_….json</b> faylını telefona göndərin (Telegram, WhatsApp, e-poçt) və aşağıdan yükləyin.</p>
    <div class="form-actions"><button class="btn primary" type="button" id="wbIn">Ehtiyat nüsxəni yüklə (.json)</button><input type="file" id="wbFile" accept=".json,application/json" hidden></div>
    <div id="wbAsk" class="notice" hidden style="margin-top:12px"></div></section>`}
  ${arcSetHTML()}
  <section class="card"><h2>Lisenziya</h2><p>${ls}</p>${midHTML()}
    <p class="hint">Açar almaq üçün kompüter kodunu AzerSoft LLC-yə göndərin. Açar yalnız bu kompüterdə və yalnız MİHİ RK-idarəetmədə işləyir.</p>
    <div class="fld"><label for="lic-key">Lisenziya açarı</label><textarea id="lic-key" rows="3" class="mono" placeholder="HTS1.…"></textarea></div>
    <div class="form-actions" style="margin-top:8px"><button class="btn primary" id="licSave">Aktivləşdir</button><span class="form-msg" id="licMsg"></span></div></section>
  <p class="mut" style="text-align:center">MİHİ RK-idarəetmə ${(()=>{try{return(HAS_API&&window.api.uiInfo&&window.api.uiInfo().app)||"1.2.0"}catch(e){return"1.2.0"}})()} · yeniləmə ${UI_VER}${HAS_API&&window.api.uiInfo&&window.api.uiInfo().fromUpdate?" (yeniləmədən)":""} · AzerSoft LLC</p></div>`}
function bindSettings(){
  $("#sForm").onsubmit=e=>{e.preventDefault();if(!guard())return;DB.org=normName($("#s-org").value)||DEF_ORG;DB.chair=normName($("#s-chair").value);commit("Yadda saxlandı")};
  $("#allExp").onclick=()=>exportSheets([...DB.bodies.map(bodySheet),vetSheet(),memSheet(),regSheet("orgs"),chairSheet(),regSheet("events"),regSheet("prots"),regSheet("plens"),regSheet("acts"),regSheet("contracts"),letSheet()],"Komissiyalar-Protokol");
  bindMid($("#view"));
  $("#bkJson")?.addEventListener("click",async()=>{const d=todayISO();if(await window.api.saveFile(`HT_ehtiyat_${d}.json`,new TextEncoder().encode(JSON.stringify(DB)),"json"))toast("Ehtiyat nüsxə saxlanıldı")});
  $("#wbIn")?.addEventListener("click",()=>$("#wbFile").click());
  $("#wbFile")?.addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;let d;try{d=JSON.parse(await f.text())}catch(x){toast("Fayl oxunmadı");return}
    if(!d||!Array.isArray(d.mem)){toast("Bu MİHİ RK-idarəetmə ehtiyat nüsxəsi deyil");return}
    const box=$("#wbAsk");box.hidden=false;box.innerHTML=`<p>Faylda: <b>${d.mem.length}</b> üzv, <b>${(d.bodies||[]).length}</b> komissiya, <b>${(d.orgs||[]).length}</b> ilk təşkilat, <b>${(d.prots||[]).length}</b> protokol, <b>${(d.plens||[]).length}</b> plenum, <b>${(d.contracts||[]).length}</b> müqavilə, <b>${(d.events||[]).length}</b> tədbir.<br>Telefondakı hazırkı məlumatlar bu faylla əvəz olunacaq. Əlavə olunmuş fayllar (sənədlər) telefona köçmür, yalnız qeydlər köçür.</p>
      <div class="form-actions"><button class="btn primary" type="button" id="wbYes">Əvəz et</button><button class="btn" type="button" id="wbNo">Ləğv et</button></div>`;
    $("#wbNo").onclick=()=>{box.hidden=true};$("#wbYes").onclick=()=>{if(ARCV){toast("Arxivə baxarkən idxal etmək olmaz — «← Cari ilə qayıt»");return}DB={...DB,...d};memVer++;persist();toast("Məlumatlar yükləndi");render()}});
  $("#licSave").onclick=()=>{const k=$("#lic-key").value.trim();if(!k)return;const r=licActivate(k);const m=$("#licMsg");
    if(r.status==="invalid"){m.className="form-msg err";m.textContent=LIC_REASON[r.reason]||"Açar etibarsızdır.";return}toast(r.status==="ok"?"Lisenziya aktivləşdi":r.status==="expired"?"Bu açarın müddəti artıq bitib":"Açar qəbul edildi");render()};
  if(!HAS_API)return;
  const after=r=>{if(r&&r.ok)toast("Nüsxə çıxarıldı");else if(r&&r.reason==="missing")toast("Qovluq tapılmadı");render()};
  $("#bkChoose").onclick=async()=>after(await window.api.chooseBackupDir());
  $("#bkNow")?.addEventListener("click",async()=>after(await window.api.backupNow()));
  $("#bkClear")?.addEventListener("click",async()=>{await window.api.clearBackupDir();render()});
  $("#bkSync")?.addEventListener("change",async e=>{const r=await window.api.syncSet(e.target.checked),on=r&&typeof r==="object"?r.on:!!r;toast(on?(r&&r.pulled?"Sinxron açıldı — o biri kompüterin məlumatı götürüldü":"Sinxron açıldı — proqram bağlananda məlumat Drive-a yazılacaq"):"Sinxron söndürüldü");if(!(r&&r.pulled))render()});
  $("#bkOpen").onclick=()=>window.api.openBackupDir();$("#fDir").onclick=()=>window.api.filesDir();
  $("#restore").onclick=async()=>{const t=await window.api.openFile();if(!t)return;let d;try{d=JSON.parse(t)}catch(e){toast("Fayl oxunmadı");return}
    if(!d||!Array.isArray(d.mem)){toast("Bu MİHİ RK-idarəetmə nüsxəsi deyil");return}
    if(!confirm(`Hazırkı məlumatlar əvəz olunacaq (${d.mem.length} üzv, ${(d.bodies||[]).length} komissiya, ${(d.prots||[]).length} protokol). Davam edilsin?`)||!guard())return;
    window.api.snapshot("berpa-oncesi");DB={...DB,...d};memVer++;commit("Bərpa edildi")}}

/* ---------- Excel ixrac ---------- */
const memSheet=()=>{const L=DB.mem.slice().sort((a,b)=>(a.out-b.out)||((Number(a.no)||1e9)-(Number(b.no)||1e9))||a.name.localeCompare(b.name,"az"));
  return{name:"Üzvlərin siyahısı",head:["№","Struktur bölmə","İlk təşkilat","Vəzifə","Soyadı, adı, ata adı","Cinsi","FİN","Təvəllüdü","Təhsili","Təyinat tarixi","Statusu","Üzvlük","Xaric tarixi","Əmək Məcəlləsinin bəndi","Qeyd","Telefon",...MEM_YN.map(x=>x[1])],
    rows:L.map((m,i)=>[i+1,m.unit,orgName(m),m.pos,m.name,m.gender,m.fin,dmy(m.birth),m.edu,dmy(m.hired),m.status,m.out?"Xaric":"Üzv",dmy(m.outDate),m.outBasis||"",m.outNote,m.phone||"",...MEM_YN.map(x=>m[x[0]]||"")]),text:[6,15],w:[5,40,30,24,32,7,9,11,40,11,14,8,11,45,24,14,10,10,10,10,10,10,10]}};
const vetSheet=()=>{const rows=[];vetGroups().forEach(([s,l])=>l.forEach(m=>rows.push([rows.length+1,s,statusOthers(m.status,s).join(", "),m.name,m.fin,dmy(m.birth),ageOf(m.birth)??"",orgName(m),m.unit,m.pos])));
  return{name:"Veteran, Qazi, Şəhid ailəsi",head:["№","Statusu","Əlavə status","Soyadı, adı, ata adı","FİN","Təvəllüd","Yaş","İlk təşkilat","Struktur bölmə","Vəzifə"],rows,text:[4],w:[5,14,22,32,9,11,5,30,40,24]}};
const bodySheet=b=>({name:b.name.slice(0,31),title:`${b.name}${b.elected?" — seçilib: "+dmy(b.elected):""}`,head:["№","Soyadı, Adı, Ata adı","Çalışdığı müəssisə","Vəzifəsi","Əlaqə nömrəsi","Təvəllüd","FİN","Təhsil","Orqanda"],
  rows:sortPeople(b.people).map((p,i)=>{const v=personView(p);return[i+1,p.name,v.work,v.pos,p.phone,dmy(v.birth),v.fin,eduShort(v.edu),p.role]}),text:[4,6],w:[5,32,30,24,15,11,9,16,12]});
const regSheet=kind=>{const C=REG[kind];const L=DB[kind].slice().sort(C.sort);let nn=0;return{name:C.sheet,head:["№",...C.xl.map(x=>x[0])],rows:[...L.map(x=>[C.noNum&&C.noNum(x)?"":++nn,...C.xl.map(([,f])=>f(x)??"")]),
    ...(C.totals&&L.length?C.totals(L).map(r=>{const row=["",r[0],...C.xl.slice(1).map(()=>"")];C.xl.forEach(([h],i)=>{const j={"Üzvlərin sayı":2,"Qadın":3,"Kişi":4}[h];if(j)row[i+1]=r[j]});return row}):[])],w:[5,...C.xl.map(()=>22)]}};
async function exportSheets(sheets,fname){if(!window.XLSX){toast("Excel kitabxanası yüklənmədi");return}
  const wb=XLSX.utils.book_new(),used=new Set();
  for(const s of sheets){const A=[];if(s.title)A.push([s.title],[]);A.push(s.head,...s.rows);const ws=XLSX.utils.aoa_to_sheet(A);
    ws["!cols"]=(s.w||[]).map(w=>({wch:w}));const off=s.title?3:1;
    for(const c of s.text||[])for(let r=off;r<off+s.rows.length;r++){const a=XLSX.utils.encode_cell({r,c});if(ws[a]){ws[a].t="s";ws[a].z="@"}}
    let n=s.name.replace(/[\\\/?*\[\]:]/g,"").slice(0,31)||"Vərəq",k=2;while(used.has(n))n=n.slice(0,28)+" "+k++;used.add(n);XLSX.utils.book_append_sheet(wb,ws,n)}
  const name=`${fname} ${dmy(todayISO())}.xlsx`;
  if(HAS_API){const buf=XLSX.write(wb,{bookType:"xlsx",type:"array"});if(await window.api.saveFile(name,buf,"xlsx"))toast("Excel faylı saxlanıldı")}else XLSX.writeFile(wb,name)}

/* ---------- ümumi bağlamalar ---------- */
function bindRows(fn){$$("#view tr[data-id]").forEach(r=>{r.onclick=()=>fn(r.dataset.id);r.onkeydown=e=>{if(e.key==="Enter")fn(r.dataset.id)}})}
function searchBox(sel,set){const s=$(sel);if(!s)return;s.oninput=()=>{set(s.value);const p=s.selectionStart;render();const n=$(sel);n.focus();try{n.setSelectionRange(p,p)}catch(e){}}}
const PRINT_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/></svg>';
function addPrintBtns(){$$("#view .printable").forEach(s=>{if(s.querySelector(":scope>.print-btn"))return;const b=document.createElement("button");b.className="print-btn";b.type="button";b.innerHTML=PRINT_SVG+"Çap et";b.onclick=e=>{e.stopPropagation();printSection(s)};s.prepend(b)})}
function endPrint(){document.body.classList.remove("printing");$$(".print-target").forEach(x=>x.classList.remove("print-target"));$$(".print-head").forEach(x=>x.remove())}
function printSection(s){endPrint();const h=document.createElement("div");h.className="print-head";
  h.innerHTML=`<b>${esc(DB.org||"")}</b><br>Çap tarixi: ${dmy(todayISO())}`;s.querySelector(":scope>h2")?.after(h);
  s.classList.add("print-target");document.body.classList.add("printing");
  const t=document.title;document.title=s.dataset.ptitle||"MİHİ RK-idarəetmə";
  if(HAS_API&&window.api.printPreview){window.api.printPreview(document.title).catch(()=>toast("Çap faylı hazırlanmadı")).finally(()=>{document.title=t;endPrint()});return}
  setTimeout(()=>{window.print();document.title=t;endPrint()},50)}
if(HAS_API)window.api.onMenuPrint(()=>{if($("#docView")){$("#docPrint").click();return}const s=document.querySelector("#view .printable");if(s)printSection(s)});
/* ---------- Protokol / plenum: yalnız №, tarix, gündəlik və qərarlar ayrıca səhifədə ---------- */
try{if(!document.getElementById("docCss")){const st=document.createElement("style");st.id="docCss";st.textContent=`
#docView{position:fixed;inset:0;z-index:70;background:#5f6b6e;overflow:auto;padding:0 12px 40px}
#docView .doc-bar .btn{white-space:nowrap}
table.reg td.drag-h{width:26px;padding-left:4px;padding-right:2px;text-align:center;color:var(--muted);font-size:18px;line-height:1.2;cursor:grab;touch-action:none;user-select:none}
table.reg td.drag-h:hover{color:var(--acc,var(--brand))}
table.reg th.drag-th{width:26px;padding:0}
body.drag-on,body.drag-on *{cursor:grabbing!important;user-select:none}
table.reg tr.dragging{background:color-mix(in srgb,var(--acc,var(--brand)) 18%,var(--surface))!important;box-shadow:0 6px 18px -8px rgba(0,0,0,.35);position:relative;z-index:2}
table.reg tr.dragging td.drag-h{color:var(--acc,var(--brand))}
.drag-tip{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
@media print{table.reg td.drag-h,table.reg th.drag-th,.drag-tip{display:none!important}}
.has-doc{position:relative}.has-doc>h2{padding-right:150px}
.doc-btn{position:absolute;top:14px;right:14px;z-index:1;font:inherit;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:8px;border:1px solid var(--acc,var(--brand));background:var(--acc,var(--brand));color:#fff;cursor:pointer;white-space:nowrap}
.doc-btn:hover{filter:brightness(1.1)}.doc-btn:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
@media print{.doc-btn{display:none!important}}
#docView .doc-bar{position:sticky;top:0;z-index:1;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:12px 0;background:#5f6b6e}
#docView .doc-page{background:#fff;color:#000;width:210mm;max-width:100%;min-height:297mm;margin:0 auto;padding:20mm 18mm 20mm 25mm;box-shadow:0 6px 30px rgba(0,0,0,.35);font-family:"Times New Roman",Times,serif;font-size:14pt;line-height:1.45}
#docView .doc-h{text-align:center;font-weight:700;font-size:16pt;letter-spacing:.04em;margin:0 0 4px}
#docView .doc-d{display:flex;justify-content:space-between;margin:0 0 18px;font-size:13pt}
#docView .doc-s{font-weight:700;text-align:center;margin:18px 0 8px;letter-spacing:.06em}
#docView .doc-t{white-space:pre-wrap;text-align:justify;margin:0}
#docView .doc-t.empty{color:#888;font-style:italic}
@media (max-width:700px){#docView .doc-page{padding:14px 14px 24px;min-height:0;font-size:12pt}}
@media print{body.docprint>*:not(#docView){display:none!important}body.docprint #docView{position:static;background:#fff;padding:0;overflow:visible}
 body.docprint #docView .doc-bar{display:none!important}body.docprint #docView .doc-page{box-shadow:none;width:auto;min-height:0;margin:0;padding:0}
 body.docprint #docView{page:docp}}
@page docp{size:A4;margin:20mm 15mm 20mm 25mm}`; /* yeniləmə 51: protokol vərəqinin kənarları yalnız ona aiddir (əvvəl bütün çaplara 25 mm kənar verirdi) */document.head.appendChild(st)}}catch(e){}
/* gündəlik sahəsinə protokolun qalan hissəsi də düşübsə, «Eşidildi / Çıxışlar / Qərara alır» başlığından kəsilir */
function agendaOnly(t){const L=String(t||"").split(/\r?\n/),out=[];
  for(const l of L){const k=l.replace(/[\s:.\-–]+/g,"").toLocaleUpperCase("az").replace(/İ/g,"I");
    if(out.some(x=>x.trim())&&/^(EŞIDILDI|DINLƏNILDI|DINLƏDILDI|ÇIXIŞ|QƏRARAALIR|QƏRARAALINIR|QƏRARALIR|QƏRARVERIR|QƏRARVERDI)/.test(k))break;out.push(l)}
  return out.join("\n").trim().replace(/^(gündəlik|məsələ)\s*:?\s*\n?/i,"").trim()}
/* qərarlar sahəsi natamamdırsa, gündəlikdəki «Qərara alır» hissəsindən götürülür */
function decisionsFrom(t){const L=String(t||"").split(/\r?\n/),out=[];let on=false;
  for(const l of L){const k=l.replace(/[\s:.\-–]+/g,"").toLocaleUpperCase("az").replace(/İ/g,"I");
    if(!on){if(/^(QƏRARAALIR|QƏRARAALINIR|QƏRARALIR|QƏRARVERIR|QƏRARVERDI)/.test(k))on=true;continue}
    if(/^(QƏRARQƏBULOLUNUR|QƏRARQƏBULEDILDI|ICLASINSƏDRI|ICLASSƏDRI|SƏDR|KATIB|IMZA)/.test(k))break;out.push(l)}
  return out.join("\n").trim()}
/* Müqavilə, tədbir, ilk təşkilat: doldurulmuş xanalar A4 səhifədə */
function docRecView(kind,o){const C=REG[kind];if(kind==="orgs")o={...o,chair:orgChair(o)};const head=kind==="contracts"?`${o.type||"Müqavilə"}${o.no?" № "+o.no:""}`:kind==="acts"?`${o.type||"Akt"}${o.no?" № "+o.no:""}`:kind==="events"?(o.title||"Tədbir"):(o.name||"İlk təşkilat");
  const skip={type:1,no:1,keys:1,title:kind==="events",name:kind==="orgs"};
  const rows=C.fields.filter(([k])=>!skip[k]&&String(o[k]||"").trim()).map(([k,l,t])=>`<div class="doc-s">${esc(l.replace(/\s*\*$/,"").replace(/\s*\(.*\)$/,""))}</div><p class="doc-t">${esc(t==="date"?dmy(o[k]):String(o[k]).trim())}</p>`).join("");
  const st=kind==="contracts"?`<div class="doc-s">Vəziyyəti</div><p class="doc-t">${esc(ctState(o).t)}</p>`:"";
  const v=document.createElement("div");v.id="docView";v.setAttribute("role","dialog");v.setAttribute("aria-label",C.one);
  v.innerHTML=`<div class="doc-bar"><button class="btn primary noweb" type="button" id="docPrint">${PRINT_SVG}Çap et</button><button class="btn" type="button" id="docClose">✕ Bağla</button></div>
  <div class="doc-page"><p class="doc-h">${esc(head.toLocaleUpperCase("az"))}</p>${rows}${st}</div>`;
  document.body.appendChild(v);document.body.style.overflow="hidden";
  v.querySelector("#docClose").onclick=closeDoc;v.querySelector("#docPrint").onclick=()=>printDoc(head);v.querySelector("#docClose").focus()}
function docView(kind,id){const o=(DB[kind]||[]).find(x=>x.id===id);if(!o)return;closeDoc();
  if(kind!=="prots"&&kind!=="plens"){docRecView(kind,o);return}
  const pl=kind==="plens",T=(t,l)=>`<div class="doc-s">${l}</div><p class="doc-t${t&&t.trim()?"":" empty"}">${t&&t.trim()?esc(t.trim()):"(yazılmayıb)"}</p>`;
  const v=document.createElement("div");v.id="docView";v.setAttribute("role","dialog");v.setAttribute("aria-label",pl?"Plenum":"Protokol");
  v.innerHTML=`<div class="doc-bar"><button class="btn primary noweb" type="button" id="docPrint">${PRINT_SVG}Çap et</button><button class="btn" type="button" id="docClose">✕ Bağla</button></div>
  <div class="doc-page"><p class="doc-h">${pl?"PLENUM":"PROTOKOL"}${o.no?" № "+esc(o.no):""}</p>
  <div class="doc-d"><span></span><span>${o.date?dmy(o.date):""}</span></div>
  ${T(agendaOnly(o.agenda),pl?"GÜNDƏLİK":"GÜNDƏLİK (MÜZAKİRƏ OLUNAN MƏSƏLƏLƏR)")}${T((d=>d.length>String(o.decisions||"").trim().length+3?d:o.decisions)(decisionsFrom(o.agenda)),pl?"QƏRARLAR":"QƏBUL EDİLƏN QƏRARLAR")}</div>`;
  document.body.appendChild(v);document.body.style.overflow="hidden";
  v.querySelector("#docClose").onclick=closeDoc;v.querySelector("#docPrint").onclick=()=>printDoc(`${pl?"Plenum":"Protokol"}${o.no?" № "+o.no:""}${o.date?" — "+dmy(o.date):""}`);
  v.querySelector("#docClose").focus()}
function closeDoc(){$("#docView")?.remove();document.body.style.overflow="";document.body.classList.remove("docprint")}
function printDoc(title){document.body.classList.add("docprint");const t=document.title;document.title=title;
  const done=()=>{document.title=t;document.body.classList.remove("docprint")};
  if(HAS_API&&window.api.printPreview){window.api.printPreview(title).catch(()=>toast("Çap faylı hazırlanmadı")).finally(done);return}
  setTimeout(()=>{window.print();done()},50)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#docView"))closeDoc()});
document.addEventListener("click",e=>{const d=e.target.closest("[data-docview]");if(d){e.preventDefault();const[k,id]=d.dataset.docview.split(":");docView(k,id)}});
/* yeniləmə 63: başlıqda «⟳ Yenilə» düyməsi (Ctrl+R ilə eyni) */
try{const row=document.querySelector("header.top .top-row")||document.querySelector("header .top-row")||document.querySelector("header .wrap")||document.querySelector("header");if(row&&!document.getElementById("rlBtn")){const b=document.createElement("button");b.id="rlBtn";b.type="button";b.className="btn noprint";
  b.title="Yenilə (Ctrl+R) — ekranı yenidən yükləyir, məlumatlar itmir";b.setAttribute("aria-label","Yenilə");b.textContent="⟳";b.style.cssText="margin-left:auto;font-size:19px;line-height:1;padding:7px 12px;flex:none";
  b.onclick=()=>{if(HAS_API&&window.api.uiReload)window.api.uiReload();else location.reload()};row.append(b)}}catch(e){}
/* yeniləmə 76: «↶ Geri / İrəli ↷» — bölmələr və açılan qeydlər arasında keçid tarixçəsi (brauzer kimi).
   Düymələr başlıqda (⟳-un yanında), Alt+← / Alt+→, siçanın yan düymələri. Yalnız ekran vəziyyəti dəyişir, məlumat dəyişmir. */
const NAVH={h:[],i:-1,lock:false,max:60};
const NAV_REGS=["orgs","events","prots","plens","acts","contracts","trainings"];
function navSnap(){const r={};NAV_REGS.forEach(k=>{r[k]=UI[k]?UI[k].sel||null:null});
  return{tab:UI.tab,mv:UI.mem?UI.mem.view:"in",mo:UI.mem?UI.mem.org||"":"",ms:UI.mem?UI.mem.sel||null:null,
    bs:UI.body?UI.body.sel||null:null,bp:UI.body?UI.body.person||null:null,le:LS.edit||null,r}}
const navKey=s=>JSON.stringify(s);
function navBtns(){const b=document.getElementById("navBack"),f=document.getElementById("navFwd");
  if(b)b.disabled=NAVH.i<=0;if(f)f.disabled=NAVH.i>=NAVH.h.length-1}
function navRecord(){if(NAVH.lock)return;try{const s=navSnap(),k=navKey(s),cur=NAVH.h[NAVH.i];
  if(cur&&cur.k===k)return;if(cur)cur.y=window.scrollY;
  NAVH.h=NAVH.h.slice(0,NAVH.i+1);NAVH.h.push({k,s,y:0});if(NAVH.h.length>NAVH.max)NAVH.h.shift();NAVH.i=NAVH.h.length-1;navBtns()}catch(e){}}
const navHas=(arr,id)=>!id||(Array.isArray(arr)&&arr.some(x=>x&&x.id===id));
function navGo(d){const j=NAVH.i+d;if(j<0||j>=NAVH.h.length)return;if(document.querySelector(".lic-modal"))return;
  if(XQ&&XQ.on||RQ&&RQ.on){toast("RB növbəsi gedir — əvvəlcə onu dayandırın");return}
  const cur=NAVH.h[NAVH.i];if(cur)cur.y=window.scrollY;const e=NAVH.h[j],s=e.s;
  UI.tab=s.tab;if(UI.mem){UI.mem.view=s.mv;UI.mem.org=s.mo;UI.mem.sel=navHas(DB.mem,s.ms)?s.ms:null}
  if(UI.body){UI.body.sel=navHas(DB.bodies,s.bs)?s.bs:null;UI.body.person=s.bp}
  NAV_REGS.forEach(k=>{if(UI[k])UI[k].sel=navHas(DB[k],s.r[k])?s.r[k]:null});
  LS.edit=navHas(DB.letters,s.le)?s.le:null;LS.confirm=null;LS.pend=false;
  NAVH.i=j;NAVH.lock=true;try{render()}finally{NAVH.lock=false}
  const y=e.y||0;requestAnimationFrame(()=>window.scrollTo(0,y));navBtns()}
{const _r=render;render=function(){const out=_r.apply(this,arguments);navRecord();return out}}
const NAV_IC_U='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style="display:block"><path fill="currentColor" d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/></svg>',NAV_IC_R='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style="display:block"><path fill="currentColor" d="M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z"/></svg>';
try{const rl=document.getElementById("rlBtn");if(rl&&!document.getElementById("navBack")){
  const mk=(id,txt,tip,d)=>{const b=document.createElement("button");b.id=id;b.type="button";b.className="btn noprint";b.title=tip;b.setAttribute("aria-label",tip);
    b.innerHTML=txt;b.style.cssText="font-size:19px;line-height:1;padding:7px 12px;flex:none;margin-right:6px";b.onclick=()=>navGo(d);return b};
  const bk=mk("navBack",NAV_IC_U,"Geri (Alt+←)",-1),fw=mk("navFwd",NAV_IC_R,"İrəli (Alt+→)",1);
  bk.style.marginLeft="auto";rl.style.marginLeft="0";rl.before(bk,fw)}}catch(e){}
document.addEventListener("keydown",e=>{if(e.altKey&&!e.ctrlKey&&!e.shiftKey&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();navGo(e.key==="ArrowLeft"?-1:1)}});
document.addEventListener("mouseup",e=>{if(e.button===3||e.button===4){e.preventDefault();navGo(e.button===3?-1:1)}});
navRecord();
document.addEventListener("click",e=>{const t=e.target.closest(".tab,.subtab");if(t&&t.dataset.open==="hesabat"){window.api.openHesabat();return}if(t){UI.tab=t.dataset.tab;render();window.scrollTo(0,0)}});
/* ================= Tədbirlər planı: fayldan yükləmə və xatırlatma (yeniləmə 38) =================
   Word (.docx) və ya Excel faylındakı cədvəl oxunur; «ay» kimi yazılmış vaxt istehsalat təqviminə görə tarixə çevrilir. */
const EV_MON_RE=new RegExp(`(?<!\\p{L})(${MONTHS.join("|")})`,"gu");
const evDiff=(a,b)=>Math.round((Date.parse(a+"T00:00:00Z")-Date.parse(b+"T00:00:00Z"))/864e5);
const evEnd=o=>o.dateTo||o.date||"";
const evOpen=o=>(o.status||"Planlaşdırılıb")==="Planlaşdırılıb";
const evLate=o=>evOpen(o)&&!!evEnd(o)&&evEnd(o)<todayISO();
const evLateBadge=o=>evLate(o)?` <span class="st rej">Gecikib</span>`:"";
function evWhen(o){const t=todayISO();if(evLate(o))return"gecikib";if(o.date<=t&&t<=evEnd(o))return o.date===t?"bu gün":"davam edir";const n=evDiff(o.date,t);return n===1?"sabah":`${n} gün sonra`}
const evDay=(y,m,d)=>`${y}-${pad2(m+1)}-${pad2(d)}`;
const evLast=(y,m)=>new Date(Date.UTC(y,m+1,0)).toISOString().slice(0,10);
function evFirstWork(y,m){const map=calCfg(y)?calDays(y):null;
  for(let d=1;d<=28;d++){const iso=evDay(y,m,d),x=map&&map.get(iso);if(x?(x.t==="work"||x.t==="short"):((new Date(Date.UTC(y,m,d)).getUTCDay()+6)%7<5))return iso}
  return evDay(y,m,1)}
/* vaxt yazısını tarixə çevirir: bir sətirdən bir neçə tədbir də yarana bilər (məs. «Rübdə bir dəfə») */
function evParseTime(raw,y){
  if(typeof raw==="number"){const d=xlDate(raw);return d?[{date:d}]:[]}
  const src=String(raw||"").replace(/[\s ]+/g," ").trim();if(!src)return[];
  const s=src.toLocaleLowerCase("az");
  const nums=src.match(/\d{1,2}[.\/]\d{1,2}[.\/]\d{2,4}|\d{4}-\d{2}-\d{2}/g);
  if(nums){const a=nums.map(xlDate).filter(Boolean);if(a.length)return[{date:a[0],...(a[1]?{dateTo:a[1]}:{})}]}
  if(/daimi|il boyu|il ərzində|daxil olduqca|mütəmadi|ehtiyac/.test(s))return[{date:evFirstWork(y,0),dateTo:`${y}-12-31`,ongoing:true}];
  if(/rübdə|hər rüb/.test(s))return["I","II","III","IV"].map((q,i)=>({date:evFirstWork(y,i*3),dateTo:evLast(y,i*3+2),suffix:`${q} rüb`}));
  if(/ayda bir|ayda 1|hər ay/.test(s))return MONTHS.map((n,i)=>({date:evFirstWork(y,i),dateTo:evLast(y,i),suffix:n}));
  const mons=[];let m;EV_MON_RE.lastIndex=0;while((m=EV_MON_RE.exec(s)))mons.push({i:MONTHS.indexOf(m[1]),at:m.index});
  const dayBefore=x=>{const t=s.slice(0,x.at).match(/(\d{1,2})\s*(?:-?\s*[\p{L}]{1,3})?\s*$/u);return t?+t[1]:0};
  if(mons.length>=2){const a=mons[0],b=mons[mons.length-1],da=dayBefore(a),db=dayBefore(b);
    return[{date:da?evDay(y,a.i,da):evFirstWork(y,a.i),dateTo:db?evDay(y,b.i,db):evLast(y,b.i)}]}
  if(mons.length===1){const a=mons[0],r=s.slice(0,a.at).match(/(\d{1,2})\s*[-–—]\s*(\d{1,2})\s*$/);
    if(r)return[{date:evDay(y,a.i,+r[1]),dateTo:evDay(y,a.i,+r[2])}];
    const d=dayBefore(a);if(d&&d<=31)return[{date:evDay(y,a.i,d)}];
    return[{date:evFirstWork(y,a.i),dateTo:evLast(y,a.i)}]}
  const q=src.match(/(?<![\p{L}])(IV|III|II|I)\s*rüb/u);if(q){const i=["I","II","III","IV"].indexOf(q[1]);return[{date:evFirstWork(y,i*3),dateTo:evLast(y,i*3+2)}]}
  return[]}
/* faylı cədvəllərə çevirir */
function evTables(bytes,name){const ext=(String(name).split(".").pop()||"").toLowerCase();
  if(ext==="xlsx"||ext==="xls"){const wb=XLSX.read(bytes,{type:"array",cellDates:false});
    const T=wb.SheetNames.map(n=>XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:""}));
    return{tables:T,text:T.flat(2).filter(v=>typeof v==="string").slice(0,12).join(" ")}}
  if(ext==="docx"){const z=XLSX.CFB.read(bytes,{type:"array"});const f=XLSX.CFB.find(z,"word/document.xml")||XLSX.CFB.find(z,"/word/document.xml");if(!f)return null;
    const xml=new TextDecoder("utf-8").decode(f.content);
    const T=(xml.match(/<w:tbl>[\s\S]*?<\/w:tbl>/g)||[]).map(t=>(t.match(/<w:tr[ >][\s\S]*?<\/w:tr>/g)||[]).map(r=>(r.match(/<w:tc>[\s\S]*?<\/w:tc>/g)||[]).map(c=>xmlText(c).trim())));
    return{tables:T,text:xmlText(xml.slice(0,xml.indexOf("<w:tbl>")>0?xml.indexOf("<w:tbl>"):xml.length)).slice(0,600)}}
  return null}
function evYearOf(text,name){const t=`${text||""} ${name||""}`;const m=t.match(/(20\d\d)\s*-?\s*c?[ıiuü]?\s*il\s*üçün/i)||t.match(/(20\d\d)/);return m?+m[1]:+todayISO().slice(0,4)}
/* cədvəldən xam sətirlər */
function evRawRows(tables){const out=[];
  for(const T of tables){const hi=T.findIndex(r=>r.some(c=>/tədbir/i.test(String(c).toLocaleLowerCase("az"))));if(hi<0)continue;
    const H=T[hi].map(c=>String(c).toLocaleLowerCase("az").trim());const col=re=>H.findIndex(h=>re.test(h));
    const end=col(/bitmə/),title=col(/tədbir/);let time=H.findIndex((h,i)=>i!==end&&/vaxt|tarix|müddət/.test(h));
    const resp=col(/məsul|icraçı/),place=H.findIndex(h=>/(^|\s)yer/.test(h)),part=col(/iştirak/),note=col(/qeyd/),st=col(/vəziyyət/);
    if(title<0||time<0)continue;
    for(const r of T.slice(hi+1)){const tt=String(r[title]??"").replace(/\s+/g," ").trim();if(!tt||/^cəmi$/i.test(tt))continue;
      const g=i=>i<0?"":String(r[i]??"").replace(/\s+/g," ").trim();
      out.push({title:tt,time:r[time],end:end<0?"":r[end],resp:g(resp),place:g(place),part:g(part),note:g(note),status:EV_ST.includes(g(st))?g(st):""})}}
  return out}
function evBuildRows(raw,y){const out=[];
  for(const r of raw){const P=evParseTime(r.time,y);
    if(!P.length){out.push({...r,date:"",dateTo:"",on:true,bad:true,timeTxt:String(r.time??"")});continue}
    for(const p of P){const dateTo=p.dateTo||(r.end!==""?xlDate(r.end):"");const title=p.suffix?`${r.title} (${p.suffix})`:r.title;
      const dup=DB.events.some(e=>e.date===p.date&&lc(e.title)===lc(title));
      out.push({...r,title,date:p.date,dateTo:dateTo||"",ongoing:!!p.ongoing,on:!dup,dup,timeTxt:String(r.time??"")})}}
  return out}
/* yoxlama pəncərəsi: heç nə yoxlanmadan yazılmır */
function evPreview(fl,parsed){let y=evYearOf(parsed.text,fl.name);const raw=evRawRows(parsed.tables);let rows=evBuildRows(raw,y);
  const md=document.createElement("div");md.className="lic-modal";document.body.append(md);
  const close=()=>md.remove();
  const paint=()=>{const n=rows.filter(r=>r.on).length;
    md.innerHTML=`<div class="lic-box ev-box" role="dialog" aria-modal="true"><h2>Planı yoxlayın</h2>
      <p class="mut">«${esc(fl.name)}»: <b>${rows.length}</b> tədbir tapıldı. Vaxtı «ay» kimi yazılanlar həmin ayın ilk iş gününə, ay sonuna qədər qoyulub. Tarixləri burada dəyişə bilərsiniz.</p>
      <div class="fld"><label for="evY">İl</label><input id="evY" type="number" min="2000" max="2100" value="${y}" style="width:110px"></div>
      <div class="tbl-wrap ev-scroll"><table class="reg"><thead><tr><th></th><th>Fayldakı vaxt</th><th>Tarix</th><th>Bitmə</th><th>Tədbir</th><th>Məsul</th></tr></thead><tbody>
      ${rows.map((r,i)=>`<tr><td><input type="checkbox" data-on="${i}"${r.on?" checked":""} aria-label="Yüklə"></td><td class="nowrap">${esc(r.timeTxt)}${r.bad?' <span class="st rej">tarix yazın</span>':""}${r.dup?' <span class="st info">artıq var</span>':""}</td>
        <td><input type="date" data-d="${i}" value="${esc(r.date)}"></td><td><input type="date" data-e="${i}" value="${esc(r.dateTo)}"></td><td>${esc(r.title)}</td><td>${esc(r.resp)}</td></tr>`).join("")}</tbody></table></div>
      <div class="form-msg" id="evMsg"></div>
      <div class="form-actions"><button class="btn primary" type="button" id="evOk">Yüklə (${n})</button><button class="btn" type="button" id="evNo">Ləğv et</button></div></div>`;
    md.querySelector("#evY").onchange=e=>{const v=+e.target.value;if(v>=2000&&v<=2100){y=v;rows=evBuildRows(raw,y);paint()}};
    md.querySelectorAll("[data-on]").forEach(c=>c.onchange=()=>{rows[+c.dataset.on].on=c.checked;md.querySelector("#evOk").textContent=`Yüklə (${rows.filter(r=>r.on).length})`});
    md.querySelectorAll("[data-d]").forEach(c=>c.onchange=()=>{const r=rows[+c.dataset.d];r.date=c.value;r.bad=false});
    md.querySelectorAll("[data-e]").forEach(c=>c.onchange=()=>{rows[+c.dataset.e].dateTo=c.value});
    md.querySelector("#evNo").onclick=async()=>{close();await window.api.fileDel(fl.rel);toast("Ləğv edildi, heç nə yazılmadı")};
    md.querySelector("#evOk").onclick=()=>{const L=rows.filter(r=>r.on),msg=md.querySelector("#evMsg");
      if(!L.length){msg.className="form-msg err";msg.textContent="Heç bir tədbir seçilməyib.";return}
      const lack=L.filter(r=>!r.date);if(lack.length){msg.className="form-msg err";msg.textContent=`${lack.length} tədbirin tarixi yoxdur: tarix yazın və ya işarəni götürün.`;return}
      if(L.some(r=>r.dateTo&&r.dateTo<r.date)){msg.className="form-msg err";msg.textContent="Bitmə tarixi başlanğıcdan əvvəl ola bilməz.";return}
      if(!guard())return;const planId=fl.planId;
      for(const r of L)DB.events.push({id:newId(),date:r.date,dateTo:r.dateTo||"",title:r.title,place:r.place,resp:r.resp,part:r.part,status:r.status||"Planlaşdırılıb",note:r.note,files:[],planId,...(r.ongoing?{ongoing:true}:{})});
      DB.evPlans=[...(DB.evPlans||[]),{id:planId,name:fl.name,rel:fl.rel,size:fl.size,added:fl.added,year:y,n:L.length}];
      UI.events.y=String(y);UI.events.sel=null;close();commit(`${L.length} tədbir yükləndi`)}};
  paint()}
async function evImport(){if(!guard())return;if(!HAS_API){toast("Bu, yalnız proqramda (EXE) işləyir");return}
  const planId="plan"+newId();const got=await window.api.filesAdd("events",planId);if(!got||!got.length)return;
  const[fl,...rest]=got;for(const x of rest)await window.api.fileDel(x.rel);fl.planId=planId;
  const fail=async t=>{await window.api.fileDel(fl.rel);alert(t)};
  const ext=(fl.name.split(".").pop()||"").toLowerCase();if(!["docx","xlsx","xls"].includes(ext)){await fail("Plan Word (.docx) və ya Excel (.xlsx, .xls) faylı olmalıdır.\nKöhnə .doc faylını Word-də .docx kimi saxlayın.");return}
  let parsed=null;try{const raw=await window.api.fileRead(fl.rel);if(raw)parsed=evTables(raw instanceof Uint8Array?raw:new Uint8Array(raw),fl.name)}catch(e){}
  if(!parsed){await fail("Fayl oxunmadı.");return}
  if(!evRawRows(parsed.tables).length){await fail("Faylda «Tədbir» və «Vaxt» (və ya «Tarix») sütunlu cədvəl tapılmadı.");return}
  evPreview(fl,parsed)}
function evPlansHTML(){const P=DB.evPlans||[];if(!P.length)return"";
  return`<div class="ev-plans noweb"><h3>Yüklənmiş plan faylları</h3>${P.map(p=>`<div class="file"><span class="fn" title="${esc(p.name)}">${esc(p.name)}</span><span class="mut">${p.year} · ${p.n} tədbir · ${dmy((p.added||"").slice(0,10))}</span><span class="fa"><button class="btn ghost sm" type="button" data-popen="${esc(p.id)}">Aç</button><button class="btn ghost sm" type="button" data-pdel="${esc(p.id)}">Sil</button></span></div>`).join("")}</div>`}
function evPlanDelete(p){const own=DB.events.filter(e=>e.planId===p.id),keep=own.filter(e=>e.status==="İcra olunub"),rm=own.filter(e=>e.status!=="İcra olunub");
  const md=document.createElement("div");md.className="lic-modal";
  md.innerHTML=`<div class="lic-box" role="dialog" aria-modal="true"><h2>Plan faylını sil</h2><p>«${esc(p.name)}» kompüterdən birdəfəlik silinəcək.</p>
    <p class="mut">Bu fayldan yüklənmiş ${own.length} tədbir var${keep.length?`; ${keep.length} icra olunmuş tədbir hər halda saxlanılır`:""}.</p>
    <div class="form-actions"><button class="btn" type="button" id="pdF">Yalnız faylı sil</button>${rm.length?`<button class="btn ghost" type="button" id="pdA">Faylı və ${rm.length} tədbiri sil</button>`:""}<button class="btn" type="button" id="pdN">Ləğv et</button></div></div>`;
  document.body.append(md);md.querySelector("#pdN").onclick=()=>md.remove();
  const run=async all=>{md.remove();if(!guard())return;await window.api.fileDel(p.rel);
    if(all){for(const e of rm)for(const fl of e.files||[])await window.api.fileDel(fl.rel);const ids=new Set(rm.map(e=>e.id));DB.events=DB.events.filter(e=>!ids.has(e.id))}
    for(const e of DB.events)if(e.planId===p.id)delete e.planId;
    DB.evPlans=(DB.evPlans||[]).filter(x=>x!==p);UI.events.sel=null;commit(all?`Fayl və ${rm.length} tədbir silindi`:"Fayl silindi, tədbirlər qaldı")};
  md.querySelector("#pdF").onclick=()=>run(false);md.querySelector("#pdA")?.addEventListener("click",()=>run(true))}
function bindEvPlans(){$("#evPlanImp")?.addEventListener("click",evImport);
  $$("[data-popen]").forEach(b=>b.onclick=async()=>{const p=(DB.evPlans||[]).find(x=>x.id===b.dataset.popen);if(!p)return;const r=await window.api?.fileOpen(p.rel);if(r)toast(r)});
  $$("[data-pdel]").forEach(b=>b.onclick=()=>{const p=(DB.evPlans||[]).find(x=>x.id===b.dataset.pdel);if(p)evPlanDelete(p)})}
/* Xatırlatma: tədbirdən 7 gün və 1 gün əvvəl, gecikəndə; hər mərhələ bir dəfə göstərilir. Kompüter həmin gün sönülü olsa da açılanda çıxır. */
function evAlerts(){let seen={};try{seen=JSON.parse(localStorage.getItem("ht_ev_seen")||"{}")}catch(e){}
  const t=todayISO(),L=[];
  for(const e of DB.events){if(!evOpen(e)||!e.date)continue;let st="";
    if(evLate(e))st="L";else if(!e.ongoing&&e.date>=t){const n=evDiff(e.date,t);st=n<=1?"1":n<=7?"7":""}
    if(st&&seen[e.id]!==st)L.push({e,st})}
  return{L:L.sort((a,b)=>a.e.date.localeCompare(b.e.date)),seen}}
function evAlertDialog(){if($("#licModal")||$(".lic-modal")||!licOk())return;const{L,seen}=evAlerts();if(!L.length)return;
  const md=document.createElement("div");md.className="lic-modal";
  const mark=()=>{for(const x of L)seen[x.e.id]=x.st;try{localStorage.setItem("ht_ev_seen",JSON.stringify(seen))}catch(e){}};
  md.innerHTML=`<div class="lic-box ev-box" role="dialog" aria-modal="true"><h2>Tədbir xatırlatması</h2><div class="tbl-wrap ev-scroll"><table class="reg"><tbody>
    ${L.map(({e})=>`<tr data-ar="${e.id}"><td class="num nowrap">${dmy(e.date)}</td><td>${esc(e.title)}<div class="mut">${esc(e.resp||"")}</div></td><td class="nowrap"><span class="st ${evLate(e)?"rej":"pend"}">${esc(evWhen(e))}</span></td><td class="nowrap"><button class="btn ghost sm" type="button" data-agoto="${e.id}">Aç</button> <button class="btn ghost sm" type="button" data-adone="${e.id}">İcra olundu</button></td></tr>`).join("")}</tbody></table></div>
    <div class="form-actions"><button class="btn primary" type="button" id="aClose">Bağla</button></div></div>`;
  document.body.append(md);const shut=()=>{mark();md.remove()};md.querySelector("#aClose").onclick=shut;
  md.querySelectorAll("[data-agoto]").forEach(b=>b.onclick=()=>{shut();UI.tab="events";UI.events.sel=b.dataset.agoto;render()});
  md.querySelectorAll("[data-adone]").forEach(b=>b.onclick=()=>{const e=DB.events.find(x=>x.id===b.dataset.adone);if(!e||!guard())return;e.status="İcra olunub";persist();b.closest("tr").remove();
    if(!md.querySelector("[data-ar]")){shut()}render()})}
setTimeout(evAlertDialog,1500);
/* ===== yeniləmə 73: ayrıca link yapışdırma götürüldü — linklər yalnız Vahid Hesabat Formasından (avtomatik) =====*/
/* ===== yeniləmə 69: «📤 RB formaları» — bütün RB formaları bir yerdə (Hesabatdan köçdü).
   Maddi yardım və Sosial dəstək qeydləri Hesabatdan «hm_rbq» ilə gəlir (forma xanaları P); göndərilənlər «ht_rbsent» ilə Hesabata qayıdır
   (Hesabat bağlıdırsa, açılanda yazılır). Gələcəkdə: «Ümumi hesabatlıq reyestri» açılanda ayrı formalar onun içindən işləyəcək (istifadəçi, 23.11). ===== */
const RBX_FB="https://docs.google.com/forms/d/e/1FAIpQLSeI8XRrdEOpQLm-PLA3dBzxvFDefYX9u2VjK2Es1TI3mWlOlw/viewform?usp=pp_url";
const lsJ=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}};
function rbxItems(k){if(k==="rb")return rbItems();if(k==="out")return outItems();if(k==="tl")return tlItems();if(k==="rv")return rvItems();const Q=lsJ("hm_rbq",null);if(!Q||!Array.isArray(Q.items))return null;const RD=+(localStorage.getItem("hm_rbsent_done")||0),S=new Map(lsJ("ht_rbsent",[]).filter(e=>e&&!(e.ts<=RD)).map(e=>[e.k+"|"+e.key,e.d])); /* 91: Hesabatın artıq oxuduğu işarələr nəzərə alınmır — Hesabatda RB qutusundan işarə götürülsə, burada da «göndərilməyib» olur */
  const E=new Map(lsJ("ht_rbsent",[]).filter(e=>e).map(e=>[e.k+"|"+e.key,e])),U=DB.rbUnsent||{};
  return Q.items.filter(x=>x.k===k).map(x=>{const u=U[k+"|"+x.key];if(u){const e=E.get(k+"|"+x.key);return{...x,sent:e&&e.ts>u?e.d:""}}return{...x,sent:x.sent||S.get(k+"|"+x.key)||(rbOld(x.date)?"01.10-dək":"")}})}
function rbxMark(k,key){if(DB.rbUnsent&&DB.rbUnsent[k+"|"+key]){delete DB.rbUnsent[k+"|"+key];persist()}if(k==="tl"||k==="rv"){const F=k+"Sent";DB[F]={...(DB[F]||{}),[key]:todayISO()};persist();return}if(k==="rb"){const bp=rbFind(key);if(bp){rbMarkSent(bp.b,bp.p);persist()}return}if(k==="out"){const m=DB.mem.find(x=>x.id===key);if(m){m.rbOut=todayISO();memVer++;persist()}return}const done=+(localStorage.getItem("hm_rbsent_done")||0),L=lsJ("ht_rbsent",[]).filter(e=>e&&e.ts>done);L.push({k,key,d:todayISO(),ts:Date.now()});try{localStorage.setItem("ht_rbsent",JSON.stringify(L))}catch(e){}}
const rbxUnsent=()=>{let n=letAll().filter(x=>!letRbOk(x)).length+ghItems().filter(ghAct).length;for(const k of["aid","sd","out","tl","rv","rb"])n+=(rbxItems(k)||[]).filter(x=>!x.sent).length;return n};
/* ---- yeniləmə 75: İşdən azad edilmiş üzvlər → RB forması. Cari ildə xaric olunanlar (outDate). Göndəriləndə m.rbOut = tarix ---- */
const outYearOf=()=>String(new Date().getFullYear());
/* yeniləmə 81 (28.11 istifadəçi): yalnız cari ildə xaric tarixi yazılmış üzvlər. Tarixsizlər (11.11-də ümumi siyahıdan gələn köhnə 73 nəfər) RB-yə artıq göndərilib — növbəyə düşmür */
const outList=()=>DB.mem.filter(m=>m.out&&m.outDate&&String(m.outDate).slice(0,4)===outYearOf()&&!rbOld(m.outDate));
const outNoDate=()=>DB.mem.filter(m=>m.out&&!m.outDate).length;
const OUT_EM=["68.2 a","68.2 b","68.2 c","68.2 ç","68.2 d","68.2 e","69.3","69.3 -1","69.6","70.a","70.b","70.c","70.ç","70.d","70.e","73.1","73.2","74.1 a","74.1 b","74.1 c","74.1 ç","74.1 d","74.1 e","74.1 ə","74.1 f","75.2 b","75.2 c","75.2 ç","75.2 d"];
/* ƏM bəndi: yalnız mətndən birmənalı tanınanda (məs. «maddə 70, «b» bəndi» → 70.b); qalanını istifadəçi formada seçir */
function outEm(b){const t=lc(b);if(!t)return"";if(/işçinin təşəbbüsü|öz ərizəsi\)/.test(t)&&!/üzvlüyündən/.test(t))return"68.2 a";const dir=OUT_EM.slice().sort((x,y)=>y.length-x.length).find(o=>t.replace(/\s+/g," ").includes(o));if(dir)return dir;const m=t.match(/(?:maddə\s*)?(6[89]|7[0-5])(?:[.\s]*(\d))?\b[^«a-zəçğıöşü]*(?:«\s*([a-zəçğıöşü])\s*»|\b([a-zəçğıöşü])\s*bənd)?/);if(!m)return"";
  const n=m[1],sub=m[2],L=m[3]||m[4]||"";const C=[];
  if(n==="70"&&L)C.push("70."+L);if(sub&&L)C.push(`${n}.${sub} ${L}`);if(sub&&!L)C.push(`${n}.${sub}`);
  const f=C.find(c=>OUT_EM.includes(c));return f||""}
function outWhy(b){const t=lc(b);if(!t)return"";if(/ixtisar|ştat/.test(t))return"işçilərin sayı və ya ştatları ixtisar edildikdə";if(/müddət/.test(t)||/maddə 73\b/.test(t))return"əmək müqaviləsinin müddətinin qurtarması;";
  if(/yaş həddi/.test(t))return"İşçi çalışmanın yaş həddinə çatdıqda";if(/maddə 69\b|işçinin təşəbbüsü|öz ərizəsi ilə \(|öz ərizəsi\)/.test(t))return"İşçi tərəfindən";if(/maddə 70\b|işəgötürənin təşəbbüsü/.test(t))return"İşəgötürən tərəfindən";
  if(/vəfat|üzvlüyündən|pensiya/.test(t))return"Digər";return""}
function outEdu(e){const t=lc(e);if(!t)return"";if(/doktor/.test(t))return"Doktorantura";if(/magistr/.test(t))return"Magistr";if(/bakalavr/.test(t))return"Bakalavr";
  const l=eduLevel(e);return l==="Ali"?"Ali":l==="Orta ixtisas"?"Orta ixtisas":l==="Ümumi orta"?"Orta":l==="Qeyd olunmayıb"?"":"Digər"}
const outYN=v=>v==="Bəli"||v==="Xeyr"?v:"";
function outItems(){return outList().map(m=>{const g=String(m.gender||"").toLocaleLowerCase("az"),work=orgName(m)!=="Digər"?orgName(m):normName(String(m.unit||"").split(/[,\n]/)[0]);
  const P=[[1485710170,""],[2106465526,"Bəli"],[1074532478,m.name],[569713268,/^q/.test(g)?"Qadın":/^k/.test(g)?"Kişi":""],[820653553,m.birth||""],[943420655,outEdu(m.edu)],
    [1857317640,work],[2977097,m.pos||""],[1217131807,m.outDate||""],[1077147940,outEm(m.outBasis)],[1854375669,outWhy(m.outBasis)],
    [360181523,outYN(m.dis)],[1670277439,outYN(m.shehid)],[808841329,outYN(m.vet)],[952171479,outYN(m.poor)],[1539225008,outYN(m.war)],[773772041,outYN(m.aid)],[651370814,outYN(m.pens)]];
  const lack=[];if(!m.outDate)lack.push("xaric tarixi");if(!m.birth)lack.push("doğum tarixi");if(!work)lack.push("iş yeri");if(!m.pos)lack.push("vəzifə");
  return{key:m.id,label:m.name,date:m.outDate,P,miss:[],lack,sent:m.rbOut||""}})}
/* ---- yeniləmə 91 (30.11 istifadəçi): Seçkili Orqanların Reyestri də «📤 RB formaları»nda — ▶ Göndər növbəsi (proqram pəncərəsində, göndərmə özü tanınır) və «Göndərilənlər» (orqanlar üzrə) ---- */
const rbFind=key=>{const[bi,pi]=String(key).split("|");const b=(DB.bodies||[]).find(x=>x.id===bi),p=b&&(b.people||[]).find(x=>x.id===pi);return b&&p?{b,p}:null};
/* 30.11 17:06 istifadəçi: RB formasının «Seçkili Orqanı seçin» siyahısında olmayan orqan (məs. Maddi yardım üzrə komissiya) bu formaya göndərilmir — proqramda qalır */
const rbInForm=b=>!!rbOrgan(b);
function rbItems(){const out=[];for(const b of (DB.bodies||[]).filter(rbInForm))for(const p of sortPeople(b.people||[])){const vals=rbValues(b,p),miss=Object.keys(rbF().fields).filter(k=>!rbFit(k,vals[k])).map(k=>RB_LABEL[k]);
    out.push({key:b.id+"|"+p.id,label:p.name,grp:b.name,date:b.elected||"",url:rbUrl(vals,p,b),miss:[],lack:miss,sent:rbNeed(b,p)?"":(p.rbSent||"")})}
  return out}
/* ---- yeniləmə 91: üzvün Həmkarlar İttifaqı təşkilatındakı vəzifəsi (RB formalarında «HİT təşkilatında vəzifəsi (varsa)») ---- */
function hitRole(name){const k=nkey(name);if(!k)return"";const m=memByKey(name),L=[];
  if(DB.chair&&nkey(DB.chair)===k)L.push("Rayon komitəsinin sədri");
  if(m&&isOrgChair(m))L.push("İlk HİT sədri");else if((DB.orgs||[]).some(o=>o.chair&&String(o.chair).split(/\s*,\s*/).some(n=>nkey(n)===k)))L.push("İlk HİT sədri");
  for(const b of DB.bodies||[])for(const p of b.people||[])if(nkey(p.name)===k){const r=p.role&&!/^üzv$/i.test(p.role)?p.role:"üzv";L.push(`${b.name} — ${r}`)}
  return[...new Set(L)].join("; ")}
const rbGen=m=>{const g=lc(m&&m.gender);return/^q/.test(g)?"Qadın":/^k/.test(g)?"Kişi":""};
const rbWork=m=>m?(orgName(m)!=="Digər"?orgName(m):normName(String(m.unit||"").split(/[,\n]/)[0])):"";
/* ---- yeniləmə 91: Təlim reyestri — hər təlimin hər iştirakçısı ayrıca forma. Göndəriləndə DB.tlSent[«təlim id|ad»] = tarix ---- */
function tlItems(){const out=[],S=DB.tlSent||{},ch=DB.chair||"",tel=gfCfg().tel||"";
  for(const t of DB.trainings||[])for(const nm of tlPeople(t)){const mm=memMatch(nm),m=mm&&mm.m,key=t.id+"|"+nkey(nm),nameF=m?m.name:nm;
    const P=[[1699861456,""],[1130563132,ch],[1557149711,tel],[1867230415,"Bəli"],[940515320,nameF],[1849343313,rbGen(m)],[128492276,(m&&m.birth)||""],[167494225,rbWork(m)],[737237578,(m&&m.pos)||""],
      [435834551,hitRole(nameF)],[389059224,t.title||""],[696486706,t.fmt||""],[1249018785,t.kind||""],[64439773,t.topic||""],[1685262233,t.date||""],[1731545598,t.dateTo||t.date||""],
      [495313739,t.country||""],[576705605,t.city||""],[1169266963,t.org||""],[1268138739,t.mode||""],[498526515,t.cert||""],[736821411,t.cert==="Bəli"?(t.certType||""):""],[256374272,t.goal||""],[1821416031,t.result||""],[514555206,t.cost||""],[1591500991,t.note||""]];
    const miss=[];if(!ch)miss.push("sədrin adı (RB forma ayarları)");if(!tel)miss.push("sədrin əlaqə nömrəsi (RB forma ayarları)");
    const lack=[];if(!m)lack.push("üzvlər siyahısında yoxdur");else{if(!m.birth)lack.push("doğum tarixi");if(!m.pos)lack.push("vəzifə")}
    out.push({key,label:`${nameF} — ${t.title||""}`,date:t.date||"",P,miss,lack,sent:S[key]||""})}
  return out}
/* ---- yeniləmə 91: Rəhbər Vəzifələr Reyestri — RK sədri + hər fəaliyyətdə olan ilk təşkilatın sədri, hər biri ayrıca forma. DB.rvSent[açar] = tarix ---- */
function rvItems(){const out=[],S=DB.rvSent||{},tel=gfCfg().tel||"";
  const add=(key,nm,cnt,phone,org)=>{const mm=memMatch(nm),m=mm&&mm.m,nameF=m?m.name:nm;
    const P=[[713304493,""],[1069722245,String(cnt||"")],[1402286295,phone||""],[1600183254,nameF],[1887682025,(m&&m.birth)||""],[494418182,rbGen(m)],[2119903290,m?outEdu(m.edu):""],
      [277644802,rbWork(m)||org||""],[14550544,(m&&m.pos)||""],[1748376759,"Sədr"],[1890184351,outYN(m&&m.dis)],[1339251955,outYN(m&&m.shehid)],[903155332,outYN(m&&m.vet)],
      [1850586921,outYN(m&&m.poor)],[1982136230,outYN(m&&m.war)],[1743543078,outYN(m&&m.aid)],[263039322,outYN(m&&m.pens)],
      [323970053,(m&&m.rvTimes)||""],[325643793,(m&&m.rvYears)||""],[218693797,(m&&m.elected)||""],[1867760387,(m&&m.rvBasis)||""]];
    const lack=[];{const q=[];if(!(m&&m.rvTimes))q.push("neçə dəfə seçilib");if(!(m&&m.rvYears))q.push("illər");if(!(m&&m.elected))q.push("son seçilmə tarixi");if(!(m&&m.rvBasis))q.push("iş əsası");if(q.length)lack.push(q.join(", ")+" (Excel sütunu və ya formada)")}if(!m)lack.unshift("üzvlər siyahısında yoxdur");else if(!m.birth)lack.unshift("doğum tarixi");if(!phone)lack.unshift("telefon");
    out.push({key,label:`${nameF} — ${org}`,date:"",P,miss:[],lack,sent:S[key]||""})};
  /* 22:50: telefon əvvəlcə ÜZV KARTINDAN (istifadəçi sədrlərin nömrəsini orada yazıb), yoxdursa ayar/ilk təşkilat kartı. 30.11 22:46 istifadəçi: rayon komitəsinin sədri YENƏ göndərilir (16:57 qərarı ləğv) — əvvəl RK sədri, sonra ilk təşkilatların sədrləri */
  if(DB.chair)add("rk|"+nkey(DB.chair),DB.chair,DB.mem.filter(m=>!m.out).length,(memByKey(DB.chair)||{}).phone||tel||"",DB.org||DEF_ORG);
  for(const o of DB.orgs||[]){if(!orgActive(o))continue;for(const nm of String(orgChair(o)||"").split(/\s*,\s*/).filter(Boolean))add(o.id+"|"+nkey(nm),nm,orgStat(o).n,(memByKey(nm)||{}).phone||o.phone||"",o.name)}
  return out}
/* komitə / iqtisadi rayon / rayon / cavabdeh şəxs həmişə buradakı ayarlardan */
const RBX_OVR={tl:{1699861456:"kom"},rv:{713304493:"komRv"},out:{1485710170:"kom"},aid:{1939611843:"kom"},sd:{787747936:"kom",332334897:"iqt",2113315567:"ray",1272960173:"resp"}};
function rbxUrl(k,P){const g=gfCfg();g.komRv=/^BAKI/i.test(g.kom)?"BAKI ŞƏHƏRİ":"Mədəniyyət İşçiləri Həmkarlar İttifaqı "+String(g.kom||"").replace(/\s*MİHİ\s*$/,"");const o=gfxGet(k),map=o&&o.map,p=new URLSearchParams();p.set("usp","pp_url");
  for(let[e,v]of P||[]){const ov=RBX_OVR[k][e];if(ov&&g[ov])v=g[ov];if(v===""||v==null)continue;if(map&&e in map){e=map[e];if(!e)continue}p.append("entry."+e,String(v))}
  return`https://docs.google.com/forms/d/${gfxId(k)}/viewform?${p}`}
function ghUrl(pairs){const M=gfxMap("gh"),p=new URLSearchParams();p.set("usp","pp_url");
  for(const[k,v]of pairs){const e=M?M[k]:k;if(!e||v===""||v==null)continue;p.append("entry."+e,String(v))}
  return`https://docs.google.com/forms/d/${gfxId("gh")}/viewform?${p}`}
function hesGo(pg){try{localStorage.setItem("hm_go",pg+"|"+Date.now())}catch(e){}if(HAS_API&&window.api.openHesabat)window.api.openHesabat();else toast("Hesabat yalnız kompüter proqramında açılır")}
/* Maddi yardım / Sosial dəstək növbəsi */
const XQ={on:false,k:"",keys:[],i:0,done:0,skip:[],busy:false,closed:false,force:false,mon:""};
/* yeniləmə 91 (30.11 istifadəçi: RB noyabr maddi yardımlarını yenidən istədi): ay üzrə YENİDƏN göndərmə — göndərilmişlər də növbəyə düşür (XQ.force) */
const rbxMonths=k=>[...new Set((rbxItems(k)||[]).map(x=>String(x.date||"").slice(0,7)).filter(v=>/^\d{4}-\d{2}$/.test(v)))].sort().reverse();
const monLbl=m=>`${MONTHS[+m.slice(5,7)-1]} ${m.slice(0,4)}`;
let RBX_MON="";
const XQ_T={rb:"Seçkili orqanlar",aid:"Maddi yardım",sd:"Sosial dəstək",out:"İşdən azad olunanlar",tl:"Təlimlər",rv:"Rəhbər vəzifələr"};
const xqCur=()=>XQ.on?(rbxItems(XQ.k)||[]).find(x=>x.key===XQ.keys[XQ.i])||null:null;
function xqStart(k,mon){if(!guard())return;if(!gfCfg().kom){toast("Əvvəlcə «RB forma ayarları»nda rayon komitəsini seçin");gfAyarOpen();return}
  if(RQ.on)rqEnd(false);const force=!!mon,L=(rbxItems(k)||[]).filter(x=>force?String(x.date||"").startsWith(mon):!x.sent);if(!L.length){toast(force?`${monLbl(mon)}: qeyd yoxdur`:"RB-yə göndəriləcək qeyd yoxdur");return}
  if(force){const was=L.filter(x=>x.sent).length;if(!confirm(`${monLbl(mon)}: ${L.length} ${XQ_T[k].toLocaleLowerCase("az")} qeydi RB formasına YENİDƏN göndəriləcək`+(was?` (${was}-i əvvəl göndərilib — RB-də təkrar cavab yaranacaq)`:"")+`.\n\nForma hər qeyd üçün dolu açılacaq, «Göndər»i siz basırsınız. Davam edilsin?`))return}
  Object.assign(XQ,{on:true,k,keys:L.map(x=>x.key),i:0,done:0,skip:[],busy:false,closed:false,force,mon:mon||""});xqOpen()}
/* yeniləmə 86 (28.11 istifadəçi): Maddi yardım RB formasında «Müraciətin qeydiyyat nömrəsi» və «müraciət tarixi» bağlı ərizədən.
   Hesabat əməliyyatında ərizə № yoxdursa «Yoxdur» gedirdi, tarix isə yardımın tarixi idi. Ərizə aidKey = «txId|üzv» ilə tapılır (ad ilə dəqiqləşir). */
/* «Maddi yardımın əsası» (1620127740): ərizə tapılsa «Üzvün müraciəti» (formada yalnız 2 seçim var: «Üzvün müraciəti» / «HİT təşəbbüsü» — 29.11 yoxlandı), tapılmasa «HİT təşəbbüsü» (formanın öz seçimləri, 28.11 istifadəçi) */
function aidLetFix(k,x){let P=(x&&x.P)||[];if(k!=="aid"||!x.key)return P;const tx=String(x.key).split("|")[0];
  const C=tx?letAll().filter(l=>l.aidKey&&String(l.aidKey).split("|")[0]===tx):[];
  const nm=s=>lc(s).replace(/[«»"“”().,]/g," ").replace(/\s+/g," ").trim().split(" ").slice(0,2).sort().join(" "),want=nm(x.label);
  let L=C.find(l=>nm(l.name)===want)||(C.length===1&&!want?C[0]:null);
  /* yeniləmə 87 (29.11): ərizə əməliyyata bağlanmayıbsa (aidKey yoxdur/başqa üzvdür) — ad + tarix ilə axtarılır:
     eyni ad (ilk 2 söz, sıra fərq etmir), ərizə yardımdan əvvəl və ən çox 120 gün əvvəl; ən yaxın tarixli ərizə */
  if(!L&&want&&x.date){const hi=String(x.date).slice(0,10),lo=(()=>{const t=new Date(hi+"T00:00:00");t.setDate(t.getDate()-120);return t.toISOString().slice(0,10)})();
    L=letAll().filter(l=>l.date&&nm(l.name)===want&&l.date<=hi&&l.date>=lo).sort((a,b)=>b.date.localeCompare(a.date))[0]||null}
  /* «səbəb (geniş)» (2024510151): əməliyyatın qeydi («Maddi yardım (7 nəf.)») gedirdi → ərizənin qısa məzmunu; ərizə yoxdursa ümumi qeyd əvəzinə qısa səbəb.
     «əlavə olunan sənədlər» (616281675): ərizə varsa «Ərizə» (28.11 istifadəçi) */
  const reason=(P.find(p=>p[0]===2059320186)||[])[1]||"",generic=v=>!v||/^maddi\s*yard.m\s*(\(\s*\d+\s*n.f\.?\s*\))?\s*(—.*)?$/i.test(String(v).trim());
  /* yeniləmə 88: qərar tarixi ərizədən əvvəl ola bilməz — xəbərdarlıq (dəyər dəyişdirilmir) */
  {const qd=(P.find(p=>p[0]===654176471)||[])[1]||"";if(L&&L.date&&qd&&qd<L.date)setTimeout(()=>toast(`Diqqət: ${x.label||""} — qərar tarixi (${dmy(qd)}) ərizə tarixindən (${dmy(L.date)}) əvvəldir. Formada yoxlayın.`),400)}
  /* yeniləmə 91 (30.11 istifadəçi: «tarixlərdə uyğunsuzluq»): ərizə YOXDURSA (HİT təşəbbüsü) — müraciət tarixi = qərar tarixi (əvvəl ödəniş tarixi gedirdi və qərardan SONRA olurdu);
     «səbəb (geniş)» qısa səbəbin təkrarı idi → boş qalır (məcburi deyil); «əlavə olunan sənədlər» → «Rəyasət Heyətinin protokolu» (istifadəçi 16:26) */
  const qd0=(P.find(p=>p[0]===654176471)||[])[1]||"";
  /* yeniləmə 91: «HİT təşkilatında vəzifəsi (varsa)» (501498966) — üzvün seçkili orqanlardakı / ilk təşkilatdakı vəzifəsi */
  if(!P.some(p=>p[0]===501498966)){const hr=hitRole((P.find(p=>p[0]===857251659)||[])[1]||x.label||"");if(hr)P=[...P,[501498966,hr]]}
  return P.map(([e,v])=>e===1620127740?[e,L?"Üzvün müraciəti":"HİT təşəbbüsü"]
    :e===2024510151?[e,L&&L.summary?L.summary:(generic(v)||String(v).trim()===String(reason).trim())?"":v]
    :!L?(e===8382289&&qd0&&(!v||qd0<v)?[e,qd0]:e===616281675&&(!v||v==="Yoxdur")?[e,"Rəyasət Heyətinin protokolu"]:[e,v]):e===616281675&&(!v||v==="Yoxdur")?[e,"Ərizə"]:e===756085820&&L.no&&(!v||v==="Yoxdur")?[e,L.no]:e===8382289&&L.date?[e,L.date]:[e,v])}
function xqOpen(){XQ.busy=false;XQ.closed=false;
  while(XQ.i<XQ.keys.length){const x=xqCur();if(!x||(x.sent&&!XQ.force)){XQ.i++;continue}
    if(x.miss&&x.miss.length){XQ.skip.push(`${x.label} (${x.miss.join(", ")})`);XQ.i++;continue}
    gfOpenUrl(x.url||rbxUrl(XQ.k,aidLetFix(XQ.k,x)));render();return}
  xqEnd(true)}
function xqSent(){const x=xqCur();if(!x||XQ.busy)return;XQ.busy=true;rbxMark(XQ.k,x.key);XQ.done++;XQ.i++;
  const more=XQ.keys.slice(XQ.i).some(k=>{const z=(rbxItems(XQ.k)||[]).find(y=>y.key===k);return z&&(XQ.force||!z.sent)&&!(z.miss&&z.miss.length)});
  if(more){toast("✓ Göndərildi — növbəti açılır…");render();setTimeout(()=>{if(XQ.on)xqOpen()},1300)}else xqEnd(true)}
function xqEnd(fin){if(!XQ.on)return;XQ.on=false;XQ.busy=false;
  const m=fin?`RB növbəsi (${XQ_T[XQ.k]}${XQ.mon?" · "+monLbl(XQ.mon)+" — yenidən":""}) bitdi: ${XQ.done} göndərildi`+(XQ.skip.length?`. Ötürüldü (məlumat çatmır): ${XQ.skip.join("; ")}`:""):`RB növbəsi dayandırıldı (${XQ.done} göndərildi)`;
  render();toast(m);if(fin&&XQ.skip.length)setTimeout(()=>alert(m),400);
  if(HAS_FW()&&window.api.formWinClose)setTimeout(()=>{if(!XQ.on&&!RQ.on)window.api.formWinClose()},fin?2500:0)}
function xqBarHTML(){if(!XQ.on)return"";const x=xqCur(),tot=XQ.keys.length;
  return`<div class="gf-bar ask" style="margin:6px 0"><b>RB növbəsi (${XQ_T[XQ.k]}${XQ.mon?" · "+monLbl(XQ.mon)+" — yenidən":""}): ${Math.min(XQ.i+1,tot)} / ${tot}</b>${x?` — ${esc(x.label)}`:""} <span class="mut">(göndərildi: ${XQ.done})</span>
    <div class="mut" style="margin-top:4px">${HAS_FW()?"Formada sonda «Göndər / Отправить» basın — özü «RB ✓» olacaq və növbəti həmin pəncərədə açılacaq. Pəncərəni bağlamaq növbəni dayandırır.":"Brauzerdə formanı göndərin, sonra burada «Göndərdim → növbəti» basın."}</div>
    <div class="form-actions" style="margin-top:8px"><button class="btn primary" type="button" id="xqSent">Göndərdim → növbəti</button><button class="btn" type="button" id="xqRe">Formanı yenidən aç</button><button class="btn" type="button" id="xqSkip">Atla</button><button class="btn ghost" type="button" id="xqStop">Dayandır</button></div></div>`}
/* vəziyyət nişanları */
const RBX_ST={open:["açıqdır","#2e7d32","#e8f5e9"],closed:["bağlıdır","#8a5300","#fff4e5"],login:["giriş tələb edir","#b3261e","#fdecea"],net:["yoxlanmadı (internet)","#555","#eee"]};
let rbxBusy=false;
const rbxSt=k=>{const S=lsJ("ht_gfstat",null);return S&&S.f&&S.f[k]?S.f[k].st:""};
function rbxChip(k){const st=rbxSt(k);const c=RBX_ST[st];if(!c)return`<span class="st" style="background:#eee;color:#555;padding:2px 8px;border-radius:10px;font-size:12px">${rbxBusy?"yoxlanır…":"yoxlanmayıb"}</span>`;
  return`<span style="background:${c[2]};color:${c[1]};padding:2px 8px;border-radius:10px;font-size:12px;font-weight:600;white-space:nowrap">${c[0]}</span>`}
async function rbxCheck(){if(rbxBusy||!HAS_API||!window.api.formRead)return;rbxBusy=true;if(UI.tab==="rbf")render();try{await gfStatCheck()}finally{rbxBusy=false;if(UI.tab==="rbf")render()}}
/* yeniləmə 91 (30.11 istifadəçi): göndərilmiş qeydi proqramın özündə «göndərilməyib» etmək — sonra adi «▶ Göndər» ilə yenidən göndərilir.
   Siyahıda işarə = göndərilib; işarəni götürmək → göndərilməyib (ayın başlığındakı işarə bütün ayı dəyişir). Maddi yardım / Sosial dəstək: DB.rbUnsent[k|key]=vaxt
   (Hesabatdakı köhnə ✓ yenidən göndəriləndə yenilənir); İşdən azad: m.rbOut; Müraciətlər: gfSent / rbUn. */
const RBX_SOPEN=new Set();
function rbxSentList(k){if(k==="let")return letAll().map(x=>({key:x.id,label:`${x.no||""} ${x.name||x.from||""}`.trim(),date:x.date||"",sent:x.gfSent||(rbOld(x.date)&&!x.rbUn?"01.10-dək":"")}));
  return(rbxItems(k)||[]).map(x=>({key:x.key,label:x.label||"",date:x.date||"",sent:x.sent||"",grp:x.grp}))}
const rbxGrp=x=>x.grp!=null?x.grp:(/^\d{4}-\d{2}/.test(x.date||"")?x.date.slice(0,7):"");
const x0Sort=L=>L.some(x=>x.grp!=null)?L.slice():L.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
function rbxSetSent(k,keys,on){if(!guard())return;let n=0;
  for(const key of keys){if(k==="let"){const r=letAll().find(x=>x.id===key);if(!r)continue;if(on){r.gfSent=todayISO();delete r.rbUn}else{delete r.gfSent;if(rbOld(r.date))r.rbUn=1}n++}
    else if(k==="out"){const m=DB.mem.find(x=>x.id===key);if(!m)continue;if(on)m.rbOut=todayISO();else delete m.rbOut;memVer++;n++}
    else if(k==="rb"){const bp=rbFind(key);if(!bp)continue;if(on)rbMarkSent(bp.b,bp.p);else{delete bp.p.rbSent;delete bp.p.rbSig}n++}
    else if(k==="tl"||k==="rv"){const F=k+"Sent";DB[F]={...(DB[F]||{})};if(on)DB[F][key]=todayISO();else delete DB[F][key];n++}
    else{if(on)rbxMark(k,key);else{DB.rbUnsent={...(DB.rbUnsent||{}),[k+"|"+key]:Date.now()}}n++}}
  commit(on?`${n} qeyd «göndərilib» kimi işarələndi`:`${n} qeyd «göndərilməyib» edildi — «▶ Göndər» ilə yenidən göndərin`)}
function rbxSentHTML(k){const L=rbxSentList(k);if(!L.length)return"";const ns=L.filter(x=>x.sent).length;
  const G=new Map();for(const x of x0Sort(L)){const m=rbxGrp(x);if(!G.has(m))G.set(m,[]);G.get(m).push(x)}
  return`<details class="rbx-sent" data-rbx-sk="${k}"${RBX_SOPEN.has(k)?" open":""} style="margin-top:4px"><summary style="cursor:pointer;font-size:12px" class="mut">Göndərilənlər: ${ns} / ${L.length} — yenidən göndərmək üçün işarəni götürün</summary>
    <div style="max-height:260px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:6px 8px;margin-top:4px">${[...G].map(([m,X])=>{const all=X.every(x=>x.sent),some=X.some(x=>x.sent);
      return`<div style="margin:4px 0"><label style="font-weight:700;display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" data-rbx-sm="${k}|${m}"${all?" checked":""}${some&&!all?" data-mixed=1":""}> ${esc(L[0].grp!=null?m:m?monLbl(m):"tarixsiz")} <span class="mut" style="font-weight:400">(${X.filter(x=>x.sent).length} / ${X.length})</span></label>
        ${X.map(x=>`<label style="display:flex;gap:6px;align-items:center;margin-left:22px;font-size:13px"><input type="checkbox" style="width:auto" data-rbx-s="${k}" data-key="${esc(x.key)}"${x.sent?" checked":""}> ${esc(x.label)} <span class="mut">${dmy(x.date)}${x.sent?" · ✓ "+esc(/^\d{4}-/.test(x.sent)?dmy(x.sent):x.sent):""}</span></label>`).join("")}</div>`}).join("")}</div></details>`}
function rbxSentBind(){$$("[data-rbx-sk]").forEach(d=>d.addEventListener("toggle",()=>{d.open?RBX_SOPEN.add(d.dataset.rbxSk):RBX_SOPEN.delete(d.dataset.rbxSk)}));
  $$("[data-rbx-sm]").forEach(c=>{if(c.dataset.mixed)c.indeterminate=true;c.onchange=()=>{const[k,m]=c.dataset.rbxSm.split("|");const X=rbxSentList(k).filter(x=>rbxGrp(x)===m&&(!!x.sent)!==c.checked);
    if(!X.length){render();return}if(!c.checked&&!confirm(`${X[0].grp!=null?m:m?monLbl(m):"Tarixsiz"}: ${X.length} qeyd «göndərilməyib» edilsin?\n\nSonra «▶ Göndər» ilə RB formasına yenidən göndərəcəksiniz (RB-də təkrar cavab yaranır).`)){c.checked=true;return}
    rbxSetSent(k,X.map(x=>x.key),c.checked)}});
  $$("[data-rbx-s]").forEach(c=>c.onchange=()=>rbxSetSent(c.dataset.rbxS,[c.dataset.key],c.checked))}
function rbfHTML(){const g=gfCfg(),S=lsJ("ht_gfstat",null),A=rbxItems("aid"),D=rbxItems("sd");
  const lU=letAll().filter(x=>!letRbOk(x)).length,bU=DB.bodies.filter(rbInForm).reduce((a,b)=>a+b.people.filter(p=>rbNeed(b,p)).length,0);
  const aU=A?A.filter(x=>!x.sent).length:0,dU=D?D.filter(x=>!x.sent).length:0,dM=D?D.filter(x=>!x.sent&&x.miss&&x.miss.length).length:0;
  const go=(k,n,fn)=>{if((k==="let"&&RQ.on)||(XQ.on&&XQ.k===k))return`<span class="mut">növbə gedir…</span>`;if(!n)return`<span style="color:#2e7d32">hamısı göndərilib ✓</span>`;
    const st=rbxSt(k);if(st==="closed")return`<button class="btn sm" type="button" disabled title="Forma bağlıdır">▶ Göndər (${n})</button> <button class="btn ghost sm" type="button" data-rbx-go="${k}" title="Forma bağlı görünür — yenə də açmağa cəhd et">yenə də aç</button>`;
    return`<button class="btn primary sm" type="button" data-rbx-go="${k}" title="Göndərilməmiş qeydlər bir-birinin ardınca açılır">▶ Göndər (${n})</button>`};
  const noHes=`<span class="mut">məlumat Hesabatdan gəlir — Hesabatı bir dəfə açın</span>`;
  /* yeniləmə 97 (istifadəçi): hər sətirdə «Formanı aç» — boş forma (3-cü sətirdə əvvəldən var) */
  const RBX_FK={1:"tl",2:"sd",4:"out",5:"rv",6:"let",7:"aid","+":"rb"};
  const row=(n,t,chip,info,act)=>`<tr><td class="num">${n}</td><td><b>${t}</b></td><td>${chip}</td><td style="font-size:13px">${info}</td><td style="text-align:right;white-space:nowrap">${act}${RBX_FK[n]?` <button class="btn sm" type="button" data-rbx-form="${RBX_FK[n]}" title="Boş formanı açır">Formanı aç</button>`:""}</td></tr>`;
  const dash=`<span class="mut">—</span>`;
  const login=["aid","sd","let"].some(k=>rbxSt(k)==="login")?`<div class="gf-bar" style="display:block;margin:8px 0">«Giriş tələb edir» — RB formanı yalnız icazəli Google hesablarına açıb. Öz gmail-inizi icazəli siyahıya əlavə etmələrini RB-dən xahiş edin; sonra «RB forması» pəncərəsində həmin hesabla bir dəfə daxil olun (giriş yadda qalır).</div>`:"";
  const fx=gfxGet("aid")||gfxGet("sd")||gfxGet("let");
  const setOk=!!(g.kom&&g.iqt&&g.ray&&g.resp&&DB.chair&&g.tel); /* 91: sədr və telefon da (Təlim forması üçün) — boşdursa bölmə açıq durur */
  return`<div class="card"><h2 style="margin:0 0 4px">📤 RB formaları — hamısı bir yerdə</h2>
    <p class="mut" style="margin:0 0 6px;font-size:13px">Qeydlər proqramın «RB forması» pəncərəsində doldurulmuş, bir-birinin ardınca açılır; «Göndər»dən sonra özü «RB ✓» olur.
      Formaların vəziyyəti: ${S?`yoxlanıb ${(d=>`${String(d.getDate()).padStart(2,"0")}.${String(d.getMonth()+1).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`)(new Date(S.at))}`:"hələ yoxlanmayıb"}
      <button class="btn sm" type="button" id="rbxChk"${rbxBusy?" disabled":""}>${rbxBusy?"Yoxlanır…":"⟳ Vəziyyəti yoxla"}</button></p>
    ${xqBarHTML()}${RQ.on?rqBarHTML():""}${login}
    <div class="tbl-wrap"><table class="reg"><thead><tr><th class="num">№</th><th>Hesabat</th><th>Forma</th><th>Qeydlər</th><th></th></tr></thead><tbody>
    ${(()=>{const T=tlItems(),tU=T.filter(x=>!x.sent).length,tM=T.filter(x=>!x.sent&&x.miss.length).length,tL=T.filter(x=>!x.sent&&x.lack.length).length;
      return row(1,"Təlim, kurs, seminarlarda iştirak",rbxChip("tl"),`${(DB.trainings||[]).length} təlim · ${T.length} iştirakçı · göndərilməyib: <b>${tU}</b>${tM?` · <span style="color:#b3261e">${esc(T.find(x=>x.miss.length).miss.join(", "))} yazılmayıb</span>`:""}${tL?` · <span style="color:#8a5300">məlumatı natamam: ${tL}</span>`:""}${!T.length?` · <span class="mut">təlimləri «Tədbirlər planı → Təlimlər»də yazın</span>`:""}${rbxSentHTML("tl")}`,
        `${go("tl",tU)} <button class="btn sm" type="button" id="rbxTlList">Təlimlər</button>`)})()}
    ${row(2,"Sosial Dəstək reyestri",rbxChip("sd"),D?`${D.length} tədbir · göndərilməyib: <b>${dU}</b>${dM?` · <span style="color:#b3261e">şəxs sayı yoxdur: ${dM}</span>`:""}${rbxSentHTML("sd")}`:noHes,
      `${dM?`<button class="btn sm" type="button" id="rbxSdFix" title="Hesabatda açılır">✎ Şəxs sayını yaz (${dM})</button> `:""}${D?go("sd",dU):""} <button class="btn sm" type="button" data-rbx-hes="sd">Siyahı</button>`)}
    ${(()=>{const G=ghRowHTML();return row(3,"Ümumi hesabatlıq reyestri",rbxChip("gh"),G.info,G.act)})()}
    ${(()=>{const O=outItems(),oU=O.filter(x=>!x.sent).length,oL=O.filter(x=>!x.sent&&x.lack.length).length,nd=outNoDate();
      return row(4,"İşdən azad edilmiş Hİ üzvlərinin reyestri",rbxChip("out"),`01.10.2026-dan sonra xaric olunan: ${O.length} nəfər · göndərilməyib: <b>${oU}</b>${oL?` · <span style="color:#8a5300" title="Formada əl ilə yazılacaq">məlumatı natamam: ${oL}</span>`:""}${!O.length?` · <span class="mut" title="Yeni xaric olunan üzvün kartında «Xaric tarixi»ni yazın — burada görünəcək">yeni xaric olunan yoxdur</span>`:""}${rbxSentHTML("out")}`,
        `${go("out",oU)} <button class="btn sm" type="button" id="rbxOutList">Siyahı</button>`)})()}
    ${(()=>{const V=rvItems(),vU=V.filter(x=>!x.sent).length;
      return row(5,"Rəhbər Vəzifələr Reyestri",rbxChip("rv"),`${V.length} sədr (${DB.chair?"RK sədri + ":""}${V.length-(DB.chair?1:0)} ilk təşkilat) · göndərilməyib: <b>${vU}</b> · <span class="mut" title="Üzvlər → Excel-dən yüklə">«neçə dəfə seçilib», «illər», «son seçilmə tarixi», «iş əsası» — Excel-dən (boşdursa formada yazılır)</span>${rbxSentHTML("rv")}`,
        `${go("rv",vU)} <button class="btn sm" type="button" id="rbxRvList">İlk təşkilatlar</button>`)})()}
    ${row(6,"Təşkilat və Vətəndaş müraciətləri",rbxChip("let"),`${letAll().length} sənəd · göndərilməyib: <b>${lU}</b>${rbxSentHTML("let")}`,`${go("let",lU)}`)}
    ${row(7,"Maddi yardım hesabatı",rbxChip("aid"),A?`${A.length} nəfər · göndərilməyib: <b>${aU}</b>${rbxSentHTML("aid")}`:noHes,`${A?go("aid",aU):""} <button class="btn sm" type="button" data-rbx-hes="aid">Siyahı</button>`)}
    ${row("+","Seçkili Orqanların Reyestri",rbxChip("rb"),`${(()=>{const I=DB.bodies.filter(rbInForm),X=DB.bodies.filter(b=>!rbInForm(b));return`${I.reduce((a,b)=>a+(b.people||[]).length,0)} nəfər (${I.length} orqan)${X.length?` <span class="mut" title="RB formasının orqanlar siyahısında yoxdur — göndərilmir">· formada yoxdur: ${esc(X.map(b=>b.name).join(", "))}</span>`:""}`})()} · göndərilməyib: <b>${bU}</b>${rbxSentHTML("rb")}`,`${go("rb",bU)} <button class="btn sm" type="button" id="rbxBodies" title="Komitə və komissiyaların tərkibi">Komitə və komissiyalar</button>`)}
    </tbody></table></div>
    <div style="margin-top:10px;font-size:13px"><b>Digər formalar:</b> MİHİ — Vahid Hesabat Forması ${rbxChip("vahid")} <button class="btn sm" type="button" id="rbxVahid">Formanı aç</button>
      · Facebook (fəaliyyət) forması <button class="btn sm" type="button" id="rbxFb">Formanı aç</button></div></div>
  <div class="card"><details class="gf" id="gfAyar"${setOk?"":" open"}><summary><b>RB forma ayarları</b> — komitə, iqtisadi rayon, rayon, cavabdeh şəxs ${setOk?`<span style="color:#2e7d32">✓</span>`:`<span style="color:#b3261e">(doldurun)</span>`}</summary>
      <div class="fld"><label for="g-kom">Rayon / şəhər komitəsi</label><select id="g-kom">${gopt(GFO.KOM,g.kom)}</select></div>
      <div class="row2"><div class="fld"><label for="g-iqt">İqtisadi rayon</label><select id="g-iqt">${gopt(GFO.IQT,g.iqt)}</select></div>
        <div class="fld"><label for="g-ray">Rayon / şəhər</label><select id="g-ray">${gopt(GFO.RAY,g.ray)}</select></div></div>
      <div class="fld"><label for="g-resp">Cavabdeh şəxs / icraçı (A.S.A.)</label><input id="g-resp" value="${esc(g.resp)}"></div>
      <div class="row2"><div class="fld"><label for="g-chair">Rayon komitəsinin sədri (A.S.A.)</label><input id="g-chair" value="${esc(DB.chair||"")}"><span class="help">Parametrlərdəki «Sədr» ilə eynidir</span></div>
        <div class="fld"><label for="g-tel">Sədrin əlaqə nömrəsi</label><input id="g-tel" value="${esc(g.tel||"")}" placeholder="05xxxxxxxx"></div></div>
      <div class="fld"><label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="g-ext"${gfExtOn()?" checked":""} style="width:auto"> RB formalarını adi brauzerdə aç (Google hesabı ilə)</label>
        <span class="help">Tövsiyə: İŞARƏSİZ — forma proqramın öz pəncərəsində açılır, göndərmə özü tanınır, növbəti özü açılır (Google girişi lazım deyil: e-poçt RB-yə getmir). İşarəli: brauzerdə bu hesabla açılır, hər formadan sonra proqramda «Göndərdim → növbəti» basmaq lazımdır.</span></div>
      <div class="fld"><label for="g-acc">Google hesabı (RB formaları üçün)</label><input id="g-acc" value="${esc(gfAcc())}" placeholder="${esc(GF_ACC_DEF)}"></div>
      <div class="form-actions"><button class="btn primary" type="button" id="gSave">Yadda saxla</button></div></details>
    <details class="gf" id="gfxBox"${GXS.open?" open":""} style="margin-top:10px"><summary><b>Formaların linkləri</b> — Vahid Hesabat Formasından avtomatik götürülür ${GXV.at?`<span class="mut">(son yoxlama ${dmy(GXV.at)})</span>`:""}</summary>${gxVahidHTML()}</details></div>`}
function bindRbf(){const S=lsJ("ht_gfstat",null);if(HAS_API&&window.api.formRead&&!rbxBusy&&(!S||Date.now()-Date.parse(S.at)>3600e3))setTimeout(rbxCheck,50);
  /* yeniləmə 73: Vahid formadan linklər 6 saatda bir özü yoxlanır */
  try{const T=+(localStorage.getItem("ht_gxauto")||0);if(HAS_API&&window.api.formRead&&!GXV.busy&&Date.now()-T>6*3600e3){localStorage.setItem("ht_gxauto",String(Date.now()));setTimeout(()=>gxVahidCheck(true),400)}}catch(e){}
  bindGh(); /* yeniləmə 93: yeni «Ümumi hesabatlıq reyestri» */
  $$("[data-rbx-form]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.rbxForm;gfOpenUrl(k==="rb"?((DB.rbForm&&DB.rbForm.url)||RB_FORM):`https://docs.google.com/forms/d/${gfxId(k)}/viewform?usp=pp_url`)}));
  $("#rbxChk")?.addEventListener("click",rbxCheck);
  $("#rbxOutNo")?.addEventListener("click",()=>{if(!gfCfg().kom){toast("Əvvəlcə «RB forma ayarları»nda rayon komitəsini seçin");return}
    if(outList().length&&!confirm(`Bu il ${outList().length} nəfər xaric olunub. Yenə də «Xeyr» cavabı ilə açılsın?`))return;gfOpenUrl(rbxUrl("out",[[1485710170,""],[2106465526,"Xeyr"]]))});
  $("#rbxTlList")?.addEventListener("click",()=>{UI.tab="trainings";render();window.scrollTo(0,0)});$("#rbxRvList")?.addEventListener("click",()=>{UI.tab="orgs";render();window.scrollTo(0,0)});
  $("#rbxTlNo")?.addEventListener("click",()=>{const g=gfCfg();if(!g.kom||!DB.chair||!g.tel){toast("Əvvəlcə «RB forma ayarları»nda komitəni, sədrin adını və əlaqə nömrəsini yazın");gfAyarOpen();return}
    if(tlItems().length&&!confirm(`Proqramda ${(DB.trainings||[]).length} təlim yazılıb. Yenə də «Xeyr» cavabı ilə açılsın?`))return;gfOpenUrl(rbxUrl("tl",[[1699861456,""],[1130563132,DB.chair],[1557149711,g.tel],[1867230415,"Xeyr"]]))});
  $("#rbxOutList")?.addEventListener("click",()=>{UI.tab="mem";if(UI.mem)UI.mem.view="out";render();window.scrollTo(0,0)});
  $$("[data-rbx-go]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.rbxGo;if(k==="let"){if(XQ.on)xqEnd(false);LS.st="";LS.q="";rqStart()}else xqStart(k)}));
  $$("[data-rbx-hes]").forEach(b=>b.addEventListener("click",()=>hesGo(b.dataset.rbxHes)));
  $("#rbxSdFix")?.addEventListener("click",()=>hesGo("sdfix"));
  rbxSentBind();
  $("#rbxBodies")?.addEventListener("click",()=>{UI.tab="bodies";render();window.scrollTo(0,0)});
  $("#rbxVahid")?.addEventListener("click",()=>gfOpenUrl(gxVahid().replace(/\?.*$/,"")+"?usp=pp_url"));
  $("#rbxFb")?.addEventListener("click",()=>gfOpenUrl(RBX_FB));
  $("#rbxLetNo")?.addEventListener("click",()=>{const d=new Date(),m0=new Date(d.getFullYear(),d.getMonth()-1,1),iso=`${m0.getFullYear()}-${String(m0.getMonth()+1).padStart(2,"0")}-01`;
    if(letAll().some(x=>(x.date||"")>=iso)&&!confirm("Bu və keçən ay qeydə alınmış sənədlər var. Yenə də «Xeyr» cavabı ilə açılsın?"))return;
    gfOpenUrl(gfLink([[1261436718,gfCfg().kom],[541207369,"Xeyr"]]))});
  $("#xqSent")?.addEventListener("click",xqSent);$("#xqRe")?.addEventListener("click",xqOpen);$("#xqSkip")?.addEventListener("click",()=>{XQ.i++;xqOpen()});$("#xqStop")?.addEventListener("click",()=>xqEnd(false));
  $("#rqSent")?.addEventListener("click",rqSent);$("#rqRe")?.addEventListener("click",()=>{RQ.i=Math.min(RQ.i,RQ.ids.length);rqOpen()});
  $("#rqSkip")?.addEventListener("click",()=>{RQ.i++;rqOpen()});$("#rqStop")?.addEventListener("click",()=>rqEnd(false));
  gfxBind();$("#gSave").onclick=()=>{DB.gf={kom:$("#g-kom").value,iqt:$("#g-iqt").value,ray:$("#g-ray").value,resp:normName($("#g-resp").value),tel:normName($("#g-tel").value).replace(/\s+/g,"")};DB.chair=normName($("#g-chair").value);DB.gfExt=!!$("#g-ext").checked;{const a=$("#g-acc").value.trim();DB.gfAcc=a&&a!==GF_ACC_DEF?a:undefined}commit("RB forma ayarları yadda saxlandı")}}
window.addEventListener("storage",e=>{if((e.key==="hm_rbq"||e.key==="ht_gfstat")&&UI.tab==="rbf"&&!XQ.on&&!RQ.on)render()});
/* ---- yeniləmə 68: RB formalarının vəziyyəti (açıq / bağlı / giriş tələb edir) — Hesabatın «RB hesabat formaları» mərkəzi üçün.
   Hesabat localStorage «ht_gfstat_req» yazır → burada yoxlanır (formRead yalnız əsas pəncərədədir) → nəticə «ht_gfstat». EXE lazım deyil. */
let gfStatBusy=false;
async function gfStatCheck(){if(gfStatBusy||!HAS_API||!window.api.formRead)return;gfStatBusy=true;
  const U={vahid:gxVahid(),let:`https://docs.google.com/forms/d/${gfxId("let")}/viewform`,aid:`https://docs.google.com/forms/d/${gfxId("aid")}/viewform`,
    sd:`https://docs.google.com/forms/d/${gfxId("sd")}/viewform`,gh:`https://docs.google.com/forms/d/${gfxId("gh")}/viewform`,out:`https://docs.google.com/forms/d/${gfxId("out")}/viewform`,tl:`https://docs.google.com/forms/d/${gfxId("tl")}/viewform`,rv:`https://docs.google.com/forms/d/${gfxId("rv")}/viewform`,rb:(DB.rbForm&&DB.rbForm.url)||RB_FORM},f={};
  try{for(const k of Object.keys(U)){const r=await window.api.formRead(U[k]).catch(()=>({ok:false,reason:"net"}));let st;
      if(r&&r.ok){let d=null;try{d=JSON.parse(r.data)}catch(e){}st=gxItems(d).length||k==="vahid"&&gxLinks(d).length?"open":"closed"}
      else st=!r?"net":r.reason==="login"?"login":r.reason==="net"?"net":"closed";
      f[k]={st}}
    localStorage.setItem("ht_gfstat",JSON.stringify({at:new Date().toISOString(),f}))}catch(e){}
  finally{gfStatBusy=false}}
window.addEventListener("storage",e=>{if(e.key==="ht_gfstat_req"&&e.newValue)gfStatCheck()});
/* yeniləmə 92: Hesabatdakı «📋 MİHİ RK-idarəetmə» düyməsi (köhnə EXE) — əsas pəncərə özünü önə gətirir */
window.addEventListener("storage",e=>{if(e.key==="ht_gomain"&&e.newValue)try{window.focus()}catch(x){}});
load();letMigrate46();letMigrate46b();rbMig82();chMig83();ghMig93();ghMig96();if(letAidSync())persist();else letBridgeOut();letSyncMsg="";render();
/* Hesabat pəncərəsindən qayıdanda maddi yardımlar ərizələrə köçürülür */
window.addEventListener("focus",()=>{try{letSyncNow()}catch(e){}});
/* yeniləmə hazır olanda zolaq göstərilir; düymə ilə proqram bağlanmadan yenilənir (yadda saxlanmamış forma itə bilər) */
if(HAS_API&&window.api.onUiUpdated)window.api.onUiUpdated(v=>{let b=$("#updBar");if(!b){b=document.createElement("div");b.id="updBar";b.className="upd-bar";b.style.cssText="position:sticky;top:0;z-index:70;background:#B45309;color:#fff;border-bottom:0;padding:10px 14px;font-size:15px;font-weight:600;box-shadow:0 3px 12px rgba(0,0,0,.3)";document.body.prepend(b)}
  b.innerHTML=`Proqramın yeni versiyası hazırdır. Formada yazdıqlarınızı yadda saxlayın və <button class="btn" type="button" id="updGo" style="background:#fff;color:#B45309;border-color:#fff;font-weight:700">Yenilə</button>`;$("#updGo").onclick=()=>window.api.uiReload()});
/* proqram yeni versiya ilə açılanda (zolaq görünməsə də) bu barədə qısa xəbər verilir */
if(HAS_API)setTimeout(()=>{try{const k="ht_ui_seen",o=localStorage.getItem(k);if(o!==String(UI_VER)){localStorage.setItem(k,String(UI_VER));toast(`Proqram yeniləndi: yeniləmə ${UI_VER}`)}}catch(e){}},800);
