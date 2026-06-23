'use strict';

/* ============================================================
   DATA LEVEL PUZZLE (6 Level — Perangkat Keras)
============================================================ */
const puzzleLevels = [
  {
    id: 1,
    name: 'CPU',
    icon: '🖥️',
    image: 'assets/puzzle/images/CPU.jpg',
    gridSize: 3,          // 3×3 = 9 potongan
    storyTitle: 'LEVEL 1 — CPU',
    storyText: 'Central Processing Unit adalah komponen terpenting dalam sebuah komputer.\n\nSusun puzzle gambar CPU untuk mempelajari struktur dan fungsinya!',
    materi: `CPU (Central Processing Unit) adalah unit pemroses utama komputer yang bertugas menjalankan instruksi program.\n\nCPU terdiri dari tiga bagian utama:\n• ALU (Arithmetic Logic Unit) — melakukan operasi matematika dan logika\n• CU (Control Unit) — mengatur alur instruksi\n• Register — penyimpanan sementara berkecepatan sangat tinggi`,
    facts: [
      { label: 'SINGKATAN',  value: 'Central Processing Unit' },
      { label: 'FUNGSI',     value: 'Memproses instruksi program' },
      { label: 'BAGIAN',     value: 'ALU, CU, Register' },
      { label: 'CONTOH',     value: 'Intel Core i9, AMD Ryzen 9' }
    ]
  },
  {
    id: 2,
    name: 'RAM',
    icon: '💾',
    image: 'assets/puzzle/images/RAM.jpg',
    gridSize: 3,
    storyTitle: 'LEVEL 2 — RAM',
    storyText: 'Random Access Memory menyimpan data sementara yang sedang diproses komputer.\n\nSusun puzzle gambar RAM untuk memahami cara kerjanya!',
    materi: `RAM (Random Access Memory) adalah memori utama komputer yang bersifat sementara (volatile).\n\nData di RAM akan hilang ketika komputer dimatikan. RAM berfungsi sebagai "meja kerja" bagi CPU untuk memproses data dengan cepat.\n\nSemakin besar kapasitas RAM, semakin banyak program yang dapat berjalan bersamaan.`,
    facts: [
      { label: 'SINGKATAN',  value: 'Random Access Memory' },
      { label: 'SIFAT',      value: 'Volatile (hilang saat mati)' },
      { label: 'SATUAN',     value: 'GB (Gigabyte)' },
      { label: 'CONTOH',     value: 'DDR4 16GB, DDR5 32GB' }
    ]
  },
  {
    id: 3,
    name: 'Motherboard',
    icon: '🔌',
    image: 'assets/puzzle/images/Motherboard.jpg',
    gridSize: 3,
    storyTitle: 'LEVEL 3 — MOTHERBOARD',
    storyText: 'Motherboard adalah papan sirkuit utama yang menghubungkan semua komponen komputer.\n\nSusun puzzle untuk mengenal komponen-komponen di atas motherboard!',
    materi: `Motherboard (papan induk) adalah komponen terpenting yang menghubungkan semua perangkat keras dalam satu sistem.\n\nMotherboard memiliki berbagai slot dan port:\n• Socket CPU — tempat memasang prosesor\n• Slot RAM — untuk memasang memori\n• Slot PCIe — untuk GPU dan kartu ekspansi\n• Chipset — mengatur komunikasi antar komponen`,
    facts: [
      { label: 'ALIAS',      value: 'Mainboard / Papan Induk' },
      { label: 'FUNGSI',     value: 'Menghubungkan semua komponen' },
      { label: 'FORM FACTOR', value: 'ATX, Micro-ATX, Mini-ITX' },
      { label: 'CONTOH',     value: 'ASUS ROG, MSI PRO' }
    ]
  },
  {
    id: 4,
    name: 'GPU',
    icon: '🎮',
    image: 'assets/puzzle/images/GPU.jpg',
    gridSize: 3,
    storyTitle: 'LEVEL 4 — GPU',
    storyText: 'Graphics Processing Unit memproses data visual yang ditampilkan ke layar monitor.\n\nSusun puzzle GPU untuk memahami perannya dalam performa grafis!',
    materi: `GPU (Graphics Processing Unit) adalah prosesor khusus yang dirancang untuk memproses dan merender grafis secara paralel.\n\nGPU modern memiliki ribuan core kecil yang bekerja bersamaan, membuatnya ideal untuk:\n• Rendering 3D dan gaming\n• Pengeditan video dan desain\n• Komputasi ilmiah (machine learning, AI)`,
    facts: [
      { label: 'SINGKATAN',  value: 'Graphics Processing Unit' },
      { label: 'FUNGSI',     value: 'Memproses data grafis' },
      { label: 'JENIS',      value: 'Integrated & Dedicated' },
      { label: 'CONTOH',     value: 'NVIDIA RTX 4090, AMD RX 7900' }
    ]
  },
  {
    id: 5,
    name: 'HDD/SSD',
    icon: '💿',
    image: 'assets/puzzle/images/Storage.jpg',
    gridSize: 3,
    storyTitle: 'LEVEL 5 — STORAGE',
    storyText: 'HDD dan SSD adalah media penyimpanan permanen untuk data dan sistem operasi.\n\nSusun puzzle untuk mempelajari perbedaan keduanya!',
    materi: `HDD (Hard Disk Drive) dan SSD (Solid State Drive) adalah dua jenis storage utama.\n\nHDD menggunakan piringan magnetik yang berputar, sedangkan SSD menggunakan chip flash memory.\n\nPerbandingan:\n• HDD: lebih murah, kapasitas besar, lebih lambat\n• SSD: lebih mahal, kapasitas lebih kecil, jauh lebih cepat`,
    facts: [
      { label: 'HDD',        value: 'Hard Disk Drive (mekanis)' },
      { label: 'SSD',        value: 'Solid State Drive (flash)' },
      { label: 'FUNGSI',     value: 'Penyimpanan data permanen' },
      { label: 'SATUAN',     value: 'GB / TB (Gigabyte/Terabyte)' }
    ]
  },
  {
    id: 6,
    name: 'PSU',
    icon: '⚡',
    image: 'assets/puzzle/images/PSU.jpg',
    gridSize: 3,
    storyTitle: 'LEVEL 6 — PSU',
    storyText: 'Power Supply Unit mengubah listrik dari stopkontak menjadi daya yang dibutuhkan komponen komputer.\n\nSusun puzzle terakhir untuk melengkapi pengetahuanmu!',
    materi: `PSU (Power Supply Unit) adalah komponen yang mengubah tegangan AC dari listrik rumah menjadi DC yang dibutuhkan komponen komputer.\n\nPSU menyuplai daya ke:\n• Motherboard (24-pin connector)\n• CPU (8-pin EPS connector)\n• GPU (PCIe connector)\n• Storage (SATA power connector)\n\nDaya PSU diukur dalam Watt (W).`,
    facts: [
      { label: 'SINGKATAN',  value: 'Power Supply Unit' },
      { label: 'FUNGSI',     value: 'Mengubah AC menjadi DC' },
      { label: 'SATUAN',     value: 'Watt (W)' },
      { label: 'CONTOH',     value: 'Corsair 750W, Seasonic 650W' }
    ]
  }
];

