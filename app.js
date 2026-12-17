(() => {
  'use strict';
  const START_SECONDS = 161;
  const video = document.getElementById('bouquet');
  const song = document.getElementById('song');
  const invitation = document.getElementById('invitation');
  const sound = document.getElementById('sound');
  const soundLabel = document.getElementById('sound-label');
  const status = document.getElementById('music-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let cueSet = false;
  song.volume = 0.65;

  function setCue() {
    if (cueSet) return;
    song.currentTime = START_SECONDS;
    if (song.readyState >= 1) cueSet = true;
  }

  function updateSound() {
    const playing = !song.paused && !song.ended;
    sound.setAttribute('aria-pressed', String(playing));
    sound.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} Car's Outside by James Arthur`);
    soundLabel.textContent = playing ? 'Pause' : 'Play';
  }

  function playSong() {
    status.textContent = '';
    setCue();
    // Called directly from the tap so mobile browsers can allow audible playback.
    song.play().catch((error) => {
      if (error.name === 'AbortError') return;
      status.textContent = song.error ? 'Our song couldn’t load. Please try again.' : 'Tap Our song to start the music.';
      updateSound();
    });
  }

  song.addEventListener('loadedmetadata', setCue);
  if (song.readyState >= 1) setCue();
  song.addEventListener('play', updateSound);
  song.addEventListener('pause', updateSound);
  song.addEventListener('playing', () => { status.textContent = ''; });
  song.addEventListener('error', () => {
    status.textContent = 'Our song couldn’t load. Please try again.';
    updateSound();
  });
  song.addEventListener('ended', () => {
    cueSet = false;
    playSong();
  });

  // Keep the original opening bloom, then loop its continuous rotation.
  video.addEventListener('ended', () => {
    video.currentTime = 4;
    if (!reducedMotion.matches) video.play().catch(() => {});
  });
  video.addEventListener('error', () => {
    document.getElementById('video-status').textContent = 'The animation could not load. Your bouquet is shown as a still image.';
  });

  function openGift(withMusic) {
    document.body.classList.add('opened');
    invitation.inert = true;
    document.getElementById('gift').inert = false;
    document.querySelector('.masthead').inert = false;
    document.querySelector('footer').inert = false;
    const title = document.getElementById('note-title');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    video.currentTime = 0;
    if (!reducedMotion.matches) video.play().catch(() => {});
    if (withMusic) playSong();
  }

  // Keep keyboard focus inside the invitation until the gift is opened.
  document.getElementById('gift').inert = true;
  document.querySelector('.masthead').inert = true;
  document.querySelector('footer').inert = true;
  document.getElementById('open').focus({ preventScroll: true });
  document.getElementById('open').addEventListener('click', () => openGift(true));
  document.getElementById('quiet-open').addEventListener('click', () => openGift(false));
  sound.addEventListener('click', () => {
    if (song.paused) playSong();
    else song.pause();
  });
  document.getElementById('replay').addEventListener('click', () => {
    video.currentTime = 0;
    video.play().catch(() => {
      document.getElementById('video-status').textContent = 'The animation couldn’t play. Please try again.';
    });
  });
  window.addEventListener('pagehide', () => song.pause());
})();
