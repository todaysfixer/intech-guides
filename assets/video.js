(function () {
  'use strict';
  var section = document.getElementById('video-guide');
  var loadButton = document.getElementById('load-video');
  var closeButton = document.getElementById('close-video');
  var player = document.getElementById('video-player');
  var poster = document.getElementById('video-poster');
  var status = document.getElementById('video-status');
  if (!section || !loadButton || !player) return;

  function closePlayer(restoreFocus) {
    player.replaceChildren();
    player.hidden = true;
    poster.hidden = false;
    closeButton.hidden = true;
    status.textContent = 'The YouTube player loads only when you choose to open it.';
    if (restoreFocus && section.open) loadButton.focus({ preventScroll: true });
  }

  loadButton.addEventListener('click', function () {
    if (player.querySelector('iframe')) return;
    var frame = document.createElement('iframe');
    frame.id = 'video-iframe';
    frame.title = 'How to create WhatsApp templates by YakChat: the Meta walkthrough, ending at 1 minute 16 seconds';
    frame.src = 'https://www.youtube-nocookie.com/embed/18Q8xpVPP-I?end=76&autoplay=0&controls=1&playsinline=1&cc_load_policy=1&cc_lang_pref=en&hl=en&rel=0';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.width = '960';
    frame.height = '540';
    frame.tabIndex = 0;
    player.replaceChildren(frame);
    poster.hidden = true;
    player.hidden = false;
    closeButton.hidden = false;
    status.textContent = 'Press play in the video. Use CC for captions or the full-screen button for a larger view.';
    frame.focus({ preventScroll: true });
  });

  closeButton.addEventListener('click', function () { closePlayer(true); });
  section.addEventListener('toggle', function () {
    // Removing the iframe also stops playback when the section is closed.
    if (!section.open) closePlayer(false);
  });
  document.getElementById('watch-shortcut').addEventListener('click', function (event) {
    event.preventDefault();
    section.open = true;
    section.scrollIntoView({ block: 'start', behavior: 'auto' });
    loadButton.focus({ preventScroll: true });
  });
  document.getElementById('start-guide').addEventListener('click', function () {
    closePlayer(false);
    section.open = false;
  });
  document.getElementById('return-to-guide').addEventListener('click', function (event) {
    var title = document.getElementById('step-title');
    if (!title || document.getElementById('application').hidden) return;
    event.preventDefault();
    closePlayer(false);
    section.open = false;
    title.focus({ preventScroll: true });
    document.getElementById('step-content').scrollIntoView({ block: 'start', behavior: 'auto' });
  });
  loadButton.hidden = false;
}());