/* ============================================================
   STATE PUZZLE
============================================================ */
let puzzleState = {
  levelIndex:     0,
  currentLevel:   null,
  gridSize:       3,
  totalPieces:    9,
  placedPieces:   0,
  selectedPiece:  null,   // { pieceIndex }
  boardState:     [],     // boardState[slot] = pieceIndex | null
  completedLevels: [],
  levelStars:     {},
  timerInterval:  null,
  timerSec:       0
};

/* ============================================================
   RENDER PILIH LEVEL PUZZLE
============================================================ */
function renderPuzzleLevelScreen() {
  const grid = document.getElementById('puzzle-level-grid');
  grid.innerHTML = '';

  const done  = puzzleState.completedLevels.length;
  const total = puzzleLevels.length;

  // Progress bar
  const pct = Math.round((done / total) * 100);
  const pfill = document.getElementById('puzzle-prog-fill');
  const ppct  = document.getElementById('puzzle-prog-pct');
  if (pfill) setTimeout(() => { pfill.style.width = pct + '%'; }, 100);
  if (ppct)  ppct.innerText = pct + '%';

  puzzleLevels.forEach((lv, i) => {
    const card   = document.createElement('div');
    const isDone = puzzleState.completedLevels.includes(lv.id);
    const isUnlocked = i === 0 || puzzleState.completedLevels.includes(puzzleLevels[i - 1].id);

    let cls = 'plevel-card';
    if (isDone)       cls += ' done';
    else if (!isUnlocked) cls += ' locked';
    else              cls += ' active-lvl';

    card.className   = cls;
    card.onclick     = isUnlocked ? () => openPuzzleLevel(i) : null;

    const stars = puzzleState.levelStars[lv.id] || 0;
    const starsHTML = [1,2,3].map(s =>
      `<span class="plvl-star ${s <= stars ? 'on' : 'off'}">${s <= stars ? '★' : '☆'}</span>`
    ).join('');

    card.innerHTML = `
      ${isDone ? '<div class="plevel-done-badge">✓</div>' : ''}
      ${!isUnlocked ? '<div class="plevel-lock">🔒</div>' : `<div class="plevel-icon">${lv.icon}</div>`}
      <div class="plevel-num">${lv.id}</div>
      <div class="plevel-name">${lv.name}</div>
      ${isUnlocked ? `<div class="plevel-stars">${starsHTML}</div>` : ''}
    `;

    grid.appendChild(card);
  });
}

