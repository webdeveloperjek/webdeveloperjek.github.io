# Jeric Yambot — Portfolio

Static site for GitHub Pages. No build step.

## Structure
```
index.html            page markup
assets/css/style.css  all styles (colors are CSS variables at the top)
assets/js/data.js     projects, skills, certificates, Behance IDs
assets/js/main.js     rendering, filters, dialog, fold animation
assets/favicon.svg
assets/img/           YOUR EXISTING images (keep this folder in the repo)
.nojekyll             tells GitHub Pages to serve files as-is
```

## Deploy to github.io
1. In your `webdeveloperjek.github.io` repo, keep the existing `assets/img/` folder.
2. Copy `index.html`, `.nojekyll`, `README.md` and the `assets/css`, `assets/js`, `assets/favicon.svg` files into the repo root (merge `assets/`, do not delete `assets/img/`).
3. Commit and push. Pages updates in about a minute.
4. Settings > Pages: source = deploy from branch, root.

Images use full `https://webdeveloperjek.github.io/assets/img/...` URLs, so they load from your live site even when previewing locally.

## Edit
- Add or change a project: `assets/js/data.js`, array `P`.
- Change orange: `--acc`, `--amb`, `--hot` in `assets/css/style.css`.

## Theme
Single Emerald theme. Colors are CSS variables at the top of `assets/css/style.css`.

## Add your logos (Brands & clients section)
1. Put logo files in `assets/img/brands/` (PNG, SVG or WebP, transparent background works best).
2. In `assets/js/data.js`, find `BRANDS` and set the file name, for example `logo:'samedayprinting.png'`.
3. To add a brand, add one more line to `BRANDS`. Brands with `logo:null` show a text wordmark.

## CV
The CV link is `CV` in `assets/js/data.js`. "View CV" buttons open it inside the site; "Download CV" links open the PDF directly.

## Quote form and packages
The "Request a quote" form posts to `mailer/send.php` (see the separate `jeric-mailer` folder). GitHub Pages cannot run PHP,
so the mailer lives on any PHP host and the site calls it.
1. Upload `jeric-mailer` to a PHP host (see its README) and open `https://your-host/mailer/send.php`. You should see `{"ok":true,...}`.
2. In `assets/js/data.js` set `const FORM_ENDPOINT='https://your-host/mailer/send.php';`
3. Edit packages in `PACKAGES` (data.js) and the same ids in `mailer/config.php`.
Until FORM_ENDPOINT is set, the form opens the visitor's email app instead, so nothing breaks.
