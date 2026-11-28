const questions=[
{category:"TWK",text:"Dalam kehidupan bernegara, gotong royong mencerminkan pengamalan Pancasila pada sila ke-...",options:["Pertama","Kedua","Ketiga","Kelima"],answer:3,explanation:"Gotong royong mencerminkan keadilan sosial bagi seluruh rakyat Indonesia, yaitu sila kelima."},
{category:"TWK",text:"Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 telah mengalami perubahan atau amandemen sebanyak...",options:["Dua kali","Tiga kali","Empat kali","Lima kali"],answer:2,explanation:"UUD 1945 diubah dalam empat rangkaian amandemen pada periode 1999–2002."},
{category:"TWK",text:"Bela negara merupakan hak dan kewajiban warga negara yang dapat diwujudkan terutama melalui...",options:["Sikap pasif terhadap negara","Pengabdian sesuai profesi","Mengikuti satu kelompok saja","Menolak kerja sama lintas daerah"],answer:1,explanation:"Bela negara dapat dilakukan melalui berbagai cara, salah satunya pengabdian sesuai profesi."},
{category:"TWK",text:"Bhinneka Tunggal Ika digunakan sebagai semboyan untuk menegaskan bahwa...",options:["Seluruh daerah harus seragam","Keberagaman tetap dalam satu Indonesia","Pemerintah menggantikan budaya daerah","Hanya satu agama yang diakui"],answer:1,explanation:"Semboyan Bhinneka Tunggal Ika menegaskan persatuan dalam keberagaman."},
{category:"TIU",text:"Jika setiap 12 menit sebuah mesin dapat memproduksi 20 unit, berapa unit yang diproduksi dalam 36 menit?",options:["40","50","60","72"],answer:2,explanation:"36 menit adalah tiga periode 12 menit, sehingga 3 × 20 = 60 unit."},
{category:"TIU",text:"Lawan kata yang paling tepat untuk “konsisten” adalah...",options:["Berubah-ubah","Teratur","Tetap","Mantap"],answer:0,explanation:"Konsisten berarti tetap atau taat asas, sehingga lawannya adalah berubah-ubah."},
{category:"TIU",text:"Semua ASN wajib menjaga integritas. Raka adalah ASN. Kesimpulan yang tepat adalah...",options:["Raka wajib menjaga integritas","Raka belum tentu ASN","Integritas hanya untuk Raka","Raka tidak perlu integritas"],answer:0,explanation:"Jika semua anggota kelompok memiliki sifat tertentu dan Raka termasuk kelompok itu, Raka memiliki sifat tersebut."},
{category:"TIU",text:"Lengkapi pola: 3, 6, 12, 24, ...",options:["30","36","48","52"],answer:2,explanation:"Setiap angka dikalikan dua, sehingga setelah 24 adalah 48."},
{category:"TKP",text:"Anda menemukan rekan kerja kesulitan menyelesaikan tugas mendesak. Tindakan paling tepat adalah...",options:["Menyuruhnya meminta bantuan atasan","Membiarkan karena bukan tugas Anda","Menawarkan bantuan sesuai kemampuan","Menyebarkan kesulitannya kepada rekan lain"],answer:2,explanation:"Membantu secara proporsional sekaligus menjaga tanggung jawab dan kerahasiaan adalah pilihan yang seimbang."},
{category:"TKP",text:"Warga mengeluhkan prosedur pelayanan yang berbelit-belit. Sebagai petugas, langkah utama yang tepat adalah...",options:["Mengabaikan keluhan","Menjelaskan dengan sopan dan mencari kemudahan","Meminta warga menunggu tanpa kepastian","Memindahkan keluhan ke petugas lain"],answer:1,explanation:"Pelayanan publik sebaiknya responsif, informatif, sopan, dan berorientasi pada solusi."},
{category:"TKP",text:"Anda ditugaskan menggunakan aplikasi baru yang belum dikuasai. Sikap paling adaptif adalah...",options:["Menolak tugas tersebut","Mempelajari panduan dan mencoba","Menunggu rekan menyelesaikannya","Tetap memakai cara lama tanpa izin"],answer:1,explanation:"Adaptasi terhadap teknologi didukung kemauan belajar dan mencoba secara bertanggung jawab."},
{category:"TKP",text:"Tim Anda menemukan perbedaan pendapat menjelang tenggat kerja. Tindakan paling tepat adalah...",options:["Memutuskan sendiri tanpa diskusi","Membahas tujuan bersama dan mencari jalan tengah","Menyalahkan pihak yang berbeda pendapat","Menunda pekerjaan"],answer:1,explanation:"Komunikasi terbuka dan pencarian solusi bersama mendukung koordinasi serta penyelesaian tujuan tim."}
];
const setupGrid=document.querySelector("#setupGrid"),quizShell=document.querySelector("#quizShell"),resultShell=document.querySelector("#resultShell"),questionMap=document.querySelector("#questionMap"),optionsEl=document.querySelector("#options");
let activeQuestions=[],currentIndex=0,answers=[],timerId=null,secondsLeft=1800;
function startQuiz(mode){
 activeQuestions=mode==="mixed"?[...questions]:questions.filter(q=>q.category===mode);currentIndex=0;answers=new Array(activeQuestions.length).fill(null);secondsLeft=activeQuestions.length===12?1800:600;
 setupGrid.hidden=true;resultShell.hidden=true;quizShell.hidden=false;document.querySelector("#quizCategory").textContent=mode==="mixed"?"Latihan Mini SKD":`Latihan ${mode}`;renderMap();renderQuestion();startTimer();quizShell.scrollIntoView({behavior:"smooth",block:"start"});
}
function renderMap(){questionMap.innerHTML="";activeQuestions.forEach((_,i)=>{const b=document.createElement("button");b.textContent=i+1;b.setAttribute("aria-label",`Ke soal nomor ${i+1}`);b.className=i===currentIndex?"active":answers[i]!==null?"answered":"";b.addEventListener("click",()=>{currentIndex=i;renderQuestion()});questionMap.appendChild(b)})}
function renderQuestion(){
 const q=activeQuestions[currentIndex];document.querySelector("#questionNumber").textContent=`Soal ${currentIndex+1} dari ${activeQuestions.length}`;document.querySelector("#questionCategory").textContent=q.category;document.querySelector("#questionText").textContent=q.text;document.querySelector("#progressBar").style.width=`${((currentIndex+1)/activeQuestions.length)*100}%`;optionsEl.innerHTML="";
 q.options.forEach((option,i)=>{const b=document.createElement("button");b.className=`option${answers[currentIndex]===i?" selected":""}`;b.innerHTML=`<span class="letter">${String.fromCharCode(65+i)}</span><span>${option}</span>`;b.setAttribute("aria-pressed",answers[currentIndex]===i?"true":"false");b.addEventListener("click",()=>{answers[currentIndex]=i;renderMap();renderQuestion()});optionsEl.appendChild(b)});
 document.querySelector("#prevQuestion").disabled=currentIndex===0;document.querySelector("#nextQuestion").innerHTML=currentIndex===activeQuestions.length-1?`Lihat hasil <span>→</span>`:`Berikutnya <span>→</span>`;renderMap();
}
function startTimer(){clearInterval(timerId);updateTimer();timerId=setInterval(()=>{secondsLeft--;updateTimer();if(secondsLeft<=0)finishQuiz()},1000)}
function updateTimer(){const m=Math.floor(Math.max(0,secondsLeft)/60),s=Math.max(0,secondsLeft)%60;document.querySelector("#timer").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`}
function finishQuiz(){
 clearInterval(timerId);quizShell.hidden=true;resultShell.hidden=false;let rawScore=0;let correct=0;const scores={TWK:{correct:0,total:0,raw:0,max:0},TIU:{correct:0,total:0,raw:0,max:0},TKP:{correct:0,total:0,raw:0,max:0}};
 activeQuestions.forEach((q,i)=>{
  scores[q.category].total++;scores[q.category].max+=q.category==="TKP"?5:5;
  if(q.category==="TKP"){
   const selected=answers[i];
   const points=selected===null?1:Math.max(1,5-Math.abs(selected-q.answer));
   rawScore+=points;scores[q.category].raw+=points;
  }else if(answers[i]===q.answer){
   correct++;rawScore+=5;scores[q.category].correct++;scores[q.category].raw+=5;
  }
 });
 const maximum=activeQuestions.length*5;
 const percentage=Math.round(rawScore/maximum*100);
 document.querySelector("#scoreValue").textContent=`${rawScore}/${maximum}`;
 document.querySelector(".score-ring").style.borderColor=percentage>=70?"#a9d1c2":percentage>=50?"#ead29f":"#e5aaa6";
 document.querySelector("#resultTitle").textContent=percentage>=70?"Kemajuan yang baik":"Terus tingkatkan latihan";
 document.querySelector("#resultSummary").textContent=`Skor mini ${rawScore} dari ${maximum}. TWK/TIU memakai 5 untuk jawaban benar dan 0 salah; TKP memakai skala 1–5 pada paket contoh. Ini bukan hasil resmi 2026.`;
 const breakdown=document.querySelector("#resultBreakdown");breakdown.innerHTML="";Object.entries(scores).forEach(([category,v])=>{if(!v.total)return;const c=document.createElement("div");c.className="breakdown-card";c.innerHTML=`<span>${category}</span><b>${v.raw} dari ${v.max} poin mini</b>`;breakdown.appendChild(c)});
 const review=document.querySelector("#reviewList");review.innerHTML="";activeQuestions.forEach((q,i)=>{if(answers[i]===q.answer)return;const item=document.createElement("article");item.className="review-item wrong";item.innerHTML=`<b>Soal ${i+1} · ${q.category}</b><p><strong>Jawaban benar:</strong> ${q.options[q.answer]}<br>${q.explanation}</p>`;review.appendChild(item)});if(!review.children.length)review.innerHTML=`<article class="review-item correct"><b>Semua jawaban benar</b><p>Pertahankan konsistensi belajar dengan mengulang materi dan paket latihan lain.</p></article>`;resultShell.scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>startQuiz(b.dataset.mode)));
document.querySelector("#startHero").addEventListener("click",()=>document.querySelector("#simulasi").scrollIntoView({behavior:"smooth"}));
document.querySelector("#prevQuestion").addEventListener("click",()=>{if(currentIndex>0){currentIndex--;renderQuestion()}});
document.querySelector("#nextQuestion").addEventListener("click",()=>{if(currentIndex<activeQuestions.length-1){currentIndex++;renderQuestion()}else finishQuiz()});
document.querySelector("#quitQuiz").addEventListener("click",()=>{clearInterval(timerId);quizShell.hidden=true;setupGrid.hidden=false;document.querySelector("#simulasi").scrollIntoView({behavior:"smooth"})});
document.querySelector("#retryQuiz").addEventListener("click",()=>startQuiz(activeQuestions.length===12?"mixed":activeQuestions[0].category));
document.querySelector("#backToPacks").addEventListener("click",()=>{resultShell.hidden=true;setupGrid.hidden=false;document.querySelector("#simulasi").scrollIntoView({behavior:"smooth"})});
