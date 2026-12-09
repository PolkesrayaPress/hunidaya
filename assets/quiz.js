/* HUNIDAYA 1.8.0-alpha2 | session-only educational quiz. */
(function(root){'use strict';
const categories = ["keuangan", "kpr", "risiko", "biaya", "dokumen", "keamanan"];
const bank = [
  {
    "id": "q01",
    "category": "keuangan",
    "correct": 0,
    "explanation": "Omzet belum dikurangi biaya usaha. Rp5 juta dikurangi Rp3 juta adalah Rp2 juta."
  },
  {
    "id": "q02",
    "category": "keuangan",
    "correct": 2,
    "explanation": "Pengeluaran lebih besar dari pemasukan. Kondisi ini disebut defisit."
  },
  {
    "id": "q03",
    "category": "keuangan",
    "correct": 1,
    "explanation": "Catatan beberapa bulan membantu melihat perubahan kemampuan membayar."
  },
  {
    "id": "q04",
    "category": "keuangan",
    "correct": 0,
    "explanation": "Pemisahan membantu mengetahui biaya usaha dan kebutuhan rumah tangga."
  },
  {
    "id": "q05",
    "category": "keuangan",
    "correct": 1,
    "explanation": "Angsuran adalah pengeluaran yang mengurangi uang tersedia. Jangan dihitung dua kali."
  },
  {
    "id": "q06",
    "category": "keuangan",
    "correct": 0,
    "explanation": "Angka nol berarti tidak ada pengeluaran, bukan belum diketahui."
  },
  {
    "id": "q07",
    "category": "keuangan",
    "correct": 1,
    "explanation": "Biaya usaha diperlukan untuk menghasilkan penjualan; kurangkan biaya yang relevan dari omzet."
  },
  {
    "id": "q08",
    "category": "keuangan",
    "correct": 0,
    "explanation": "Sisa kas satu bulan belum menjamin kondisi bulan berikutnya."
  },
  {
    "id": "q09",
    "category": "kpr",
    "correct": 1,
    "explanation": "Uang muka mengurangi bagian harga rumah yang perlu dibiayai, sebelum memperhitungkan biaya lain."
  },
  {
    "id": "q10",
    "category": "kpr",
    "correct": 2,
    "explanation": "Tenor adalah lama pembayaran pinjaman, bukan jaminan persetujuan."
  },
  {
    "id": "q11",
    "category": "kpr",
    "correct": 0,
    "explanation": "Bunga tetap tidak berubah selama masa yang disepakati; setelah itu ketentuannya dapat berbeda."
  },
  {
    "id": "q12",
    "category": "kpr",
    "correct": 0,
    "explanation": "FLPP merupakan program pembiayaan perumahan dengan persyaratan. Bank tetap melakukan pemeriksaan."
  },
  {
    "id": "q13",
    "category": "kpr",
    "correct": 2,
    "explanation": "KPP memiliki tujuan dan ketentuan tersendiri. Tanyakan produk yang sesuai kepada penyalur."
  },
  {
    "id": "q14",
    "category": "kpr",
    "correct": 2,
    "explanation": "Bandingkan cicilan dan total biaya sepanjang tenor, bukan hanya angka per bulan."
  },
  {
    "id": "q15",
    "category": "kpr",
    "correct": 1,
    "explanation": "Pokok adalah nilai pinjaman yang perlu dilunasi; bunga merupakan biaya pembiayaan."
  },
  {
    "id": "q16",
    "category": "kpr",
    "correct": 2,
    "explanation": "Penawaran yang terlihat murah di awal dapat memiliki biaya atau ketentuan berbeda."
  },
  {
    "id": "q17",
    "category": "risiko",
    "correct": 1,
    "explanation": "Status model tidak menggantikan keputusan bank dan tidak menjamin bebas risiko."
  },
  {
    "id": "q18",
    "category": "risiko",
    "correct": 1,
    "explanation": "Skenario ini menguji kondisi berat secara konservatif, bukan selalu satu bulan nyata."
  },
  {
    "id": "q19",
    "category": "risiko",
    "correct": 0,
    "explanation": "HUNIDAYA membedakan catatan satu bulan nyata dari gabungan kondisi ekstrem."
  },
  {
    "id": "q20",
    "category": "risiko",
    "correct": 2,
    "explanation": "20% dari Rp5 juta adalah Rp1 juta. Sisanya Rp4 juta."
  },
  {
    "id": "q21",
    "category": "risiko",
    "correct": 1,
    "explanation": "Uang muka untuk membeli rumah, dana darurat untuk kebutuhan tak terduga."
  },
  {
    "id": "q22",
    "category": "risiko",
    "correct": 2,
    "explanation": "Rp6 juta dibagi Rp3 juta per bulan adalah dua bulan, dengan asumsi biaya tidak berubah."
  },
  {
    "id": "q23",
    "category": "risiko",
    "correct": 0,
    "explanation": "Hasil membantu mengenali risiko, bukan alasan untuk mengubah data agar terlihat baik."
  },
  {
    "id": "q24",
    "category": "risiko",
    "correct": 2,
    "explanation": "Perbandingan lebih mudah dipahami ketika asumsi lain sama dan perbedaan harga jelas."
  },
  {
    "id": "q25",
    "category": "biaya",
    "correct": 1,
    "explanation": "Kosong berarti belum diketahui. Nol hanya bila benar-benar tidak ada biaya."
  },
  {
    "id": "q26",
    "category": "biaya",
    "correct": 0,
    "explanation": "Biaya yang sama jangan dihitung dua kali."
  },
  {
    "id": "q27",
    "category": "biaya",
    "correct": 0,
    "explanation": "Biaya dan pembebasan bergantung pada produk dan ketentuan."
  },
  {
    "id": "q28",
    "category": "biaya",
    "correct": 0,
    "explanation": "Biaya awal tidak hanya uang muka. Catat kebutuhan yang relevan dan tanyakan rinciannya."
  },
  {
    "id": "q29",
    "category": "biaya",
    "correct": 1,
    "explanation": "Biaya rutin perlu masuk rencana bulanan agar sisa kas tidak terlalu optimistis."
  },
  {
    "id": "q30",
    "category": "biaya",
    "correct": 0,
    "explanation": "Kekurangan Rp6 juta dibagi Rp500 ribu adalah 12 bulan, tanpa bunga atau perubahan biaya."
  },
  {
    "id": "q31",
    "category": "biaya",
    "correct": 0,
    "explanation": "Target tabungan tidak otomatis mencakup seluruh kebutuhan dan risiko."
  },
  {
    "id": "q32",
    "category": "biaya",
    "correct": 2,
    "explanation": "Total belum lengkap sampai biaya yang belum diketahui dikonfirmasi."
  },
  {
    "id": "q33",
    "category": "dokumen",
    "correct": 1,
    "explanation": "Checklist hanya alat persiapan, bukan pemeriksaan resmi keabsahan dokumen."
  },
  {
    "id": "q34",
    "category": "dokumen",
    "correct": 1,
    "explanation": "Gunakan data benar dan ikuti ketentuan penyalur."
  },
  {
    "id": "q35",
    "category": "dokumen",
    "correct": 2,
    "explanation": "Baca dan konfirmasi perjanjian serta pihak penerima pembayaran sebelum membayar."
  },
  {
    "id": "q36",
    "category": "dokumen",
    "correct": 0,
    "explanation": "Pemeriksaan fisik membantu menemukan masalah; mintalah bantuan tenaga kompeten bila diperlukan."
  },
  {
    "id": "q37",
    "category": "dokumen",
    "correct": 2,
    "explanation": "Kondisi lingkungan dapat memengaruhi kenyamanan, biaya dan keamanan hunian."
  },
  {
    "id": "q38",
    "category": "dokumen",
    "correct": 2,
    "explanation": "DocCheck adalah daftar persiapan, bukan pengajuan atau verifikasi resmi."
  },
  {
    "id": "q39",
    "category": "dokumen",
    "correct": 2,
    "explanation": "Ketidaksesuaian perlu diperiksa oleh pihak yang berwenang sebelum melanjutkan transaksi."
  },
  {
    "id": "q40",
    "category": "dokumen",
    "correct": 2,
    "explanation": "Daftar persiapan aplikasi tidak menggantikan persyaratan resmi produk."
  },
  {
    "id": "q41",
    "category": "keamanan",
    "correct": 1,
    "explanation": "OTP adalah kode rahasia sekali pakai. Jangan serahkan kepada orang yang menghubungi Anda."
  },
  {
    "id": "q42",
    "category": "keamanan",
    "correct": 0,
    "explanation": "Data di perangkat dapat terlihat oleh orang yang memperoleh akses ke perangkat tersebut."
  },
  {
    "id": "q43",
    "category": "keamanan",
    "correct": 1,
    "explanation": "Janji persetujuan dan permintaan transfer yang tidak terverifikasi merupakan tanda risiko penipuan."
  },
  {
    "id": "q44",
    "category": "keamanan",
    "correct": 2,
    "explanation": "Data sintetis cukup untuk belajar tanpa mengungkap informasi pribadi."
  },
  {
    "id": "q45",
    "category": "keamanan",
    "correct": 0,
    "explanation": "Data berkode masih dapat bersifat sensitif. Bagikan hanya sesuai tujuan dan izin."
  },
  {
    "id": "q46",
    "category": "keamanan",
    "correct": 2,
    "explanation": "Kemampuan offline bergantung pada browser dan keberhasilan pemuatan aset lokal."
  },
  {
    "id": "q47",
    "category": "keamanan",
    "correct": 1,
    "explanation": "Kamus dan panduan membantu memahami istilah sebelum mengisi data."
  },
  {
    "id": "q48",
    "category": "keamanan",
    "correct": 1,
    "explanation": "Nilai kuis hanya menunjukkan pemahaman pada soal yang dijawab, bukan keputusan kredit atau hasil verifikasi."
  }
];
function itemsFor(category){return category==='all'?bank:bank.filter(q=>q.category===category);}
function scoreQuiz(category,answers){
 const items=itemsFor(category).map(q=>{const a=Object.prototype.hasOwnProperty.call(answers,q.id)?answers[q.id]:null;const answered=Number.isInteger(a)&&a>=0&&a<3;return {id:q.id,answered,correct:answered&&a===q.correct,key:q.correct,explanation:q.explanation};});
 const correct=items.filter(q=>q.correct).length,answered=items.filter(q=>q.answered).length,total=items.length;
 return {correct,answered,total,wrong:answered-correct,unanswered:total-answered,percent:total?Math.round(correct/total*100):null,items};
}
function resetAnswers(category,answers){const next={...answers};itemsFor(category).forEach(q=>delete next[q.id]);return next;}
const api={categories,bank,itemsFor,scoreQuiz,resetAnswers};if(typeof module==='object'&&module.exports){module.exports=api;return;}
const d=root.document,f=d.getElementById('hr-quiz-form');if(!f)return;
const by=id=>d.getElementById(id), select=by('hr-quiz-category'), result=by('hr-quiz-result'), progress=by('hr-quiz-progress'), bar=by('hr-quiz-bar'), reset=by('hr-quiz-reset'), next=by('hr-quiz-next');
const fields=[...f.querySelectorAll('[data-quiz-id]')];const groups=[...f.querySelectorAll('[data-quiz-category]')];
function readAnswers(){const a={};fields.forEach(field=>{const el=field.querySelector('input:checked');if(el)a[field.dataset.quizId]=Number(el.value);});return a;}
function clearFeedback(){fields.forEach(field=>{const feedback=field.querySelector('.hr-feedback');feedback.textContent='';feedback.hidden=true;});result.textContent='Jawab pertanyaan lalu periksa.';}
function update(){const a=readAnswers(), s=scoreQuiz(select.value,a), overall=scoreQuiz('all',a);progress.textContent=s.answered+' dari '+s.total+' dijawab pada pilihan ini. Total: '+overall.answered+' dari '+overall.total+' soal.';bar.max=s.total||1;bar.value=s.answered;reset.textContent=select.value==='all'?'Ulangi semua 48 soal':'Ulangi kategori ini';next.hidden=select.value==='all'||select.value===categories[categories.length-1];}
function showCategory(){groups.forEach(g=>g.hidden=select.value!=='all'&&g.dataset.quizCategory!==select.value);clearFeedback();update();}
f.addEventListener('change',e=>{if(e.target===select){showCategory();return;}if(e.target.matches('input[type=radio]')){clearFeedback();update();}});
f.addEventListener('submit',e=>{e.preventDefault();const s=scoreQuiz(select.value,readAnswers());if(!s.total)return;clearFeedback();result.textContent=s.correct+' benar dari '+s.total+' soal; '+s.wrong+' belum tepat; '+s.unanswered+' belum dijawab. Nilai belajar: '+s.percent+'/100, bukan skor kredit.';s.items.forEach(x=>{const field=f.querySelector('[data-quiz-id="'+x.id+'"]'), feedback=field.querySelector('.hr-feedback');const key=field.querySelector('input[value="'+x.key+'"]');feedback.textContent=(x.answered?(x.correct?'Benar. ':'Belum tepat. '):'Belum dijawab. ')+'Jawaban benar: '+key.parentElement.textContent.trim()+'. '+x.explanation;feedback.hidden=false;});});
f.addEventListener('reset',e=>{e.preventDefault();const remaining=resetAnswers(select.value,readAnswers());fields.forEach(field=>{if(!Object.prototype.hasOwnProperty.call(remaining,field.dataset.quizId))field.querySelectorAll('input').forEach(el=>el.checked=false);});clearFeedback();update();});
next.addEventListener('click',()=>{const i=categories.indexOf(select.value);if(i<0||i>=categories.length-1)return;select.value=categories[i+1];showCategory();select.focus();});
// A fresh page starts with an empty quiz; no persistence or network calls.
fields.forEach(field=>field.querySelectorAll('input').forEach(el=>el.checked=false));select.value=categories[0];showCategory();
})(typeof globalThis!=='undefined'?globalThis:this);
