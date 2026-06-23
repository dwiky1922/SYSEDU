'use strict';

/* ============================================================
   QUIZ DATA (10 Level — Sistem Operasi SMK Kelas X)
   Catatan: urutan jawaban akan diacak saat setiap soal dimuat.
============================================================ */
const quizData = [
  {
    level: 1,
    question: 'Apa peran CPU ketika sistem operasi sedang menjalankan banyak aplikasi?',
    correct: 'Menjalankan instruksi proses, membagi waktu kerja, dan merespons perintah sistem',
    options: [
      'Menyimpan seluruh data secara permanen walaupun komputer dimatikan',
      'Menjalankan instruksi proses, membagi waktu kerja, dan merespons perintah sistem',
      'Mengganti fungsi RAM agar tidak diperlukan lagi',
      'Membuat jaringan internet tanpa perangkat jaringan'
    ],
    materi: `CPU adalah pusat eksekusi instruksi. Saat sistem operasi berjalan, CPU digunakan untuk menjalankan proses, merespons input pengguna, melakukan perhitungan, dan menjalankan perintah dari aplikasi.\n\nSistem operasi tidak membiarkan satu aplikasi memakai CPU terus-menerus. Melalui penjadwalan proses, CPU bergantian melayani beberapa proses sehingga komputer terasa dapat menjalankan banyak tugas sekaligus.`
  },
  {
    level: 2,
    question: 'Fungsi sistem operasi yang paling lengkap adalah ...',
    correct: 'Mengelola proses, memori, file, perangkat I/O, keamanan, dan antarmuka pengguna',
    options: [
      'Mengelola proses, memori, file, perangkat I/O, keamanan, dan antarmuka pengguna',
      'Hanya mengganti tema, wallpaper, dan suara notifikasi',
      'Hanya menjalankan browser tanpa mengatur perangkat keras',
      'Menghapus data pengguna setiap komputer dinyalakan'
    ],
    materi: `Sistem operasi adalah perangkat lunak utama yang menghubungkan pengguna, aplikasi, dan perangkat keras. Fungsinya tidak hanya menampilkan desktop, tetapi juga mengatur proses, memori, file, driver, keamanan, jaringan, dan perangkat input-output.\n\nKarena itu, tanpa sistem operasi, perangkat keras komputer akan sulit digunakan secara teratur oleh pengguna.`
  },
  {
    level: 3,
    question: 'Urutan booting yang paling tepat adalah ...',
    correct: 'Power on → BIOS/UEFI melakukan POST → bootloader ditemukan → kernel OS dimuat → login/desktop muncul',
    options: [
      'Login/desktop muncul → BIOS/UEFI mencari bootloader → power on',
      'Aplikasi dibuka → kernel hilang → komputer baru menyala',
      'Power on → BIOS/UEFI melakukan POST → bootloader ditemukan → kernel OS dimuat → login/desktop muncul',
      'Printer menyala → file dihapus → sistem operasi dimuat'
    ],
    materi: `Booting adalah proses dari komputer mulai dinyalakan sampai sistem operasi siap dipakai. Pada tahap awal, BIOS/UEFI melakukan pemeriksaan perangkat keras atau POST. Setelah itu firmware mencari bootloader pada media penyimpanan.\n\nBootloader kemudian membantu memuat kernel sistem operasi ke memori, lalu layanan sistem dan tampilan login atau desktop dijalankan.`
  },
  {
    level: 4,
    question: 'Kernel disebut inti sistem operasi karena ...',
    correct: 'Kernel mengatur akses aplikasi ke CPU, memori, perangkat keras, dan sistem file',
    options: [
      'Kernel adalah ikon aplikasi yang muncul di desktop',
      'Kernel hanya berfungsi sebagai gambar latar layar utama',
      'Kernel mengatur akses aplikasi ke CPU, memori, perangkat keras, dan sistem file',
      'Kernel adalah nama lain dari kabel monitor'
    ],
    materi: `Kernel adalah bagian inti sistem operasi. Kernel menangani komunikasi antara aplikasi dan hardware, mengatur proses, memori, driver, sistem file, serta hak akses.\n\nAplikasi tidak boleh mengakses hardware secara sembarangan. Kernel menjadi pengendali agar pemakaian sumber daya tetap tertib, aman, dan tidak saling merusak.`
  },
  {
    level: 5,
    question: 'Saat RAM hampir penuh, langkah sistem operasi yang paling masuk akal adalah ...',
    correct: 'Memindahkan sebagian data sementara ke virtual memory/swap dan mengatur prioritas proses',
    options: [
      'Mengubah monitor menjadi RAM tambahan',
      'Memindahkan sebagian data sementara ke virtual memory/swap dan mengatur prioritas proses',
      'Menghapus BIOS/UEFI agar ruang RAM bertambah',
      'Mematikan semua file sistem secara permanen'
    ],
    materi: `Manajemen memori mengatur pembagian RAM untuk aplikasi dan proses sistem. Ketika RAM terbatas, sistem operasi dapat memakai virtual memory atau swap, yaitu ruang pada storage yang digunakan sebagai memori tambahan sementara.\n\nVirtual memory membantu komputer tetap berjalan, tetapi kecepatannya biasanya lebih lambat daripada RAM asli. Karena itu, menutup aplikasi yang tidak digunakan tetap menjadi langkah yang baik.`
  },
  {
    level: 6,
    question: 'Contoh manajemen proses yang benar pada sistem operasi adalah ...',
    correct: 'Menjadwalkan proses aktif agar CPU dapat digunakan bergantian secara adil',
    options: [
      'Menjadwalkan proses aktif agar CPU dapat digunakan bergantian secara adil',
      'Mengubah semua file dokumen menjadi program otomatis',
      'Membiarkan satu aplikasi memakai CPU tanpa batas selamanya',
      'Menyimpan password pengguna di layar monitor'
    ],
    materi: `Proses adalah program yang sedang berjalan. Sistem operasi mengatur proses melalui penjadwalan CPU, prioritas, status proses, dan penghentian proses yang tidak merespons.\n\nDengan manajemen proses, komputer dapat menjalankan browser, editor teks, antivirus, dan layanan sistem secara bergantian tanpa membuat satu program selalu menguasai CPU.`
  },
  {
    level: 7,
    question: 'Seorang pengguna tidak bisa mengubah file sistem di folder tertentu. Penyebab yang paling mungkin adalah ...',
    correct: 'Hak akses pengguna tidak cukup untuk menulis atau mengubah file tersebut',
    options: [
      'Hard disk pasti berubah menjadi GPU',
      'Hak akses pengguna tidak cukup untuk menulis atau mengubah file tersebut',
      'Monitor belum dipasang pada mode gaming',
      'Kapasitas speaker terlalu kecil'
    ],
    materi: `Sistem operasi memiliki mekanisme izin akses atau permission. File tertentu hanya boleh dibaca, diubah, atau dijalankan oleh pengguna yang memiliki hak tertentu, misalnya administrator.\n\nPengaturan hak akses penting untuk melindungi file sistem, mencegah perubahan tidak sengaja, dan mengurangi risiko kerusakan akibat program berbahaya.`
  },
  {
    level: 8,
    question: 'Peran driver perangkat dalam sistem operasi adalah ...',
    correct: 'Menjadi penghubung agar sistem operasi dapat mengenali dan mengendalikan perangkat keras tertentu',
    options: [
      'Menghapus kebutuhan sistem operasi pada komputer',
      'Membuat semua aplikasi berjalan tanpa CPU',
      'Menjadi penghubung agar sistem operasi dapat mengenali dan mengendalikan perangkat keras tertentu',
      'Mengubah file gambar menjadi kabel fisik'
    ],
    materi: `Driver adalah perangkat lunak penghubung antara sistem operasi dan perangkat keras tertentu, seperti printer, kartu grafis, audio, touchpad, atau adapter Wi-Fi.\n\nJika driver tidak cocok atau belum terpasang, perangkat bisa tidak terdeteksi, fitur tidak lengkap, atau performanya tidak optimal.`
  },
  {
    level: 9,
    question: 'Komputer sering lambat karena terlalu banyak program startup. Solusi paling tepat adalah ...',
    correct: 'Menonaktifkan program startup yang tidak penting melalui pengaturan sistem atau Task Manager',
    options: [
      'Mencabut RAM ketika komputer menyala agar lebih ringan',
      'Mengganti nama semua folder menjadi STARTUP',
      'Menonaktifkan program startup yang tidak penting melalui pengaturan sistem atau Task Manager',
      'Menghapus kernel supaya booting lebih cepat'
    ],
    materi: `Program startup adalah aplikasi yang berjalan otomatis saat sistem operasi mulai aktif. Jika terlalu banyak, proses booting bisa lebih lama dan RAM/CPU lebih cepat penuh.\n\nSolusi yang aman adalah meninjau daftar startup, lalu menonaktifkan aplikasi yang tidak diperlukan. Program penting seperti driver, keamanan, atau layanan sistem sebaiknya tidak dinonaktifkan sembarangan.`
  },
  {
    level: 10,
    question: 'Mengapa pembaruan sistem operasi penting untuk keamanan?',
    correct: 'Karena update dapat menambal celah keamanan, memperbaiki bug, dan meningkatkan stabilitas sistem',
    options: [
      'Karena update selalu menghapus semua virus tanpa perlu antivirus atau kebiasaan aman',
      'Karena update hanya berguna untuk mengganti warna folder',
      'Karena update dapat menambal celah keamanan, memperbaiki bug, dan meningkatkan stabilitas sistem',
      'Karena update membuat komputer tidak membutuhkan password'
    ],
    materi: `Pembaruan sistem operasi penting karena dapat memperbaiki bug, menutup celah keamanan, meningkatkan kompatibilitas perangkat, dan menjaga stabilitas sistem.\n\nNamun, pengguna tetap perlu menjaga keamanan dasar seperti memakai password yang kuat, berhati-hati terhadap file asing, melakukan backup, dan tidak memasang aplikasi dari sumber tidak tepercaya.`
  }
];

