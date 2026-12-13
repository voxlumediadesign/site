# voxlumedia.com: static snapshot

A static copy of https://voxlumedia.com/, captured on 11 December 2026 with `wget`.
The links between pages have been rewritten to relative paths, so the copy can be served from any static host
(GitHub Pages, Netlify, or `python3 -m http.server`).

## What's included

- The homepage, the services pages (`/services/...`), the Vox suites (`/vox-*`), About, Portfolio, Booking,
  Privacy, Terms, the blog posts, and the categories.
- The CSS, JS, fonts and images those pages use (`wp-content/`, `wp-includes/`).
- `robots.txt` and `llms.txt`.

## Excluded on purpose

- `/hello-world/`: WordPress's default post, which contains a spam comment.
- `/author/...`: its slug and title expose an email address.
- `wp-json`, `feed`, `xmlrpc`, `wp-admin`, and search pages.

## Limitations

This is a static snapshot, so the WordPress features that need a server don't work: the booking form (LatePoint /
LeadConnector), the MetForm forms, the SureCart cart and checkout, comments, and search.
Links to subdomains (VoxCard, VoxAudit, VoxSpin) and to third parties still point to the live site.

## Workflow

- `main` is the **staging** site, published by GitHub Pages at https://voxlumediadesign.github.io/site/. Changes go straight to `main`.
- **Production** is voxlumedia.com (WordPress on Hostinger). It is not touched from this repository yet.
- Before pushing a homepage change, run:
  - `python3 tests/check_homepage_copy.py`: copy lock;
  - `python3 tests/check_asset_versions.py --write`: refreshes the `?v=` cache-busting hashes after any change to `assets/home/`.
