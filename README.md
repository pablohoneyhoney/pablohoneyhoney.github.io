# pablohoneyhoney.github.io

- **[new-videopress/compare](new-videopress/compare)**: VideoPress Players, Compared. Six panes on one
  video, named by release: V0 (the pre-Video.js player), V1 (earlier production), V2 (previous
  production, the v2 chrome before the latest release), V3 (current production, from production's
  own bundle), the live production embed (off by default), and V4 (continuous iterations, the
  design v3 build). The GUID rides the hash; the sidebar toggles panes and width, pins the control
  bar, injects chapters, and drives play, pause and seek across every pane. Each pane's (i)
  explains what it shows.
- **[new-videopress/sheet/](new-videopress/sheet/)**: a contact sheet of seven surfaces captured under
  chrome v2 and design v3.

The player bundle under `new-videopress/` is a production build of the `design/chrome-v3` branch of
the (private) `new-videopress` repo. Metadata and video files come from WordPress.com at runtime.
`404.html` serves the production pane (V3): a static host cannot answer `/embed/<guid>` otherwise.