/* ============================================================
   BUKA LEVEL (tampilkan story intro dulu)
============================================================ */
function openPuzzleLevel(index) {
  puzzleState.levelIndex   = index;
  puzzleState.currentLevel = puzzleLevels[index];

  const lv = puzzleState.currentLevel;

  document.getElementById('puzzle-story-badge').innerText = 'LEVEL ' + lv.id;
  document.getElementById('puzzle-story-title').innerText = lv.storyTitle;
  document.getElementById('puzzle-story-text').innerText  = lv.storyText;

  showScreen('screen-puzzle-story');
}

/* ============================================================
   MULAI GAME PUZZLE
============================================================ */
function startPuzzleGame() {
  const lv = puzzleState.currentLevel;

  // Reset state
  puzzleState.gridSize    = lv.gridSize;
  puzzleState.totalPieces = lv.gridSize * lv.gridSize;
  puzzleState.placedPieces = 0;
  puzzleState.selectedPiece = null;
  puzzleState.boardState  = new Array(puzzleState.totalPieces).fill(null);

  showScreen('screen-puzzle');
  buildPuzzleUI();
  startPuzzleTimer();
}

/* ============================================================
   BUILD PUZZLE UI
============================================================ */
function buildPuzzleUI() {
  const lv  = puzzleState.currentLevel;
  const gs  = puzzleState.gridSize;
  const tot = puzzleState.totalPieces;
  const PX  = 400;   // ukuran board total
  const slotSize = Math.floor(PX / gs);

  // Label
  document.getElementById('puzzle-level-label').innerText = 'LEVEL ' + lv.id;
  document.getElementById('puzzle-comp-name').innerText   = lv.name;
  updatePieceCounter();

  // --- PAPAN ---
  const board = document.getElementById('puzzle-board');
  board.innerHTML = '';
  board.style.gridTemplateColumns = `repeat(${gs}, ${slotSize}px)`;
  board.style.gridTemplateRows    = `repeat(${gs}, ${slotSize}px)`;

  for (let i = 0; i < tot; i++) {
    const slot = document.createElement('div');
    slot.className = 'puzzle-slot';
    slot.dataset.slot = i;
    slot.style.width  = slotSize + 'px';
    slot.style.height = slotSize + 'px';

    // Tampilkan nomor slot
    const num = document.createElement('div');
    num.className   = 'slot-num';
    num.textContent = i + 1;
    slot.appendChild(num);

    slot.addEventListener('click', () => onSlotClick(i));
    board.appendChild(slot);
  }

  // --- POTONGAN ---
  buildPieces(slotSize);

  // Feedback kosong
  document.getElementById('puzzle-feedback').innerHTML = '';
  document.getElementById('pg-hint').style.display = '';
}

