const $=s=>document.querySelector(s),app=$("#app");
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
let done=[];try{done=JSON.parse(localStorage.getItem("ka-done")||"[]")}catch(e){}
const save=()=>{try{localStorage.setItem("ka-done",JSON.stringify(done))}catch(e){}};
const M=[
{i:"code",v:"0oA1Z6UKM5M",t:"Pengenalan HTML",k:"html",l:"Pemula",x:"HTML adalah bahasa penanda yang memberi struktur pada halaman web. Setiap bagian ditulis dengan tag pembuka dan penutup, misalnya <h1> dan </h1>.",c:"<h1>Halo</h1>\n<p>Dunia web dimulai dari sini.</p>"},
{i:"text",v:"0oA1Z6UKM5M",t:"Tag Teks & Heading",k:"html",l:"Pemula",x:"Heading <h1> sampai <h6> menandai judul dan subjudul. Paragraf memakai <p>, penekanan memakai <strong> dan <em>.",c:"<h2>Judul bagian</h2>\n<p>Teks <strong>tebal</strong> dan <em>miring</em>.</p>"},
{i:"link",v:"0oA1Z6UKM5M",t:"Link & Gambar",k:"html",l:"Pemula",x:"Tag <a> dengan atribut href membuat tautan. Tag <img> menampilkan gambar lewat atribut src dan alt.",c:"<a href=\"https://id.wikipedia.org\">Buka Wikipedia</a>\n<p>Klik tautan di atas.</p>"},
{i:"braces",p:"PL0A06OwyXeD1Gu174VUCSp0m6XgTK5xlq",t:"Selector & Warna",k:"css",l:"Pemula",x:"Selector memilih elemen yang ingin diberi gaya. Properti color mengatur warna teks dan background-color mengatur warna latar.",c:"<style>\n h1{color:teal}\n p{background:#ffe9a8}\n</style>\n<h1>Berwarna</h1>\n<p>Paragraf berlatar kuning.</p>"},
{i:"box",p:"PL0A06OwyXeD1Gu174VUCSp0m6XgTK5xlq",t:"Font & Box Model",k:"css",l:"Menengah",x:"Setiap elemen berbentuk kotak: content, padding, border, dan margin. Font diatur dengan font-family dan font-size.",c:"<style>\n div{padding:16px;border:3px solid teal;\n margin:12px;font-size:18px}\n</style>\n<div>Kotak dengan padding.</div>"},
{i:"flex",p:"PL0A06OwyXeD1Gu174VUCSp0m6XgTK5xlq",t:"Layout Flexbox",k:"css",l:"Menengah",x:"Dengan display:flex, elemen anak tersusun sejajar. Gunakan gap untuk jarak dan justify-content untuk perataan.",c:"<style>\n .r{display:flex;gap:10px}\n .r div{background:#cfe;padding:14px}\n</style>\n<div class=\"r\"><div>A</div><div>B</div><div>C</div></div>"}
];
const QS={html:[
["Tag HTML untuk membuat tautan adalah ...",["<a>","<img>","<p>","<link>"],0,"Tag <a> dengan atribut href membuat tautan."],
["Heading terbesar ditulis dengan tag ...",["<h6>","<head>","<h1>","<title>"],2,"<h1> adalah heading tingkat tertinggi."],
["Atribut untuk alamat file gambar pada <img> adalah ...",["href","src","alt","id"],1,"src berisi lokasi gambar; alt berisi teks pengganti."],
["Tag untuk satu baris pada tabel adalah ...",["<td>","<th>","<tr>","<tb>"],2,"<tr> adalah baris, <td> adalah sel."],
["Kolom isian satu baris pada form memakai ...",["<input>","<label>","<select>","<option>"],0,"<input type=\"text\"> membuat isian satu baris."]],
css:[
["Selector untuk elemen ber-class “menu” adalah ...",["#menu",".menu","menu*","@menu"],1,"Titik (.) memilih class, tanda # memilih id."],
["Properti untuk mengubah warna teks adalah ...",["background","font","color","text-style"],2,"color mengatur warna teks."],
["Urutan box model dari dalam ke luar adalah ...",["content, padding, border, margin","margin, border, padding, content","content, margin, padding, border","padding, content, border, margin"],0,"Isi dibungkus padding, lalu border, lalu margin."],
["Nilai untuk mengaktifkan Flexbox adalah ...",["display:block","position:flex","display:flex","flex:display"],2,"display:flex dipasang pada elemen induk."],
["Properti untuk jarak di luar border adalah ...",["padding","margin","gap","spacing"],1,"margin mengatur jarak di luar border."]]};
function ed(code,id){return `<div class="ed"><div class="t"><i></i><i></i><i></i><span>Editor langsung</span></div><div class="b"><textarea id="${id}" spellcheck="false" aria-label="Kode HTML">${esc(code)}</textarea><iframe id="${id}-f" sandbox title="Hasil kode"></iframe></div></div>`}
function wire(id){const t=$("#"+id),f=$("#"+id+"-f"),u=()=>f.srcdoc="<body style='font-family:sans-serif;margin:12px'>"+t.value;t.oninput=u;u()}
const nav=n=>document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.n===n));
let timer;
function home(){nav("beranda");app.innerHTML=`<div class="w hero"><div><h1>Mulai membuat halaman web dari nol.</h1><p>Materi HTML dan CSS yang singkat dan berurutan, lengkap dengan contoh kode yang bisa langsung kamu ubah, dan kuis untuk menguji pemahaman.</p><div class="acts"><a class="btn" href="#modul-1">Mulai belajar</a><a class="btn o" href="#materi">Lihat materi</a></div></div>${ed("<h1>Halo, KodeAwal!</h1>\n<p>Ubah teks ini dan lihat\nhasilnya di sebelah kanan.</p>","hero")}</div>
<section class="sec"><div class="w"><h2>Jalur belajar</h2><p>Ikuti urutan ini, atau langsung lompat ke bagian yang kamu butuhkan.</p><div class="g3">
<a class="card" href="#modul-1"><div class="ic"><svg class="si" aria-hidden="true"><use href="#i-code"/></svg></div><h3>HTML dasar</h3><p>Struktur halaman, teks, tautan, dan gambar.</p></a>
<a class="card" href="#modul-4"><div class="ic"><svg class="si" aria-hidden="true"><use href="#i-braces"/></svg></div><h3>CSS dasar</h3><p>Warna, font, box model, dan layout Flexbox.</p></a>
<a class="card" href="#kuis-html"><div class="ic"><svg class="si" aria-hidden="true"><use href="#i-quiz"/></svg></div><h3>Latihan & kuis</h3><p>Soal pilihan ganda dengan pembahasan jawaban.</p></a></div></div></section>`;wire("hero")}
let F={q:"",k:"all",l:"all"};
function list(){nav("materi");app.innerHTML=`<div class="w sec"><h2>Daftar materi</h2><p>${done.length} dari ${M.length} materi sudah dibaca.</p><div class="tools"><input id="s" type="search" placeholder="Cari materi ..." aria-label="Cari materi" value="${F.q}"><span id="fk"></span><span id="fl"></span></div><div class="g3" id="gr"></div></div>`;
const ch=(id,key,o)=>$(id).innerHTML=o.map(([v,n])=>`<button class="chip${F[key]===v?" on":""}" data-v="${v}">${n}</button>`).join("");
const draw=()=>{ch("#fk","k",[["all","Semua"],["html","HTML Dasar"],["css","CSS Dasar"]]);ch("#fl","l",[["all","Semua tingkat"],["Pemula","Pemula"],["Menengah","Menengah"]]);
const r=M.map((m,i)=>[m,i]).filter(([m])=>(F.k==="all"||m.k===F.k)&&(F.l==="all"||m.l===F.l)&&m.t.toLowerCase().includes(F.q.toLowerCase()));
$("#gr").innerHTML=r.length?r.map(([m,i])=>`<a class="card" href="#modul-${i+1}"><div class="thumb"><svg class="si" aria-hidden="true"><use href="#i-${m.i}"/></svg></div><h3>${m.t}</h3><small>${m.l} · ${m.k.toUpperCase()} Dasar</small><div class="bar"><u style="width:${done.includes(i)?100:0}%"></u></div><small>${done.includes(i)?"Sudah dibaca":"Belum dibaca"}</small></a>`).join(""):"<p>Tidak ada materi yang cocok. Coba kata kunci lain atau ubah filter.</p>";
$("#fk").onclick=e=>{if(e.target.dataset.v){F.k=e.target.dataset.v;draw()}};$("#fl").onclick=e=>{if(e.target.dataset.v){F.l=e.target.dataset.v;draw()}}};
$("#s").oninput=e=>{F.q=e.target.value;draw();};draw()}
function mod(n){nav("materi");const i=n-1,m=M[i];if(!m)return location.hash="#materi";if(!done.includes(i)){done.push(i);save()}
const same=M.map((x,j)=>[x,j]).filter(([x])=>x.k===m.k);
app.innerHTML=`<div class="w"><div class="crumb"><a href="#materi">Materi</a> › ${m.k.toUpperCase()} Dasar › ${m.t}</div><div class="dt"><aside class="side">${same.map(([x,j])=>`<a href="#modul-${j+1}" class="${j===i?"on":""}">${x.t}</a>`).join("")}</aside><article><h1>${m.t}</h1>${m.v||m.p?`<div class="vid yt"><iframe src="https://www.youtube.com/embed/${m.v||"videoseries?list="+m.p}" title="Video: ${m.t}" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div><p class="vl">Video tidak tampil? <a href="${m.v?"https://youtu.be/"+m.v+"?si=K9_0so8uZmFGYgMy":"https://www.youtube.com/playlist?list="+m.p}" target="_blank" rel="noopener">Buka di YouTube</a></p>`:`<div class="vid"><div><b>▶</b>Video penjelasan: ${m.t}</div></div>`}<p>${esc(m.x)}</p>${ed(m.c,"mc")}<div class="nav2">${i>0?`<a class="btn o" href="#modul-${i}">‹ Sebelumnya</a>`:""}${i<M.length-1?`<a class="btn o" href="#modul-${i+2}">Selanjutnya ›</a>`:""}<a class="btn" href="#kuis-${m.k}">Mulai kuis</a></div></article></div></div>`;wire("mc")}
let Q;const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function startQ(k){clearInterval(timer);if(!QS[k])return location.hash="#kuis-html";nav("kuis");Q={k,i:0,a:[-1,-1,-1,-1,-1],t:600,fin:false};timer=setInterval(()=>{Q.t--;if(Q.t<=0)finish();else{const e=$("#tm");if(e)e.textContent="Sisa "+fmt(Q.t)}},1000);drawQ()}
function finish(){clearInterval(timer);Q.fin=true;drawQ()}
const pick=j=>{Q.a[Q.i]=j;drawQ()},goQ=n=>{Q.i=n;drawQ()};
function drawQ(){const S=QS[Q.k],T=Q.k.toUpperCase();
if(Q.fin){const sc=S.filter((q,i)=>Q.a[i]===q[2]).length,p=sc*100/S.length;
app.innerHTML=`<div class="w" style="padding:30px 20px 48px"><h1>Hasil kuis ${T} dasar</h1><div class="res">${p}</div><p>${sc} dari ${S.length} soal benar. ${p>=70?"Kamu mencapai target nilai 70. Lanjutkan ke materi berikutnya.":"Target nilai adalah 70. Baca ulang materinya, lalu coba lagi."}</p>${S.map((q,i)=>`<div class="rv"><b>${i+1}. ${q[0]}</b><br>Jawabanmu: ${Q.a[i]<0?"tidak dijawab":q[1][Q.a[i]]} ${Q.a[i]===q[2]?"✔":"✘ — jawaban benar: "+q[1][q[2]]}<br><small>${q[3]}</small></div>`).join("")}<div class="acts" style="margin-top:18px"><button class="btn" onclick="startQ(Q.k)">Ulangi kuis</button><a class="btn o" href="#materi">Kembali ke materi</a><a class="btn o" href="#kuis-${Q.k==="html"?"css":"html"}">Kuis ${Q.k==="html"?"CSS":"HTML"}</a></div></div>`;return}
const q=S[Q.i];
app.innerHTML=`<div class="w"><div class="qh"><h1>Kuis ${T} dasar</h1><span>Soal ${Q.i+1} / ${S.length}</span><span class="tm" id="tm">Sisa ${fmt(Q.t)}</span></div><div class="qb"><div><div class="bar"><u style="width:${(Q.i+1)*100/S.length}%"></u></div><div class="q">${q[0]}</div>${q[1].map((o,j)=>`<button class="opt${Q.a[Q.i]===j?" sel":""}" role="radio" aria-checked="${Q.a[Q.i]===j}" onclick="pick(${j})">${"ABCD"[j]}. ${esc(o)}</button>`).join("")}<div class="nav2" style="margin-top:14px">${Q.i>0?`<button class="btn o" onclick="goQ(${Q.i-1})">‹ Sebelumnya</button>`:""}${Q.i<S.length-1?`<button class="btn" onclick="goQ(${Q.i+1})">Selanjutnya ›</button>`:""}</div></div><aside class="card"><b>Navigasi soal</b><div class="nums">${S.map((_,i)=>`<button class="${Q.a[i]>=0?"d":""} ${i===Q.i?"c":""}" onclick="goQ(${i})" aria-label="Soal ${i+1}">${i+1}</button>`).join("")}</div><button class="btn" style="width:100%" onclick="finish()">Kumpulkan jawaban</button><small style="display:block;margin-top:10px">Kuning = sudah dijawab. Belum dijawab: ${Q.a.filter(a=>a<0).length}</small></aside></div></div>`}
function route(){clearInterval(timer);const h=location.hash.slice(1)||"beranda";window.scrollTo(0,0);
if(h==="materi")list();else if(h.startsWith("modul-"))mod(+h.slice(6));else if(h.startsWith("kuis-"))startQ(h.slice(5));else home()}
addEventListener("hashchange",route);route();
