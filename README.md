# Intech WhatsApp template guide

An interactive, beginner-friendly guide for an existing WhatsApp Business account connected to Wildix.

**Live website:** https://todaysfixer.github.io/intech-guides/

## Version 6.1

Published from the root of the `main` branch on GitHub Pages. There is no build step. The guide, original brand assets, fonts and screenshots are served locally. The optional video loads from YouTube only after an explicit click.

- `index.html`: accessible page structure and no-JavaScript instructions.
- `assets/guide-content.js`: the nine steps, help text and documentation links.
- `assets/guide.js`: navigation, saved drafts, practice activities, copying and image viewer.
- `assets/guide.css`: desktop, tablet, phone and print layouts.
- `assets/entry.css`: the Start/Continue route, saved-step context and direct Meta shortcut.
- `assets/brand.css`, `assets/brand/`, `assets/fonts/`: original Intech logos, local Montserrat/Open Sans fonts, font licence and matching website styles.
- `assets/video.js`, `assets/video.css`: optional click-to-load video with a permanent external fallback.
- `assets/screenshots/`: four unchanged reference screenshots, served by this website.
- `assets/screenshots/sources.json`: screenshot provenance, dimensions and SHA-256 values.

## Keeping the guide reliable

Use local, reviewed images. Do not replace them with signed image-proxy URLs or other remote image dependencies. If an image changes, check its crop coordinates in `assets/guide.js`, its alt text and the instruction it illustrates. The image viewer must retain the full original.

The screenshots show public example accounts. The guide does not sign in to Meta, submit templates, verify account approval or send messages. Progress is a user-controlled checklist, separate from the status selected at the end. Practice drafts and progress stay in local browser storage; Start again clears them. The guide has no analytics service. Opening the optional YouTube player connects to YouTube, as explained next to the video control.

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

## Optional video

“How to create WhatsApp templates” by YakChat (YouTube ID `18Q8xpVPP-I`, published 6 October 2025, full length 93 seconds) shows the actual Meta workflow. The embedded excerpt ends at 76 seconds, before the YakChat-specific ending. The publisher is credited, and the fallback is explicitly labelled as the full original. The guide retains its own Wildix instructions.

The privacy-enhanced YouTube iframe is created only after the learner selects Open video player. Playback does not start automatically. English captions are requested; an English caption track was advertised by the public player when reviewed. Closing the player, collapsing the video section or returning to the steps removes the iframe and stops playback. No video is downloaded or rehosted.

For changes, also test closed/open/player states, no third-party requests before opt-in, keyboard focus, a blocked player with a usable direct link, the 200-pixel minimum player height on phones, and the 76-second endpoint in the live browser.

- [Video publisher source](https://support.yakchat.com/portal/en/kb/articles/how-to-create-a-whatsapp-template-message)
- [Full original video](https://www.youtube.com/watch?v=18Q8xpVPP-I)
- [Intech brand source](https://www.intechgroup.co.uk/)

## Entry and return journey

The primary action starts the guide or continues the saved step. It moves focus to the current instruction without completing a step or resetting any draft. Once all steps are marked done, it offers Review your guide. The direct WhatsApp Manager link remains available as a separate shortcut, beside a visible explanation to make each change on Meta and return to the guide. Starting the guide closes any loaded optional video. With JavaScript disabled, the start link reaches the static instructions.

## Business name in the message editor

The editor tracks the exact name span it inserted, so users can add the business name before or after editing their message. Changes update that span without replacing unrelated text. If the user rewrites the name manually, or another old-name mention remains, their text is preserved and a short name check is required before copying. Normal tracked name changes require no extra confirmation. Copy feedback is cleared after edits, including a delayed clipboard response. Existing schema-5 drafts are retained, with safe recovery of older starter drafts and a check for ambiguous custom wording.

Validated with actual typing in both orders, renaming, clearing, short names, manual edits, duplicate old-name mentions, reload/navigation, older drafts, clipboard timing and phone layout.
