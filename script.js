/* ===============================================================
   LIN2VA - Asesmen HOTS SPLDV
   Perbaikan:
   1. Dashboard berbasis cloud (window.storage) - lintas perangkat
   2. Tampilan awal menampilkan indikator C4-C6
   3. Setiap soal memiliki label indikator kognitif
   4. Feedback muncul 60 detik sebelum lanjut otomatis
   5. Progress menghitung semua soal (PG + Esai)
=============================================================== */

let essayQuestionsStart = 15;
let essayScore = 0;
let currentEssay = 0;
let answersEssay = [];
let detailPenilaian = [];
let currentQuestion = 0;
let score = 0;
let nama = "";
let kelas = "";
let timer = null;
let timeLeft = 60;
let feedbackTimer = null;
let feedbackTimeLeft = 60;

const TOTAL_SOAL = 20; // 15 PG + 5 Esai

/* ===============================================================
   BANK SOAL - setiap soal memiliki properti level & indicator
=============================================================== */
const questions = [

/* === C4 ANALISIS === */
{
  level: "C4",
  indicator: "Menganalisis model SPLDV dari masalah kontekstual",
  question: "Di kantin sekolah, 2 roti dan 3 susu seharga Rp21.000, sedangkan 1 roti dan 2 susu seharga Rp13.000. Manakah model SPLDV yang paling tepat?",
  options: [
    "2x - 3y = 21000 dan x + y = 13000",
    "2x + 3y = 21000 dan x + 2y = 13000",
    "x + y = 21000 dan 2x + y = 13000",
    "3x + 2y = 21000 dan x + 2y = 13000"
  ],
  answer: 1,
  explanation: "Misalkan x = harga roti dan y = harga susu, maka model SPLDV yang sesuai adalah 2x + 3y = 21.000 dan x + 2y = 13.000. Operasi penjumlahan digunakan karena mewakili total harga barang yang dibeli."
},

{
  level: "C4",
  indicator: "Membedakan penggunaan operasi yang tepat dalam persamaan",
  question: "Sebuah toko memberikan data bahwa 3 buku dan 2 pensil berharga Rp19.000. Seorang siswa menuliskan model 3x - 2y = 19000. Analisis yang tepat terhadap model tersebut adalah...",
  options: [
    "Model benar karena menggunakan dua variabel",
    "Model salah karena tanda operasi tidak sesuai konteks",
    "Model benar jika x = pensil",
    "Model tidak perlu menggunakan variabel"
  ],
  answer: 1,
  explanation: "Dalam konteks pembelian, operasi yang tepat adalah penjumlahan (+), bukan pengurangan (-). Model yang benar adalah 3x + 2y = 19.000, karena total harga merupakan jumlah dari harga semua barang."
},

{
  level: "C4",
  indicator: "Mengidentifikasi makna solusi SPLDV dalam konteks nyata",
  question: "Seorang siswa menyelesaikan SPLDV dan memperoleh x = 4000 serta y = 3000. Apa arti solusi tersebut dalam konteks soal harga barang?",
  options: [
    "x dan y adalah jumlah barang",
    "x dan y adalah kode soal",
    "x dan y adalah harga masing-masing barang",
    "x dan y tidak memiliki arti"
  ],
  answer: 2,
  explanation: "Nilai variabel x dan y menunjukkan harga masing-masing barang. Dalam konteks soal, x = Rp4.000 adalah harga barang pertama dan y = Rp3.000 adalah harga barang kedua."
},

{
  level: "C4",
  indicator: "Menganalisis urutan langkah penyelesaian SPLDV",
  question: "Pada penyelesaian SPLDV, seorang siswa langsung menggambar grafik tanpa membuat model matematika terlebih dahulu. Analisis yang tepat adalah...",
  options: [
    "Model matematika tetap diperlukan sebelum grafik",
    "Langkah tersebut tepat",
    "Grafik tidak boleh digunakan dalam SPLDV",
    "Langkah tersebut pasti benar"
  ],
  answer: 0,
  explanation: "Model matematika harus dibuat terlebih dahulu sebelum menggambar grafik. Tanpa model yang benar, grafik tidak akan merepresentasikan masalah dengan tepat dan solusi yang diperoleh bisa salah."
},

{
  level: "C4",
  indicator: "Menganalisis kewajaran solusi SPLDV dalam konteks nyata",
  question: "Dalam suatu soal SPLDV, diketahui hasil akhirnya x = -2000. Berdasarkan konteks harga barang, analisis yang paling tepat adalah...",
  options: [
    "Hasil pasti benar",
    "Harga negatif tidak realistis sehingga kemungkinan ada kesalahan",
    "Negatif tidak mempengaruhi jawaban",
    "Semua jawaban SPLDV boleh negatif"
  ],
  answer: 1,
  explanation: "Harga barang tidak mungkin negatif dalam dunia nyata. Hasil x = -2.000 menunjukkan kemungkinan kesalahan dalam membentuk model atau proses perhitungan. Jawaban harus selalu dikembalikan ke konteks soal."
},

/* === C5 EVALUASI === */
{
  level: "C5",
  indicator: "Menilai efektivitas pemilihan metode penyelesaian SPLDV",
  question: "Seorang siswa menggunakan metode substitusi pada SPLDV yang memiliki koefisien besar dan sulit disederhanakan. Evaluasi terbaik terhadap strategi tersebut adalah...",
  options: [
    "Strategi sudah paling efisien",
    "Substitusi selalu salah",
    "Semua metode tidak dapat digunakan",
    "Eliminasi mungkin lebih efektif digunakan"
  ],
  answer: 3,
  explanation: "Metode eliminasi lebih efektif jika koefisien mudah disamakan, karena langkah-langkahnya lebih singkat. Pemilihan metode harus disesuaikan dengan bentuk persamaan yang diberikan untuk efisiensi."
},

{
  level: "C5",
  indicator: "Memvalidasi kebenaran proses penyelesaian SPLDV",
  question: "Dua siswa menyelesaikan SPLDV dengan metode berbeda tetapi hasil akhirnya sama. Kesimpulan yang paling tepat adalah...",
  options: [
    "Salah satu metode pasti salah",
    "Hasil bisa benar meskipun metode berbeda",
    "Metode harus selalu sama",
    "SPLDV hanya boleh memakai satu metode"
  ],
  answer: 1,
  explanation: "SPLDV dapat diselesaikan dengan berbagai metode (substitusi, eliminasi, grafik, campuran) selama prosesnya benar. Hasil yang sama dari metode berbeda justru memperkuat kebenaran jawaban."
},

{
  level: "C5",
  indicator: "Mengevaluasi kewajaran solusi berdasarkan konteks masalah",
  question: "Seorang siswa mendapatkan hasil x = 5000 dan y = -1000 dalam soal harga makanan. Evaluasi yang paling tepat adalah...",
  options: [
    "Jawaban benar sepenuhnya",
    "Hasil negatif tidak masalah",
    "Perlu memeriksa kembali model atau perhitungan",
    "Jawaban langsung diterima"
  ],
  answer: 2,
  explanation: "Harga makanan tidak mungkin negatif (y = -1.000 tidak masuk akal). Perlu dilakukan pengecekan ulang terhadap model SPLDV yang dibuat dan proses perhitungannya."
},

{
  level: "C5",
  indicator: "Membandingkan dan memilih metode yang paling efisien",
  question: "Dalam soal SPLDV, koefisien kedua variabel sudah sama. Metode yang paling efisien digunakan adalah...",
  options: [
    "Eliminasi",
    "Grafik",
    "Substitusi panjang",
    "Menebak"
  ],
  answer: 0,
  explanation: "Eliminasi paling cepat jika koefisien sudah sama karena kita bisa langsung menjumlah atau mengurangkan kedua persamaan tanpa perlu menyamakan koefisien terlebih dahulu."
},

{
  level: "C5",
  indicator: "Mengevaluasi pentingnya verifikasi jawaban SPLDV",
  question: "Seorang siswa menyimpulkan jawaban SPLDV tanpa mengecek kembali ke persamaan awal. Evaluasi yang tepat adalah...",
  options: [
    "Langkah tersebut sudah cukup",
    "Pengecekan kembali penting untuk memastikan solusi benar",
    "Pengecekan hanya membuang waktu",
    "SPLDV tidak perlu verifikasi"
  ],
  answer: 1,
  explanation: "Verifikasi dengan memasukkan solusi kembali ke persamaan awal sangat penting. Ini memastikan bahwa jawaban yang diperoleh memenuhi kedua persamaan sekaligus, bukan hanya satu."
},

/* === C6 KREASI === */
{
  level: "C6",
  indicator: "Merancang situasi yang tepat untuk dimodelkan sebagai SPLDV",
  question: "Situasi berikut yang PALING tepat dibuat menjadi model SPLDV adalah...",
  options: [
    "Warna favorit siswa",
    "Jumlah halaman satu buku",
    "Tinggi satu orang",
    "Perbandingan dua harga barang dalam transaksi"
  ],
  answer: 3,
  explanation: "SPLDV digunakan untuk situasi yang melibatkan dua variabel berbeda yang saling berhubungan dalam dua persamaan. Perbandingan dua harga barang dalam transaksi memenuhi syarat tersebut."
},

{
  level: "C6",
  indicator: "Memilih data yang tepat untuk membentuk persamaan SPLDV",
  question: "Seorang siswa ingin membuat soal SPLDV tentang kantin sekolah. Data yang paling sesuai digunakan adalah...",
  options: [
    "Harga dua jenis makanan dan total pembelian",
    "Nama siswa di kelas",
    "Warna meja kantin",
    "Jumlah pohon di sekolah"
  ],
  answer: 0,
  explanation: "SPLDV membutuhkan dua variabel dan hubungan matematis yang jelas. Harga dua jenis makanan dan total pembelian memberikan dua variabel (harga per item) yang dapat dinyatakan dalam dua persamaan."
},

{
  level: "C6",
  indicator: "Menyusun langkah awal pemodelan SPLDV secara mandiri",
  question: "Untuk membuat model SPLDV dari masalah sehari-hari, langkah pertama yang paling penting adalah...",
  options: [
    "Menggambar grafik",
    "Menghafal rumus",
    "Menentukan variabel",
    "Menjumlah semua angka"
  ],
  answer: 2,
  explanation: "Menentukan variabel adalah fondasi utama pemodelan SPLDV. Tanpa menetapkan apa yang diwakili oleh x dan y, persamaan tidak dapat dibentuk dengan tepat dan penyelesaian tidak akan bermakna."
},

{
  level: "C6",
  indicator: "Mengkonstruksi model SPLDV dengan variabel yang jelas berbeda",
  question: "Sebuah kelompok membuat model SPLDV dari masalah parkir motor dan mobil. Agar model benar, mereka harus memastikan bahwa...",
  options: [
    "Semua angka harus sama",
    "Setiap variabel mewakili objek berbeda",
    "Hasil selalu negatif",
    "Variabel tidak diperlukan"
  ],
  answer: 1,
  explanation: "Setiap variabel harus jelas mewakili objek yang berbeda (misalnya x = jumlah motor dan y = jumlah mobil). Kejelasan definisi variabel memastikan model SPLDV yang dibuat bermakna dan dapat diselesaikan."
},

{
  level: "C6",
  indicator: "Merancang soal cerita SPLDV yang lengkap dan kontekstual",
  question: "Dalam membuat soal cerita SPLDV, informasi yang paling penting untuk disediakan adalah...",
  options: [
    "Dua hubungan matematika yang berbeda",
    "Warna objek pada soal",
    "Nama panjang tokoh",
    "Gambar dekorasi"
  ],
  answer: 0,
  explanation: "Soal SPLDV yang baik harus menyediakan dua hubungan matematika yang berbeda (dua persamaan) yang melibatkan dua variabel. Tanpa dua hubungan tersebut, sistem persamaan tidak bisa diselesaikan."
}

];

