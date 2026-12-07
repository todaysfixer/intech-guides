# Intech WhatsApp template guide

An interactive, beginner-friendly guide for an existing WhatsApp Business account connected to Wildix.

**Live website:** https://todaysfixer.github.io/intech-guides/

## Version 5.0

Published from the root of the `main` branch on GitHub Pages. There is no build step and no third-party runtime dependency.

- `index.html`: accessible page structure and no-JavaScript instructions.
- `assets/guide-content.js`: the nine steps, help text and documentation links.
- `assets/guide.js`: navigation, saved drafts, practice activities, copying and image viewer.
- `assets/guide.css`: desktop, tablet, phone and print layouts.
- `assets/screenshots/`: four unchanged reference screenshots, served by this website.
- `assets/screenshots/sources.json`: screenshot provenance, dimensions and SHA-256 values.

## Keeping the guide reliable

Use local, reviewed images. Do not replace them with signed image-proxy URLs or other remote image dependencies. If an image changes, check its crop coordinates in `assets/guide.js`, its alt text and the instruction it illustrates. The image viewer must retain the full original.

The screenshots show public example accounts. The guide does not sign in to Meta, submit templates, verify account approval or send messages. Progress is a user-controlled checklist, separate from the status selected at the end. Practice drafts and progress stay in local browser storage; Start again clears them. There is no analytics service.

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
