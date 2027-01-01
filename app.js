'use strict';
const CHAPTERS=[
 ['Konsep Dasar Statistika','Populasi, parameter, jenis data, skala dan struktur data.',0],
 ['Statistika Deskriptif','Pemusatan, penyebaran, posisi, pencilan dan ukuran relatif.',0],
 ['Teori Probabilitas','Peluang bersyarat, Bayes, kejadian independen, kombinatorik.',0],
 ['Distribusi Probabilitas','Binomial, Poisson, normal, distribusi sampling dan CLT.',0],
 ['Metodologi Penelitian & Survei','Desain, definisi operasional, populasi sasaran, cakupan dan bias.',1],
 ['Teknik Sampling','SRS, sistematik, stratifikasi, klaster, alokasi dan bobot.',2],
 ['Kuesioner & Pengumpulan Data','Instrumen, validitas, reliabilitas, moda dan nonrespons.',2],
 ['Pengolahan Data Statistik','Editing, coding, validasi, data cleaning, imputasi, ETL.',3],
 ['Estimasi Parameter','Estimasi titik, interval kepercayaan, standard error.',4],
 ['Pengujian Hipotesis','Uji t, Z, chi-square, ANOVA, p-value dan kesalahan pengujian.',4],
 ['Korelasi & Regresi','Asosiasi, koefisien, R², residual dan asumsi.',4],
 ['Diseminasi & Penyajian Data','Visualisasi, metadata, kualitas publikasi dan kerahasiaan.',5],
 ['Kelembagaan & Proses Statistik BPS','GSBPM, statistik dasar/sektoral, standar data dan metadata.',1],
 ['Indikator Ekonomi, Sosial & Penduduk','IHK, PDRB, kemiskinan, pengangguran, TPAK dan Gini.',4]
];
const PACKAGE_SIZE=100, PACKAGE_MINUTES=90;
const COMP=['Statistik Dasar','Persiapan Kegiatan Statistik','Pengumpulan Data','Pengolahan Data','Analisis Data Statistik','Diseminasi Hasil Statistik'];
const MATERIAL=window.SKB_MATERIAL||{chapters:[],summary:'',sources:''};
const TEST=window.SKB_BANK||[], DRILL=window.SKB_DRILL||[], ALL=[...TEST,...DRILL], LEGACY=window.SKB_LEGACY||[], BY_ID=Object.fromEntries([...ALL,...LEGACY].map(q=>[q.id,q]));
const KEY='skb-statistisi-v1';let storageFailed=false;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){storageFailed=true;return {}}}
let DB=Object.assign({theme:'light',history:[],active:null,bookmarks:[],font:18},load());
if(!Array.isArray(DB.studyDone))DB.studyDone=[];if(!Array.isArray(DB.history))DB.history=[];if(!Array.isArray(DB.bookmarks))DB.bookmarks=[];
if(DB.active&&(!Array.isArray(DB.active.ids)||!DB.active.ids.every(id=>BY_ID[id])))DB.active=null;
let studyId=1,studyQuery='';
let view='home',filter='all',drawer=false,reviewId=null,lastQ=null,bankState={source:'drill',chapter:0,query:'',page:1,bookmarked:false},timerHandle;
const app=document.getElementById('app'), modalRoot=document.getElementById('modal-root');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mathText(value){
 let out=esc(value);
 const re=/\[\[([^\[\]]*?)::([^\[\]]*?)\]\]/g;
 for(let i=0;i<12;i++){const next=out.replace(re,(_,a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>');if(next===out)break;out=next;}
 return out;
}
const packageStages=['Fondasi–Menengah','Menengah','Menengah–Sulit','Menengah–Sulit'];
function stageInfo(i){const counts={Fondasi:0,Menengah:0,Sulit:0};TEST.slice(i*100,i*100+100).forEach(q=>counts[q.level||'Fondasi']++);return counts.Fondasi+' fondasi · '+counts.Menengah+' menengah'+(counts.Sulit?' · '+counts.Sulit+' sulit':'');}
const letter=i=>'ABCDE'[i], countAnswers=s=>Object.keys(s.answers||{}).length, percent=(a,b)=>b?Math.round(100*a/b):0, date=t=>new Date(t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){storageFailed=true}}
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.style.display='block';clearTimeout(el._timer);el._timer=setTimeout(()=>el.style.display='none',3200)}
function applyTheme(){document.documentElement.dataset.theme=DB.theme==='dark'?'dark':'light';document.getElementById('theme').textContent=DB.theme==='dark'?'☀ Terang':'☽ Gelap';document.documentElement.style.setProperty('--qsize',(Number(DB.font)||18)+'px')}
function toggleTheme(){DB.theme=DB.theme==='dark'?'light':'dark';save();applyTheme()}
function closeModal(){modalRoot.innerHTML='';document.removeEventListener('keydown',escapeModal)}
function escapeModal(e){if(e.key==='Escape')closeModal()}
function modal(title,body,actions,pray=false){modalRoot.innerHTML='<div class="modal-overlay"><section role="dialog" aria-modal="true" aria-label="'+esc(title)+'" class="modal '+(pray?'pray':'')+'">'+(pray?'<div class="prayer-icon">✦</div>':'')+'<h2>'+esc(title)+'</h2>'+body+'<div class="row" id="modal-actions"></div></section></div>';const root=document.getElementById('modal-actions');for(const a of actions){const b=document.createElement('button');b.className='btn '+(a.cls||'');b.textContent=a.label;b.onclick=()=>{closeModal();if(a.fn)a.fn()};root.append(b)}document.addEventListener('keydown',escapeModal);root.querySelector('button:last-child')?.focus()}
function prayer(fn,initial=false){modal('Sebelum memulai, mari berdoa','<p>Luangkan waktu sejenak untuk berdoa sesuai agama dan keyakinan Anda. Semoga dimudahkan, diberi ketenangan, dan mendapatkan hasil terbaik. Aamiin.</p><p class="small">'+(initial?'Semangat belajar!':'Timer baru dimulai setelah Anda memilih Mulai.')+'</p>',[{label:'Belum',fn:()=>modal('Ayo berdoa dulu','<p>Tarik napas sebentar. Berdoalah dengan tenang sebelum belajar.</p>',[{label:'Sudah berdoa',cls:'primary',fn}],true)},{label:initial?'Sudah, masuk':'Sudah berdoa, mulai',cls:'primary',fn}],true)}
function go(page){closeModal();view=page;drawer=false;filter='all';lastQ=null;render();window.scrollTo({top:0,behavior:'instant'})}
function resume(){if(DB.active){view='exam';filter='all';drawer=false;lastQ=null;render()}}
function render(){document.body.classList.toggle('exam',view==='exam');app.classList.toggle('exam-wrap',view==='exam');document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===view||(view==='exam'&&b.dataset.page===(DB.active?.mode==='drill'?'drill':'packages'))));if(view==='exam'){renderExam();return}const pages={home:home,materi:materiPage,packages:packages,drill:drill,custom:custom,history:historyPage,bank:bank,result:resultPage};app.innerHTML=(pages[view]||home)()}
function head(title,sub){return '<div class="heading"><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div>'}
function bar(a,b){return '<div class="progress"><div style="width:'+percent(a,b)+'%"></div></div>'}
function stat(label,value,sub){return '<div class="card metric"><span class="muted small">'+label+'</span><div class="big">'+value+'</div><span class="small muted">'+sub+'</span></div>'}
function activeCard(){const s=DB.active;if(!s)return '';return '<div class="card row" style="margin-bottom:16px"><div><span class="tag accent">Sesi berlangsung</span><h3 style="margin-top:5px">'+esc(s.title)+'</h3><p class="small muted">'+countAnswers(s)+' / '+s.ids.length+' dijawab · '+(s.mode==='drill'?'Drill':'Timer tetap berjalan')+'</p></div><button class="btn primary" onclick="resume()">Lanjutkan →</button></div>'}
function home(){const h=DB.history,done=h.reduce((n,x)=>n+x.ids.length,0),correct=h.reduce((n,x)=>n+x.correct,0);return activeCard()+'<section class="card hero"><div><div class="eyebrow">PERSIAPAN SKB CPNS</div><h1>Statistisi Ahli Pertama</h1><p>Latihan kompetensi teknis BPS, pahami metode statistik, dan ukur kesiapan Anda melalui simulasi berbasis komputer.</p><button class="btn" onclick="go(\'packages\')">Mulai tryout →</button></div><div class="hero-stat"><div class="big">'+(TEST.length+DRILL.length)+'</div><p>Soal dengan pembahasan</p><div class="big" style="margin-top:16px">14</div><p>Bab pembelajaran</p></div></section><section class="section grid four">'+stat('Paket tryout',Math.floor(TEST.length/PACKAGE_SIZE),'100 soal per paket')+stat('Bank drill',DRILL.length,'14 bab')+stat('Sesi selesai',h.length,'Riwayat tersimpan')+stat('Akurasi latihan',done?percent(correct,done)+'%':'—',done?correct+' benar dari '+done:'Belum ada hasil')+'</section><section class="section"><div class="row"><h2>Mode belajar</h2></div><div class="grid three">'+modeCard('◷','Tryout CAT','Simulasi dengan timer, tanpa pembahasan selama ujian.','packages','Lihat paket')+modeCard('▤','Drill per bab','Latihan konsep, perhitungan, dan studi kasus dengan umpan balik.','drill','Pilih bab')+modeCard('⚙','Latihan kustom','Susun materi, jumlah soal, dan durasi sesuai kebutuhan.','custom','Atur latihan')+'</div></section><section class="section"><div class="card study-home"><div><span class="tag accent">Modul belajar</span><h2 style="margin:8px 0 4px">Materi SKB · 14 bab</h2><p class="muted">Konsep, rumus, contoh soal, jebakan, dan uji pemahaman. '+DB.studyDone.length+'/14 bab ditandai selesai.</p></div><button class="btn primary" onclick="go(\'materi\')">Baca materi →</button></div></section><section class="section"><div class="row"><h2>Kompetensi SKB</h2><button class="btn sm" onclick="go(\'drill\')">14 bab →</button></div><div class="grid three">'+COMP.map((c,i)=>'<div class="card"><div class="code">'+(i===0?'KEMAMPUAN UMUM':'KEMAMPUAN KHUSUS')+'</div><h3 style="margin:6px 0 9px">'+esc(c)+'</h3><p class="small muted">'+CHAPTERS.filter(ch=>ch[2]===i).length+' bab · '+ALL.filter(q=>CHAPTERS[q.chapter-1][2]===i).length+' soal</p></div>').join('')+'</div></section><p class="notice section">Acuan materi pokok SKB CAT 2024 (Surat Menteri PANRB B/5457/M.SM.01.00/2024) dan referensi kompetensi BPS 2024. Ini aplikasi latihan independen, bukan CAT resmi BKN/BPS. Durasi dan skema skor simulasi dapat berbeda dari seleksi resmi.</p>'+(storageFailed?'<p class="notice">Penyimpanan browser tidak tersedia; progres mungkin hilang saat halaman ditutup.</p>':'')}
function modeCard(icon,title,desc,page,btn){return '<div class="card mode"><span class="mode-symbol">'+icon+'</span><h3 class="card-title">'+title+'</h3><p>'+desc+'</p><button class="btn" onclick="go(\''+page+'\')">'+btn+' →</button></div>'}
function packages(){const n=Math.floor(TEST.length/PACKAGE_SIZE);return head('Tryout CAT','Simulasi teknis Statistisi Ahli Pertama · tanpa jawaban terlihat sampai selesai.')+activeCard()+'<div class="notice" style="margin-bottom:16px">Format latihan: 100 soal, 90 menit, benar +5 dan salah/kosong 0. Ini pengaturan simulasi, bukan ketentuan resmi SKB.</div><div class="grid three">'+Array.from({length:n},(_,i)=>{const h=DB.history.filter(x=>x.package===i+1&&x.ids.length===PACKAGE_SIZE&&x.bankRevision===2);return '<div class="card stack"><div class="row"><span class="tag accent">CAT</span><span class="tag">'+(h.length?h.length+' kali dikerjakan':'Belum dikerjakan')+'</span></div><h2>Paket '+String(i+1).padStart(2,'0')+'</h2><p class="muted">100 soal · 90 menit · 6 kompetensi</p><span class="tag accent">'+packageStages[Math.floor(i/5)]+'</span><p class="small muted">'+stageInfo(i)+'</p>'+(h.length?'<p class="small">Nilai terbaik '+Math.max(...h.map(x=>x.score))+'/100</p>':'')+'<button class="btn primary" onclick="startPackage('+i+')">Mulai simulasi →</button></div>'}).join('')+'</div>'+(n?'':'<div class="card empty">Bank paket belum tersedia.</div>')}
function sortQs(qs){return qs.slice().sort((a,b)=>(CHAPTERS[a.chapter-1][2]-CHAPTERS[b.chapter-1][2])||(a.chapter-b.chapter))}
function startPackage(i){const qs=TEST.slice(i*PACKAGE_SIZE,(i+1)*PACKAGE_SIZE);if(qs.length!==PACKAGE_SIZE)return toast('Paket tidak lengkap.');requestStart({title:'Tryout CAT Paket '+String(i+1).padStart(2,'0'),mode:'cat',minutes:PACKAGE_MINUTES,package:i+1,bankRevision:2},sortQs(qs))}
function drill(){return head('Drill per bab','1.400 soal terpisah dari Tryout CAT. Pilih level mudah untuk fondasi atau menengah untuk penerapan konsep.')+activeCard()+'<div class="grid three">'+CHAPTERS.map((ch,i)=>{const qs=DRILL.filter(q=>q.chapter===i+1),attempts=DB.history.filter(h=>h.mode==='drill'&&h.chapter===i+1);return '<div class="card chapter-card"><div class="row"><span class="code">BAB '+String(i+1).padStart(2,'0')+'</span><span class="tag">'+qs.length+' soal</span></div><h3>'+esc(ch[0])+'</h3><p class="small muted">'+esc(ch[1])+'</p><div class="small muted">'+(attempts.length?'Terbaik '+Math.max(...attempts.map(x=>x.score))+'%':'Belum dilatih')+'</div><div class="drill-levels">'+['Mudah','Menengah','Semua'].map(l=>'<button class="btn sm '+(l==='Semua'?'primary':'')+'" onclick="startDrill('+(i+1)+',\''+l+'\')">'+l+' '+(l==='Semua'?qs.length:qs.filter(q=>q.level===l).length)+'</button>').join('')+'</div></div>'}).join('')+'</div>'}
function startDrill(ch,level='Semua'){requestStart({title:'Drill · '+CHAPTERS[ch-1][0]+(level==='Semua'?'':' · '+level),mode:'drill',minutes:0,chapter:ch,level},DRILL.filter(q=>q.chapter===ch&&(level==='Semua'||q.level===level)))}
function custom(){return head('Latihan Kustom','Pilih sendiri cakupan latihan dan durasi.')+activeCard()+'<div class="card"><div class="controls"><label class="control">Sumber bank<select id="c-source" onchange="customCount()"><option value="drill">Bank drill</option><option value="test">Bank tryout</option></select></label><label class="control">Jenis sesi<select id="c-mode" onchange="customCount()"><option value="drill">Drill — pembahasan langsung</option><option value="cat">Simulasi — pembahasan akhir</option></select></label><label class="control">Jumlah soal<input type="number" id="c-count" min="1" value="20" max="42"></label><label class="control">Durasi simulasi (menit)<input type="number" id="c-min" min="1" max="360" value="30" disabled></label></div><div class="row section"><h3>Pilih bab</h3><div><button class="btn sm" onclick="toggleChapters(true)">Semua</button> <button class="btn sm" onclick="toggleChapters(false)">Kosongkan</button></div></div><div class="check-grid">'+CHAPTERS.map((ch,i)=>'<label class="check"><input class="c-ch" type="checkbox" value="'+(i+1)+'" checked onchange="customCount()"> '+esc(ch[0])+'</label>').join('')+'</div><div class="row"><span id="c-available" class="small muted">42 soal tersedia</span><button class="btn primary" onclick="startCustom()">Mulai latihan →</button></div></div>'}
function toggleChapters(v){document.querySelectorAll('.c-ch').forEach(el=>el.checked=v);customCount()}
function customPool(){const ch=new Set([...document.querySelectorAll('.c-ch:checked')].map(e=>+e.value));return (document.getElementById('c-source').value==='drill'?DRILL:TEST).filter(q=>ch.has(q.chapter))}
function customCount(){const n=customPool().length;const input=document.getElementById('c-count');input.max=n;document.getElementById('c-min').disabled=document.getElementById('c-mode').value==='drill';document.getElementById('c-available').textContent=n+' soal tersedia';if(+input.value>n&&n)input.value=n}
function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startCustom(){const n=+document.getElementById('c-count').value, min=+document.getElementById('c-min').value,mode=document.getElementById('c-mode').value,pool=customPool();if(!Number.isInteger(n)||n<1||n>pool.length)return toast('Masukkan jumlah soal yang valid.');if(mode==='cat'&&(!Number.isInteger(min)||min<1||min>360))return toast('Durasi harus 1–360 menit.');requestStart({title:'Latihan Kustom',mode,minutes:mode==='cat'?min:0},sortQs(shuffled(pool).slice(0,n)))}
function requestStart(meta,qs){if(!qs.length)return toast('Soal belum tersedia.');const prepare=()=>prayer(()=>begin(meta,qs));if(DB.active)modal('Ganti sesi aktif?','<p>Progres sesi aktif belum selesai dan akan diganti jika Anda memulai sesi baru.</p>',[{label:'Batal'},{label:'Ganti sesi',cls:'danger',fn:prepare}]);else prepare()}
function begin(meta,qs){const t=Date.now();DB.active={...meta,id:'s-'+t,ids:qs.map(q=>q.id),answers:{},checked:{},flags:{},index:0,start:t,end:meta.minutes?t+meta.minutes*60000:null,navScroll:0};save();resume()}
function remaining(s){return s.end?Math.max(0,Math.ceil((s.end-Date.now())/1000)):Math.floor((Date.now()-s.start)/1000)}
function formatTime(n){const min=Math.floor(n/60),sec=n%60;return String(min).padStart(2,'0')+':'+String(sec).padStart(2,'0')}
function tick(){const s=DB.active;if(!s)return;if(s.end&&Date.now()>=s.end){finish(true);return}const el=document.getElementById('clock');if(el&&view==='exam'){const n=remaining(s);el.textContent='◷ '+formatTime(n);el.classList.toggle('low',!!s.end&&n<300)}}
function renderExam(){const s=DB.active;if(!s){go('home');return}const oldNav=document.getElementById('navscroll'),oldQ=document.getElementById('question-scroll');if(oldNav)s.navScroll=oldNav.scrollTop;const keepQ=lastQ===s.index?oldQ?.scrollTop||0:0,q=BY_ID[s.ids[s.index]],n=s.ids.length,answered=countAnswers(s),chosen=s.answers[q.id],checked=s.checked[q.id];lastQ=s.index;
 const groups=COMP.map((c,k)=>{const idx=s.ids.map((id,i)=>({id,i})).filter(({id})=>CHAPTERS[BY_ID[id].chapter-1][2]===k);if(!idx.length)return '';const visible=idx.filter(({id})=>filter==='all'||(filter==='empty'&&s.answers[id]===undefined)||(filter==='answered'&&s.answers[id]!==undefined)||(filter==='flag'&&s.flags[id]));if(!visible.length)return '';return '<div class="navgroup"><div class="row"><span>'+esc(c)+'</span><span class="muted">'+idx.filter(({id})=>s.answers[id]!==undefined).length+'/'+idx.length+'</span></div><div class="nums">'+visible.map(({id,i})=>'<button aria-label="Soal '+(i+1)+'" class="num '+(s.answers[id]!==undefined?'answered ':'')+(s.flags[id]?'flagged ':'')+(s.index===i?'current':'')+'" onclick="jump('+i+')">'+(i+1)+'</button>').join('')+'</div></div>'}).join('');
 app.innerHTML='<section class="card exam-head"><div class="left"><h2>'+esc(s.title)+'</h2><span class="small muted">'+answered+'/'+n+' terisi</span></div><div class="row"><button class="btn mobile-only" onclick="showDrawer(true)">Nomor</button><span id="clock" class="clock">◷ '+formatTime(remaining(s))+'</span><button class="btn danger" onclick="askFinish()">Selesai</button></div></section>'+bar(answered,n)+'<div class="exam-grid"><section class="card qpanel"><div class="qheader row"><div class="qheadtags"><span class="tag">No. '+(s.index+1)+' / '+n+'</span><span class="tag accent">SKB</span><span class="tag">'+esc(CHAPTERS[q.chapter-1][0])+(s.mode==='drill'&&q.level?' · '+esc(q.level):'')+'</span></div><div class="row"><button class="btn sm" onclick="resize(-1)" aria-label="Kecilkan teks">A−</button><button class="btn sm" onclick="resize(1)" aria-label="Besarkan teks">A+</button><button class="btn sm" onclick="bookmark(\''+q.id+'\')" aria-label="Simpan soal">'+(DB.bookmarks.includes(q.id)?'★':'☆')+'</button></div></div><div id="question-scroll" class="question-scroll"><p class="question">'+mathText(q.question)+'</p><div class="options">'+q.options.map((o,i)=>'<button class="option '+(chosen===i?'chosen ':'')+(checked&&i===q.answer?'correct ':'')+(checked&&chosen===i&&i!==q.answer?'incorrect':'')+'" onclick="answer('+i+')" '+(checked?'disabled':'')+' aria-pressed="'+(chosen===i)+'"><span class="letter">'+letter(i)+'</span><span class="text">'+mathText(o)+'</span></button>').join('')+'</div>'+(s.mode==='drill'?(checked?'<div class="explain"><h3 style="color:var(--'+(chosen===q.answer?'ok':'bad')+')">'+(chosen===q.answer?'Jawaban benar':'Jawaban belum tepat')+' · '+letter(q.answer)+'</h3><p>'+mathText(q.explanation)+'</p></div>':'<button class="btn primary" style="margin-top:14px" onclick="checkAnswer()" '+(chosen===undefined?'disabled':'')+'>Periksa jawaban</button>'):'')+'</div><div class="qfooter"><button class="btn" onclick="jump('+(s.index-1)+')" '+(s.index===0?'disabled':'')+'>← Sebelumnya</button><div class="row"><button class="btn '+(s.flags[q.id]?'danger':'')+'" onclick="flag()">'+(s.flags[q.id]?'✓ Ragu-ragu':'? Ragu-ragu')+'</button><button class="btn primary" onclick="'+(s.index===n-1?'askFinish()':'jump('+(s.index+1)+')')+'">'+(s.index===n-1?'Selesai':'Selanjutnya →')+'</button></div></div></section><div class="drawerShade '+(drawer?'open':'')+'" onclick="showDrawer(false)"></div><aside class="card navpanel '+(drawer?'open':'')+'"><div class="navhead"><div class="row"><h3>Navigasi Soal ('+answered+'/'+n+')</h3><button class="btn sm mobile-only" onclick="showDrawer(false)">Tutup</button></div>'+bar(answered,n)+'<div class="filters">'+[['all','Semua'],['empty','Kosong'],['answered','Terjawab'],['flag','Ragu']].map(([v,label])=>'<button class="filter '+(filter===v?'active':'')+'" onclick="setFilter(\''+v+'\')">'+label+'</button>').join('')+'</div></div><div class="navscroll" id="navscroll">'+(groups||'<div class="empty">Tidak ada nomor.</div>')+'</div><div class="navlegend">● Terjawab &nbsp; · &nbsp; <span style="color:var(--warn)">● Ragu-ragu</span> &nbsp; · &nbsp; Outline: aktif</div></aside></div>';
 const nav=document.getElementById('navscroll');nav.scrollTop=s.navScroll||0;nav.addEventListener('scroll',()=>{s.navScroll=nav.scrollTop},{passive:true});document.getElementById('question-scroll').scrollTop=keepQ;tick();
}
function jump(i){const s=DB.active;if(!s||i<0||i>=s.ids.length)return;s.index=i;drawer=false;save();renderExam()}
function answer(i){const s=DB.active,q=BY_ID[s.ids[s.index]];if(s.checked[q.id])return;s.answers[q.id]=i;save();renderExam()}
function checkAnswer(){const s=DB.active,id=s.ids[s.index];if(s.answers[id]===undefined)return;s.checked[id]=true;save();renderExam();document.querySelector('.explain')?.scrollIntoView({block:'nearest'})}
function flag(){const s=DB.active,id=s.ids[s.index];s.flags[id]=!s.flags[id];save();renderExam()}
function resize(d){DB.font=Math.max(14,Math.min(24,(DB.font||18)+d));save();applyTheme()}
function bookmark(id){const idx=DB.bookmarks.indexOf(id);idx>=0?DB.bookmarks.splice(idx,1):DB.bookmarks.push(id);save();toast(idx>=0?'Penanda dihapus':'Soal disimpan');if(view==='exam')renderExam();else if(view==='bank')renderBankList()}
function showDrawer(v){drawer=v;document.querySelector('.navpanel')?.classList.toggle('open',v);document.querySelector('.drawerShade')?.classList.toggle('open',v)}
function setFilter(v){filter=v;const nav=document.getElementById('navscroll');if(nav)nav.scrollTop=0;DB.active.navScroll=0;renderExam()}
function askFinish(){const s=DB.active;const n=s.ids.length-countAnswers(s);modal('Selesaikan sesi?','<p>'+countAnswers(s)+' dari '+s.ids.length+' soal terjawab. '+(n?n+' soal masih kosong. ':'')+'Setelah selesai, Anda dapat melihat skor dan pembahasan.</p>',[{label:'Kembali'},{label:'Selesaikan',cls:'danger',fn:()=>finish(false)}])}
function finish(auto){const s=DB.active;if(!s)return;const correct=s.ids.filter(id=>s.answers[id]===BY_ID[id].answer).length,total=s.ids.length;const result={...s,finished:Date.now(),correct,wrong:countAnswers(s)-correct,empty:total-countAnswers(s),score:percent(correct,total),points:correct*5,elapsed:Math.min(Math.round((Date.now()-s.start)/1000),s.minutes?s.minutes*60:Infinity)};DB.history.unshift(result);DB.active=null;save();reviewId=result.id;go('result');if(auto)toast('Waktu habis. Jawaban tersimpan.')}
function historyPage(){return head('Riwayat','Skor dan pembahasan tersimpan di browser ini.')+activeCard()+(DB.history.length?DB.history.map(h=>'<div class="card history-row"><div><h3>'+esc(h.title)+'</h3><p class="small muted">'+date(h.finished)+' · '+h.correct+' benar · '+h.ids.length+' soal</p></div><div class="history-score">'+h.score+'%<div class="small muted">'+h.points+'/'+h.ids.length*5+' poin</div></div><button class="btn" onclick="showResult(\''+esc(h.id)+'\')">Pembahasan →</button></div>').join(''):'<div class="card empty">Belum ada riwayat. Selesaikan tryout atau drill untuk melihat hasil.</div>')}
function showResult(id){reviewId=id;go('result')}
function resultPage(){const h=DB.history.find(x=>x.id===reviewId);if(!h)return head('Hasil latihan','Hasil tidak tersedia.');const breakdown=COMP.map((c,i)=>{const ids=h.ids.filter(id=>CHAPTERS[BY_ID[id].chapter-1][2]===i);if(!ids.length)return '';const a=ids.filter(id=>h.answers[id]===BY_ID[id].answer).length;return '<div><div class="row"><span>'+esc(c)+'</span><b>'+a+'/'+ids.length+' · '+percent(a,ids.length)+'%</b></div>'+bar(a,ids.length)+'</div>'}).join('');
return head('Hasil latihan',h.title+' · '+date(h.finished))+'<div class="card result-hero"><div class="scorecircle">'+h.score+'%</div><div style="flex:1"><h2>'+h.points+' / '+h.ids.length*5+' poin</h2><p class="muted">Benar '+h.correct+' · Salah '+h.wrong+' · Kosong '+h.empty+' · Waktu '+formatTime(h.elapsed)+'</p><button class="btn" style="margin-top:12px" onclick="go(\'history\')">← Riwayat</button></div></div><div class="section grid two"><div class="card"><h2 style="margin-bottom:15px">Hasil per kompetensi</h2><div class="result-breakdown">'+breakdown+'</div></div><div class="card"><h2>Evaluasi belajar</h2><p class="muted" style="margin:9px 0">Tinjau soal salah dan kosong. Tidak ada ambang batas kelulusan resmi yang diterapkan dalam simulasi ini.</p><div class="filters"><button class="btn sm" onclick="reviewFilter(\'all\')">Semua</button><button class="btn sm" onclick="reviewFilter(\'wrong\')">Salah & kosong</button><button class="btn sm" onclick="reviewFilter(\'flag\')">Ragu-ragu</button></div></div></div><section class="section"><div class="row"><h2>Pembahasan soal</h2></div><div id="review-list" class="stack">'+reviewItems(h,'all')+'</div></section>'}
function reviewItems(h,f){return h.ids.map((id,i)=>{const q=BY_ID[id],a=h.answers[id],ok=a===q.answer;if(f==='wrong'&&ok||f==='flag'&&!h.flags[id])return '';return '<div class="card bank-item"><div class="row"><span class="tag">No. '+(i+1)+' · '+esc(CHAPTERS[q.chapter-1][0])+'</span><span class="tag '+(ok?'ok':a===undefined?'warn':'bad')+'">'+(ok?'Benar':a===undefined?'Kosong':'Salah')+'</span></div><h3 style="margin-top:10px">'+mathText(q.question)+'</h3><details><summary>Jawaban & pembahasan</summary>'+optionsFor(q)+'<p>Jawaban Anda: <b>'+(a===undefined?'Kosong':letter(a))+'</b></p><p class="bank-answer">Kunci: '+letter(q.answer)+'. '+mathText(q.options[q.answer])+'</p><p>'+mathText(q.explanation)+'</p></details></div>'}).join('')||'<div class="card empty">Tidak ada soal untuk filter ini.</div>'}
function reviewFilter(f){const h=DB.history.find(x=>x.id===reviewId);if(h)document.getElementById('review-list').innerHTML=reviewItems(h,f)}
function optionsFor(q){return '<ol class="option-lines">'+q.options.map((o,i)=>'<li'+(i===q.answer?' style="background:var(--ok-soft);color:var(--ok)"':'')+'><b>'+letter(i)+'.</b> '+mathText(o)+'</li>').join('')+'</ol>'}
function bank(){return head('Bank Soal','Cari soal berdasarkan bab, kata kunci, atau penanda. Kunci jawaban hanya terbuka saat Anda memilih pembahasan.')+'<div class="card"><div class="controls"><label class="control">Bank<select id="b-source" onchange="updateBank()"><option value="drill" '+(bankState.source==='drill'?'selected':'')+'>Drill (1.400 soal)</option><option value="test" '+(bankState.source==='test'?'selected':'')+'>Tryout (2.000 soal)</option><option value="all" '+(bankState.source==='all'?'selected':'')+'>Semua soal (3.400)</option></select></label><label class="control">Bab<select id="b-chapter" onchange="updateBank()"><option value="0">Semua bab</option>'+CHAPTERS.map((ch,i)=>'<option value="'+(i+1)+'" '+(bankState.chapter===i+1?'selected':'')+'>'+esc(ch[0])+'</option>').join('')+'</select></label><label class="control">Cari soal<input id="b-query" value="'+esc(bankState.query)+'" placeholder="Contoh: sampling, regresi" oninput="updateBank()"></label></div><label style="display:flex;gap:8px;align-items:center;margin-top:14px"><input id="b-bookmark" type="checkbox" '+(bankState.bookmarked?'checked':'')+' onchange="updateBank()"> Hanya soal tersimpan</label></div><section class="section"><div id="bank-list" class="stack">'+bankList()+'</div></section>'}
function updateBank(){bankState={source:document.getElementById('b-source').value,chapter:+document.getElementById('b-chapter').value,query:document.getElementById('b-query').value,bookmarked:document.getElementById('b-bookmark').checked,page:1};renderBankList()}
function bankList(){let qs=bankState.source==='drill'?DRILL:bankState.source==='test'?TEST:ALL;if(bankState.bookmarked&&bankState.source!=='drill')qs=[...qs,...LEGACY];qs=qs.filter(q=>(!bankState.chapter||q.chapter===bankState.chapter)&&(!bankState.bookmarked||DB.bookmarks.includes(q.id))&&(!bankState.query||[q.question,CHAPTERS[q.chapter-1][0],q.options.join(' ')].join(' ').toLowerCase().includes(bankState.query.toLowerCase())));const pages=Math.max(1,Math.ceil(qs.length/10));bankState.page=Math.min(bankState.page,pages);const arr=qs.slice((bankState.page-1)*10,bankState.page*10);return '<div class="row"><b>'+qs.length+' soal ditemukan</b><span class="small muted">Halaman '+bankState.page+'/'+pages+'</span></div>'+(arr.map(q=>'<div class="card bank-item"><div class="row"><span class="tag">'+esc(q.id)+' · '+esc(CHAPTERS[q.chapter-1][0])+(q.id.startsWith('DRL-')?' · '+esc(q.level):'')+'</span><button class="btn sm" onclick="bookmark(\''+q.id+'\')" aria-label="Simpan soal">'+(DB.bookmarks.includes(q.id)?'★':'☆')+'</button></div><h3 style="margin-top:9px">'+mathText(q.question)+'</h3><details><summary>Lihat opsi, jawaban & pembahasan</summary>'+optionsFor(q)+'<p class="bank-answer">Kunci: '+letter(q.answer)+'. '+mathText(q.options[q.answer])+'</p><p>'+mathText(q.explanation)+'</p></details></div>').join('')||'<div class="card empty">Tidak ditemukan soal yang sesuai.</div>')+'<div class="pager"><button class="btn sm" onclick="bankPage(-1)" '+(bankState.page===1?'disabled':'')+'>← Sebelumnya</button><span>'+bankState.page+' / '+pages+'</span><button class="btn sm" onclick="bankPage(1)" '+(bankState.page===pages?'disabled':'')+'>Selanjutnya →</button></div>'}
function renderBankList(){const el=document.getElementById('bank-list');if(el)el.innerHTML=bankList()}
function bankPage(d){bankState.page+=d;renderBankList();document.getElementById('bank-list')?.scrollIntoView({block:'start'})}
// Module learning navigation: data is held separately in materi-skb.js.
function lessonSearchList(){
 const q=studyQuery.trim().toLowerCase();
 const arr=MATERIAL.chapters.filter(c=>!q||(c.title+' '+c.competency+' '+c.html.replace(/<[^>]+>/g,' ')).toLowerCase().includes(q));
 const special=[{id:0,title:'Ringkasan rumus & strategi'},{id:15,title:'Referensi resmi'}];
 const button=c=>'<button class="study-nav-btn '+(studyId===c.id?'selected':'')+'" onclick="openLesson('+c.id+')" '+(studyId===c.id?'aria-current="page"':'')+'><span class="study-num">'+(c.id>0&&c.id<15?String(c.id).padStart(2,'0'):c.id===0?'∑':'↗')+'</span><span>'+esc(c.title)+'</span>'+(DB.studyDone.includes(c.id)?'<span class="study-check" aria-label="Selesai">✓</span>':'')+'</button>';
 return (q?'':button(special[0]))+arr.map(button).join('')+(q?'':button(special[1]))+(!arr.length&&q?'<div class="empty" style="padding:15px">Tidak ada bab yang cocok.</div>':'');
}
function studySearch(value){studyQuery=value;const el=document.getElementById('study-nav-list');if(el)el.innerHTML=lessonSearchList()}
function openLesson(id){
 if(id!==0&&id!==15&&!MATERIAL.chapters.some(c=>c.id===id))return;
 studyId=id;studyQuery='';if(view!=='materi'){go('materi');return}render();window.scrollTo({top:0,behavior:'instant'});
}
function toggleStudyComplete(){
 if(studyId<1||studyId>14)return;
 let i=DB.studyDone.indexOf(studyId);if(i>=0){DB.studyDone.splice(i,1);toast('Tanda selesai dihapus.')}else{DB.studyDone.push(studyId);toast('Bab ditandai selesai.')}save();
 // Preserve reading position and open answers while refreshing the progress indicator.
 const old=document.getElementById('study-nav-list');if(old)old.innerHTML=lessonSearchList();
 const p=document.getElementById('study-progress');if(p)p.innerHTML=studyProgress();
 const b=document.getElementById('study-done');if(b)b.textContent=DB.studyDone.includes(studyId)?'✓ Sudah dipelajari':'Tandai selesai';
}
function studyProgress(){return '<div class="row" style="margin-bottom:8px"><b>Progres materi</b><span class="small muted">'+DB.studyDone.length+'/14</span></div>'+bar(DB.studyDone.length,14)}
function materiPage(){
 if(!MATERIAL.chapters.length)return head('Materi SKB','File materi-skb.js belum tersedia. Pastikan file berada pada folder yang sama.');
 const c=MATERIAL.chapters.find(x=>x.id===studyId),title=c?c.title:studyId===0?'Ringkasan Rumus & Strategi':'Referensi Resmi', tag=c?'Bab '+String(c.id).padStart(2,'0')+' · '+c.competency:studyId===0?'Ringkasan':'Acuan pembelajaran',body=c?c.html:studyId===0?MATERIAL.summary:MATERIAL.sources;
 return head('Materi SKB','Statistisi Ahli Pertama BPS · pelajari materi lalu lanjutkan drill per bab.')
 +'<div class="study-layout"><aside class="card study-sidebar" aria-label="Daftar bab"><div id="study-progress">'+studyProgress()+'</div><label class="control" style="margin-top:15px">Cari materi<input type="search" id="study-search" value="'+esc(studyQuery)+'" oninput="studySearch(this.value)" placeholder="Contoh: regresi, IHK"></label><div class="study-nav-list" id="study-nav-list">'+lessonSearchList()+'</div></aside>'
 +'<article class="card study-content"><div class="study-title"><div><span class="tag accent">'+esc(tag)+'</span><h2>'+esc(title)+'</h2></div>'+(c?'<button class="btn sm" id="study-done" onclick="toggleStudyComplete()">'+(DB.studyDone.includes(studyId)?'✓ Sudah dipelajari':'Tandai selesai')+'</button>':'')+'</div>'
 +'<div class="lesson-body">'+body+'</div><div class="study-footer"><button class="btn" '+(studyId===0?'disabled':'')+' onclick="openLesson('+(studyId-1)+')">← Sebelumnya</button><div class="row">'+(c?'<button class="btn" onclick="startDrill('+c.id+')">Drill bab ini</button>':'')+'<button class="btn primary" '+(studyId===15?'disabled':'')+' onclick="openLesson('+(studyId+1)+')">Selanjutnya →</button></div></div></article></div>';
}

