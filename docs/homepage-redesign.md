# Homepage redesign: report

Branch: `feature/homepage-cinematic-redesign` · Baseline commit: `5d4cd63` (static snapshot of voxlumedia.com) · Date: 13 Dec 2026

This branch rebuilds the homepage `index.html` from the PRD ("Voxlumedia — Cinematic Homepage Redesign" v1.0). The page is plain HTML/CSS/JS with no framework and no Elementor. All other pages in the snapshot are unchanged.

**Revision 2 (owner feedback, 13 Dec 2026).** The owner rejected the first visual style and supplied a reference: a dark portfolio hero with a large centred subject, short text, a loading screen, and a subject that turns as the page scrolls. They also asked that the header avoid the word "AI". This revision replaces the look of the whole page and the hero mechanism. Section content (S02–S08) is unchanged.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Homepage markup: loader, header, scroll-driven hero, sections S02–S08 |
| `assets/home/home.css` | Dark monochrome style, layout, responsive rules, reduced-motion rules |
| `assets/home/home.js` | Progressive enhancement: loader, frame-sequence hero, header state, menus, reveals, process progress |
| `media/hero/frames/d/000–119.webp` | 120 hero frames, 1280×720, WebP q70 (2.9 MB in total), for screens 1024 px and wider |
| `media/hero/frames/m/000–119.webp` | Same frames at 960×540, WebP q66 (2.0 MB), for narrower screens and Save-Data |
| `media/hero/ryan-avatar.webp` | Messages-agent avatar, cropped from frame 000 |
| `media/hero/ryan-header-poster.webp` | Frame 000; shown without JavaScript, under reduced motion, and until the canvas is ready |
| `tests/check_homepage_copy.py` + `tests/fixtures/homepage-content-baseline.json` | Copy-lock test (PRD section 4) |

## Hero source (PRD 7.2)

