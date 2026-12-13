# wp-assets

Static files for the homepage on voxlumedia.com (WordPress), served through
jsDelivr pinned to a commit of this branch, so production never changes when
`main` (staging) changes.

- `home/home.wp.css`, `home/home.wp.js`: built by `tools/build_wp_home.py` on `main`.
- `media/`: hero frames, poster, avatar and client logos, copied from `main`.

To ship a change: rebuild on `main`, copy the files here, commit, then point
the page at the new commit (see `docs/wp-homepage.md` on `main`).