/* ===============================================================
   SOAL ESAI
=============================================================== */
const essayQuestions = [

{
  essay: true,
  level: "C4",
  indicator: "Menganalisis dan membentuk model SPLDV dari data kontekstual",
  question: "Di koperasi sekolah, 2 buku tulis dan 3 pensil seharga Rp19.000. Sementara itu, 4 buku tulis dan 1 pensil seharga Rp23.000.\n\nAnalisislah bagaimana membentuk model SPLDV dari informasi tersebut dan tentukan harga satu buku tulis dan satu pensil secara runtut.",
  answerGuide: "Misalkan x = harga buku tulis dan y = harga pensil. Model SPLDV: 2x + 3y = 19000 dan 4x + y = 23000. Diselesaikan dengan eliminasi/substitusi sehingga diperoleh x = Rp5.000 dan y = Rp3.000.",
  rubric: {
    4: "Model SPLDV tepat, langkah penyelesaian lengkap, dan analisis runtut",
    3: "Model benar tetapi langkah kurang lengkap",
    2: "Ada pemahaman konsep tetapi masih ada kesalahan",
    1: "Jawaban belum menunjukkan analisis SPLDV",
    0: "Tidak menjawab atau tidak relevan"
  }
},

{
  essay: true,
  level: "C4",
  indicator: "Menganalisis alasan penggunaan SPLDV dalam situasi nyata",
  question: "Sebuah kantin menjual paket makanan. Paket A terdiri dari 1 nasi goreng dan 2 es teh seharga Rp20.000, sedangkan Paket B terdiri dari 2 nasi goreng dan 1 es teh seharga Rp25.000.\n\nAnalisislah mengapa situasi tersebut dapat diselesaikan menggunakan SPLDV dan jelaskan langkah penyelesaiannya.",
  answerGuide: "Karena terdapat dua variabel dan dua persamaan yang berbeda. Misalkan x = harga nasi goreng dan y = harga es teh. Model: x + 2y = 20000 dan 2x + y = 25000. Dengan eliminasi diperoleh x = Rp10.000 dan y = Rp5.000.",
  rubric: {
    4: "Analisis konsep tepat dan langkah penyelesaian jelas",
    3: "Konsep benar tetapi penjelasan kurang lengkap",
    2: "Sebagian konsep benar namun kurang runtut",
    1: "Jawaban kurang sesuai konsep SPLDV",
    0: "Tidak menjawab"
  }
},

{
  essay: true,
  level: "C5",
  indicator: "Mengevaluasi kemasukakalan solusi SPLDV dalam konteks nyata",
  question: "Seorang siswa menyelesaikan SPLDV dan memperoleh hasil harga pensil = Rp-1.000 dan harga buku = Rp5.000.\n\nEvaluasilah apakah hasil tersebut masuk akal dalam kehidupan sehari-hari. Jelaskan kemungkinan kesalahan yang dilakukan siswa.",
  answerGuide: "Harga barang tidak mungkin negatif sehingga hasil tidak realistis. Kemungkinan terjadi kesalahan dalam membuat model, proses eliminasi, substitusi, atau perhitungan operasi hitung.",
  rubric: {
    4: "Evaluasi logis, alasan kuat, dan mampu menemukan kemungkinan kesalahan",
    3: "Evaluasi benar tetapi alasan kurang lengkap",
    2: "Ada usaha mengevaluasi namun kurang tepat",
    1: "Jawaban tidak sesuai konteks",
    0: "Tidak menjawab"
  }
},

{
  essay: true,
  level: "C5",
  indicator: "Membandingkan metode dan memilih yang paling efektif",
  question: "Bandingkan metode eliminasi dan substitusi dalam menyelesaikan SPLDV. Menurutmu, metode mana yang lebih efektif digunakan untuk persamaan berikut?\n\n2x + y = 15\n2x - y = 5\n\nJelaskan alasanmu.",
  answerGuide: "Metode eliminasi lebih efektif karena koefisien variabel y langsung berlawanan sehingga mudah dieliminasi. Eliminasi menghasilkan 4x = 20 sehingga x = 5, lalu diperoleh y = 5.",
  rubric: {
    4: "Perbandingan metode jelas, alasan logis, dan contoh benar",
    3: "Perbandingan benar tetapi alasan kurang kuat",
    2: "Jawaban masih umum dan kurang tepat",
    1: "Tidak memahami perbedaan metode",
    0: "Tidak menjawab"
  }
},

{
  essay: true,
  level: "C6",
  indicator: "Merancang dan menyelesaikan soal cerita SPLDV secara mandiri",
  question: "Buatlah sebuah soal cerita kontekstual tentang kegiatan di sekolah atau kehidupan sehari-hari yang dapat diselesaikan menggunakan SPLDV. Tuliskan:\n1. Soal cerita\n2. Variabel\n3. Model SPLDV\n4. Langkah penyelesaian\n5. Kesimpulan hasil",
  answerGuide: "Siswa membuat soal sendiri yang memuat dua variabel dan dua persamaan, kemudian menyelesaikannya secara runtut menggunakan metode SPLDV.",
  rubric: {
    4: "Soal kreatif, kontekstual, model tepat, dan penyelesaian lengkap",
    3: "Soal baik tetapi ada sedikit kesalahan model/penyelesaian",
    2: "Soal kurang lengkap atau kurang kontekstual",
    1: "Belum menunjukkan pemahaman SPLDV",
    0: "Tidak menjawab"
  }
}

];