/* ============================================================
   BUILD PIECES (acak urutan)
============================================================ */
function buildPieces(slotSize) {
  const lv  = puzzleState.currentLevel;
  const tot = puzzleState.totalPieces;
  const gs  = puzzleState.gridSize;

  const area = document.getElementById('puzzle-pieces-area');
  area.innerHTML = '';
  area.style.gridTemplateColumns = `repeat(${gs}, 1fr)`;

  // Indices acak
  const indices = [...Array(tot).keys()];
  shuffleArray(indices);

  const pieceSize = Math.floor(slotSize * 0.85);

  indices.forEach((pieceIdx) => {
    const piece = document.createElement('div');
    piece.className          = 'puzzle-piece';
    piece.dataset.piece      = pieceIdx;
    piece.style.width        = pieceSize + 'px';
    piece.style.height       = pieceSize + 'px';

    // Jika ada gambar asli — potong dengan background-position
    if (lv.image) {
      const totalWidth  = slotSize * gs;
      const totalHeight = slotSize * gs;
      const col = pieceIdx % gs;
      const row = Math.floor(pieceIdx / gs);
      piece.style.backgroundImage    = `url('${lv.image}')`;
      piece.style.backgroundSize     = `${totalWidth}px ${totalHeight}px`;
      piece.style.backgroundPosition = `-${col * slotSize}px -${row * slotSize}px`;
      piece.style.backgroundRepeat   = 'no-repeat';
    } else {
      // Placeholder warna gradien unik per potongan
      const hue  = Math.round((pieceIdx / tot) * 240) + 180;
      piece.style.background = `linear-gradient(135deg, hsl(${hue},60%,18%), hsl(${hue},60%,28%))`;
      piece.style.border     = '1px solid hsl(' + hue + ',60%,40%)';
      piece.innerHTML = `<div style="font-family:'Orbitron',monospace;font-size:13px;font-weight:700;color:hsl(${hue},80%,70%);opacity:0.8;">${pieceIdx + 1}</div>`;
    }

    // Label kecil
    const lbl   = document.createElement('div');
    lbl.className   = 'piece-label';
    lbl.textContent = '#' + (pieceIdx + 1);
    piece.appendChild(lbl);

    piece.addEventListener('click', () => onPieceClick(pieceIdx, piece));
    area.appendChild(piece);
  });
}

/* ============================================================
   ON PIECE CLICK — pilih / batalkan pilihan
============================================================ */
function onPieceClick(pieceIndex, el) {
  // Jika sudah terpakai
  if (el.classList.contains('used')) return;

  // Jika klik piece yang sudah dipilih → batalkan
  if (puzzleState.selectedPiece === pieceIndex) {
    puzzleState.selectedPiece = null;
    el.classList.remove('selected');
    setHint('Pilih potongan lain atau klik slot di papan');
    return;
  }

  // Deselect piece sebelumnya
  document.querySelectorAll('.puzzle-piece.selected')
    .forEach(p => p.classList.remove('selected'));

  puzzleState.selectedPiece = pieceIndex;
  el.classList.add('selected');
  setHint('Potongan #' + (pieceIndex + 1) + ' dipilih — klik slot di papan kiri');
}

/* ============================================================
   ON SLOT CLICK — letakkan / pindahkan
============================================================ */
function onSlotClick(slotIndex) {
  const board     = document.getElementById('puzzle-board');
  const slotEl    = board.querySelector(`[data-slot="${slotIndex}"]`);
  const existing  = puzzleState.boardState[slotIndex];

  // Jika slot sudah terisi dan belum ada piece dipilih → kembalikan piece
  if (existing !== null && puzzleState.selectedPiece === null) {
    removePieceFromSlot(slotIndex, existing);
    return;
  }

  if (puzzleState.selectedPiece === null) {
    setHint('Pilih dulu potongan dari panel kanan!');
    return;
  }

  // Jika slot sudah terisi → ganti (kembalikan yang lama dulu)
  if (existing !== null) {
    removePieceFromSlot(slotIndex, existing);
  }

  // Letakkan piece di slot
  placePieceOnSlot(slotIndex, puzzleState.selectedPiece, slotEl);
}

