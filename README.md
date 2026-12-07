# Intech WhatsApp template guide

**Live:** https://todaysfixer.github.io/intech-guides/

## Version 8.1

Version 8.1 adds the original green WhatsApp glyph as a separate product cue in the Intech header, a recognisable WhatsApp Manager example on the sign-in step, and wider screenshot crops for the template menu, Create Template and Marketing/Custom. Each picture is labelled as an example and can be enlarged. The editable business/message and status screens stay clear. The original screenshot bytes are unchanged. Logo provenance is in `assets/brand/sources.json`.

A simple guide for a business introduction template, using an existing WhatsApp account that Intech has connected to Wildix. The page opens directly on the current task. Twelve short screens separate signing in, choosing the account, creating the template, preparing the message and checking the result.

The normal view contains one heading, one short instruction, one useful picture or working field, and navigation. There is no landing page, permanent step list, practice quiz, clickable screenshot exercise, duplicate message preview or completion checklist. The progress indicator shows the current place, not verified completion or Meta approval.

The Help button opens contextual instructions, direct Meta shortcuts, contact details, the optional Intech video, a step selector and source information. These remain out of the normal journey. The guide and assets are served from the repository root by GitHub Pages; deployment has no build step.

## Current application files

- `index.html`: compact page, help/image/reset dialogs and a usable no-JavaScript fallback.
- `assets/guide.css`: Intech fonts, colours and responsive task layout. Navigation stays visible at the bottom, including on short phone screens.
- `assets/guide-content.js`: twelve short instructions, optional help and authoritative source links.
- `assets/guide.js`: navigation, saved-state migration, useful copy tools, business-name tracking, image enlargement and status outcomes.
- `assets/video.js`, `assets/video.css`: optional native video within Help, with explicit Play-only loading, local captions, transcript and fallback.
- `assets/brand/`, `assets/fonts/`: original Intech logos, official WhatsApp glyph and local fonts with provenance and font licence.
- `assets/screenshots/`: genuine unchanged public reference images and their provenance.
- `assets/media/`: the original 81-second Intech MP4, poster, optional English captions and provenance.
- `media-source/`: original video storyboard, HTML scene design and reproducible Python/FFmpeg renderer.

The earlier standalone `brand.css` and `entry.css` are retained in the repository but are not loaded by V8. The current style entry point is `guide.css`.

## Normal learner journey

1. Open WhatsApp Manager and sign in.
2. Choose the existing business account.
3. Open Message templates / Manage templates.
4. Start a new template.
5. Choose Marketing, then Custom or Default and Next on Meta.
6. Copy a name into Template name on Meta.
7. Choose the message language.
8. Enter the business name in this guide.
9. Check the prepared message and select Copy & next.
10. Paste into Body on Meta.
11. Check and submit the template on Meta.
12. Choose the status shown on Meta to see the next action.

Copy & next advances to the paste instruction only after clipboard success. If the clipboard is unavailable, the text is selected and a clear manual-copy instruction appears. The learner can then confirm that they copied it. Editing the text clears that fallback. A late clipboard result cannot advance a different screen or display success for changed wording.

## Saved state and draft safety

The local-storage key stays `intech-whatsapp-guide`. Schema 6 saves the stable step ID as well as its index, status choice and draft. Schema-5 positions map to the corresponding new tasks. Existing names, languages, business names, custom wording and name-review state are retained. The old name task maps to the name/language tasks; the old message task resumes at business-name entry or the existing message as appropriate. Earlier completion values are retained for compatibility but are not presented as a checklist or changed by Next.

The exact inserted business-name span remains tracked. Normal renaming preserves surrounding edits. Manually changed names and other possible old-name mentions are preserved and require a short review before copying. Short names are not replaced throughout unrelated words. Drafts longer than Meta's limit remain stored so the learner can shorten them without losing their work.

The guide never signs in, submits a template, checks a Meta account or sends a customer message. Status outcomes are based on the learner's selection. Active / Approved leads to Intech for the Wildix next step; In review offers a return check; Rejected / Paused / Disabled leads to the reason and help. Going Back from the status screen returns to submission.

## Pictures and help

The sign-in step shows a recognisable WhatsApp Manager example, labelled as the screen after sign-in. Static crops show the genuine account menu, template menu, Create Template, Marketing with Custom, Body label and Submit for Review controls. Wider menu and creation views provide context while preserving a compact task. There are no clickable imitation controls. The supplier's example message and promotional preview are excluded from the normal route. Name/language and status screenshots are replaced by readable fields or choices.

The crop boxes must not have a layout border or padding: percentage offsets rely on their content aspect ratio. Use an outline for framing. Enlarging opens the same relevant crop; full unchanged originals and source credits remain under About in Help. If a picture fails, the written instruction remains usable.

## Optional Intech video

The 81-second silent overview uses genuine public reference screenshots and clearly separate example cards. It contains no promotion for another supplier. All media is local. Opening Help or the video disclosure does not create or play the video; an explicit Play click creates the native player.

Closing Help, pressing Escape, returning to the guide or navigating to another task pauses/removes the player. The current task and saved draft stay intact. The video includes native controls, optional English captions, readable current-scene instructions, a collapsed transcript and a permanent local MP4 link. The overview describes the same task at a broader level; the written guide separates it into smaller actions.

## Verification

Before publishing, check direct arrival and all tasks at phone and desktop widths. The first instruction and its main action should be visible without an introductory page. On short screens, keep Copy & next and all status choices reachable and clear. Check focus after navigation, real clipboard behaviour and its fallback, old saved-draft migration, renaming around edited messages, all status outcomes, the help/video lifecycle and the no-JavaScript path. After deployment, compare the public files with the tested build and check the live journey.

This release was checked at 320 × 568, 390 × 844 and 1365 × 900, with targeted follow-up for the short-phone message and status screens. It also passed saved-draft migration, business-name, clipboard timing/fallback, denied-storage and reset checks. The unchanged video was previously checked for actual H.264 playback, seeking, captions and full screen; its new Help-dialog lifecycle was checked separately.

## Rebuilding the optional video

The checked-in MP4 is ready for GitHub Pages. To change its content, update the source storyboard and HTML, then use Python 3.10+, Playwright, Chromium and FFmpeg with libx264:

```sh
python media-source/render_video.py --browser /path/to/chromium --stills-only
python media-source/render_video.py --browser /path/to/chromium
```

Review every crop first. The renderer creates a 1280 × 720 H.264 MP4 with fast-start metadata and no audio track. Source screenshot text is not rewritten. If scene timings change, update the player instructions and transcript too.

## Sources

Guidance reviewed on 7 December 2026 against the linked Meta and Wildix documentation. The full source list appears in Help → About this guide.

- [Meta template overview](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)
- [Meta template components](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components)
- [Meta template review](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review)
- [Wildix integration documentation](https://wildix.atlassian.net/wiki/spaces/DOC/pages/647299088)
- [Serviceform screenshot source](https://www.serviceform.com/help/article/whatsapp-templates/)
- [DoubleTick screenshot source](https://learn.doubletick.io/whatsapp-calls/incoming-whatsapp-calling-api-your-complete-guide/how-to-add-a-call-on-whatsapp-cta-button-in-your-message-templates)
- [Intech brand source](https://www.intechgroup.co.uk/)

Meta may change its menus. Optional Help covers wording variations and account access. The guide has no analytics, account connection or external video player.