/* ===============================================================
   MULAI QUIZ
=============================================================== */
function mulaiQuiz(){
  nama = document.getElementById("nama").value.trim();
  kelas = document.getElementById("kelas").value.trim();

  if(nama === "" || kelas === ""){
    alert("Masukkan nama dan kelas terlebih dahulu!");
    return;
  }

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  showQuestion();
}

/* ===============================================================
   PROGRESS HELPER - menghitung semua soal (PG + Esai)
=============================================================== */
function updateProgress(soalKeberapa){
  let pct = (soalKeberapa / TOTAL_SOAL) * 100;
  document.getElementById("progress").style.width = pct + "%";
  document.getElementById("progress-label").innerHTML =
    "Progres: " + soalKeberapa + " / " + TOTAL_SOAL + " soal";
}

/* ===============================================================
   TAMPILKAN SOAL PG
=============================================================== */
function showQuestion(){
  let q = questions[currentQuestion];

  document.getElementById("nomor").innerHTML =
    "Soal " + (currentQuestion + 1) + " / " + TOTAL_SOAL;

  // Badge indikator
  let badgeClass = "badge-c4";
  if(q.level === "C5") badgeClass = "badge-c5";
  if(q.level === "C6") badgeClass = "badge-c6";

  document.getElementById("soal-badge").innerHTML =
    `<span class="badge-kognitif ${badgeClass}">${q.level} — ${q.level === "C4" ? "Analisis" : q.level === "C5" ? "Evaluasi" : "Kreasi"}</span>
     <span class="badge-pg">Pilihan Ganda</span>
     <span class="badge-indikator-text">📍 ${q.indicator}</span>`;

  document.getElementById("question").innerHTML = q.question;

  let optionsHTML = "";
  q.options.forEach((option, index)=>{
    optionsHTML += `
      <button class="option-btn" onclick="checkAnswer(${index})">
        ${option}
      </button>
    `;
  });

  document.getElementById("options").innerHTML = optionsHTML;
  document.getElementById("feedback").classList.add("hidden");
  document.getElementById("feedback-countdown").classList.add("hidden");
  document.getElementById("nextBtn").classList.add("hidden");
  document.getElementById("essay-box").classList.add("hidden");

  updateProgress(currentQuestion);
  startTimerPG();
}