/* ============================================================
   LETAKKAN PIECE DI SLOT
============================================================ */
function placePieceOnSlot(slotIndex, pieceIndex, slotEl) {
  const lv      = puzzleState.currentLevel;
  const gs      = puzzleState.gridSize;
  const PX      = 400;
  const slotSize = Math.floor(PX / gs);

  // Tandai piece sebagai terpakai
  const pieceEl = document.querySelector(`.puzzle-piece[data-piece="${pieceIndex}"]`);
  if (pieceEl) {
    pieceEl.classList.remove('selected');
    pieceEl.classList.add('used');
  }

  // Simpan di state
  puzzleState.boardState[slotIndex] = pieceIndex;
  puzzleState.selectedPiece = null;
  puzzleState.placedPieces++;

  // Buat elemen visual di slot
  slotEl.innerHTML = '';
  slotEl.classList.add('filled');
  slotEl.style.overflow = 'hidden';

  const fill = document.createElement('div');
  fill.style.width  = '100%';
  fill.style.height = '100%';
  fill.style.animation = 'popIn 0.25s ease';

  if (lv.image) {
    const col = pieceIndex % gs;
    const row = Math.floor(pieceIndex / gs);
    fill.style.backgroundImage    = `url('${lv.image}')`;
    fill.style.backgroundSize     = `${slotSize * gs}px ${slotSize * gs}px`;
    fill.style.backgroundPosition = `-${col * slotSize}px -${row * slotSize}px`;
    fill.style.backgroundRepeat   = 'no-repeat';
  } else {
    const hue = Math.round((pieceIndex / puzzleState.totalPieces) * 240) + 180;
    fill.style.background = `linear-gradient(135deg, hsl(${hue},60%,18%), hsl(${hue},60%,28%))`;
    fill.style.display    = 'flex';
    fill.style.alignItems = 'center';
    fill.style.justifyContent = 'center';
    fill.innerHTML = `<span style="font-family:'Orbitron',monospace;font-size:14px;font-weight:700;color:hsl(${hue},80%,70%);">${pieceIndex + 1}</span>`;
  }

  slotEl.appendChild(fill);

  // Cek apakah posisi benar
  if (pieceIndex === slotIndex) {
    slotEl.classList.add('correct');
    setFeedback('✓ Posisi #' + (slotIndex + 1) + ' tepat!', 'green');
  } else {
    setFeedback('Potongan ditempatkan — tapi apakah posisinya benar?', 'dim');
  }

  updatePieceCounter();

  // Cek selesai
  if (puzzleState.placedPieces === puzzleState.totalPieces) {
    setTimeout(finishPuzzle, 600);
  }

  setHint('');
}

/* ============================================================
   KEMBALIKAN PIECE KE PANEL
============================================================ */
function removePieceFromSlot(slotIndex, pieceIndex) {
  const board  = document.getElementById('puzzle-board');
  const slotEl = board.querySelector(`[data-slot="${slotIndex}"]`);

  // Kosongkan slot
  slotEl.innerHTML = `<div class="slot-num">${slotIndex + 1}</div>`;
  slotEl.classList.remove('filled', 'correct', 'wrong-slot');

  // Kembalikan piece
  puzzleState.boardState[slotIndex] = null;
  puzzleState.placedPieces--;

  const pieceEl = document.querySelector(`.puzzle-piece[data-piece="${pieceIndex}"]`);
  if (pieceEl) pieceEl.classList.remove('used');

  updatePieceCounter();
  setHint('Potongan #' + (pieceIndex + 1) + ' dikembalikan ke panel');
}

/* ============================================================
   SELESAIKAN PUZZLE
============================================================ */
function finishPuzzle() {
  stopPuzzleTimer();

  const lv   = puzzleState.currentLevel;
  const tot  = puzzleState.totalPieces;
  let correct = 0;

  for (let i = 0; i < tot; i++) {
    if (puzzleState.boardState[i] === i) correct++;
  }

  // Hitung bintang
  const ratio = correct / tot;
  let stars = 1;
  if (ratio >= 1.0)       stars = 3;
  else if (ratio >= 0.66) stars = 2;

  // Simpan progress
  if (!puzzleState.completedLevels.includes(lv.id)) {
    puzzleState.completedLevels.push(lv.id);
  }
  puzzleState.levelStars[lv.id] = Math.max(
    puzzleState.levelStars[lv.id] || 0, stars
  );

  showPuzzleResult(stars, correct, tot);
}

