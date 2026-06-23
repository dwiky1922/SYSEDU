'use strict';

/* ============================================================
   STORY DATA — Quiz Mode
============================================================ */
const storySlides = [
  {
    badge: 'PROLOG 01',
    title: 'LAB KOMPUTER BERMASALAH',
    text: `Pagi ini laboratorium komputer akan dipakai untuk praktik Sistem Operasi kelas X.

Namun beberapa PC gagal booting, server file terasa lambat, dan sebagian akun siswa tidak bisa menyimpan tugas.

Guru meminta bantuan teknisi muda untuk melakukan pemeriksaan awal.`
  },
  {
    badge: 'PROLOG 02',
    title: 'DIAGNOSA AWAL SISTEM',
    text: `Panel monitoring menunjukkan gangguan tidak hanya berasal dari satu perangkat.

Ada indikasi masalah pada proses booting, manajemen memori, layanan sistem, driver perangkat, hak akses file, dan pembaruan keamanan.

Setiap keputusan harus tepat agar data pembelajaran tetap aman.`
  },
  {
    badge: 'MISI 01',
    title: 'PROTOKOL PEMULIHAN',
    text: `Kamu diminta menjalankan protokol pemulihan bertahap.

Setiap level quiz mewakili satu keputusan troubleshooting yang sering terjadi pada sistem operasi.

Jawaban benar akan membuka materi singkat sebelum kamu lanjut ke tahap berikutnya.`
  },
  {
    badge: 'MISI 02',
    title: 'TARGET 10 LEVEL',
    text: `Ada 10 level yang harus diselesaikan: mulai dari fungsi OS, booting, kernel, memori, proses, permission, driver, startup, hingga update keamanan.

Pilihan jawaban diacak, jadi jangan menghafal posisi A, B, C, atau D.

Baca konteks masalahnya seperti seorang teknisi IT sungguhan.`
  },
  {
    badge: 'SIAP MULAI',
    title: 'AUDIT SISTEM DIMULAI',
    text: `Kesalahan bukan akhir permainan. Jika jawaban belum tepat, sistem akan meminta kamu mencoba ulang sampai konsepnya benar-benar dipahami.

Fokus pada solusi yang paling logis, aman, dan sesuai dengan fungsi sistem operasi.

Saat semua modul pulih, laboratorium siap digunakan kembali.`
  }
];

let currentStory = 0;

/* ============================================================
   START STORY
============================================================ */
function startStory() {
  currentStory = 0;
  showScreen('screen-story');
  renderStory();
}

/* ============================================================
   RENDER STORY
============================================================ */
function renderStory() {
  const slide = storySlides[currentStory];

  document.getElementById('story-badge').innerText = slide.badge || ('MISI ' + String(currentStory + 1).padStart(2, '0'));
  document.getElementById('story-title').innerText = slide.title;
  document.getElementById('story-text').innerText  = slide.text;

  // Progress dots
  const dotsEl = document.getElementById('story-dots');
  dotsEl.innerHTML = '';
  storySlides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'story-dot' + (i === currentStory ? ' active' : '');
    dotsEl.appendChild(dot);
  });
}

/* ============================================================
   NEXT STORY
============================================================ */
function nextStory() {
  currentStory++;
  if (currentStory < storySlides.length) {
    renderStory();
  } else {
    startQuiz();
  }
}
