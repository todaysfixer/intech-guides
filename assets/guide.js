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
  var sources = {
    list: { path: 'assets/screenshots/whatsapp-templates.jpg', width: 3360, height: 1924, source: 'Serviceform', page: 'https://www.serviceform.com/help/article/whatsapp-templates/', alt: 'WhatsApp Manager templates list in a public test account. The account selector is at the top right; Manage templates is on the left and Create Template is above the list.' },
    category: { path: 'assets/screenshots/whatsapp-category.jpg', width: 3360, height: 1924, source: 'Serviceform', page: 'https://www.serviceform.com/help/article/whatsapp-templates/', alt: 'WhatsApp Manager template setup with Marketing and Custom selected and the Next button highlighted.' },
    name: { path: 'assets/screenshots/whatsapp-name-language.png', width: 1125, height: 641, source: 'DoubleTick', page: 'https://learn.doubletick.io/whatsapp-calls/incoming-whatsapp-calling-api-your-complete-guide/how-to-add-a-call-on-whatsapp-cta-button-in-your-message-templates', alt: 'The template name and language fields highlighted in WhatsApp Manager. The public example uses book_a_slot and English.' },
    editor: { path: 'assets/screenshots/whatsapp-editor.jpg', width: 1892, height: 992, source: 'Serviceform', page: 'https://www.serviceform.com/help/article/whatsapp-templates/', alt: 'WhatsApp Manager editor showing a completed example Body, fictional sample values and the enabled Submit for Review button at the bottom right.' }
  };
  // Regions are viewports into the unchanged originals. Full originals remain available.
  var views = {
    login: { image: 'list', region: [0, 0, 3360, 760], label: 'This is WhatsApp Manager', caption: 'After signing in, look for the WhatsApp Manager heading. This public screenshot shows a test account.' },
    account: { image: 'list', region: [2500, 0, 860, 195], target: [2695, 28, 590, 78], label: 'Account selector · top right', caption: 'Choose your own business account. The test account in the picture is an example.' },
    templates: { image: 'list', region: [110, 190, 660, 380], target: [170, 359, 480, 82], label: 'Manage templates · left menu', caption: 'Open Message templates, then Manage templates if shown.' },
    create: { image: 'list', region: [2420, 90, 940, 300], target: [2962, 226, 295, 85], label: 'Create Template · above the list', caption: 'Select Create Template on Meta. The picture marks the button with a red arrow.' },
    category: { image: 'category', region: [665, 235, 1810, 600], target: [717, 420, 580, 83], label: 'Marketing → Custom', caption: 'This example selects Marketing and Custom. Your Meta page may call Custom “Default”. Select Next on Meta after choosing.' },
    name: { image: 'name', region: [264, 163, 861, 151], target: [279, 177, 830, 117], label: 'Template name and language', caption: 'Use business_introduction for the practice example, or a name that suits your own message.' },
    message: { image: 'editor', region: [388, 338, 1066, 218], target: [410, 389, 1026, 138], label: 'Body · your message goes here', caption: 'Write your own wording. The public example uses a variable; our simple starter message does not need one.' },
    submit: { image: 'editor', region: [1455, 730, 437, 262], target: [1690, 909, 164, 48], label: 'Submit for Review · bottom right', caption: 'Select this on the real Meta page after checking the preview. Nothing you click in this picture is submitted.' },
    status: { image: 'list', region: [1685, 375, 405, 330], target: [1775, 427, 265, 180], label: 'Status · beside your template', caption: 'Active means approved. “Quality pending” is different from “In review”. Read your own template’s status.' }
  };
  function defaults() {
    return { schema: 5, step: 0, done: [], status: 'unknown', draft: { name: 'business_introduction', language: 'en_GB', category: 'marketing', business: '', message: data.sample, edited: false, businessLink: { start: data.sample.indexOf('[your business]'), text: '[your business]' }, businessNeedsReview: false } };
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
  function validSteps(value) { return Array.isArray(value) ? Array.from(new Set(value.filter(function (n) { return Number.isInteger(n) && n >= 0 && n < steps.length; }))) : []; }
  function load() {
    var fresh = defaults();
    try {
      var raw = localStorage.getItem(key);
      if (!raw) {
        var previous = JSON.parse(localStorage.getItem('intech-whatsapp-guide-v4') || 'null');
        if (previous && typeof previous === 'object') {
          fresh.step = Number.isInteger(previous.i) && previous.i >= 0 && previous.i < steps.length ? previous.i : 0;
          fresh.done = validSteps(previous.done);
          // V4 used the last checkbox to mean approval; recheck the new status step explicitly.
          fresh.done = fresh.done.filter(function (n) { return n !== 8; });
        }
        return fresh;
      }
      var saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object' || saved.schema !== 5) return fresh;
      fresh.step = Number.isInteger(saved.step) && saved.step >= 0 && saved.step < steps.length ? saved.step : 0;
      fresh.done = validSteps(saved.done);
      fresh.status = ['unknown', 'pending', 'approved', 'rejected'].includes(saved.status) ? saved.status : 'unknown';
      var d = saved.draft && typeof saved.draft === 'object' ? saved.draft : {};
      fresh.draft.name = bounded(d.name, fresh.draft.name, 512);
      fresh.draft.language = ['en_GB', 'en_US', 'en'].includes(d.language) ? d.language : 'en_GB';
      fresh.draft.category = ['marketing', 'utility', 'authentication'].includes(d.category) ? d.category : 'marketing';
      fresh.draft.business = bounded(d.business, '', 120);
      // Automatic name insertion can take a draft over Meta's limit. Preserve it so the learner can shorten it.
      fresh.draft.message = bounded(d.message, data.sample, 4096);
      fresh.draft.edited = d.edited === true;
      fresh.draft.businessLink = validBusinessLink(d.businessLink, fresh.draft.message) || inferBusinessLink(fresh.draft.message, fresh.draft.business);
      fresh.draft.businessNeedsReview = typeof d.businessNeedsReview === 'boolean' ? d.businessNeedsReview : !fresh.draft.businessLink;
      applyBusinessName(fresh.draft);
      return fresh;
    } catch (error) { return fresh; }
  }
  var state = load();
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      storageWorking = true;
      $('save-note').textContent = 'Progress saved on this device';
      $('storage-notice').hidden = true;
    } catch (error) {
      storageWorking = false;
      $('save-note').textContent = 'Saved for this visit only';
      $('storage-notice').textContent = 'This browser is not allowing saved progress. The guide still works. Keep this tab open to keep your place and practice draft.';
      $('storage-notice').hidden = false;
    }
  }
  function external(url, text, secondary) {
    return '<a class="button ' + (secondary ? 'quiet' : 'primary') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + ' <span class="icon-external" aria-hidden="true"></span></a>';
  }
  function phase(i) { return i < 3 ? 'GET CONNECTED' : i < 7 ? 'BUILD YOUR TEMPLATE' : 'REVIEW & FINISH'; }
  function updateProgress() {
    $('journey-count').textContent = 'Step ' + (state.step + 1) + ' of ' + steps.length;
    $('completed-count').textContent = state.done.length + ' of ' + steps.length + ' steps marked done';
    $('progress').value = state.done.length;
    $('steps-list').innerHTML = steps.map(function (s, i) {
      return '<li><button class="step-link ' + (state.done.includes(i) ? 'done' : '') + '" type="button" data-step="' + i + '" ' + (i === state.step ? 'aria-current="step"' : '') + '><span class="step-number" aria-hidden="true">' + (state.done.includes(i) ? '✓' : i + 1) + '</span><span>' + esc(s.short) + '</span><span class="sr-only">' + (state.done.includes(i) ? ' (marked done)' : '') + '</span></button></li>';
    }).join('');
    $('step-picker').value = String(state.step);
    $('complete-step').checked = state.done.includes(state.step);
    updateNext();
    updateEntry();
  }
  function updateEntry() {
    var complete = state.done.length === steps.length;
    var started = state.step > 0 || state.done.length > 0 || state.draft.edited || state.draft.business.trim() || state.draft.name !== 'business_introduction';
    $('start-guide-label').textContent = complete ? 'Review your guide' : started ? 'Continue your guide' : 'Start the guide';
    $('start-guide-context').textContent = (complete ? 'All 9 steps marked done · ' : '') + 'Step ' + (state.step + 1) + ' of ' + steps.length + ' · ' + steps[state.step].short;
    $('start-guide').setAttribute('href', '#step-title');
  }
  function updateNext() {
    var last = state.step === steps.length - 1;
    $('back').disabled = state.step === 0;
    $('next').disabled = last && state.done.length === steps.length;
    $('next').textContent = last ? (state.done.length === steps.length ? 'Checklist complete ✓' : 'Review steps →') : 'Next step →';
    $('navigation-note').textContent = last ? 'The status above is your own confirmation.' : 'Tick when done, or browse ahead.';
  }
  function shot(view) {
    var src = sources[view.image];
    var r = view.region;
    var imgStyle = 'width:' + (src.width / r[2] * 100) + '%;left:' + (-r[0] / r[2] * 100) + '%;top:' + (-r[1] / r[3] * 100) + '%';
    var hotspot = '';
    if (view.target) {
      var t = view.target;
      hotspot = '<button type="button" id="screen-hotspot" class="hotspot" aria-label="Practise finding ' + esc(view.label) + ' in the reference screenshot" style="left:' + ((t[0] - r[0]) / r[2] * 100) + '%;top:' + ((t[1] - r[1]) / r[3] * 100) + '%;width:' + (t[2] / r[2] * 100) + '%;height:' + (t[3] / r[3] * 100) + '%"><span class="sr-only">Practice only: ' + esc(view.label) + '</span></button>';
    }
    return '<figure class="screenshot"><div class="shot-top"><strong>REAL WHATSAPP MANAGER SCREEN</strong><button type="button" class="button quiet" id="enlarge-image" aria-haspopup="dialog">Enlarge screenshot <span class="icon-external" aria-hidden="true"></span></button></div><div class="shot-window" style="aspect-ratio:' + r[2] + '/' + r[3] + '"><img id="reference-image" width="' + src.width + '" height="' + src.height + '" src="' + src.path + '" alt="' + esc(src.alt) + '" style="' + imgStyle + '">' + hotspot + '</div><div class="shot-fallback" hidden><p>This screenshot could not load. You can still follow the written steps.</p><button class="button quiet" type="button" id="retry-image">Retry image</button></div><figcaption class="shot-caption"><strong>' + esc(view.label) + '</strong>' + esc(view.caption) + '<div class="shot-feedback" id="shot-feedback" role="status">' + (view.target ? 'Optional: tap the green outline to practise. This does not change Meta.' : 'Reference image from a public test account.') + '</div></figcaption></figure>';
  }
  function bindShot(view) {
    var img = $('reference-image');
    var windowEl = img.closest('.shot-window');
    var fallback = windowEl.nextElementSibling;
    img.addEventListener('error', function () { windowEl.hidden = true; fallback.hidden = false; });
    img.addEventListener('load', function () { windowEl.hidden = false; fallback.hidden = true; });
    $('retry-image').onclick = function () { img.src = sources[view.image].path + '?retry=' + Date.now(); };
    $('enlarge-image').onclick = function () { openImage(view); };
    if ($('screen-hotspot')) $('screen-hotspot').onclick = function () {
      this.classList.add('found');
      $('shot-feedback').textContent = 'You found it. Now use the matching control on your Meta page.';
      announce('Practice complete. Use the matching control on the real Meta page.');
    };
  }
  function categoryActivity() {
    return '<section class="practice-box" aria-labelledby="category-heading"><p class="practice-badge">TRY IT HERE · PRACTICE ONLY</p><h3 id="category-heading">Which type of message are you making?</h3><p class="practice-intro">The starter message in this guide introduces your business. That is a Marketing example.</p><fieldset class="category-options"><legend class="sr-only">Practice template category</legend>' + [ ['marketing', 'Marketing', 'Introductions and promotions'], ['utility', 'Utility', 'Specific service updates'], ['authentication', 'Authentication', 'Verification codes'] ].map(function (x) {
      return '<label class="category-option"><input type="radio" name="practice-category" value="' + x[0] + '" ' + (state.draft.category === x[0] ? 'checked' : '') + '><span>' + x[1] + '</span><small>' + x[2] + '</small></label>';
    }).join('') + '</fieldset><p class="category-feedback" id="category-feedback" role="status"></p></section>';
  }
  function setCategoryFeedback() {
    $('category-feedback').textContent = state.draft.category === 'marketing' ? 'Marketing fits our introduction example. Choose it on Meta only if it fits your own message.' : 'For ' + state.draft.category + ' templates, ask Intech to confirm compatibility first. The starter message later in this guide is still a Marketing example.';
  }
  function nameActivity() {
    return '<section class="practice-box" aria-labelledby="name-heading"><p class="practice-badge">TRY IT HERE · PRACTICE ONLY</p><h3 id="name-heading">Prepare your template details</h3><p class="practice-intro">These fields are saved here. Enter the same details on the Meta page.</p><div class="name-grid"><div class="field"><label for="template-name">Template name</label><input id="template-name" type="text" maxlength="512" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="name-hint"><p class="field-hint" id="name-hint" role="status"></p></div><div class="field"><label for="template-language">Language</label><select id="template-language"><option value="en_GB">English (UK)</option><option value="en_US">English (US)</option><option value="en">English</option></select><p class="field-hint">Select the same language on Meta.</p></div></div><button type="button" class="button quiet" id="copy-name">Copy template name</button><p class="copy-message" id="copy-name-status" role="status"></p></section>';
  }
  function validateName() {
    var ok = /^[a-z0-9_]+$/.test(state.draft.name) && state.draft.name.length <= 512;
    $('template-name').setAttribute('aria-invalid', String(!ok));
    $('name-hint').textContent = ok ? 'Valid format. Meta will also check whether the name is available.' : 'Use lowercase letters, numbers and underscores. No spaces.';
    $('name-hint').classList.toggle('invalid', !ok);
    return ok;
  }
  function messageActivity() {
    return '<section class="practice-box" aria-labelledby="message-heading"><p class="practice-badge">WRITE IT HERE · COPY IT INTO META</p><h3 id="message-heading">Make the example your own</h3><p class="practice-intro">Marketing example. Add your business name and edit the message. Your draft stays in this browser. Use fictional details when practising.</p><div class="draft-grid"><div><div class="field"><label for="business-name">Your business name</label><input type="text" id="business-name" maxlength="120" placeholder="Enter your business name" autocomplete="organization"></div><div class="field"><label for="message-body">Message body</label><textarea id="message-body" rows="6" maxlength="1024" aria-describedby="body-count business-review-hint copy-status"></textarea><div class="draft-meta"><span>Text only · no variables needed</span><span id="body-count"></span></div><div class="tip" id="business-review" hidden><div><p id="business-review-hint"></p><label><input type="checkbox" id="confirm-business-name"> I have checked the business name in this message.</label></div></div><button class="button primary" id="copy-message" type="button">Copy message</button><p id="copy-status" class="copy-message" role="status"></p></div></div><div><div class="phone-preview"><div class="phone-header"><span class="phone-avatar" aria-hidden="true">B</span><span id="preview-business">Your business</span></div><div class="phone-body"><div class="preview-bubble"><span id="preview-message"></span><span class="preview-time">10:00 · Example preview</span></div></div></div><p class="preview-label">A preview of the wording, not a sent message.</p></div></div><details class="optional-help"><summary>Using this message with customers</summary><p>Send it only to people who have agreed to receive relevant marketing messages. Check any request to stop and remove that person from future marketing. This guide does not process STOP replies.</p><p>Intech can help with service messages and variables. Wildix advises that emojis sent to WhatsApp are not supported, so keep this first template to plain text.</p></details></section>';
  }
  function clearMessageCopyFeedback() {
    $('copy-status').textContent = '';
    $('copy-status').classList.remove('error');
  }
  function syncMessagePreview() {
    $('preview-message').textContent = state.draft.message;
    $('preview-business').textContent = state.draft.business.trim() || 'Your business';
    $('body-count').textContent = state.draft.message.length + ' / 1,024';
    $('message-body').setAttribute('aria-invalid', 'false');
    var linked = Boolean(validBusinessLink(state.draft.businessLink, state.draft.message));
    $('business-review').hidden = linked && !state.draft.businessNeedsReview;
    $('confirm-business-name').checked = !state.draft.businessNeedsReview;
    $('business-review-hint').textContent = $('business-review').hidden ? '' : linked ? 'Your business name has changed. Check that any other business names in your edited message are also correct.' : 'Your own wording has been kept. Check the business name in your message' + (state.draft.business.trim() ? ' against “' + state.draft.business.trim() + '” above.' : ', and enter your business name above if needed.');
  }
  function statusActivity() {
    var values = [
      ['pending', 'In review / Pending', 'Meta is still checking it.'],
      ['approved', 'Active / Approved', 'Includes “Active – Quality pending”.'],
      ['rejected', 'Rejected / Paused / Disabled', 'Open the template to read the reason.'],
      ['unknown', 'I have not submitted it yet', 'Return to the earlier steps when ready.']
    ];
    return '<section class="practice-box" aria-labelledby="status-heading"><p class="practice-badge">YOUR CONFIRMATION</p><h3 id="status-heading">What does Meta show?</h3><p class="practice-intro">Choose the status you can see on Meta. The guide cannot check your account for you.</p><div class="status-options">' + values.map(function (x) {
      return '<button class="status-choice" type="button" data-status="' + x[0] + '" aria-pressed="' + (state.status === x[0] ? 'true' : 'false') + '"><span class="status-dot ' + x[0] + '" aria-hidden="true"></span><span><strong>' + x[1] + '</strong><small>' + x[2] + '</small></span><span class="selected-tick" aria-hidden="true">✓</span></button>';
    }).join('') + '</div><div id="status-outcome" class="status-outcome" role="status"></div></section>';
  }
  function updateStatusOutcome() {
    var text = {
      pending: ['You can pause here.', 'You selected In review / Pending. Wait for Meta’s decision, then return to check the status. Your place is saved if this browser allows storage.'],
      approved: ['Ready for your Wildix walkthrough.', 'You selected Active / Approved. Contact Intech to confirm the template is available in Wildix and arrange your sending walkthrough.'],
      rejected: ['Read the reason on Meta.', 'You selected Rejected, Paused or Disabled. Open the template for details. Correct the issue or contact Intech before trying to use it.'],
      unknown: ['Take it one step at a time.', 'You have not confirmed a submitted template. Complete the earlier steps on Meta when you are ready.']
    }[state.status];
    var remaining = steps.length - state.done.length;
    var link = state.status === 'approved' ? external('mailto:support@intechgroup.co.uk?subject=WhatsApp%20template%20ready%20for%20Wildix', 'Email Intech') : state.status === 'unknown' ? '' : external(data.templatesUrl, 'Check on Meta', true);
    $('status-outcome').innerHTML = '<h3>' + text[0] + '</h3><p>' + text[1] + '</p>' + link + '<p class="uncompleted">' + (remaining ? remaining + ' guide step' + (remaining === 1 ? ' has' : 's have') + ' not been marked done. Browsing ahead does not complete them.' : 'All 9 guide steps are marked done. This checklist is separate from Meta’s approval status.') + '</p>';
    document.querySelectorAll('[data-status]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.status === state.status)); });
  }
  async function copyText(text, field, statusId) {
    var output = $(statusId);
    var messageSnapshot = statusId === 'copy-status' ? JSON.stringify([state.draft.business, state.draft.message, state.draft.businessNeedsReview]) : null;
    function unchanged() { return messageSnapshot === null || messageSnapshot === JSON.stringify([state.draft.business, state.draft.message, state.draft.businessNeedsReview]); }
    output.classList.remove('error');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      if (!unchanged()) return;
      output.textContent = 'Copied. Paste it into the matching field on Meta.';
    } catch (error) {
      if (!unchanged()) return;
      field.focus();
      field.select();
      output.textContent = 'Text selected. Press Ctrl+C or Command+C, or touch and hold the selected text and choose Copy.';
    }
  }
  function bindActivity(id) {
    if (id === 'category') {
      document.querySelectorAll('[name="practice-category"]').forEach(function (input) {
        input.onchange = function () { state.draft.category = this.value; setCategoryFeedback(); save(); };
      });
      setCategoryFeedback();
    }
    if (id === 'name') {
      $('template-name').value = state.draft.name;
      $('template-language').value = state.draft.language;
      $('template-name').oninput = function () { state.draft.name = this.value; validateName(); $('copy-name-status').textContent = ''; save(); };
      $('template-language').onchange = function () { state.draft.language = this.value; save(); };
      $('copy-name').onclick = function () { if (validateName()) copyText(state.draft.name, $('template-name'), 'copy-name-status'); else $('template-name').focus(); };
      validateName();
    }
    if (id === 'message') {
      $('business-name').value = state.draft.business;
      $('message-body').value = state.draft.message;
      var businessAtFocus = state.draft.business.trim();
      $('business-name').onfocus = function () { businessAtFocus = state.draft.business.trim(); };
      $('business-name').oninput = function () {
        state.draft.business = this.value;
        var linked = applyBusinessName(state.draft);
        if (!linked || (businessAtFocus !== state.draft.business.trim() && hasOtherBusinessMention(state.draft, businessAtFocus))) state.draft.businessNeedsReview = true;
        $('message-body').value = state.draft.message;
        clearMessageCopyFeedback();
        syncMessagePreview(); save();
      };
      $('message-body').oninput = function () {
        trackBusinessNameEdit(state.draft, state.draft.message, this.value);
        state.draft.message = this.value;
        state.draft.edited = true;
        var marker = state.draft.message.indexOf('[your business]');
        if (marker !== -1) {
          var caret = this.selectionStart;
          state.draft.businessLink = { start: marker, text: '[your business]' };
          state.draft.businessNeedsReview = false;
          applyBusinessName(state.draft);
          this.value = state.draft.message;
          if (caret > marker) caret = caret >= marker + 15 ? caret + state.draft.businessLink.text.length - 15 : marker + state.draft.businessLink.text.length;
          this.setSelectionRange(caret, caret);
        }
        clearMessageCopyFeedback();
        syncMessagePreview(); save();
      };
      $('confirm-business-name').onchange = function () {
        state.draft.businessNeedsReview = !this.checked;
        if (this.checked && !state.draft.businessLink) state.draft.businessLink = inferBusinessLink(state.draft.message, state.draft.business);
        clearMessageCopyFeedback(); syncMessagePreview(); save();
      };
      $('copy-message').onclick = function () {
        var message = state.draft.message.trim();
        var tooLong = state.draft.message.length > 1024;
        if (!message || tooLong || message.includes('[your business]') || state.draft.businessNeedsReview) {
          $('copy-status').textContent = !message ? 'Write a message before copying.' : message.includes('[your business]') ? 'Enter your business name above, or replace [your business] in the message.' : tooLong ? 'Keep the message to 1,024 characters or fewer.' : 'Check the business name in your message, then tick the confirmation above before copying.';
          $('copy-status').classList.add('error');
          $('message-body').setAttribute('aria-invalid', 'true');
          (message.includes('[your business]') ? $('business-name') : state.draft.businessNeedsReview && message && !tooLong ? $('confirm-business-name') : $('message-body')).focus();
          return;
        }
        copyText(state.draft.message, $('message-body'), 'copy-status');
      };
      syncMessagePreview();
    }
    if (id === 'status') {
      document.querySelectorAll('[data-status]').forEach(function (button) {
        button.onclick = function () { state.status = this.dataset.status; updateStatusOutcome(); save(); };
      });
      updateStatusOutcome();
    }
  }
  function render(focus) {
    var s = steps[state.step];
    $('step-tag').textContent = String(state.step + 1).padStart(2, '0') + ' / 09';
    $('phase-tag').textContent = phase(state.step);
    $('step-title').textContent = s.title;
    $('step-lead').textContent = s.lead;
    $('instructions').innerHTML = s.actions.map(function (action) { return '<li>' + esc(action) + '</li>'; }).join('');
    $('instructions').hidden = !s.actions.length;
    $('expected-result').textContent = s.expect;
    $('completion-label').textContent = s.complete;
    $('step-tip').textContent = s.tip || '';
    $('step-tip').hidden = !s.tip;
    $('step-action').innerHTML = s.id === 'login' ? external(data.managerUrl, 'Open WhatsApp Manager') : s.id === 'templates' || s.id === 'status' ? external(data.templatesUrl, s.id === 'status' ? 'Check my templates on Meta' : 'Open message templates') : '';
    $('step-action').className = $('step-action').innerHTML ? 'step-action' : '';
    $('help-content').innerHTML = s.help.map(function (help) { return '<p>' + esc(help) + '</p>'; }).join('');
    $('step-help').open = false;
    var view = views[s.id];
    $('visual').innerHTML = view ? shot(view) : '';
    if (view) bindShot(view);
    $('activity').innerHTML = s.id === 'category' ? categoryActivity() : s.id === 'name' ? nameActivity() : s.id === 'message' ? messageActivity() : s.id === 'status' ? statusActivity() : '';
    bindActivity(s.id);
    updateProgress(); save();
    if (focus) {
      $('step-title').focus({ preventScroll: true });
      $('step-content').scrollIntoView({ block: 'start', behavior: 'auto' });
      announce('Step ' + (state.step + 1) + ' of ' + steps.length + '. ' + s.title);
    }
  }
  function go(n) {
    if (!Number.isInteger(n) || n < 0 || n >= steps.length) return;
    state.step = n; render(true);
  }
  var imageState = { source: null, fit: 0, scale: 1, opener: null };
  function applyZoom(scale, keepCentre) {
    var viewport = $('image-viewport');
    var source = imageState.source;
    if (!source) return;
    var previousWidth = parseFloat($('full-image').style.width) || viewport.clientWidth;
    var cx = (viewport.scrollLeft + viewport.clientWidth / 2) / previousWidth;
    var cy = (viewport.scrollTop + viewport.clientHeight / 2) / (previousWidth * source.height / source.width);
    var maxScale = Math.max(4, source.width / imageState.fit);
    imageState.scale = Math.max(1, Math.min(scale, maxScale));
    var width = imageState.fit * imageState.scale;
    $('full-image').style.width = width + 'px';
    $('zoom-label').textContent = Math.round(width / source.width * 100) + '%';
    $('zoom-out').disabled = imageState.scale <= 1;
    $('zoom-in').disabled = imageState.scale >= maxScale;
    if (keepCentre) {
      viewport.scrollLeft = Math.max(0, cx * width - viewport.clientWidth / 2);
      viewport.scrollTop = Math.max(0, cy * width * source.height / source.width - viewport.clientHeight / 2);
    } else { viewport.scrollTop = 0; viewport.scrollLeft = 0; }
  }
  function openImage(view) {
    var source = sources[view.image];
    var dialog = $('image-dialog');
    if (typeof dialog.showModal !== 'function') {
      window.open(source.path, '_blank', 'noopener');
      return;
    }
    imageState.source = source;
    imageState.opener = document.activeElement;
    $('image-dialog-title').textContent = view.label;
    $('full-image').src = source.path;
    $('full-image').alt = source.alt;
    $('image-credit').innerHTML = 'Unchanged public example · ' + esc(source.source) + ' · <a href="' + esc(source.page) + '" target="_blank" rel="noopener noreferrer">Source page <span class="icon-external" aria-hidden="true"></span></a> · <a href="' + source.path + '" target="_blank" rel="noopener noreferrer">Open original image <span class="icon-external" aria-hidden="true"></span></a>';
    dialog.showModal();
    imageState.fit = Math.min(source.width, $('image-viewport').clientWidth);
    applyZoom(1, false);
    $('close-image').focus();
  }
  function closeImage() { $('image-dialog').close(); }
  $('close-image').onclick = closeImage;
  $('image-dialog').addEventListener('click', function (e) { if (e.target === this) closeImage(); });
  $('image-dialog').addEventListener('close', function () { if (imageState.opener && imageState.opener.isConnected) imageState.opener.focus({ preventScroll: true }); });
  $('zoom-in').onclick = function () { applyZoom(imageState.scale * 1.6, true); };
  $('zoom-out').onclick = function () { applyZoom(imageState.scale / 1.6, true); };
  $('zoom-fit').onclick = function () { applyZoom(1, false); };
  $('zoom-actual').onclick = function () { applyZoom(imageState.source.width / imageState.fit, true); };
  window.addEventListener('resize', function () {
    if ($('image-dialog').open) { imageState.fit = Math.min(imageState.source.width, $('image-viewport').clientWidth); applyZoom(imageState.scale, true); }
  });
  $('steps-list').onclick = function (e) { var button = e.target.closest('[data-step]'); if (button) go(Number(button.dataset.step)); };
  $('step-picker').onchange = function () { go(Number(this.value)); };
  $('start-guide').onclick = function (event) { event.preventDefault(); go(state.step); };
  $('back').onclick = function () { go(state.step - 1); };
  $('next').onclick = function () {
    if (state.step < steps.length - 1) go(state.step + 1);
    else { var n = steps.findIndex(function (_, i) { return !state.done.includes(i); }); if (n !== -1) go(n); }
  };
  $('complete-step').onchange = function () {
    state.done = state.done.filter(function (i) { return i !== state.step; });
    if (this.checked) state.done.push(state.step);
    updateProgress(); save();
    if (state.step === 8) updateStatusOutcome();
    announce(state.done.length + ' of ' + steps.length + ' guide steps marked done.');
  };
  function reset() {
    state = defaults();
    try { ['intech-whatsapp-guide-v4', 'intech-whatsapp-v1', 'intech-guide-v1'].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) { /* Current visit still resets. */ }
    render(true);
  }
  $('reset').onclick = function () {
    if (typeof $('reset-dialog').showModal === 'function') { $('reset-dialog').showModal(); $('cancel-reset').focus(); }
    else if (window.confirm('Clear your saved progress and practice draft? This does not change Meta.')) reset();
  };
  $('cancel-reset').onclick = function () { $('reset-dialog').close(); };
  $('confirm-reset').onclick = function () { $('reset-dialog').close(); reset(); };
  $('step-picker').innerHTML = steps.map(function (s, i) { return '<option value="' + i + '">' + (i + 1) + '. ' + esc(s.short) + '</option>'; }).join('');
  $('source-list').innerHTML = data.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>'; }).join('');
  $('build-label').textContent = 'Guide ' + data.version;
  render(false);
  $('application').hidden = false;
  $('fallback').hidden = true;
  document.querySelector('.skip-link').setAttribute('href', '#step-title');
  $('reset').hidden = false;
}());