/* ===============================================================
   CEK JAWABAN PG
=============================================================== */
function checkAnswer(selected){
  clearInterval(timer);
  let q = questions[currentQuestion];
  let feedback = document.getElementById("feedback");

  if(selected === q.answer){
    score++;
    document.getElementById("score").innerHTML = "Skor: " + score;
    feedback.innerHTML =
      `<h3>✅ Jawaban Benar!</h3><p>${q.explanation}</p>`;
  } else {
    feedback.innerHTML =
      `<h3>❌ Jawaban Kurang Tepat</h3>
       <p>${q.explanation}</p>`;
  }

  feedback.classList.remove("hidden");

  // Disable semua tombol
  document.querySelectorAll(".option-btn").forEach(btn=>{
    btn.disabled = true;
  });

  // Tampilkan countdown feedback 60 detik
  startFeedbackCountdown(()=>{
    nextQuestion();
  });
}

/* ===============================================================
   NEXT SOAL
=============================================================== */
function nextQuestion(){
  clearFeedbackCountdown();
  currentQuestion++;
  document.getElementById("feedback").classList.add("hidden");
  document.getElementById("feedback-countdown").classList.add("hidden");

  if(currentQuestion < questions.length){
    showQuestion();
  } else {
    showEssay();
  }
}

/* ===============================================================
   TAMPILKAN ESAI
=============================================================== */
function showEssay(){
  let soalGlobal = questions.length + currentEssay;

  document.getElementById("options").innerHTML = "";
  document.getElementById("feedback").classList.add("hidden");
  document.getElementById("feedback-countdown").classList.add("hidden");
  document.getElementById("nextBtn").classList.add("hidden");

  let q = essayQuestions[currentEssay];

  document.getElementById("nomor").innerHTML =
    "Soal " + (soalGlobal + 1) + " / " + TOTAL_SOAL;

  // Badge indikator esai
  let badgeClass = "badge-c4";
  if(q.level === "C5") badgeClass = "badge-c5";
  if(q.level === "C6") badgeClass = "badge-c6";

  document.getElementById("soal-badge").innerHTML =
    `<span class="badge-kognitif ${badgeClass}">${q.level} — ${q.level === "C4" ? "Analisis" : q.level === "C5" ? "Evaluasi" : "Kreasi"}</span>
     <span class="badge-esai">✍️ Uraian</span>
     <span class="badge-indikator-text">📍 ${q.indicator}</span>`;

  document.getElementById("question").innerHTML = q.question.replace(/\n/g, "<br>");

  document.getElementById("essay-box").classList.remove("hidden");
  document.getElementById("essay-answer").value = "";

  updateProgress(soalGlobal);
  startTimerEssay();
}

