# Homepage cinematic redesign: phase 0–1 report

Branch: `feature/homepage-cinematic-redesign` · Baseline commit: `5d4cd63` (static snapshot of voxlumedia.com) · Date: 13 Dec 2026

This branch rebuilds the homepage `index.html` from the PRD ("Voxlumedia — Cinematic Homepage Redesign" v1.0). The page is plain HTML/CSS/JS with no framework and no Elementor. All other pages in the snapshot are unchanged.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | New homepage markup (S00–S08) |
| `assets/home/home.css` | Design tokens, layout, responsive rules, reduced-motion rules |
| `assets/home/home.js` | Progressive enhancement: header state, menus, hero video, reveals, process progress |
| `media/hero/ryan-header.mp4` / `.webm` / `-mobile.mp4` / `-poster.webp` | Hero media derived from `Ryan Header Section.mp4` |
| `tests/check_homepage_copy.py` + `tests/fixtures/homepage-content-baseline.json` | Copy-lock test (PRD section 4) |

## Hero video inspection (PRD 7.2)

| Property | Source file |
| --- | --- |
| Duration | 10.03 s, 240 frames |
| Resolution / frame rate | 1280×720 (16:9), 24 fps |
| Codec / size | H.264 + AAC stereo, 4.66 MB |
| Audio | Near-silent (mean −46.6 dB, peak −21.2 dB); no speech |
| Content | Mascot "Ryan" rotates 360°: front, left, back, right, front; navy background (~#000F2E centre, #00091E edges); framed from the waist up; no baked-in text apart from the jacket branding |
| Loop | The first and last frames are both front-facing, with a small jump between them (mean pixel difference 8.6/255) |

Derivatives (the original file is not committed):

| File | Encode | Size |
| --- | --- | --- |
| `ryan-header.mp4` | H.264 CRF 24, 1280×720, no audio, faststart; 0.5 s crossfade from the end into the start, so the loop is seamless (9.54 s) | 1.47 MB |
| `ryan-header.webm` | VP9 CRF 36, same edit | 1.13 MB |
| `ryan-header-mobile.mp4` | H.264 CRF 26, 854×480 | 0.58 MB |
| `ryan-header-poster.webp` | First frame, quality 80 | 35 KB |

Playback: the poster is shown first, and no video bytes load until the script runs. The script picks WebM or MP4 on desktop and the 480p MP4 below 1024 px. Autoplay is muted, inline and looping. The visible "Pause video / Play video" button is operable by keyboard. The video pauses off-screen and in hidden tabs, and a user's pause is respected when they scroll back. Under `prefers-reduced-motion` or Save-Data, only the poster shows, and the video plays only if the user presses Play. The video is decorative (`aria-hidden`).

## Header UX-writing changes (approved by owner request)

Only the header (navigation and hero) was rewritten. Everything else keeps the exact original copy.

| Element | Before | After | Why |
| --- | --- | --- | --- |
| Nav item | Architecture | Services | Visitors look for "Services"; "Architecture" did not say what is inside |
| Nav item | Vox Solutions | Solutions | Shorter; the brand name is already in the menu items |
| Header CTA | Initiate Project | Book a free call | Says the action and that it is free (free strategy session is already stated in the meta description) |
| Mega menu | (title link "Architecture" → /services/) | "All services →" link inside the menu | Keeps the /services/ link now that the menu opens with a button |
| Hero eyebrow | READY TO ASSIST | Digital agency for growing businesses | Says who Voxlumedia is and who it is for |
| Hero H1 | Beyond Digital Boundaries | Websites, AI and marketing that turn visitors into customers. | Names the services and the outcome; includes the main search terms |
| Hero paragraph | We engineer high-performance platforms, integrate intelligent automation, and deploy data-driven strategies to dominate the digital dimension. | One team designs your website, sets up AI assistants that answer and follow up with every lead, and runs the SEO and campaigns that bring buyers to you. | Plain language, concrete deliverables; claims match the Capabilities section |
| Primary CTA | Book a Strategy Call | Book a free strategy call | Lowers the commitment |
| Secondary CTA | Explore Industry Suites | Find your industry suite | Speaks to the visitor's goal |
| Microcopy (new) | none | Free consultation with our team. Pick a time that works for you. | Answers "what happens when I click"; the booking page shows a calendar |
| Removed widgets | SYSTEM LOAD 42%, AI SYNC CORE ONLINE, Latency: 12ms | (removed) | Static, invented figures (PRD 4.7) |

## Other deviations from the original homepage

- The SureCart cart drawer (Save to list, Checkout and so on) is not included: the shop is empty, and a static page cannot run it.
- Footer social icons are inline SVGs taken from the Font Awesome brand set already bundled with the site, instead of a CDN icon font.
- "Real Estate Photo" now links straight to `/real-estate-photography/` instead of going through a 301 redirect.
- Analytics (GTM/gtag, Meta Pixel, Complianz) are not in this static preview, so the preview does not pollute production data. In WordPress, keep the existing Site Kit and Complianz setup.

## QA results (Chromium, 13 Dec 2026)

| Check | Result |
| --- | --- |
| Copy lock (`python3 tests/check_homepage_copy.py`) | 170/170 original strings and 47/47 link targets present |
| Horizontal overflow at 320, 375, 390, 768, 1024, 1440 and 1920 px | None |
| Hero video | Plays at all widths; mobile file below 1024 px; poster only under reduced motion |
| Keyboard | Dropdowns open with Enter, links reachable with Tab, Escape closes and returns focus; mobile menu toggles and closes with Escape |
| Video control | Pause persists after scrolling away and back |
| axe-core (WCAG 2 A/AA, 2.1 AA, 2.2 AA) | 0 violations at 1440 px and 390 px |
| Console errors | None |
| Local file references | No broken paths |

Not done yet (PRD phase 5): Safari, Firefox and real-device tests, Lighthouse with throttling, and an owner review of the motion against the Instagram reference, which was not accessible.

## Rollback

`git revert` the redesign commit, or restore `index.html` from `5d4cd63`. The new files under `assets/home/`, `media/hero/`, `tests/` and `docs/` are not used by any other page.