| Property | Source file `Ryan Header Section.mp4` |
| --- | --- |
| Duration | 10.03 s, 240 frames, 1280×720, 24 fps |
| Audio | Near-silent (mean −46.6 dB); not used |
| Content | Mascot "Ryan" turns 360°: front, left, back, right, front; navy background (edges ≈ #010D2A); framed from the waist up |

Every second frame of the source is exported as a still (120 frames, 3° apart). The original file is not committed.

## How the hero works

- **Loader.** It appears only when JavaScript runs. It counts up while frame 0 and every 8th frame (15 files) load, then fades out. It never stays longer than 3.5 s. A CSS fallback hides it after 4.5 s even if the script fails.
- **Intro.** After the loader, the mascot settles from a 114 % zoom and the text lines rise in.
- **Scroll turn.** The hero section is 320 vh tall (260 vh on portrait screens) and holds a sticky full-screen stage. Scroll progress through the section picks one of the 120 frames, and the frame is drawn on a `<canvas>` once per animation frame.
  - Scrolling stays native, with no scroll-jacking.
  - The bottom-left counter shows the angle (000°–360°) and a progress bar.
  - The text fades out over the last 15 % of the section, so the end of the turn is clean.
- **Loading order.** Frame 0 loads first, then every 8th, every 4th, every 2nd and the rest, with six requests in flight. Any scroll position always has a nearby frame to show.
- **Framing.** Wide screens show the full frame at 94 % of the viewport height, sitting on the bottom edge. Portrait screens crop to the body (1.8× the viewport width), placed below the headline. The canvas feathers the frame edges into the page background, so no seams show.
- **Fallbacks.**
  - Without JavaScript, the hero is one screen tall with a still poster, and the scroll hint is hidden.
  - Under `prefers-reduced-motion`, there is no loader, no pinning and no animation, and the poster shows.
  - The canvas is decorative (`aria-hidden`); the heading and the links are ordinary HTML.

## Messages agent and primary button (revision 3, owner request)

**Messages agent (bottom right).** The live site uses a third-party chat widget that shows "Hi there, have a question? Text us here." This revision replaces it with a custom one built in plain HTML, CSS and JavaScript.

- **Launcher.** Ryan's face inside a turning ring in the brand-logo colours, with a small chat badge. It turns into a close button when the panel is open.
- **Greeting bubble.** Shows the same greeting as the live widget. It appears once per visit: after 5 s on wide screens, or after the visitor scrolls past the hero on phones and tablets, so it never covers the hero buttons on a phone. It can be dismissed.
- **Panel.** Contains:
  - a header with Ryan;
  - two short messages;
  - quick-topic chips that fill the message box;
  - name (optional) and message fields;
  - **Send as text** and **Send by email** buttons;
  - a "Book a free call" link.
- **How sending works.** A static page cannot receive messages, so sending opens the visitor's own text app (`sms:+15715260060`) or email app (`mailto:sales@voxlumedia.com`) with the message filled in. The panel then shows the message and says what should happen next. Phones show text first; mouse users see email first.
- **WordPress.** The same panel can post to the CRM or chat provider's API instead; only the submit handler in `assets/home/home.js` changes.
- **Accessibility.**
  - The launcher has `aria-expanded`.
  - The panel is a non-modal dialog with a heading.
  - Focus moves to the message box on open; Escape closes the panel and returns focus to the launcher.
  - An empty message shows an inline error.
  - Without JavaScript the widget is not shown, and the contact links in the footer still work.
- **Avatar.** `media/hero/ryan-avatar.webp` (3 KB) is cropped from hero frame 000. No generated images were needed.

**Primary button.** It is a white pill:

- **Arrow chip.** On the right, a navy circle holds an arrow. On hover the arrow leaves to the top right and a new one comes in.
- **Cyan sweep.** On hover a cyan gradient sweeps across the pill, with a soft glow.
- **Rolling label.** The label rolls up; the copy that slides in is `aria-hidden`, so screen readers read the label once.

Secondary buttons (outline and dark) use the same rolling label. The same effects run on keyboard focus. Under reduced motion they appear without movement.

On wide screens, the hero buttons sit 76 px left of the launcher. On portrait screens, the scroll hint is shortened so it stays clear of the launcher.

## Header UX-writing changes (approved by owner request)

Only the header (navigation and hero) was rewritten. Everything else keeps the exact original copy.

| Element | Before | After | Why |
| --- | --- | --- | --- |
| Nav item | Architecture | Services | Visitors look for "Services"; "Architecture" did not say what is inside |
| Nav item | Vox Solutions | Solutions | Shorter; the brand name is already in the menu items |
| Header CTA | Initiate Project | Book a free call | Says the action and that it is free |
| Mega menu group / link | AI & Automation / AI Virtual Assistant | Automation / Virtual Assistant | Owner asked to avoid the word "AI" in the header; same page targets |
| Mega menu | (title link "Architecture" → /services/) | "All services →" link inside the menu | Keeps the /services/ link now that the menu opens with a button |
| Hero eyebrow | READY TO ASSIST | Hi, we’re Voxlumedia | Short greeting in the reference style; says who is speaking |
| Hero H1 | Beyond Digital Boundaries | We design, build & grow | Short; existing brand tagline; names what the agency does |
| Hero line (right) | (none) | Your digital success, engineered | Existing brand tagline |
| Hero paragraph | We engineer high-performance platforms, integrate intelligent automation, and deploy data-driven strategies to dominate the digital dimension. | Websites, smart automation and marketing from one team, built to bring you more customers. | Plain language, concrete services and outcome, no "AI" |
| Primary CTA | Book a Strategy Call | Book a free call | Short; same booking page |
| Secondary CTA | Explore Industry Suites | See our work | Matches the reference ("View my work"); the suites follow straight after the hero |
| Removed widgets | SYSTEM LOAD 42%, AI SYNC CORE ONLINE, Latency: 12ms | (removed) | Static, invented figures (PRD 4.7) |

The word "AI" still appears below the header, in the locked body copy: the ticker, the suite descriptions, Capabilities, the process steps and the footer. It also appears in the page title and meta description. Changing those needs a separate decision by the owner.

## Other deviations from the original homepage

- The SureCart cart drawer (Save to list, Checkout and so on) is not included: the shop is empty, and a static page cannot run it.
- Footer social icons are inline SVGs taken from the Font Awesome brand set already bundled with the site, instead of a CDN icon font.
- "Real Estate Photo" now links straight to `/real-estate-photography/` instead of going through a 301 redirect.
- Analytics (GTM/gtag, Meta Pixel, Complianz) are not in this static preview, so the preview does not pollute production data. In WordPress, keep the existing Site Kit and Complianz setup.

## QA results (Chromium, 13 Dec 2026, revision 3)

| Check | Result |
| --- | --- |
| Copy lock (`python3 tests/check_homepage_copy.py`) | 170/170 original strings and 47/47 link targets present |
| Horizontal overflow at 320, 375, 390, 768, 1024, 1440 and 1920 px | None; hero text blocks, hero buttons, scroll hint and the messages launcher do not overlap |
| Messages agent | Opens and closes; a chip fills the message box; focus moves to the box; Escape closes and returns focus; empty send shows the error |
| Loader | Dismissed at every width; canvas ready |
| Scroll turn | A different frame is drawn at 0 %, 10 %, 33 %, 66 % and 100 % of the hero (000°, 036°, 119°, 238°, 360°); text hidden at the end; header turns solid after the hero |
| Reduced motion | No loader, hero one screen tall, poster visible, canvas off, text visible |
| No JavaScript | No loader, hero one screen tall, poster visible |
| Keyboard | Dropdowns open with Enter, links reachable with Tab, Escape closes and returns focus; mobile menu toggles and closes with Escape |
| axe-core (WCAG 2 A/AA, 2.1 AA, 2.2 AA) | 0 violations at 1440 px and 390 px, and in the open messages panel |
| Console errors | None from the page (only the axe CORS note that comes from `file://`) |
| Local file references | 67 references, none broken |

Not done yet (PRD phase 5): Safari, Firefox and real-device tests, and Lighthouse with throttling. The Instagram reference could not be opened from the build environment, so the motion follows the owner's screenshot and description.

## Rollback

`git revert` the redesign commits, or restore `index.html` from `5d4cd63`. The new files under `assets/home/`, `media/hero/`, `tests/` and `docs/` are not used by any other page.