/* ===============================================================
   SUBMIT ESAI
=============================================================== */
function submitEssay(){
  clearInterval(timer);
  let jawaban = document.getElementById("essay-answer").value;

  if(jawaban.trim() === ""){
    alert("Jawaban tidak boleh kosong!");
    return;
  }

  let soal = essayQuestions[currentEssay];
  let skor = cekSkorEsai(jawaban, soal);

  essayScore += skor;
  detailPenilaian.push({
    soal: soal.question,
    level: soal.level,
    indicator: soal.indicator,
    skor: skor
  });

  answersEssay.push(jawaban);

  let feedbackText = "";
  if(skor === 4){
    feedbackText = "🌟 Sangat baik! Jawaban lengkap, model SPLDV benar dan analisis sangat kuat.";
  } else if(skor === 3){
    feedbackText = "👍 Baik! Model sudah benar, tetapi penjelasan belum lengkap.";
  } else if(skor === 2){
    feedbackText = "⚠️ Cukup. Ada pemahaman SPLDV, tetapi masih belum runtut.";
  } else {
    feedbackText = "❌ Perlu perbaikan. Jawaban belum menunjukkan pemahaman SPLDV.";
  }

  document.getElementById("feedback").innerHTML =
    `<h3>📘 Feedback Esai (${soal.level})</h3>
     <p><b>Skor:</b> ${skor}/4</p>
     <p>${feedbackText}</p>
     <hr>
     <p><b>Jawaban Ideal:</b></p>
     <p>${soal.answerGuide}</p>`;

  document.getElementById("feedback").classList.remove("hidden");
  document.getElementById("essay-box").classList.add("hidden");

  // Update progress setelah submit esai
  let soalGlobal = questions.length + currentEssay;
  updateProgress(soalGlobal + 1);

  // Lanjut dengan countdown 60 detik
  currentEssay++;

  if(currentEssay < essayQuestions.length){
    startFeedbackCountdown(()=>{
      showEssay();
    });
  } else {
    startFeedbackCountdown(()=>{
      showResult();
    });
  }
}

/* ===============================================================
   FEEDBACK COUNTDOWN - 60 detik sebelum lanjut otomatis
=============================================================== */
function startFeedbackCountdown(callback){
  clearFeedbackCountdown();
  feedbackTimeLeft = 60;

  let countdownEl = document.getElementById("feedback-countdown");
  let nextBtn = document.getElementById("nextBtn");

  countdownEl.innerHTML =
    `Lanjut otomatis dalam <span>${feedbackTimeLeft}</span> detik. <a href="#" onclick="skipFeedback(); return false;" style="color:#facc15;">Lanjut sekarang →</a>`;
  countdownEl.classList.remove("hidden");

  nextBtn.classList.remove("hidden");
  nextBtn.textContent = "Soal Berikutnya (" + feedbackTimeLeft + ")";

  // Override onclick nextBtn agar memanggil callback
  nextBtn.onclick = function(){
    clearFeedbackCountdown();
    callback();
  };

  feedbackTimer = setInterval(()=>{
    feedbackTimeLeft--;
    let sp = countdownEl.querySelector("span");
    if(sp) sp.textContent = feedbackTimeLeft;
    nextBtn.textContent = "Soal Berikutnya (" + feedbackTimeLeft + ")";

    if(feedbackTimeLeft <= 0){
      clearFeedbackCountdown();
      callback();
    }
  }, 1000);
}

function clearFeedbackCountdown(){
  if(feedbackTimer){
    clearInterval(feedbackTimer);
    feedbackTimer = null;
  }
}

function skipFeedback(){
  // dipanggil dari link "Lanjut sekarang" — klik nextBtn secara programatik
  document.getElementById("nextBtn").click();
}

/* ===============================================================
   TIMER PG (60 detik)
=============================================================== */
function startTimerPG(){
  clearInterval(timer);
  timeLeft = 60;
  let timerEl = document.getElementById("timer");
  let timerBox = document.getElementById("timer-box");

  timerEl.innerHTML = timeLeft;
  timerBox.classList.remove("warning");

  timer = setInterval(()=>{
    timeLeft--;
    timerEl.innerHTML = timeLeft;

    if(timeLeft <= 10){
      timerBox.classList.add("warning");
    }

    if(timeLeft <= 0){
      clearInterval(timer);
      alert("⏰ Waktu habis!");
      checkAnswer(-1);
    }
  }, 1000);
}

/* ===============================================================
   TIMER ESAI (120 detik)
=============================================================== */
function startTimerEssay(){
  clearInterval(timer);
  timeLeft = 120;
  let timerEl = document.getElementById("timer");
  let timerBox = document.getElementById("timer-box");

  timerEl.innerHTML = timeLeft;
  timerBox.classList.remove("warning");

  timer = setInterval(()=>{
    timeLeft--;
    timerEl.innerHTML = timeLeft;

    if(timeLeft <= 15){
      timerBox.classList.add("warning");
    }

    if(timeLeft <= 0){
      clearInterval(timer);
      alert("⏰ Waktu esai habis!");
      document.getElementById("essay-answer").value +=
        "\n\n(Waktu habis - jawaban otomatis dikirim)";
      submitEssay();
    }
  }, 1000);
}

