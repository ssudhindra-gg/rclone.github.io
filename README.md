# rclone field notes

An unofficial, single-page quick reference for [rclone](https://rclone.org): install, remotes, everyday commands, flags, filtering and recipes.

Plain static files, with no build step:

- `index.html`: the page
- `styles.css`: styles, with light and dark themes
- `script.js`: copy buttons, live filter (press `/` to focus it), and the active-section nav
- `404.html`: the not-found page for GitHub Pages

## Preview locally

```sh
python -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.

Not affiliated with the rclone project.
