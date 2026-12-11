# dev_zone website

Static website for dev_zone's Android games (Num Slide: Puzzle, HidingBlock 3D).
Live: https://devzone-games.netlify.app

- Plain HTML/CSS/JS in `site/`. No build step, no npm.
- `netlify.toml` tells Netlify to publish `site/` directly.
- Clean URLs and old-path redirects: `site/_redirects`. Headers: `site/_headers`.
- Do not rename `/privacy-policy`, `/terms-of-use` or `/app-ads.txt`: they are registered in Google Play Console and AdMob.

To edit: change the HTML files in `site/`, commit, push to `main`. Netlify deploys automatically.
