# Intech WhatsApp template guide

An interactive, beginner-friendly guide for an existing WhatsApp Business account connected to Wildix.

**Live website:** https://todaysfixer.github.io/intech-guides/

## Version 7.0

Published from the root of the `main` branch on GitHub Pages. There is no build step. The guide, original brand assets, fonts, screenshots and original Intech video are served locally. The video player and media source are created only after an explicit Play Intech walkthrough click.

- `index.html`: accessible page structure and no-JavaScript instructions.
- `assets/guide-content.js`: the nine steps, help text and documentation links.
- `assets/guide.js`: navigation, saved drafts, practice activities, copying and image viewer.
- `assets/guide.css`: desktop, tablet, phone and print layouts.
- `assets/entry.css`: the Start/Continue route, saved-step context and direct Meta shortcut.
- `assets/brand.css`, `assets/brand/`, `assets/fonts/`: original Intech logos, local Montserrat/Open Sans fonts, font licence and matching website styles.
- `assets/video.js`, `assets/video.css`: native click-to-play video, readable scene instructions, a written transcript and a permanent local video link.
- `assets/media/`: the original 81-second Intech MP4 walkthrough, local poster, optional English WebVTT captions and media provenance.
- `media-source/`: original storyboard, HTML scene design and reproducible Python/FFmpeg video renderer.
- `assets/screenshots/`: four unchanged reference screenshots, served by this website.
- `assets/screenshots/sources.json`: screenshot provenance, dimensions and SHA-256 values.

## Keeping the guide reliable

Use local, reviewed images. Do not replace them with signed image-proxy URLs or other remote image dependencies. If an image changes, check its crop coordinates in `assets/guide.js`, its alt text and the instruction it illustrates. The image viewer must retain the full original.

The screenshots show public example accounts. The guide does not sign in to Meta, submit templates, verify account approval or send messages. Progress is a user-controlled checklist, separate from the status selected at the end. Practice drafts and progress stay in local browser storage; Start again clears them. The guide has no analytics service. The optional native video uses only local media files. The player does not connect to an external video service.

Before publishing changes, check every step at 320, 390, 768 and 1365 pixels; confirm all images decode; test draft persistence, copying, screenshot zoom, keyboard navigation, reset and each approval outcome. Check the static fallback with JavaScript disabled. After publishing, verify the live page and all local assets.

## References

Guidance reviewed on 7 December 2026 against Meta and Wildix documentation. Source links are also available in the website footer.

- [Meta template overview](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)
- [Meta template components](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components)
- [Meta template review](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review)
- [Wildix WhatsApp integration](https://wildix.atlassian.net/wiki/spaces/DOC/pages/647299088)
- [Serviceform screenshot source](https://www.serviceform.com/help/article/whatsapp-templates/)
- [DoubleTick screenshot source](https://learn.doubletick.io/whatsapp-calls/incoming-whatsapp-calling-api-your-complete-guide/how-to-add-a-call-on-whatsapp-cta-button-in-your-message-templates)

Screenshot credits belong to the respective publishers. Meta may change its layout or wording, so the guide includes contextual help and uses button names as well as pictures.

## Original Intech walkthrough

The optional 81-second walkthrough is an original, silent Intech instructional sequence using genuine public reference screenshots and clearly labelled example cards. It is described as a reference-screen walkthrough, not a live recording. It contains no supplier promotion. The Body example uses `Hello from [your business].`; screenshot names, accounts and statuses remain unchanged. Existing screenshot provenance stays available in the footer.

The native HTML video element, MP4 source and optional English WebVTT track are created only when the learner selects **Play Intech walkthrough**. Opening the video section or written transcript does not load or play the video. The explicit Play click requests playback; the browser's native controls remain available. The local poster is displayed before playback. There is no audio track; the video contains on-screen instructions.

The current scene's full instruction updates below the player as playback advances or the learner seeks. A complete collapsed transcript is available without JavaScript. The permanent **Open video in a new tab** link points to the local MP4 and remains available if playback is blocked or unsupported. Loading and playback failures are explained in the player status.

Closing the player, collapsing the video section, selecting Start/Continue, or following the direct video link pauses and removes the inline player. These video actions do not change the saved guide step, checklist or practice draft. The native player uses `controls`, `playsinline` and `preload="metadata"`, with no autoplay attribute.

For changes, test the closed section, open poster and playing states; confirm that no MP4 or VTT request occurs before the Play click. Check keyboard focus, blocked playback, failed media, the permanent fallback link, the transcript and scene changes after seeking. Test phone layout, collapse/close/Start/Continue teardown and preservation of the saved guide state. Verify the 81-second media file and local assets on the deployed page.

- [Intech brand source](https://www.intechgroup.co.uk/)

## Entry and return journey

The primary action starts the guide or continues the saved step. It moves focus to the current instruction without completing a step or resetting any draft. Once all steps are marked done, it offers Review your guide. The direct WhatsApp Manager link remains available as a separate shortcut, beside a visible explanation to make each change on Meta and return to the guide. Starting the guide closes any loaded optional video. With JavaScript disabled, the start link reaches the static instructions.

## Business name in the message editor

The editor tracks the exact name span it inserted, so users can add the business name before or after editing their message. Changes update that span without replacing unrelated text. If the user rewrites the name manually, or another old-name mention remains, their text is preserved and a short name check is required before copying. Normal tracked name changes require no extra confirmation. Copy feedback is cleared after edits, including a delayed clipboard response. Existing schema-5 drafts are retained, with safe recovery of older starter drafts and a check for ambiguous custom wording.

Validated with actual typing in both orders, renaming, clearing, short names, manual edits, duplicate old-name mentions, reload/navigation, older drafts, clipboard timing and phone layout.

## Rebuilding the video

The checked-in MP4 is ready for GitHub Pages; deployment needs no renderer. To change the video, update `media-source/walkthrough.json` and `media-source/walkthrough.html`, then use Python 3.10+, Playwright, Chromium and FFmpeg with libx264:

```sh
python media-source/render_video.py --browser /path/to/chromium --stills-only
python media-source/render_video.py --browser /path/to/chromium
```

The first command produces review stills and the poster/captions. Review every crop before the second command encodes the 1280 × 720 H.264 MP4 with fast-start metadata. The HTML displays the original screenshot pixels in bounded viewports, without changing account names, field contents or statuses. The scene tracker advances gently; there are no simulated clicks or success events. The video contains no audio track. Update the scene timings in the player and written transcript if the storyboard duration changes. Review the output and verify real playback before committing updated media.
