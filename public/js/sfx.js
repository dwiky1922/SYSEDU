'use strict';

/* ============================================================
   GLOBAL AUDIO MANAGER v5.4
   - Musik latar game dengan volume lebih terdengar
   - SFX klik, opening, benar, salah, dan kemenangan
   - Tombol mute/unmute musik dan SFX
============================================================ */
(function initGlobalAudioManager() {
  const CLICK_PATH     = 'assets/sfx/ui-click.wav';
  const OPENING_PATH   = 'assets/sfx/opening-start.wav';
  const CORRECT_PATH   = 'assets/sfx/correct-answer.wav';
  const WRONG_PATH     = 'assets/sfx/wrong-answer.wav';
  const WIN_SFX_PATH   = 'assets/sfx/win-chime.wav';
  const BGM_PATH       = 'assets/music/bgm-loop.wav';
  const VICTORY_PATH   = 'assets/music/victory-music.wav';

  const VOLUME = {
    click:   0.48,
    opening: 0.66,
    correct: 0.74,
    wrong:   0.72,
    win:     0.78,
    bgm:     0.46,
    victory: 0.68
  };

  const storage = window.localStorage;
  const audioState = {
    musicMuted: storage.getItem('sysedu_music_muted') === '1',
    sfxMuted:   storage.getItem('sysedu_sfx_muted') === '1',
    unlocked:   false,
    victoryPlaying: false,
    openingPlayed: false,
    pendingBgm: true
  };

  let audioCtx = null;
  let clickAudio = null;
  let openingAudio = null;
  let correctAudio = null;
  let wrongAudio = null;
  let winAudio = null;
  let bgmAudio = null;
  let victoryAudio = null;

  function safeAudio(path, volume, loop) {
    try {
      const a = new Audio(path);
      a.preload = 'auto';
      a.volume = volume;
      a.loop = !!loop;
      return a;
    } catch (err) {
      return null;
    }
  }

  try {
    clickAudio   = safeAudio(CLICK_PATH,   VOLUME.click, false);
    openingAudio = safeAudio(OPENING_PATH, VOLUME.opening, false);
    correctAudio = safeAudio(CORRECT_PATH, VOLUME.correct, false);
    wrongAudio   = safeAudio(WRONG_PATH,   VOLUME.wrong, false);
    winAudio     = safeAudio(WIN_SFX_PATH, VOLUME.win, false);
    bgmAudio     = safeAudio(BGM_PATH,     VOLUME.bgm, true);
    victoryAudio = safeAudio(VICTORY_PATH, VOLUME.victory, false);

    if (bgmAudio) {
      bgmAudio.setAttribute('playsinline', '');
      bgmAudio.crossOrigin = 'anonymous';
    }

    if (victoryAudio) {
      victoryAudio.addEventListener('ended', () => {
        audioState.victoryPlaying = false;
        resumeBgm();
      });
    }
  } catch (err) {
    // Browser lama mungkin memblokir Audio; fallback WebAudio tetap tersedia.
  }

  function getAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = audioCtx || new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function fallbackTone(freqA, freqB, dur, volume, type) {
    if (audioState.sfxMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freqA, now);
      osc.frequency.exponentialRampToValueAtTime(freqB, now + Math.max(0.02, dur * 0.45));
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    } catch (err) {
      // Abaikan jika audio sedang diblokir browser.
    }
  }

  function playClone(base, volume, fallback) {
    if (audioState.sfxMuted) return;
    try {
      if (!base) {
        if (fallback) fallback();
        return;
      }
      const a = base.cloneNode(true);
      a.volume = volume;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => fallback && fallback());
    } catch (err) {
      if (fallback) fallback();
    }
  }

  function playClickSfx() {
    playClone(clickAudio, VOLUME.click, () => fallbackTone(950, 1700, 0.09, 0.13, 'triangle'));
  }

  function playOpeningSfx() {
    if (audioState.openingPlayed || audioState.sfxMuted) return;

    const fallback = () => {
      if (!audioState.unlocked) return;
      audioState.openingPlayed = true;
      fallbackTone(220, 880, 0.16, 0.16, 'sawtooth');
      setTimeout(() => fallbackTone(660, 1320, 0.18, 0.12, 'triangle'), 115);
    };

    try {
      if (!openingAudio) {
        fallback();
        return;
      }
      const a = openingAudio.cloneNode(true);
      a.volume = VOLUME.opening;
      const p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(() => { audioState.openingPlayed = true; })
         .catch(() => { audioState.openingPlayed = false; fallback(); });
      } else {
        audioState.openingPlayed = true;
      }
    } catch (err) {
      fallback();
    }
  }

  function playCorrectSfx() {
    playClone(correctAudio, VOLUME.correct, () => {
      fallbackTone(660, 990, 0.09, 0.14, 'sine');
      setTimeout(() => fallbackTone(990, 1480, 0.12, 0.12, 'sine'), 75);
    });
  }

  function playWrongSfx() {
    playClone(wrongAudio, VOLUME.wrong, () => {
      fallbackTone(260, 130, 0.18, 0.16, 'sawtooth');
      setTimeout(() => fallbackTone(210, 105, 0.16, 0.12, 'square'), 120);
    });
  }

  function playWinSfx() {
    playClone(winAudio, VOLUME.win, () => {
      fallbackTone(660, 1320, 0.13, 0.15, 'sine');
      setTimeout(() => fallbackTone(990, 1760, 0.16, 0.13, 'sine'), 90);
      setTimeout(() => fallbackTone(1320, 1980, 0.20, 0.11, 'triangle'), 190);
    });
  }

  function startBgm(forceAttempt) {
    if (audioState.musicMuted || audioState.victoryPlaying || !bgmAudio) return;
    try {
      bgmAudio.volume = VOLUME.bgm;
      if (bgmAudio.paused || forceAttempt) {
        const p = bgmAudio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => { audioState.pendingBgm = false; })
           .catch(() => { audioState.pendingBgm = true; });
        }
      }
    } catch (err) {
      audioState.pendingBgm = true;
    }
  }

  function pauseBgm() {
    if (!bgmAudio) return;
    try { bgmAudio.pause(); } catch (err) {}
  }

  function resumeBgm() {
    if (!audioState.musicMuted && !audioState.victoryPlaying) {
      startBgm(true);
    }
  }

  function playVictoryMusic() {
    if (audioState.musicMuted) return;
    try {
      audioState.victoryPlaying = true;
      pauseBgm();
      if (!victoryAudio) {
        audioState.victoryPlaying = false;
        resumeBgm();
        return;
      }
      victoryAudio.currentTime = 0;
      victoryAudio.volume = VOLUME.victory;
      const p = victoryAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          audioState.victoryPlaying = false;
          resumeBgm();
        });
      }
    } catch (err) {
      audioState.victoryPlaying = false;
      resumeBgm();
    }
  }

  function playWinCelebration() {
    playWinSfx();
    playVictoryMusic();
  }

  function setMusicMuted(muted) {
    audioState.musicMuted = !!muted;
    storage.setItem('sysedu_music_muted', muted ? '1' : '0');
    if (muted) {
      pauseBgm();
      if (victoryAudio) victoryAudio.pause();
      audioState.victoryPlaying = false;
    } else {
      startBgm(true);
    }
    updateAudioButtons();
  }

  function setSfxMuted(muted) {
    audioState.sfxMuted = !!muted;
    storage.setItem('sysedu_sfx_muted', muted ? '1' : '0');
    updateAudioButtons();
  }

  function toggleMusic() { setMusicMuted(!audioState.musicMuted); }
  function toggleSfx()   { setSfxMuted(!audioState.sfxMuted); }

  function stopAllAudio() {
    pauseBgm();
    try {
      if (victoryAudio) {
        victoryAudio.pause();
        victoryAudio.currentTime = 0;
      }
    } catch (error) {}
    audioState.victoryPlaying = false;
  }

  function updateAudioButtons() {
    const musicBtn = document.getElementById('music-toggle');
    const sfxBtn   = document.getElementById('sfx-toggle');
    if (musicBtn) {
      musicBtn.innerText = audioState.musicMuted ? '🎵 OFF' : '🎵 ON';
      musicBtn.classList.toggle('muted', audioState.musicMuted);
      musicBtn.setAttribute('aria-pressed', audioState.musicMuted ? 'true' : 'false');
      musicBtn.title = audioState.musicMuted ? 'Nyalakan musik latar' : 'Matikan musik latar';
    }
    if (sfxBtn) {
      sfxBtn.innerText = audioState.sfxMuted ? '🔇 OFF' : '🔊 ON';
      sfxBtn.classList.toggle('muted', audioState.sfxMuted);
      sfxBtn.setAttribute('aria-pressed', audioState.sfxMuted ? 'true' : 'false');
      sfxBtn.title = audioState.sfxMuted ? 'Nyalakan efek suara' : 'Matikan efek suara';
    }
  }

  function unlockAudio() {
    audioState.unlocked = true;
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    if (!audioState.openingPlayed) playOpeningSfx();
    startBgm(true);
  }

  document.addEventListener('pointerdown', function (event) {
    unlockAudio();

    const clickable = event.target.closest(
      'button, .mode-card, .plevel-card, .puzzle-piece, .puzzle-slot, [role="button"]'
    );
    if (!clickable) return;
    if (clickable.disabled || clickable.classList.contains('locked')) return;
    playClickSfx();
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    updateAudioButtons();
    startBgm(true);
    // Opening SFX dicoba saat halaman terbuka. Jika autoplay diblokir browser,
    // SFX tetap berbunyi pada interaksi pertama pengguna.
    playOpeningSfx();
  });

  window.playClickSfx = playClickSfx;
  window.playOpeningSfx = playOpeningSfx;
  window.playCorrectSfx = playCorrectSfx;
  window.playWrongSfx = playWrongSfx;
  window.playWinSfx = playWinSfx;
  window.playWinCelebration = playWinCelebration;
  window.toggleMusic = toggleMusic;
  window.toggleSfx = toggleSfx;
  window.startBgm = startBgm;
  window.stopAllAudio = stopAllAudio;
})();