/* ===============================================================
   CEK SKOR ESAI
=============================================================== */
function cekSkorEsai(jawaban, soal){
  let text = jawaban.toLowerCase().trim();
  let skor = 0;

  if(text.length < 15 ||
     text === "asdf" || text === "qwerty" ||
     text === "aaa" || text === "bbb"){
    return 0;
  }

  let kataKunci = [
    "x", "y", "persamaan", "spldv", "eliminasi",
    "substitusi", "variabel", "harga", "model",
    "penyelesaian", "metode", "hasil"
  ];

  let jumlahKataKunci = 0;
  kataKunci.forEach(kata=>{
    if(text.includes(kata)) jumlahKataKunci++;
  });

  let jumlahKata = text.split(" ").length;

  if(soal.level === "C4"){
    if(jumlahKataKunci >= 5 && jumlahKata >= 25) skor = 4;
    else if(jumlahKataKunci >= 4 && jumlahKata >= 18) skor = 3;
    else if(jumlahKataKunci >= 2) skor = 2;
    else skor = 1;
  }
  else if(soal.level === "C5"){
    if((text.includes("tidak masuk akal") || text.includes("kesalahan") || text.includes("negatif")) && jumlahKata >= 20) skor = 4;
    else if(text.includes("kesalahan") || text.includes("evaluasi")) skor = 3;
    else if(jumlahKataKunci >= 2) skor = 2;
    else skor = 1;
  }
  else if(soal.level === "C6"){
    if(jumlahKataKunci >= 5 && text.includes("=") && jumlahKata >= 25) skor = 4;
    else if(jumlahKataKunci >= 4 && text.includes("=")) skor = 3;
    else if(jumlahKataKunci >= 2) skor = 2;
    else skor = 1;
  }

  return skor;
}

/* ===============================================================
   HASIL AKHIR
=============================================================== */
function showResult(){
  clearInterval(timer);
  clearFeedbackCountdown();

  document.getElementById("feedback").classList.add("hidden");
  document.getElementById("feedback").innerHTML = "";
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  let nilaiPG = Math.round((score / questions.length) * 100);
  let nilaiEsai = Math.round((essayScore / (essayQuestions.length * 4)) * 100);
  let nilaiAkhir = Math.round((nilaiPG + nilaiEsai) / 2);

  // Simpan ke cloud storage
  simpanHasil(nilaiPG, nilaiEsai, nilaiAkhir);

  document.getElementById("finalName").innerHTML = "Nama: " + nama;
  document.getElementById("finalClass").innerHTML = "Kelas: " + kelas;

  document.getElementById("finalScore").innerHTML = `
    <div style="color:#111827; line-height:1.8; font-weight:500;">
      Nilai PG: <b>${nilaiPG}</b><br>
      Nilai Esai: <b>${nilaiEsai}</b><br>
      <h2 style="margin-top:10px; color:#2563eb;">🏆 Nilai Akhir: ${nilaiAkhir}</h2>
      <br>
      <button onclick="lihatPenilaian()" class="next-btn">📊 Lihat Rincian Penskoran</button>
      <button onclick="showDashboard()" class="next-btn" style="margin-top:10px;">📋 Lihat Dashboard</button>
      <div id="detail-penilaian"></div>
    </div>
  `;

  let motivasi = "";
  if(nilaiAkhir >= 80) motivasi = "🌟 Luar biasa! Kamu menguasai SPLDV dengan sangat baik.";
  else if(nilaiAkhir >= 60) motivasi = "👍 Bagus! Tingkatkan lagi pemahamanmu.";
  else motivasi = "💪 Terus berlatih! Kamu pasti bisa meningkat.";

  document.getElementById("motivasi").innerHTML = motivasi;
}

/* ===============================================================
   SIMPAN HASIL KE CLOUD STORAGE (window.storage)
   Jika tidak tersedia, fallback ke localStorage
=============================================================== */
async function simpanHasil(nilaiPG, nilaiEsai, nilaiAkhir){
  let dataSiswa = {
    nama: nama,
    kelas: kelas,
    nilaiPG: nilaiPG,
    nilaiEsai: nilaiEsai,
    nilaiAkhir: nilaiAkhir,
    tanggal: new Date().toLocaleString("id-ID")
  };

  if(typeof window.storage !== "undefined"){
    // Cloud storage - shared = true agar bisa diakses semua perangkat
    try {
      let key = "siswa:" + Date.now() + "_" + Math.random().toString(36).substr(2,5);
      await window.storage.set(key, JSON.stringify(dataSiswa), true);
    } catch(e){
      console.error("Cloud storage error:", e);
      simpanKeLokal(dataSiswa);
    }
  } else {
    simpanKeLokal(dataSiswa);
  }
}

function simpanKeLokal(dataSiswa){
  let hasil = JSON.parse(localStorage.getItem("hasilSPLDV")) || [];
  hasil.push(dataSiswa);
  localStorage.setItem("hasilSPLDV", JSON.stringify(hasil));
}

