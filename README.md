# AutoInsight AI — Official Static Website

A lightweight, framework-free static website for **AutoInsight AI**, built exclusively with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **SVG** illustrations.

## Directory Structure

```text
AutoInsight-web/
├── index.html
├── features.html
├── how-it-works.html
├── architecture.html
├── documentation.html
├── roadmap.html
├── about.html
├── 404.html
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   └── script.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── illustrations/
├── README.md
├── robots.txt
└── sitemap.xml
```

## Viewing Locally

No build tools, package managers, or backend servers are required:

1. Open `index.html` directly in any modern web browser, **or**
2. Serve the folder with any static file server (for example, `python -m http.server 8000` from inside `AutoInsight-web`).

## Editing Content & GitHub Links

All configurable metadata, feature statuses, roadmap stages, architecture layers, and documentation pages live in `js/config.js`:

1. **GitHub & Contact URLs:** Edit `site.githubUrl`, `site.contactUrl`, and set `site.isGithubPlaceholder: false` in `js/config.js`.
2. **Feature Statuses:** Update each feature's `status` (`"Available"`, `"In Development"`, or `"Planned"`) inside `featureSections`.
3. **Roadmap Stages:** Edit `roadmapStages` using `"Completed"`, `"In Progress"`, `"Planned"`, or `"Future Possibilities"`. Progress metrics update automatically.
4. **SEO Domain:** Update `robots.txt` and `sitemap.xml` with your live Vercel or custom domain before indexing.

## Deploying to Vercel via GitHub

1. Push the `AutoInsight-web` folder (or your repository containing it) to GitHub.
2. In the **Vercel Dashboard**, click **Add New Project** and import your GitHub repository.
3. Configure project settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `AutoInsight-web` (if `AutoInsight-web` is a subfolder in the repo)
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.`
4. Click **Deploy**. Vercel will serve `index.html` at `/` and route direct visits to `features.html`, `how-it-works.html`, `architecture.html`, `documentation.html`, `roadmap.html`, `about.html`, and `404.html` automatically.
