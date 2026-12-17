(() => {
  'use strict';
  const START_SECONDS = 167;
  const VIDEO_ID = 'v27COkZT4GY';
  const AUDIO_ID = 'ggv-veVhC7M'; // Official label-provided audio, if the lyric video is unavailable.
  const video = document.getElementById('bouquet');
  const invitation = document.getElementById('invitation');
  const music = document.getElementById('music');
  const status = document.getElementById('music-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let player = null;
  let wantsMusic = false;
  let started = false;
  let playerReady = false;
  let apiRequested = false;
  let triedAudio = false;

  // Keep the source's opening bloom, then loop only its continuous rotation.
  video.addEventListener('ended', () => {
    video.currentTime = 4;
    if (!reducedMotion.matches) video.play().catch(() => {});
  });
  video.addEventListener('error', () => {
    document.getElementById('video-status').textContent = 'The animation could not load. Your bouquet is shown as a still image.';
  });

  function playSong() {
    if (!playerReady || !wantsMusic || !music.open) return;
    if (!started) {
      player.seekTo(START_SECONDS, true);
      started = true;
    }
    player.unMute();
    player.setVolume(55);
    player.playVideo();
  }

  function loadSong() {
    if (apiRequested) { playSong(); return; }
    apiRequested = true;
    status.textContent = 'Loading your song…';
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('song-player', {
        width: '350', height: '226', videoId: VIDEO_ID,
        playerVars: { start: START_SECONDS, playsinline: 1, rel: 0, origin: location.origin },
        events: {
          onReady: () => {
            playerReady = true;
            status.textContent = 'Press play if your browser asks. The song begins at 2:47.';
            playSong();
          },
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.PLAYING) {
              status.textContent = 'Car’s Outside · James Arthur. Playing from the part that made me think of you.';
            } else if (event.data === YT.PlayerState.ENDED && music.open && wantsMusic) {
              player.seekTo(START_SECONDS, true);
              player.playVideo();
            }
          },
          onError: () => {
            if (!triedAudio && wantsMusic && music.open) {
              triedAudio = true;
              status.textContent = 'Trying another player for your song…';
              player.loadVideoById({ videoId: AUDIO_ID, startSeconds: START_SECONDS });
              return;
            }
            status.textContent = 'YouTube couldn’t play here. Use the link below to hear your song from 2:47.';
          },
          onAutoplayBlocked: () => {
            status.textContent = 'Tap play in the player above to start your song at 2:47.';
          }
        }
      });
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => {
      apiRequested = false;
      status.textContent = 'The music couldn’t load. You can still listen using the YouTube link below.';
    };
    document.head.appendChild(script);
  }

  function openGift(withMusic) {
    wantsMusic = withMusic;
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
    if (withMusic) {
      music.open = true;
      loadSong();
    }
  }

  // Keep keyboard focus inside the invitation until the gift is opened.
  document.getElementById('gift').inert = true;
  document.querySelector('.masthead').inert = true;
  document.querySelector('footer').inert = true;
  document.getElementById('open').focus({ preventScroll: true });
  document.getElementById('open').addEventListener('click', () => openGift(true));
  document.getElementById('quiet-open').addEventListener('click', () => openGift(false));
  music.addEventListener('toggle', () => {
    if (music.open) {
      wantsMusic = true;
      loadSong();
    } else {
      wantsMusic = false;
      if (playerReady) player.pauseVideo();
    }
  });
  document.getElementById('replay').addEventListener('click', () => {
    video.currentTime = 0;
    video.play().catch(() => {
      document.getElementById('video-status').textContent = 'Tap the bouquet to try playing the animation again.';
    });
  });
  // Stop the music when leaving the page; the player remains visible while playing.
  window.addEventListener('pagehide', () => { if (playerReady) player.pauseVideo(); });
})();
