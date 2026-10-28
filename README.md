# pablohoneyhoney.github.io

- **[new-videopress/compare](new-videopress/compare)**: VideoPress Players, Compared. Six panes on one
  video: v0 (the pre-Video.js player), chrome v1, chrome v2 as production builds it, the live
  production embed (off by default), design v3, and a YouTube embed as the reference. The GUID rides
  the hash; the sidebar toggles panes and width, pins the control bar, injects chapters, and drives
  play, pause and seek across every pane. Each pane's (i) explains what it shows.
- **[new-videopress/sheet/](new-videopress/sheet/)**: a contact sheet of seven surfaces captured under
  chrome v2 and design v3.

The player bundle under `new-videopress/` is a production build of the `design/chrome-v3` branch of
the (private) `new-videopress` repo. Metadata and video files come from WordPress.com at runtime.
`404.html` serves the production v2 pane: a static host cannot answer `/embed/<guid>` otherwise.
