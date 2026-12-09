# Sameen Lakshitha – Portfolio (Evolve.)

Plain HTML/CSS/JS, no build step.

```
index.html            page structure and text
css/style.css         all styling, animations, responsive rules
css/devicons.css      inline tech-stack icons
js/app.js             reveals, nav, cursor, modal, form, 3D shape
assets/images/        placeholder images (replace with real ones)
```

## Things to customize
- Replace `assets/images/*.svg` with your real photos (update the `src` in index.html, e.g. `portrait.png`).
- Live Demo and CV links are `href="#"` in index.html: add real URLs.
- Contact form only validates. To receive mail, add a `netlify` attribute to the form (Netlify Forms) or use Formspree.
- Project modal text is in the `DATA` array in js/app.js.

## Deploy (free)
Netlify: Add new site, Import from Git, pick this repo, leave build command empty, publish directory `.`. Every push to `main` redeploys.
GitHub Pages: repo Settings, Pages, Source = GitHub Actions. Every push to `main` redeploys.
