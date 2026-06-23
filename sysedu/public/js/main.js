'use strict';

/* ============================================================
   STATE GLOBAL
============================================================ */
let currentMode  = null;
let modalAction  = null;

/* ============================================================
   NAVIGASI LAYAR
============================================================ */
function showScreen(screenId) {
  const current = document.querySelector('.screen.active');
  const target  = document.getElementById(screenId);
  if (!target) return;

  if (current && current !== target) {
    current.classList.remove('active');
  }

  target.classList.remove('active');
  // Paksa reflow agar animasi geser selalu terpicu saat berpindah layar
  void target.offsetWidth;
  target.classList.add('active');
  document.body.dataset.screen = screenId;
}

/* ============================================================
   PILIH MODE
============================================================ */
function selectMode(mode) {
  currentMode = mode;

  if (mode === 'quiz') {
    startStory();
  } else if (mode === 'puzzle') {
    renderPuzzleLevelScreen();
    showScreen('screen-puzzle-level');
  }
}

/* ============================================================
   BACK TO MENU
============================================================ */
function backToMenu() {
  if (typeof clearQuizTransition === 'function') clearQuizTransition();
  const modal = document.getElementById('modal-overlay');
  if (modal) modal.classList.add('hidden');
  showScreen('screen-menu');
}

/* ============================================================
   MODAL KONFIRMASI KELUAR PUZZLE
============================================================ */
function confirmExitPuzzle() {
  openModal('Yakin ingin keluar dari puzzle?\nProgress level ini tidak tersimpan.', () => {
    stopPuzzleTimer();
    showScreen('screen-menu');
  });
}

function confirmExitGame() {
  openModal(
    'Yakin ingin keluar dari game?',
    () => {
      // Bersihkan aktivitas game agar timer/audio tidak melanjutkan proses.
      if (typeof clearQuizTransition === 'function') clearQuizTransition();
      if (typeof stopPuzzleTimer === 'function') stopPuzzleTimer();
      if (typeof stopAllAudio === 'function') stopAllAudio();

      document.body.classList.add('game-exiting');

      // window.close() hanya diizinkan browser bila halaman dibuka lewat script.
      // Jika browser menolaknya, fallback ke halaman kosong sehingga game benar-benar ditinggalkan.
      window.setTimeout(() => {
        try { window.close(); } catch (error) { /* gunakan fallback */ }
        window.setTimeout(() => {
          if (!window.closed) window.location.replace('about:blank');
        }, 80);
      }, 220);
    },
    { confirmLabel: 'YA, KELUAR', cancelLabel: 'BATAL' }
  );
}

function openModal(text, action, options = {}) {
  modalAction = action;
  document.getElementById('modal-text').innerText = text;

  const cancelBtn = document.getElementById('modal-cancel-btn');
  const confirmBtn = document.getElementById('modal-confirm-btn');
  if (cancelBtn) cancelBtn.innerText = options.cancelLabel || 'BATAL';
  if (confirmBtn) confirmBtn.innerText = options.confirmLabel || 'YA, KELUAR';

  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
  modalAction = null;
  document.getElementById('modal-overlay').classList.add('hidden');
}

function confirmModal() {
  // Simpan action sebelum modal ditutup. Versi sebelumnya menghapus modalAction
  // di closeModal(), sehingga tombol YA, KELUAR tidak menjalankan aksi.
  const action = modalAction;
  closeModal();
  if (typeof action === 'function') action();
}

window.backToMenu = backToMenu;
window.confirmExitPuzzle = confirmExitPuzzle;
window.confirmExitGame = confirmExitGame;
window.closeModal = closeModal;
window.confirmModal = confirmModal;

/* ============================================================
   PANDUAN TABS
============================================================ */
function switchGuideTab(tab) {
  document.querySelectorAll('.gtab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.guide-content').forEach(c => c.classList.add('hidden'));

  if (tab === 'quiz') {
    document.querySelectorAll('.gtab')[0].classList.add('active');
    document.getElementById('guide-quiz').classList.remove('hidden');
  } else {
    document.querySelectorAll('.gtab')[1].classList.add('active');
    document.getElementById('guide-puzzle').classList.remove('hidden');
  }
}

/* ============================================================
   PARTICLES BACKGROUND
============================================================ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const particles = [];
  const COUNT = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 18000));

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      a:  Math.random() * 0.5 + 0.1
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid background
    ctx.strokeStyle = 'rgba(0,180,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79,195,232,${p.a})`;
      ctx.fill();
    });

    // Lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(47,109,176,${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawParticles);
  }

  drawParticles();
})();

/* ============================================================
   INIT
============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  showScreen('screen-menu');

  const boot = document.getElementById('boot-intro');
  if (boot) {
    window.setTimeout(() => {
      boot.classList.add('is-hidden');
      window.setTimeout(() => boot.remove(), 650);
    }, 1850);
  }

  console.log('SYSEDU v5.5 — loaded');
});
