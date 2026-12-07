(function () {
  'use strict';
  var data = window.INTECH_GUIDE_DATA;
  if (!data || !Array.isArray(data.steps)) return;
  var steps = data.steps;
  var key = 'intech-whatsapp-guide';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var announce = function (s) { $('announcement').textContent = s; };
  var storageWorking = true;
  var bodyActionComplete = false;
  var copyFallback = false;
  var activeImage = null;
  var imageOpener = null;
  var sources = {
    list: { path: 'assets/screenshots/whatsapp-templates.jpg', width: 3360, height: 1924 },
    category: { path: 'assets/screenshots/whatsapp-category.jpg', width: 3360, height: 1924 },
    editor: { path: 'assets/screenshots/whatsapp-editor.jpg', width: 1892, height: 992 }
  };
  var views = {
    login: { image: 'list', region: [110, 0, 1025, 520], width: 520, caption: 'After sign-in · Example', alt: 'Example of WhatsApp Manager after signing in, showing the Message templates page and its menu.' },
    account: { image: 'list', region: [2680, 20, 615, 96], width: 520, alt: 'Example WhatsApp Manager account menu. Select your own business account.' },
    templates: { image: 'list', region: [112, 122, 610, 390], width: 400, alt: 'WhatsApp Manager sidebar, showing Message templates and the selected Manage templates menu.' },
    create: { image: 'list', region: [2738, 105, 547, 240], width: 500, alt: 'Top-right toolbar in WhatsApp Manager, with an arrow pointing to Create Template.' },
    category: { image: 'category', region: [700, 410, 1020, 225], width: 560, alt: 'WhatsApp Manager category choices, with Marketing and Custom selected.' },
    paste: { image: 'editor', region: [400, 350, 260, 46], width: 320, alt: 'The Body label above the message field on Meta.' },
    submit: { image: 'editor', region: [1680, 900, 185, 65], width: 300, alt: 'The Submit for Review button on Meta.' }
  };
  function defaults() {
    return { schema: 6, step: 0, stepId: 'login', done: [], status: 'unknown', draft: { name: 'business_introduction', language: 'en_GB', category: 'marketing', business: '', message: data.sample, edited: false, businessLink: { start: data.sample.indexOf('[your business]'), text: '[your business]' }, businessNeedsReview: false } };
  }
  function bounded(value, fallback, max) { return typeof value === 'string' ? value.slice(0, max) : fallback; }
  function validBusinessLink(link, message) {
    return link && Number.isInteger(link.start) && link.start >= 0 && typeof link.text === 'string' && link.text.length > 0 && message.slice(link.start, link.start + link.text.length) === link.text ? { start: link.start, text: link.text } : null;
  }
  function inferBusinessLink(message, business) {
    var marker = message.indexOf('[your business]');
    if (marker !== -1) return { start: marker, text: '[your business]' };
    // Reconnect older drafts only at the known starter greeting, never at an arbitrary matching word.
    var name = business.trim();
    return name && message.startsWith('Hello from ' + name + '.') ? { start: 11, text: name } : null;
  }
  function applyBusinessName(draft) {
    var link = validBusinessLink(draft.businessLink, draft.message);
    if (!link) {
      var marker = draft.message.indexOf('[your business]');
      if (marker !== -1) link = { start: marker, text: '[your business]' };
    }
    if (!link) { draft.businessLink = null; return false; }
    var name = draft.business.trim() || '[your business]';
    draft.message = draft.message.slice(0, link.start) + name + draft.message.slice(link.start + link.text.length);
    draft.businessLink = { start: link.start, text: name };
    return true;
  }
  function hasOtherBusinessMention(draft, business) {
    if (!business) return false;
    var message = draft.message;
    var link = validBusinessLink(draft.businessLink, message);
    if (link) message = message.slice(0, link.start) + ' ' + message.slice(link.start + link.text.length);
    // Detect a possible old name for review only. Never replace free text or match A/IT inside another word.
    var escaped = business.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^\\p{L}\\p{N}_])' + escaped + '(?=$|[^\\p{L}\\p{N}_])', 'iu').test(message);
  }
  function trackBusinessNameEdit(draft, previous, next) {
    var link = validBusinessLink(draft.businessLink, previous);
    if (!link) { draft.businessLink = null; draft.businessNeedsReview = true; return; }
    var start = 0;
    while (start < previous.length && start < next.length && previous[start] === next[start]) start++;
    if (previous === next) return;
    var oldEnd = previous.length;
    var newEnd = next.length;
    while (oldEnd > start && newEnd > start && previous[oldEnd - 1] === next[newEnd - 1]) { oldEnd--; newEnd--; }
    if (oldEnd <= link.start && start < link.start) {
      link.start += newEnd - oldEnd;
    } else if (start <= link.start + link.text.length) {
      // An edit in or immediately beside the inserted name may change its meaning. Keep it, then ask the learner to check it.
      draft.businessLink = null;
      draft.businessNeedsReview = true;
      return;
    }
    draft.businessLink = validBusinessLink(link, next);
    if (!draft.businessLink) draft.businessNeedsReview = true;
  }
  function load() {
    var fresh = defaults();
    try {
      var saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (!saved) {
        var old = JSON.parse(localStorage.getItem('intech-whatsapp-guide-v4') || 'null');
        if (old && typeof old === 'object') saved = { schema: 5, step: old.i, done: old.done };
      }
      if (!saved || typeof saved !== 'object' || ![5, 6].includes(saved.schema)) return fresh;
      var d = saved.draft && typeof saved.draft === 'object' ? saved.draft : {};
      fresh.draft.name = bounded(d.name, fresh.draft.name, 512);
      fresh.draft.language = ['en_GB', 'en_US', 'en'].includes(d.language) ? d.language : 'en_GB';
      fresh.draft.category = ['marketing', 'utility', 'authentication'].includes(d.category) ? d.category : 'marketing';
      fresh.draft.business = bounded(d.business, '', 120);
      fresh.draft.message = bounded(d.message, data.sample, 4096);
      fresh.draft.edited = d.edited === true;
      fresh.draft.businessLink = validBusinessLink(d.businessLink, fresh.draft.message) || inferBusinessLink(fresh.draft.message, fresh.draft.business);
      fresh.draft.businessNeedsReview = typeof d.businessNeedsReview === 'boolean' ? d.businessNeedsReview : !fresh.draft.businessLink;
      applyBusinessName(fresh.draft);
      fresh.status = ['unknown', 'pending', 'approved', 'rejected'].includes(saved.status) ? saved.status : 'unknown';
      if (saved.schema === 5) {
        var map = [0, 1, 2, 3, 4, 5, 7, 10, 11];
        fresh.step = Number.isInteger(saved.step) && saved.step >= 0 && saved.step < map.length ? map[saved.step] : 0;
        if (saved.step === 6 && (fresh.draft.business.trim() || (fresh.draft.edited && !fresh.draft.message.includes('[your business]')))) fresh.step = 8;
        var groups = [[0], [1], [2], [3], [4], [5, 6], [7, 8, 9], [10], [11]];
        fresh.done = Array.isArray(saved.done) ? Array.from(new Set(saved.done.filter(function (n) { return Number.isInteger(n) && n >= 0 && n < 9; }).flatMap(function (n) { return groups[n]; }))) : [];
      } else {
        var index = steps.findIndex(function (s) { return s.id === saved.stepId; });
        fresh.step = index >= 0 ? index : Number.isInteger(saved.step) && saved.step >= 0 && saved.step < steps.length ? saved.step : 0;
        fresh.done = Array.isArray(saved.done) ? Array.from(new Set(saved.done.filter(function (n) { return Number.isInteger(n) && n >= 0 && n < steps.length; }))) : [];
      }
      fresh.stepId = steps[fresh.step].id;
      return fresh;
    } catch (error) { return fresh; }
  }
  var state = load();
  function save() {
    state.stepId = steps[state.step].id;
    try {
      localStorage.setItem(key, JSON.stringify(state));
      storageWorking = true;
      $('storage-notice').hidden = true;
      $('save-note').textContent = 'Your place and message draft are saved on this device.';
    } catch (error) {
      storageWorking = false;
      $('storage-notice').textContent = 'Your browser cannot save this visit. Keep this tab open to keep your place and draft.';
      $('storage-notice').hidden = false;
      $('save-note').textContent = 'Your browser cannot save this visit. Keep this tab open to keep your place and draft.';
    }
  }
  function link(url, text, className, id) {
    return '<a' + (id ? ' id="' + id + '"' : '') + ' class="' + (className || '') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + ' <span class="icon-external" aria-hidden="true"></span></a>';
  }
  function emphasise(text) {
    return esc(text).replace(/\b(Message templates|Manage templates|Create template|Template name|Copy message|Submit for review|Marketing|Custom|Default|Body|Next)\b/g, '<strong>$1</strong>');
  }
  function crop(view, id) {
    var src = sources[view.image], r = view.region;
    return '<div class="crop" style="aspect-ratio:' + r[2] + '/' + r[3] + '"><img' + (id ? ' id="' + id + '"' : '') + ' src="' + src.path + '" width="' + src.width + '" height="' + src.height + '" alt="' + esc(view.alt) + '" style="width:' + (src.width / r[2] * 100) + '%;left:' + (-r[0] / r[2] * 100) + '%;top:' + (-r[1] / r[3] * 100) + '%"></div>';
  }
  function showCue(view) {
    $('visual').innerHTML = '<figure class="cue" style="--cue-width:' + view.width + 'px">' + crop(view, 'reference-image') + '<figcaption><span>' + esc(view.caption || 'WhatsApp Manager · Example') + '</span><button class="text-button" id="enlarge-image" type="button" aria-haspopup="dialog">Enlarge</button></figcaption><p class="image-unavailable" id="image-unavailable" hidden>Picture unavailable. Follow the instruction above.</p></figure>';
    var img = $('reference-image');
    function failed() { img.parentElement.hidden = true; $('image-unavailable').hidden = false; $('enlarge-image').hidden = true; }
    img.addEventListener('error', failed);
    if (img.complete && !img.naturalWidth) failed();
    $('enlarge-image').onclick = function () {
      activeImage = view; imageOpener = this;
      $('image-dialog-title').textContent = 'WhatsApp Manager · Example';
      $('image-detail').innerHTML = crop(view);
      if (typeof $('image-dialog').showModal === 'function') $('image-dialog').showModal();
      else window.open(sources[view.image].path, '_blank', 'noopener');
    };
  }
  function updateButtons() {
    var id = steps[state.step].id;
    var bodyPrimary = ['login', 'name'].includes(id) && !bodyActionComplete;
    $('back').disabled = state.step === 0;
    $('next').hidden = id === 'status' || (id === 'message' && !copyFallback);
    $('copy-message').hidden = id !== 'message' || copyFallback;
    $('copy-message').className = 'button primary';
    $('next').className = 'button ' + (bodyPrimary ? 'quiet' : 'primary');
    $('next').textContent = id === 'login' ? 'I am signed in →' : id === 'message' ? 'I have copied it →' : 'Next →';
    $('finish-action').hidden = true;
    var primary = $('main-action') || $('copy-name');
    if (primary) primary.className = 'button ' + (bodyActionComplete ? 'quiet' : 'primary');
  }
  function nameActivity() {
    return '<div class="field"><label for="template-name">Template name</label><input class="name-field" id="template-name" type="text" maxlength="512" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="name-hint copy-name-status"><p class="field-error" id="name-hint" role="status"></p></div><div class="copy-row"><button class="button primary" id="copy-name" type="button">Copy name</button></div><p class="copy-message" id="copy-name-status" role="status"></p>';
  }
  function validateName(showError) {
    var valid = /^[a-z0-9_]+$/.test(state.draft.name) && state.draft.name.length <= 512;
    $('template-name').setAttribute('aria-invalid', String(showError && !valid));
    $('name-hint').textContent = showError && !valid ? 'Use lowercase letters, numbers and underscores. No spaces.' : '';
    return valid;
  }
  function businessActivity() {
    return '<div class="field"><label for="business-name">Your business name</label><input id="business-name" type="text" maxlength="120" placeholder="Type your business name" autocomplete="organization" aria-describedby="business-error"><p class="field-error" id="business-error" role="status"></p></div>';
  }
  function messageActivity() {
    return '<div class="field"><label for="message-body">Your message</label><textarea id="message-body" rows="5" maxlength="1024" aria-describedby="body-count business-review-hint copy-status"></textarea><p class="body-count" id="body-count" hidden></p></div><div class="review-note" id="business-review" hidden><p id="business-review-hint"></p><label><input type="checkbox" id="confirm-business-name">I have checked the business name.</label></div><p id="copy-status" class="copy-message" role="status"></p>';
  }
  function syncMessage() {
    var linked = Boolean(validBusinessLink(state.draft.businessLink, state.draft.message));
    $('body-count').textContent = state.draft.message.length + ' / 1,024 characters';
    $('body-count').hidden = state.draft.message.length < 950;
    $('message-body').setAttribute('aria-invalid', 'false');
    $('business-review').hidden = linked && !state.draft.businessNeedsReview;
    $('confirm-business-name').checked = !state.draft.businessNeedsReview;
    $('business-review-hint').textContent = linked ? 'Check that any other business names in your edited message are still correct.' : 'Your own wording has been kept. Check the business name' + (state.draft.business.trim() ? ' matches “' + state.draft.business.trim() + '”.' : ' before copying.');
  }
  function clearCopy(id) {
    $(id).textContent = ''; $(id).classList.remove('error'); bodyActionComplete = false; copyFallback = false; updateButtons();
  }
  function validMessage(showError) {
    var message = state.draft.message;
    var error = !message.trim() ? 'Write a message first.' : message.includes('[your business]') ? 'Add your business name. Select Back to enter it.' : message.length > 1024 ? 'Shorten the message to 1,024 characters.' : state.draft.businessNeedsReview ? 'Check the business name and tick the box above.' : '';
    if (showError && error) {
      $('copy-status').textContent = error; $('copy-status').classList.add('error');
      $('message-body').setAttribute('aria-invalid', 'true');
      (state.draft.businessNeedsReview && !message.includes('[your business]') && message.trim() && message.length <= 1024 ? $('confirm-business-name') : $('message-body')).focus();
    }
    return !error;
  }
  async function copyText(text, field, outputId) {
    var output = $(outputId), screen = state.step;
    var snapshot = JSON.stringify(state.draft);
    function current() { return state.step === screen && field.isConnected && JSON.stringify(state.draft) === snapshot; }
    output.classList.remove('error');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      if (!current()) return;
      if (outputId === 'copy-status') { go(state.step + 1); announce('Message copied. Paste it into Body on Meta.'); return; }
      output.textContent = 'Copied. Paste it into Template name on Meta, then select Next.';
      bodyActionComplete = true; updateButtons();
    } catch (error) {
      if (!current()) return;
      field.focus(); field.select();
      output.textContent = 'Text selected. Press Ctrl+C or Cmd+C, or touch and hold and choose Copy. Then continue below.';
      bodyActionComplete = true; copyFallback = outputId === 'copy-status'; updateButtons();
    }
  }
  function bindActivity(id) {
    if (id === 'name') {
      $('template-name').value = state.draft.name;
      $('template-name').oninput = function () { state.draft.name = this.value; validateName(false); clearCopy('copy-name-status'); save(); };
      $('copy-name').onclick = function () { if (validateName(true)) copyText(state.draft.name, $('template-name'), 'copy-name-status'); else $('template-name').focus(); };
    }
    if (id === 'business') {
      $('business-name').value = state.draft.business;
      var businessAtFocus = state.draft.business.trim();
      $('business-name').onfocus = function () { businessAtFocus = state.draft.business.trim(); };
      $('business-name').oninput = function () {
        state.draft.business = this.value;
        var linked = applyBusinessName(state.draft);
        if (!linked || (businessAtFocus !== state.draft.business.trim() && hasOtherBusinessMention(state.draft, businessAtFocus))) state.draft.businessNeedsReview = true;
        $('business-error').textContent = ''; this.setAttribute('aria-invalid', 'false'); save();
      };
    }
    if (id === 'message') {
      $('message-body').value = state.draft.message;
      $('message-body').oninput = function () {
        trackBusinessNameEdit(state.draft, state.draft.message, this.value);
        state.draft.message = this.value; state.draft.edited = true;
        var marker = state.draft.message.indexOf('[your business]');
        if (marker !== -1) {
          var caret = this.selectionStart;
          state.draft.businessLink = { start: marker, text: '[your business]' }; state.draft.businessNeedsReview = false;
          applyBusinessName(state.draft); this.value = state.draft.message;
          if (caret > marker) caret = caret >= marker + 15 ? caret + state.draft.businessLink.text.length - 15 : marker + state.draft.businessLink.text.length;
          this.setSelectionRange(caret, caret);
        }
        clearCopy('copy-status'); syncMessage(); save();
      };
      $('confirm-business-name').onchange = function () {
        state.draft.businessNeedsReview = !this.checked;
        if (this.checked && !state.draft.businessLink) state.draft.businessLink = inferBusinessLink(state.draft.message, state.draft.business);
        clearCopy('copy-status'); syncMessage(); save();
      };
      $('copy-message').onclick = function () { if (validMessage(true)) copyText(state.draft.message, $('message-body'), 'copy-status'); };
      syncMessage();
    }
    if (id === 'status') renderStatus();
  }
  function renderStatus() {
    updateButtons();
    var status = state.status;
    if (status === 'unknown') {
      $('activity').innerHTML = '<div class="status-options" aria-label="Choose the status you see on Meta">' + [
        ['pending', 'In review / Pending', ''],
        ['approved', 'Active / Approved', 'Includes Active – Quality pending'],
        ['rejected', 'Rejected / Paused / Disabled', '']
      ].map(function (s) { return '<button class="status-choice" type="button" data-status="' + s[0] + '"><span class="status-dot ' + s[0] + '" aria-hidden="true"></span><span>' + s[1] + (s[2] ? '<small>' + s[2] + '</small>' : '') + '</span></button>'; }).join('') + '</div>';
      document.querySelectorAll('[data-status]').forEach(function (b) { b.onclick = function () { state.status = this.dataset.status; save(); renderStatus(); $('outcome-title').focus({ preventScroll: true }); }; });
      return;
    }
    var outcomes = {
      pending: { label: 'In review / Pending', title: 'Wait for Meta to review it.', text: 'Come back later and check your template again.', action: 'Check on Meta', href: data.templatesUrl },
      approved: { label: 'Active / Approved', title: 'Next, contact Intech.', text: 'Intech can check your template in Wildix and show you how to send it.', action: 'Contact Intech', href: 'mailto:support@intechgroup.co.uk?subject=WhatsApp%20template%20ready' },
      rejected: { label: 'Rejected / Paused / Disabled', title: 'Check the reason on Meta.', text: 'Open the template to read the reason. Ask Intech if you need help fixing it.', action: 'Get help from Intech', href: 'mailto:support@intechgroup.co.uk?subject=Help%20with%20WhatsApp%20template%20status' }
    };
    var result = outcomes[status];
    $('activity').innerHTML = '<div class="status-outcome" role="status"><p class="selection">You selected: ' + result.label + '</p><h2 id="outcome-title" tabindex="-1">' + result.title + '</h2><p>' + result.text + '</p></div><p class="status-back"><button class="text-button" id="change-status" type="button">Choose a different status</button></p>' + (status === 'pending' && storageWorking ? '<p class="status-note">You can close this tab. Your place is saved.</p>' : '');
    $('change-status').onclick = function () { state.status = 'unknown'; save(); renderStatus(); document.querySelector('[data-status]').focus(); };
    $('finish-action').innerHTML = esc(result.action) + ' <span class="icon-external" aria-hidden="true"></span>';
    $('finish-action').href = result.href;
    $('finish-action').target = '_blank';
    $('finish-action').rel = 'noopener noreferrer';
    $('finish-action').hidden = false;
  }
  function updateHelp(s) {
    $('help-step-title').textContent = s.title;
    $('help-content').innerHTML = s.help.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $('help-shortcuts').className = 'help-shortcuts';
    $('help-shortcuts').innerHTML = link(data.managerUrl, 'Open WhatsApp Manager') + (['templates', 'status', 'submit'].includes(s.id) ? link(data.templatesUrl, 'Open templates directly') : '');
    $('step-picker').value = String(state.step);
  }
  function render(focus) {
    var s = steps[state.step]; bodyActionComplete = false; copyFallback = false;
    $('step-content').dataset.step = s.id;
    $('journey-count').textContent = 'Step ' + (state.step + 1) + ' of ' + steps.length;
    $('work-location').textContent = s.where === 'This guide' ? 'Do this here' : 'Do this on Meta';
    $('progress').max = steps.length; $('progress').value = state.step + 1;
    $('progress').setAttribute('aria-valuetext', 'Step ' + (state.step + 1) + ' of ' + steps.length);
    $('step-title').textContent = s.title;
    $('step-lead').innerHTML = emphasise(s.lead);
    $('step-action').innerHTML = '';
    $('visual').innerHTML = '';
    $('activity').innerHTML = '';
    if (s.id === 'login') {
      $('step-action').innerHTML = '<div class="action-block">' + link(data.managerUrl, 'Open WhatsApp Manager', 'button primary', 'main-action') + '<p class="action-hint">Sign in, then come back here.</p></div>';
      $('main-action').addEventListener('click', function () { bodyActionComplete = true; updateButtons(); });
    }
    if (views[s.id]) showCue(views[s.id]);
    if (s.id === 'name') $('activity').innerHTML = nameActivity();
    if (s.id === 'language') $('activity').innerHTML = '<div class="language-example">' + ({ en_GB: 'English (UK)', en_US: 'English (US)', en: 'English' }[state.draft.language]) + '</div>';
    if (s.id === 'business') $('activity').innerHTML = businessActivity();
    if (s.id === 'message') $('activity').innerHTML = messageActivity();
    if (s.id === 'paste') $('activity').innerHTML = '<p class="paste-hint">On a computer: <kbd>Ctrl</kbd> + <kbd>V</kbd> (<kbd>Cmd</kbd> + <kbd>V</kbd> on a Mac).<br>On a phone: tap and hold in Body, then choose <strong>Paste</strong>.</p>';
    if (s.id === 'status') $('step-lead').innerHTML = link(data.templatesUrl, 'Open your templates') + ', then choose the status you see on Meta.';
    updateHelp(s); updateButtons(); bindActivity(s.id); save();
    if (focus) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      $('step-title').focus({ preventScroll: true });
      announce('Step ' + (state.step + 1) + ' of ' + steps.length + '. ' + s.title);
    }
  }
  function go(n) {
    if (!Number.isInteger(n) || n < 0 || n >= steps.length) return;
    document.dispatchEvent(new CustomEvent('intech:navigate'));
    if ($('help-dialog').open) $('help-dialog').close();
    state.step = n; render(true);
  }
  $('next').onclick = function () {
    var id = steps[state.step].id;
    if (id === 'name' && !validateName(true)) { $('template-name').focus(); return; }
    if (id === 'business' && !state.draft.business.trim()) { $('business-error').textContent = 'Enter your business name to continue.'; $('business-name').setAttribute('aria-invalid', 'true'); $('business-name').focus(); return; }
    if (id === 'message' && !validMessage(true)) return;
    go(state.step + 1);
  };
  $('back').onclick = function () { go(state.step - 1); };
  $('open-help').onclick = function () {
    if (typeof $('help-dialog').showModal === 'function') { $('help-dialog').showModal(); $('close-help').focus(); }
    else window.location.href = 'mailto:support@intechgroup.co.uk?subject=Help%20with%20WhatsApp%20templates';
  };
  $('close-help').onclick = function () { $('help-dialog').close(); };
  $('help-dialog').addEventListener('close', function () { $('open-help').focus({ preventScroll: true }); });
  $('close-image').onclick = function () { $('image-dialog').close(); };
  $('image-dialog').addEventListener('close', function () { $('image-detail').replaceChildren(); if (imageOpener && imageOpener.isConnected) imageOpener.focus({ preventScroll: true }); });
  $('jump-step').onclick = function () { go(Number($('step-picker').value)); };
  $('reset').onclick = function () {
    $('help-dialog').close();
    if (typeof $('reset-dialog').showModal === 'function') { $('reset-dialog').showModal(); $('cancel-reset').focus(); }
    else if (window.confirm('Clear your saved place and draft on this device?')) reset();
  };
  function reset() {
    state = defaults();
    try { ['intech-whatsapp-guide-v4', 'intech-whatsapp-v1', 'intech-guide-v1'].forEach(function (k) { localStorage.removeItem(k); }); } catch (error) { /* This visit still resets. */ }
    document.dispatchEvent(new CustomEvent('intech:navigate')); render(true);
  }
  $('cancel-reset').onclick = function () { $('reset-dialog').close(); $('open-help').focus(); };
  $('confirm-reset').onclick = function () { $('reset-dialog').close(); reset(); };
  $('step-picker').innerHTML = steps.map(function (s, i) { return '<option value="' + i + '">' + (i + 1) + '. ' + esc(s.short) + '</option>'; }).join('');
  $('source-list').innerHTML = data.sources.map(function (s) { return '<li>' + link(s.url, s.label) + '</li>'; }).join('');
  $('build-label').textContent = 'Intech guide ' + data.version;
  render(false);
  $('application').hidden = false;
  $('fallback').hidden = true;
  $('open-help').hidden = false;
  document.querySelector('.skip-link').href = '#step-title';
}());