/* ============================================================
   TAMPILKAN HASIL PUZZLE
============================================================ */
function showPuzzleResult(stars, correct, total) {
  const lv = puzzleState.currentLevel;

  // Badge
  const badges = ['', '⭐ SELESAI!', '⭐⭐ BAGUS!', '🎉 SEMPURNA!'];
  document.getElementById('prf-badge').innerText = badges[stars];

  // Gambar
  const imgEl = document.getElementById('prf-image');
  if (lv.image) {
    imgEl.innerHTML = `<img src="${lv.image}" alt="${lv.name}">`;
  } else {
    imgEl.innerHTML = lv.icon;
    imgEl.style.fontSize = '64px';
  }
  document.getElementById('prf-image-label').innerText = lv.name;

  // Judul & bintang
  document.getElementById('prf-comp-title').innerText = lv.name;
  document.getElementById('prf-stars').innerText =
    [1,2,3].map(s => s <= stars ? '★' : '☆').join(' ');

  // Skor akurasi
  document.getElementById('prf-badge').innerText +=
    `  (${correct}/${total} posisi benar)`;

  // Materi
  document.getElementById('prf-materi').innerText = lv.materi;

  // Facts
  const factsEl = document.getElementById('prf-facts');
  factsEl.innerHTML = '';
  lv.facts.forEach(f => {
    const item = document.createElement('div');
    item.className = 'prf-fact-item';
    item.innerHTML = `<strong>${f.label}</strong>${f.value}`;
    factsEl.appendChild(item);
  });

  // Tombol next / akhiri level
  const nextBtn = document.getElementById('prf-next-btn');
  const nextLv  = puzzleLevels.find(l => l.id === lv.id + 1);
  if (nextBtn) {
    nextBtn.style.display = 'inline-block';
    nextBtn.innerText = nextLv ? 'LEVEL BERIKUTNYA ▶' : 'AKHIRI LEVEL ▶';
  }

  showScreen('screen-puzzle-result');

  // SFX kemenangan: setiap puzzle selesai berbunyi, dan level terakhir
  // memakai musik kemenangan/congratulation.
  const isLastPuzzle = lv.id === puzzleLevels[puzzleLevels.length - 1].id;
  if (isLastPuzzle && typeof playWinCelebration === 'function') {
    playWinCelebration();
  } else if (typeof playWinSfx === 'function') {
    playWinSfx();
  }
}

/* ============================================================
   LANJUT KE LEVEL BERIKUTNYA
============================================================ */
function nextPuzzleLevel() {
  const nextIndex = puzzleState.levelIndex + 1;
  if (nextIndex < puzzleLevels.length) {
    openPuzzleLevel(nextIndex);
  } else {
    openModal(
      '🎉 SEMUA LEVEL PUZZLE SELESAI!\nSeluruh komponen berhasil disusun dan dipelajari.',
      () => {
        renderPuzzleLevelScreen();
        showScreen('screen-menu');
      },
      { confirmLabel: 'KE MENU', cancelLabel: 'TETAP DI SINI' }
    );
  }
}

/* ============================================================
   TIMER
============================================================ */
function startPuzzleTimer() {
  puzzleState.timerSec = 0;
  clearInterval(puzzleState.timerInterval);
  updateTimerDisplay();

  puzzleState.timerInterval = setInterval(() => {
    puzzleState.timerSec++;
    updateTimerDisplay();
  }, 1000);
}

function stopPuzzleTimer() {
  clearInterval(puzzleState.timerInterval);
  puzzleState.timerInterval = null;
}

function updateTimerDisplay() {
  const m = Math.floor(puzzleState.timerSec / 60);
  const s = puzzleState.timerSec % 60;
  const el = document.getElementById('puzzle-timer');
  if (el) el.innerText = pad2(m) + ':' + pad2(s);
}

function pad2(n) { return n < 10 ? '0' + n : '' + n; }

/* ============================================================
   UPDATE COUNTER
============================================================ */
function updatePieceCounter() {
  const el = document.getElementById('puzzle-pieces-left');
  if (el) {
    el.innerText = puzzleState.placedPieces + '/' + puzzleState.totalPieces;
  }
}

/* ============================================================
   ACAK ULANG POTONGAN
============================================================ */
function shufflePieces() {
  const lv      = puzzleState.currentLevel;
  const gs      = puzzleState.gridSize;
  const PX      = 400;
  const slotSize = Math.floor(PX / gs);
  const area    = document.getElementById('puzzle-pieces-area');
  const pieces  = [...area.querySelectorAll('.puzzle-piece')];

  shuffleArray(pieces);
  area.innerHTML = '';
  area.style.gridTemplateColumns = `repeat(${gs}, 1fr)`;
  pieces.forEach(p => area.appendChild(p));
}

/* ============================================================
   FEEDBACK & HINT HELPERS
============================================================ */
function setFeedback(msg, color) {
  const el = document.getElementById('puzzle-feedback');
  if (!el) return;
  const colors = {
    green: 'var(--green)',
    red:   'var(--red)',
    dim:   'var(--text-dim)'
  };
  el.innerHTML = `<span style="font-size:14px;letter-spacing:1.5px;color:${colors[color] || colors.dim};">${msg}</span>`;
}

function setHint(msg) {
  const el = document.getElementById('pg-hint');
  if (!el) return;
  el.style.display = msg ? '' : 'none';
  el.innerText = msg;
}

/* ============================================================
   UTILS
============================================================ */
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
