# Brandon Datasets (`brandondatasets.github.io`)

Main catalog portal for **Brandon Datasets**, hosted on GitHub Pages at `https://brandondatasets.github.io` (ready for custom domain cutover to `brandondatasets.com`).

## Structure

- `_config.yml`: Jekyll site configuration (`url: "https://brandondatasets.github.io"`).
- `_data/datasets.yml`: Single source of truth for all published datasets, export formats, record counts, and raw/Pages endpoints.
- `index.html`: Main portal featuring domain filtering, search, format filters, Card Grid / Index Table switcher, and Python ingestion snippets.
- `about.md`: Schema & quality standards documentation (`/about/`).
- `assets/css/styles.css` & `assets/js/app.js`: Enterprise dark-header/light-canvas UI matching `brandondatasets.github.io/tech-jobs/`.

## Switching to `brandondatasets.com` Later

1. Add a `CNAME` file in the repository root containing `brandondatasets.com`.
2. Update `url: "https://brandondatasets.com"` in `_config.yml`.
3. Configure Apex `A` records (`185.199.108.153`–`185.199.111.153`) and `www` `CNAME` (`brandondatasets.github.io`) in Namecheap DNS.