/* ============================================================
   STATE
============================================================ */
let currentQuiz = 0;
let quizScore   = 0;
let currentAnswerIndex = 0;
let currentShuffledOptions = [];
let quizTransitionTimer = null;

/* ============================================================
   START QUIZ
============================================================ */
function startQuiz() {
  currentQuiz = 0;
  quizScore   = 0;
  currentAnswerIndex = 0;
  currentShuffledOptions = [];
  clearQuizTransition();
  showScreen('screen-quiz');
  loadQuiz();
}

/* ============================================================
   LOAD QUIZ
============================================================ */
function loadQuiz() {
  const data = quizData[currentQuiz];
  if (!data) return;

  // Level & progress
  document.getElementById('quiz-number').innerText = 'LEVEL ' + data.level + ' / ' + quizData.length;
  document.getElementById('quiz-score').innerText  = quizScore;

  const pct = ((currentQuiz + 1) / quizData.length) * 100;
  document.getElementById('quiz-prog-fill').style.width = pct + '%';

  // Visual level (khusus level yang memiliki gambar)
  const visual = document.getElementById('quiz-visual');
  const img = document.getElementById('quiz-img');
  const caption = document.getElementById('quiz-img-caption');
  if (visual && img && data.image) {
    img.src = data.image;
    img.alt = data.imageCaption || 'Ilustrasi materi quiz';
    if (caption) caption.innerText = data.imageCaption || 'Ilustrasi materi';
    visual.classList.remove('hidden');
  } else if (visual) {
    visual.classList.add('hidden');
  }

  // Question
  document.getElementById('quiz-question').innerText = data.question;

  // Options diacak agar jawaban tidak selalu berada di pilihan A
  currentShuffledOptions = shuffleQuizOptions(data.options);
  currentAnswerIndex = currentShuffledOptions.findIndex(opt => opt === data.correct);

  for (let i = 0; i < 4; i++) {
    const btn = document.getElementById('option' + i);
    btn.innerText = getOptionLabel(i) + '. ' + currentShuffledOptions[i];
    btn.disabled  = false;
    btn.className = 'quiz-opt';
  }

  // Clear feedback
  document.getElementById('quiz-feedback').innerHTML = '';
}

