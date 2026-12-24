# Md Musa Haque · Research Portfolio

Static site (no build step). Works on GitHub Pages.

## Publish on GitHub Pages
1. Create a repo named `<your-username>.github.io` (or any name).
2. Upload **all files in this folder** to the repo root (keep `index.html` at the top level).
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
4. Open `https://<your-username>.github.io`.

## Update the site
Everything is driven by **`js/data.js`**: publications, skills, projects, experience, peer reviews,
editorial boards, research ideas. The four counters, charts and filters update automatically.

- Add a paper → add one entry to `publications` (set `url` to the journal/DOI page).
- Counters: publications, reviews and editorial boards are counted from the data. Citations come live from
  OpenAlex (via your ORCID) and are cached 12 h; `.github/workflows/update-stats.yml` also saves a daily
  backup to `data/stats.json`. To show your exact Google Scholar number, set `citationsManual` in `data.js`.
- New CV → replace `assets/Md_Musa_Haque_CV.pdf` (keep the file name).
- New photo → replace `assets/profile.jpg` (4:5 portrait works best).
- Tab icon: `assets/favicon.svg` (the "M").
