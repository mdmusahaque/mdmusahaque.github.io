# Md Musa Haque · Research Portfolio (v4.0.5: Oxford Scholar theme)

Static site, no build step.

## Upload
1. Unzip. Upload **everything inside** to the root of `mdmusahaque.github.io`, including the hidden `.github` folder.
2. In the repo, delete `.github/workflows/jekyll-gh-pages.yml` (a second deploy workflow that competes with this one).
3. Settings → Pages → Source: **GitHub Actions**.
4. Actions tab → "Update metrics and deploy" → Run workflow.

## File map
| To change | Edit |
|---|---|
| Name, links, research fields, Scholar citation number | `data/profile.js` |
| Publications | `data/publications.js` |
| Education, work, projects | `data/experience.js` |
| First individual project | `data/thesis.js` |
| Live citations | `js/citations.js` |
| Skills | `data/skills.js` |
| Editorial boards, reviews, awards | `data/service.js` |
| Contact section ("Let's connect") | `index.html` (text), `css/contact.css` (look) |
| Research Ideas | `data/ideas.js` (text), `js/ideas.js` (graphics), `css/ideas.css` (look) |
| Colors and fonts | `css/theme.css` |
| Day mode colors and button (site opens in night mode) | `css/day.css`, `js/theme.js` |
| Layout / effects | `css/layout.css`, `css/effects.css` |
| Browser-tab title and link preview | `index.html` (top), `js/title.js`, `assets/social.png` |
| Mouse effect | `js/cursor.js` |
| 3D design ("Neural Cortex") | `js/wireframe.js` |
| Photo / CV | `assets/` (keep the same file names) |

## What updates automatically (daily)
- **Publications:** curated list, plus new papers OpenAlex links to your ORCID.
- **Citations:** OpenAlex total (usually lower than Google Scholar). Set `citationsManual` in `data/profile.js` to show your Scholar number instead.
- **Peer reviews:** the higher of your list and your public ORCID peer-review record.
- **Editorial boards:** manual, in `data/service.js` (no public source).

If the run log shows an OpenAlex warning, get a free key at openalex.org and add it as the repo secret `OPENALEX_API_KEY`.
GitHub pauses scheduled runs after 60 days without repo activity; re-enable in the Actions tab.