/* ============================================================
   CHECK ANSWER
============================================================ */
function checkAnswer(index) {
  const data     = quizData[currentQuiz];
  const feedback = document.getElementById('quiz-feedback');

  // Disable semua tombol
  for (let i = 0; i < 4; i++) {
    document.getElementById('option' + i).disabled = true;
  }

  if (index === currentAnswerIndex) {
    // Benar
    if (typeof playCorrectSfx === 'function') playCorrectSfx();
    document.getElementById('option' + index).classList.add('correct');
    quizScore += 10;
    document.getElementById('quiz-score').innerText = quizScore;

    feedback.innerHTML = `<div class="fb-correct">✓ JAWABAN BENAR +10</div>`;

    scheduleQuizTransition(() => showMateri(data.materi), 1100);

  } else {
    // Salah
    if (typeof playWrongSfx === 'function') playWrongSfx();
    document.getElementById('option' + index).classList.add('wrong');
    document.getElementById('option' + currentAnswerIndex).classList.add('correct');

    feedback.innerHTML = `<div class="fb-wrong">✗ JAWABAN SALAH — PERHATIKAN KONSEPNYA LAGI</div>`;

    scheduleQuizTransition(() => {
      // Re-enable dan reset soal dengan urutan opsi baru
      loadQuiz();
    }, 1600);
  }
}