function setHeaderHeight(){document.documentElement.style.setProperty('--header-height',document.querySelector('.topbar').getBoundingClientRect().height+'px')}
setHeaderHeight();window.addEventListener('resize',setHeaderHeight);if(typeof ResizeObserver!=='undefined')new ResizeObserver(setHeaderHeight).observe(document.querySelector('.topbar'));
applyTheme(); render();timerHandle=setInterval(tick,1000);tick();
function setWelcomeInert(active){
  document.querySelectorAll('header.topbar, main#app').forEach(el=>{el.inert=active});
}
function bukaWelcome(){
  const modal=document.getElementById('welcome-screen');
  const step1=document.getElementById('welcome-step-1');
  const step2=document.getElementById('welcome-step-2');
  if(!modal)return;
  if(step1)step1.classList.remove('hide');
  if(step2)step2.classList.add('hide');
  modal.classList.remove('is-hidden');
  modal.setAttribute('aria-hidden','false');
  modal.setAttribute('aria-labelledby','welcome-title');
  document.body.classList.add('modal-open');
  setWelcomeInert(true);
  document.addEventListener('keydown',welcomeFocus);
  document.getElementById('welcome-yes-1')?.focus();
}
function tutupWelcome(sudahBerdoa){
  const modal=document.getElementById('welcome-screen');
  const step1=document.getElementById('welcome-step-1');
  const step2=document.getElementById('welcome-step-2');
  if(!modal)return;
  if(!sudahBerdoa){
    if(step1)step1.classList.add('hide');
    if(step2)step2.classList.remove('hide');
    modal.setAttribute('aria-labelledby','welcome-title-2');
    document.getElementById('welcome-yes-2')?.focus();
    return;
  }
  modal.classList.add('is-hidden');
  modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
  setWelcomeInert(false);
  document.removeEventListener('keydown',welcomeFocus);
  document.querySelectorAll('header.topbar .brand')[0]?.focus();
}

function welcomeFocus(e){
  if(e.key!=='Tab')return;
  const modal=document.getElementById('welcome-screen');
  if(!modal||modal.classList.contains('is-hidden'))return;
  const buttons=[...modal.querySelectorAll('.welcome-modal:not(.hide) button:not(:disabled)')];
  if(!buttons.length)return;
  const first=buttons[0], last=buttons[buttons.length-1], active=document.activeElement;
  if(e.shiftKey&&(active===first||!buttons.includes(active))){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&(active===last||!buttons.includes(active))){e.preventDefault();first.focus();}
}


bukaWelcome();