/* ===============================================================
   RINCIAN PENILAIAN
=============================================================== */
function lihatPenilaian(){
  let totalPG = questions.length;
  let benarPG = score;
  let salahPG = totalPG - benarPG;
  let poinPerPG = 100 / totalPG;
  let totalPoinPG = (benarPG * poinPerPG).toFixed(2);

  let html = `
    <div style="background:white; padding:25px; border-radius:15px; margin-top:20px; text-align:left; box-shadow:0 2px 10px rgb(0,0,0); color:#111827; line-height:1.7;">
      <h2 style="color:#0f172a;">📊 Rincian Penilaian</h2>
      <hr>
      <h3 style="color:#2563eb;">✅ Penilaian Pilihan Ganda</h3>
      <p style="color:#111827;font-weight:500;"><b>Jumlah Soal PG:</b> ${totalPG}</p>
      <p style="color:#111827;font-weight:500;"><b>Jawaban Benar:</b> ${benarPG}</p>
      <p style="color:#111827;font-weight:500;"><b>Jawaban Salah:</b> ${salahPG}</p>
      <p style="color:#111827;font-weight:500;"><b>Poin Tiap Soal:</b> 100 ÷ ${totalPG} = <b>${poinPerPG.toFixed(2)}</b></p>
      <p style="color:#111827;font-weight:500;"><b>Total Nilai PG:</b> ${benarPG} × ${poinPerPG.toFixed(2)} = <b>${totalPoinPG}</b></p>
      <hr>
      <h3 style="color:#16a34a;">📝 Penilaian Esai</h3>
  `;

  detailPenilaian.forEach((item, index)=>{
    let alasan = "";
    if(item.skor === 4){
      alasan = "✅ Variabel ditentukan dengan benar<br>✅ Model SPLDV tepat<br>✅ Langkah penyelesaian lengkap<br>✅ Analisis logis dan runtut";
    } else if(item.skor === 3){
      alasan = "✅ Konsep SPLDV benar<br>✅ Model matematika sesuai<br>⚠️ Penjelasan kurang lengkap";
    } else if(item.skor === 2){
      alasan = "✅ Ada usaha memahami konsep<br>⚠️ Model/perhitungan masih ada kesalahan";
    } else {
      alasan = "❌ Variabel belum tepat<br>❌ Model SPLDV salah<br>❌ Penyelesaian belum sesuai";
    }

    html += `
      <div style="background:#f8fafc; padding:18px; margin-top:15px; border-radius:12px; border-left:5px solid #0e307b; color:#111827;">
        <h4 style="margin-bottom:8px; color:#0f172a;">Esai ${index + 1} — ${item.level}</h4>
        <p style="font-size:13px; color:#475569; margin-bottom:8px;"><i>📍 ${item.indicator}</i></p>
        <p style="color:#111827;font-weight:500;"><b>Skor:</b> ${item.skor}/4</p>
        <p style="color:#111827;font-weight:600;"><b>Alasan:</b></p>
        <p style="color:#111827;font-weight:500;">${alasan}</p>
      </div>
    `;
  });

  let nilaiPG = Math.round((score / questions.length) * 100);
  let nilaiEsai = Math.round((essayScore / (essayQuestions.length * 4)) * 100);
  let nilaiAkhir = Math.round((nilaiPG + nilaiEsai) / 2);

  html += `
    <hr>
    <h3 style="color:#dc2626;">🎯 Perhitungan Nilai Akhir</h3>
    <p style="color:#111827;font-weight:500;"><b>Nilai PG:</b> ${nilaiPG}</p>
    <p style="color:#111827;font-weight:500;"><b>Nilai Esai:</b> ${nilaiEsai}</p>
    <p style="color:#111827;font-weight:500;"><b>Rumus:</b> (${nilaiPG} + ${nilaiEsai}) ÷ 2</p>
    <div style="background:#ecfeff; padding:15px; border-radius:10px; margin-top:15px; border:2px solid #70c7d6;">
      <h2 style="color:#0f172a; margin:0;">🏆 Nilai Akhir = ${nilaiAkhir}</h2>
    </div>
    </div>
  `;

  document.getElementById("detail-penilaian").innerHTML = html;
}

/* ===============================================================
   DASHBOARD - Baca dari cloud storage atau localStorage
=============================================================== */
async function showDashboard(){
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("dashboard-screen").classList.remove("hidden");

  let statusEl = document.getElementById("cloud-status");
  statusEl.innerHTML = "⏳ Memuat data...";
  statusEl.style.color = "#94a3b8";

  let data = [];

  if(typeof window.storage !== "undefined"){
    try {
      let keysResult = await window.storage.list("siswa:", true);
      if(keysResult && keysResult.keys && keysResult.keys.length > 0){
        for(let key of keysResult.keys){
          try {
            let item = await window.storage.get(key, true);
            if(item && item.value){
              data.push(JSON.parse(item.value));
            }
          } catch(e){}
        }
        statusEl.innerHTML = "☁️ Terhubung ke penyimpanan bersama (" + data.length + " data)";
        statusEl.style.color = "#34d399";
      } else {
        statusEl.innerHTML = "☁️ Penyimpanan bersama — belum ada data";
        statusEl.style.color = "#94a3b8";
      }
    } catch(e){
      // Fallback ke localStorage
      data = JSON.parse(localStorage.getItem("hasilSPLDV")) || [];
      statusEl.innerHTML = "💾 Data lokal (perangkat ini saja) — " + data.length + " data";
      statusEl.style.color = "#f59e0b";
    }
  } else {
    // localStorage fallback
    data = JSON.parse(localStorage.getItem("hasilSPLDV")) || [];
    statusEl.innerHTML = "💾 Penyimpanan lokal — " + data.length + " data";
    statusEl.style.color = "#f59e0b";
  }

  tampilkanDashboard(data);
}