/* ============================================================
   SHOW MATERI
============================================================ */
function showMateri(text) {
  showScreen('screen-materi');
  document.getElementById('materi-content').innerText = text;

  const nextBtn = document.getElementById('materi-next-btn');
  if (nextBtn) {
    const isLastLevel = currentQuiz >= quizData.length - 1;
    nextBtn.innerText = isLastLevel ? 'AKHIRI LEVEL ▶' : 'LEVEL SELANJUTNYA ▶';
  }
}

/* ============================================================
   NEXT QUIZ
============================================================ */
function nextQuiz() {
  clearQuizTransition();
  currentQuiz++;

  if (currentQuiz >= quizData.length) {
    // Semua selesai — tampilkan musik/sfx kemenangan.
    if (typeof playWinCelebration === 'function') playWinCelebration();
    openModal(
      '🎉 SEMUA LEVEL QUIZ SELESAI!\nSkor akhirmu: ' + quizScore + ' dari ' + (quizData.length * 10) + ' poin',
      () => showScreen('screen-menu'),
      { confirmLabel: 'KE MENU', cancelLabel: 'TETAP DI SINI' }
    );
    return;
  }

  showScreen('screen-quiz');
  loadQuiz();
}

/* ============================================================
   EXIT & TIMER CONTROL
============================================================ */
function scheduleQuizTransition(callback, delay) {
  clearQuizTransition();
  quizTransitionTimer = setTimeout(() => {
    quizTransitionTimer = null;
    if (typeof callback === 'function') callback();
  }, delay);
}

function clearQuizTransition() {
  if (quizTransitionTimer !== null) {
    clearTimeout(quizTransitionTimer);
    quizTransitionTimer = null;
  }
}

function exitQuizToMenu(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  clearQuizTransition();

  for (let i = 0; i < 4; i++) {
    const btn = document.getElementById('option' + i);
    if (btn) btn.disabled = false;
  }

  const feedback = document.getElementById('quiz-feedback');
  if (feedback) feedback.innerHTML = '';

  const modal = document.getElementById('modal-overlay');
  if (modal) modal.classList.add('hidden');

  showScreen('screen-menu');
}

/* ============================================================
   UTIL QUIZ
============================================================ */
function shuffleQuizOptions(options) {
  const arr = [...options];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

window.exitQuizToMenu = exitQuizToMenu;

function getOptionLabel(index) {
  return ['A', 'B', 'C', 'D'][index] || '';
}
