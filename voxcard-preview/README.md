# VoxCard login + dashboard preview (temporary)

Static design preview of the VoxCard sign-in page and dashboard, restyled to match the
landing at https://voxcard.voxlumedia.com/ (tokens copied from its `.vox-landing` CSS:
ink #0a0a0b, gold #c9b48a, paper #f5f4f1, Montserrat 900 headings, Inter body, pill buttons).
Hosted on GitHub Pages only for review.

- `login/`: one-screen sign-in / create-account page. No scrolling on desktop or phone for
  sign-in; the tutorial video opens in a popup.
- `dashboard/`: Home, Profile & Links (with a live phone preview), and Get your VoxCard
  (products and bundles). Mapped to the features of the current app: profile status
  (Published / Draft), total and active links, photo upload, display name and bio, social
  platforms, custom links, contacts (Phone / WhatsApp / Email), save draft, publish, and the
  NFC-card upsell after publishing. New: setup checklist, share card with QR code, page
  theme presets, mobile tab bar.
- `assets/`: images (from the landing and the staff draft), the tutorial video, and
  `qrcode.js` (qrcode-generator 1.4.4, MIT).

This is a front-end mockup. It has no real authentication or backend: any email and
password open the dashboard, and dashboard data is kept only in the browser's
localStorage. Order links point to product.voxlumedia.com with `profile_link`, the same
rule the app uses (profile must have content and be published first).

Delete this folder when the preview is no longer needed.
