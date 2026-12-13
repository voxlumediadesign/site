# Homepage v2 on WordPress (voxlumedia.com)

The staging homepage (`index.html` + `assets/home/`) is carried to the WordPress
site as one Elementor page holding a single HTML widget. The old homepage is
never edited: the new page sits beside it and the switch is the front-page
setting, so going back is one command.

| | |
|---|---|
| New page | ID 7734, `/home-v2/`, template Elementor Canvas |
| Old homepage | ID 7028 (left untouched) |
| Switch live | `wp option update page_on_front 7734` |
| Roll back | `wp option update page_on_front 7028` |

## How it is built

`tools/build_wp_home.py` turns the staging page into three files in `wp/home/`:

- `widget.html`: the markup for the Elementor HTML widget. The staging chat is
  dropped (the site keeps its LeadConnector chat, whose loader is appended),
  links point to `https://voxlumedia.com/...`, and media point to the asset CDN.
- `home.wp.css`: `assets/home/home.css` with every rule scoped to `#vxl-home`,
  plus a reset so the Astra theme and the Elementor kit cannot restyle it.
- `home.wp.js`: `assets/home/home.js` unchanged, with a small fallback that adds
  the icon sprite if the widget lacks it.

```bash
pip install tinycss2
python3 tools/build_wp_home.py --asset-base https://cdn.jsdelivr.net/gh/voxlumediadesign/site@<commit>/
```

## Where the assets live

CSS, JS and media are on the orphan branch `wp-assets`, served by jsDelivr
pinned to a commit, so a cached copy never goes stale. When hosting access is
available they can move into `wp-content/uploads/` instead: rebuild with that
`--asset-base`.

To ship a change:

1. Rebuild, copy `wp/home/home.wp.css`, `wp/home/home.wp.js` and any new media
   into the `wp-assets` branch (`home/`, `media/`), commit and push it.
2. Rebuild with the new commit as `--asset-base`.
3. Update the page: either save the whole `widget.html` through Elementor (or
   the `/wpvibe/v1/elementor/save-page` route), or, when only the commit
   changed, swap it in `_elementor_data` with `/wpvibe/v1/content/edit` and
   `replace_all` (old commit → new commit).
4. Purge the cache (LiteSpeed + Elementor CSS).

## Notes on the WordPress page

- The site's speed plugin holds every script back until the visitor interacts
  (or several seconds pass). The page therefore renders fully without JS, and
  when the head script runs more than a second after navigation it skips the
  intro loader (`vxl-late`) instead of covering visible content.
- AirLift also keeps a per-URL optimisation profile for pages it has
  profiled (the front page among them). On such a URL it defers every
  stylesheet and every inline `<style>` it does not recognise, and inlines the
  critical CSS it computed for the old content. After the front page changes,
  re-optimise (purge) AirLift for that URL, or exclude it from AirLift, or the
  page renders unstyled for seconds. Stylesheets load through `@import` in an
  inline `<style>` (not `<link>`), which AirLift leaves alone on unprofiled
  pages.
- The LeadConnector chat loader carries `data-no-optimize="1"` and
  `data-no-defer="1"`. Without them LiteSpeed serves it from
  `wp-content/litespeed/js/`, and the loader then looks for the rest of the
  widget there and the chat never appears.
- AirLift is currently deactivated (it conflicted with the new front page).
- Markup is compacted with single-quoted attributes to keep the saved JSON
  small; there are no double quotes in `widget.html`.
- The preview page carries `noindex` until it goes live. On go-live, copy the
  SEO title and descriptions from the old homepage and remove `noindex`.
