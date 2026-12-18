# VoxCard login + dashboard preview (temporary)

Static design preview of the VoxCard sign-in page and dashboard, restyled to match the
landing at https://voxcard.voxlumedia.com/. Hosted here on GitHub Pages only for review.

- `login/`: new one-screen sign-in / create-account page (no scrolling on desktop or phone).
- `dashboard/`: the dashboard prototype from the staff draft (pryrjb-lab/V1), unchanged.
- `assets/`: images and the tutorial video, extracted from that draft.

This is a front-end mockup. It has no real authentication: any email and password open the
dashboard, and nothing typed is sent anywhere. In the real app, replace the timeout in
`go()` in `login/index.html` with the existing auth call (email/password and Google).

Delete this folder when the preview is no longer needed.
