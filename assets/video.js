(function () {
  'use strict';

  var section = document.getElementById('video-guide');
  var helpDialog = document.getElementById('help-dialog');
  var loadButton = document.getElementById('load-video');
  var closeButton = document.getElementById('close-video');
  var player = document.getElementById('video-player');
  var poster = document.getElementById('video-poster');
  var status = document.getElementById('video-status');
  var current = document.getElementById('video-current');
  var currentPosition = document.getElementById('video-current-position');
  var currentHeading = document.getElementById('video-current-heading');
  var currentInstruction = document.getElementById('video-current-instruction');
  if (!section || !loadButton || !closeButton || !player || !poster || !status || !current) return;

  var mediaUrl = 'assets/media/intech-whatsapp-walkthrough.mp4';
  var posterUrl = 'assets/media/intech-whatsapp-poster.jpg';
  var captionsUrl = 'assets/media/intech-whatsapp-walkthrough.vtt';
  var idleMessage = 'Silent · on-screen instructions.';
  var playingMessage = 'Pause whenever you need to. English captions are optional.';
  var activeVideo = null;
  var activeScene = -1;
  var returnToStepOnClose = false;
  // These boundaries match the original 81-second Intech storyboard and VTT.
  var scenes = [
    { start: 0, end: 8, heading: 'Open WhatsApp Manager', instruction: 'Open WhatsApp Manager with the button in this guide. Sign in using your business Meta account, and keep both tabs open.' },
    { start: 8, end: 15, heading: 'Choose your business account', instruction: 'Choose the existing WhatsApp account for your business. Use the account that Intech has already connected to Wildix.' },
    { start: 15, end: 22, heading: 'Open Message templates', instruction: 'Open Message templates. If Meta shows Manage templates, choose that next.' },
    { start: 22, end: 28, heading: 'Select Create template', instruction: 'Select Create template. Choose a new or blank template if Meta asks.' },
    { start: 28, end: 36, heading: 'Choose Marketing', instruction: 'Choose Marketing for this business introduction example. Choose Custom or Default if shown, then select Next.' },
    { start: 36, end: 44, heading: 'Name your template', instruction: 'Enter business_introduction as the name. Choose English UK, or the language you are writing in.' },
    { start: 44, end: 54, heading: 'Write in Body', instruction: 'Write your message in Body using your own business name. The video shows the opening line, “Hello from [your business].” Adapt the full message in the guide. Leave headers, footers, buttons and variables blank for this first template.' },
    { start: 54, end: 63, heading: 'Check, then submit', instruction: 'Check your name, wording, language and category. Then select Submit for review on Meta. This does not send a customer message.' },
    { start: 63, end: 73, heading: 'Check status', instruction: 'Return to your templates. In review means wait. Active, including Quality pending, means approved. If rejected, read Meta’s reason.' },
    { start: 73, end: 81, heading: 'Once Meta approves', instruction: 'Once approved, contact Intech. We can help check the template in Wildix and arrange your sending walkthrough.' }
  ];

  function timestamp(seconds) {
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  }

  function updateScene(time) {
    var index = scenes.findIndex(function (scene) { return time >= scene.start && time < scene.end; });
    if (index < 0) index = time >= scenes[scenes.length - 1].end ? scenes.length - 1 : 0;
    if (index === activeScene) return;
    activeScene = index;
    var scene = scenes[index];
    currentPosition.textContent = 'Scene ' + (index + 1) + ' of ' + scenes.length + ' · ' + timestamp(scene.start) + '–' + timestamp(scene.end);
    currentHeading.textContent = scene.heading;
    currentInstruction.textContent = scene.instruction;
  }

  function closePlayer(restoreFocus) {
    var previous = activeVideo;
    activeVideo = null;
    if (previous) {
      previous.pause();
      previous.removeAttribute('src');
      previous.replaceChildren();
      // Release the media resource and cancel any pending request/play promise.
      previous.load();
    }
    player.replaceChildren();
    player.hidden = true;
    poster.hidden = false;
    closeButton.hidden = true;
    current.hidden = true;
    activeScene = -1;
    status.textContent = idleMessage;
    if (restoreFocus && section.open) loadButton.focus({ preventScroll: true });
  }

  function closeOverview() {
    closePlayer(false);
    section.open = false;
  }

  function focusCurrentStep() {
    var title = document.getElementById('step-title');
    if (!title) return;
    title.focus({ preventScroll: true });
    title.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }

  function closeHelp(returnToStep) {
    closeOverview();
    if (helpDialog && helpDialog.open && typeof helpDialog.close === 'function') {
      returnToStepOnClose = returnToStep;
      helpDialog.close();
    } else {
      if (helpDialog) helpDialog.removeAttribute('open');
      if (returnToStep) focusCurrentStep();
    }
  }

  loadButton.addEventListener('click', function () {
    if (activeVideo) return;
    var video = document.createElement('video');
    var source = document.createElement('source');
    var captions = document.createElement('track');
    var mediaFailed = false;
    video.id = 'intech-video';
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = posterUrl;
    video.width = 1280;
    video.height = 720;
    video.tabIndex = 0;
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-label', 'Intech WhatsApp template walkthrough. Silent, with on-screen instructions. 1 minute 21 seconds.');
    video.setAttribute('aria-describedby', 'video-reference-note');
    source.src = mediaUrl;
    source.type = 'video/mp4';
    captions.kind = 'captions';
    captions.srclang = 'en';
    captions.label = 'English';
    captions.src = captionsUrl;
    captions.default = false;
    video.append(source, captions);
    video.appendChild(document.createTextNode('Use the Open video in a new tab link below if this browser cannot play the video.'));
    activeVideo = video;

    function isCurrent() { return activeVideo === video; }
    function mediaError() {
      if (!isCurrent()) return;
      mediaFailed = true;
      status.textContent = 'The video could not load or play in this browser. Use Open video in a new tab, or read the written walkthrough below.';
    }
    video.addEventListener('error', mediaError);
    source.addEventListener('error', mediaError);
    captions.addEventListener('error', function () {
      if (isCurrent() && !mediaFailed) status.textContent = 'Optional captions could not load. The video has on-screen instructions, and the written walkthrough is below.';
    });
    video.addEventListener('timeupdate', function () { if (isCurrent()) updateScene(video.currentTime); });
    video.addEventListener('seeked', function () { if (isCurrent()) updateScene(video.currentTime); });
    video.addEventListener('playing', function () { if (isCurrent()) status.textContent = playingMessage; });
    video.addEventListener('waiting', function () {
      if (isCurrent() && !mediaFailed) status.textContent = 'The video is loading. You can also read the current instruction or written walkthrough below.';
    });
    video.addEventListener('pause', function () {
      if (isCurrent() && !mediaFailed && !video.ended) status.textContent = 'Paused. Use Play to continue, or follow the written walkthrough below.';
    });
    video.addEventListener('ended', function () {
      if (!isCurrent()) return;
      updateScene(video.currentTime);
      status.textContent = 'Walkthrough complete. Continue with the guide using your own business details.';
    });

    player.replaceChildren(video);
    poster.hidden = true;
    player.hidden = false;
    closeButton.hidden = false;
    current.hidden = false;
    activeScene = -1;
    updateScene(0);
    status.textContent = 'Starting your Intech walkthrough…';
    video.focus({ preventScroll: true });
    // This is the only playback request, made directly from the explicit click.
    try {
      var request = video.play();
      if (request && typeof request.catch === 'function') request.catch(function () {
        if (isCurrent() && !mediaFailed) status.textContent = 'Playback did not start. Press Play in the player, or use Open video in a new tab below.';
      });
    } catch (error) {
      if (isCurrent()) status.textContent = 'Playback did not start in this browser. Use Open video in a new tab, or read the written walkthrough below.';
    }
  });

  closeButton.addEventListener('click', function () { closePlayer(true); });
  section.addEventListener('toggle', function (event) {
    if (event.target === section && !section.open) closePlayer(false);
  });

  if (helpDialog) {
    helpDialog.addEventListener('cancel', function () {
      returnToStepOnClose = false;
      closeOverview();
    });
    helpDialog.addEventListener('close', function () {
      // A close event from a previous opening must not affect a reopened dialog.
      if (helpDialog.open) return;
      closeOverview();
      if (returnToStepOnClose) {
        returnToStepOnClose = false;
        focusCurrentStep();
      }
    });
  }

  document.addEventListener('intech:navigate', function () {
    if (helpDialog && helpDialog.open) closeHelp(true);
    else closeOverview();
  });

  var watchLink = document.getElementById('watch-shortcut');
  if (watchLink) watchLink.addEventListener('click', function (event) {
    event.preventDefault();
    returnToStepOnClose = false;
    if (helpDialog && !helpDialog.open) {
      if (typeof helpDialog.showModal === 'function') helpDialog.showModal();
      else helpDialog.setAttribute('open', '');
    }
    section.open = true;
    section.scrollIntoView({ block: 'start', behavior: 'auto' });
    (activeVideo || loadButton).focus({ preventScroll: true });
  });

  var returnLink = document.getElementById('return-to-guide');
  if (returnLink) returnLink.addEventListener('click', function (event) {
    event.preventDefault();
    closeHelp(true);
  });
  var externalLink = document.getElementById('video-external');
  if (externalLink) externalLink.addEventListener('click', function () { closePlayer(false); });
  status.textContent = idleMessage;
  loadButton.hidden = false;
}());