function tampilkanDashboard(data){
  let html = "";

  if(data.length === 0){
    html = `<p>Belum ada data hasil siswa.</p>`;
  } else {
    // Tabel semua data
    html = `
      <table style="width:100%; border-collapse:collapse; margin-top:20px;">
        <tr style="background:#2563eb; color:white;">
          <th style="padding:10px;">No</th>
          <th style="padding:10px;">Nama</th>
          <th style="padding:10px;">Kelas</th>
          <th style="padding:10px;">PG</th>
          <th style="padding:10px;">Esai</th>
          <th style="padding:10px;">Akhir</th>
          <th style="padding:10px;">Tanggal</th>
        </tr>
    `;

    data.forEach((item, index)=>{
      html += `
        <tr style="background:white; color:#111827; text-align:center; border-bottom:1px solid #ddd;">
          <td style="padding:10px;">${index + 1}</td>
          <td style="padding:10px;">${item.nama}</td>
          <td style="padding:10px;">${item.kelas}</td>
          <td style="padding:10px;">${item.nilaiPG}</td>
          <td style="padding:10px;">${item.nilaiEsai}</td>
          <td style="padding:10px;"><b>${item.nilaiAkhir}</b></td>
          <td style="padding:10px;">${item.tanggal}</td>
        </tr>
      `;
    });

    html += `</table>`;
  }

  // Leaderboard 5 besar
  let sorted = [...data].sort((a,b)=> b.nilaiAkhir - a.nilaiAkhir);
  let leaderboardHTML = `
    <div style="background:white; padding:20px; border-radius:15px; margin-bottom:20px; box-shadow:0 2px 10px rgba(0,0,0,0.1);">
      <h2 style="color:#2563eb; text-align:center; margin-bottom:15px;">🏆 Leaderboard 5 Besar</h2>
      <table style="width:100%; border-collapse:collapse;">
        <tr style="background:#2563eb; color:white;">
          <th style="padding:10px;">Rank</th>
          <th style="padding:10px;">Nama</th>
          <th style="padding:10px;">Kelas</th>
          <th style="padding:10px;">Nilai</th>
        </tr>
  `;

  sorted.slice(0,5).forEach((item, index)=>{
    let medal = ["🥇","🥈","🥉","🏅","🏅"][index] || "🏅";
    leaderboardHTML += `
      <tr style="background:white; text-align:center; color:#111827; border-bottom:1px solid #ddd;">
        <td style="padding:10px;">${medal}</td>
        <td style="padding:10px;">${item.nama}</td>
        <td style="padding:10px;">${item.kelas}</td>
        <td style="padding:10px;"><b>${item.nilaiAkhir}</b></td>
      </tr>
    `;
  });

  leaderboardHTML += `</table></div>`;

  document.getElementById("dashboard-data").innerHTML = leaderboardHTML + html;
}

/* ===============================================================
   HAPUS DASHBOARD
=============================================================== */
async function hapusDashboard(){
  let konfirmasi = confirm("Apakah yakin ingin menghapus seluruh data hasil siswa?");
  if(!konfirmasi) return;

  if(typeof window.storage !== "undefined"){
    try {
      let keysResult = await window.storage.list("siswa:", true);
      if(keysResult && keysResult.keys){
        for(let key of keysResult.keys){
          try { await window.storage.delete(key, true); } catch(e){}
        }
      }
    } catch(e){}
  }

  localStorage.removeItem("hasilSPLDV");

  document.getElementById("dashboard-data").innerHTML = `
    <div style="background:white; padding:20px; border-radius:12px; margin-top:20px; color:#111827; font-weight:600;">
      📂 Semua data dashboard berhasil dihapus
    </div>
  `;
  document.getElementById("cloud-status").innerHTML = "☁️ Data berhasil dihapus";
}

/* ===============================================================
   KEMBALI HOME
=============================================================== */
function kembaliHome(){
  document.getElementById("dashboard-screen").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
}

/* ===============================================================
   EXPORT EXCEL
=============================================================== */
async function exportExcel(){
  let data = [];

  if(typeof window.storage !== "undefined"){
    try {
      let keysResult = await window.storage.list("siswa:", true);
      if(keysResult && keysResult.keys){
        for(let key of keysResult.keys){
          try {
            let item = await window.storage.get(key, true);
            if(item && item.value) data.push(JSON.parse(item.value));
          } catch(e){}
        }
      }
    } catch(e){}
  }

  if(data.length === 0){
    data = JSON.parse(localStorage.getItem("hasilSPLDV")) || [];
  }

  if(data.length === 0){
    alert("Tidak ada data untuk diexport!");
    return;
  }

  let tabel = `<table border="1">
    <tr>
      <th>No</th><th>Nama</th><th>Kelas</th>
      <th>Nilai PG</th><th>Nilai Esai</th>
      <th>Nilai Akhir</th><th>Tanggal</th>
    </tr>`;

  data.forEach((item, index)=>{
    tabel += `<tr>
      <td>${index+1}</td><td>${item.nama}</td><td>${item.kelas}</td>
      <td>${item.nilaiPG}</td><td>${item.nilaiEsai}</td>
      <td>${item.nilaiAkhir}</td><td>${item.tanggal}</td>
    </tr>`;
  });

  tabel += `</table>`;

  let blob = new Blob(['\ufeff', tabel], { type:'application/vnd.ms-excel' });
  let url = URL.createObjectURL(blob);
  let link = document.createElement("a");
  link.href = url;
  link.download = "Dashboard_Hasil_SPLDV.xls";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}