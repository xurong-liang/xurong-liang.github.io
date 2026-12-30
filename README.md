# Jason Xurong Liang's academic website

A Jekyll website using the existing locally bundled AcadHomepage theme. The 2027 content is prepared for publication **on or after January 4, 2027**. It describes the Research Officer appointment as current and the Ph.D. completion as expected in March 2027. Publishing remains a separate, manually approved step; the profile date does not automatically schedule deployment.

## Content map

| Page | Source | Public URL |
| --- | --- | --- |
| About | `_pages/about.md` | `/` |
| Research | `_pages/research.md` | `/research/` |
| Publications | `_pages/publications.md` | `/publications/` |
| Experience | `_pages/experience.md` | `/experience/` |
| Teaching | `_pages/teaching.md` | `/teaching/` |
| CV | `_pages/cv.md` | `/cv/` |

Maintain longer descriptions in Markdown. The homepage is a concise overview, not a second copy of the detailed pages. There is no news section. Navigation is maintained in `_data/navigation.yml`.

## Profile and dates

Edit `_data/profile.yml` for the appointment, employment dates, expected Ph.D. completion, advisors, research interests, and academic CV path. `appointment_start` is a quoted ISO date; templates format it for display. `publication_ready_on` documents the earliest intended publication date and is not an automated publishing gate.

Keep the site description in `_config.yml` and the homepage description consistent with the profile. Social accounts, contact information, and the unchanged avatar remain in `_config.yml`. Use the lowercase `linkedin` key.

Employment as a Ph.D. Researcher ends in December 2026, while degree completion remains expected in March 2027. Do not describe the degree as awarded or change the Research Officer title without confirmation. Teaching dates and historical experience are maintained in their respective Markdown pages.

Use American English and "recommender systems" in authored prose. Preserve exact publication titles, official names, author order, approved summaries, and existing external URLs. Accessibility-aware research is a prospective direction; do not present it as a completed outcome.

## Publications

All six research publications are maintained in `_data/publications.yml`. Each record contains:

- `id`: a unique, stable fragment ID. Research pages link to `/publications/#id`; avoid changing existing IDs.
- `title`, `authors`, `venue`, `year`, and `paper_url`: bibliographic information, with authors listed in their original order.
- `summary`: the approved contribution summary, kept verbatim.
- `selected`: a Boolean controlling homepage inclusion.
- `order`: a numeric display order, with smaller values first within each year and in the homepage selection.
- Optional `track`, `code_url`, `code_badge_url`, `image`, and `image_alt` fields, only when supported by available information.

`_includes/publication-list.html` selects and groups records. `_includes/publication-item.html` renders every entry and highlights Xurong Liang. The complete list is grouped by year in reverse chronological order. The homepage selects FLEXRec, the RecSys 2025 paper, LERG, and LEGCF, in that order. Update data rather than copying publication text into Markdown.

The existing CERP figure is retained in the repository but is not displayed. The redundant standalone DOI field and DOI link have been removed. Paper titles link directly to the papers. Do not add placeholder figures. A future erratum should be verified and associated with its original publication rather than counted as a separate research contribution. No erratum has been added in this update.

## CV downloads

The PDF currently present is `Xurong_Liang_resume.pdf`. It is labeled **Academic CV** in the website, as identified by the owner. Its filename and public URL are preserved; no duplicate or renamed PDF is required. `_data/profile.yml` supplies the download path for the sidebar, homepage, and CV page.

Only add an industry resume download when a separately identified PDF is supplied. When replacing a CV, confirm the correct document and preserve the established public download URL where practical. If its path changes, update the centralized value and provide a deliberate compatibility strategy for the old PDF URL; an HTML redirect served as a PDF is not a reliable replacement.

## Local preview and validation

Use the existing Ruby/Bundler environment and dependencies:

```sh
bundle install
bundle exec jekyll serve
```

The existing `bash run_server.sh` command also starts the Hawkins live-reload server. Restart the server after editing `_config.yml`. For a production build on a POSIX shell:

```sh
JEKYLL_ENV=production bundle exec jekyll build
```

In PowerShell:

```powershell
$env:JEKYLL_ENV = 'production'
bundle exec jekyll build
```

Ruby and Bundler were unavailable in the implementation environment, so the Jekyll build and browser layout checks still need to run in an environment with those tools. Do not upgrade project dependencies solely to work around a missing local installation. The existing lockfile lists macOS and Linux platforms.

Before publication, check all six routes, four selected publications, all six approved summaries, mobile navigation, sidebar links and the academic CV download. Confirm that the visitor map loads only on About. Check nested-page styles/scripts and page-specific SEO metadata. Internal links should stay in the same tab; external HTTP links retain new-tab behavior through `assets/js/site.js`.

The homepage retains `/about/` and `/about.html` redirects and useful legacy section fragments. Keep these aliases, the Google verification file, and existing publication URLs intact. Local assets use Jekyll URL filters. Manifest icons resolve relative to the manifest's own directory. Set `url` and `baseurl` in `_config.yml` if hosting changes.

## Deployment and optional integrations

Retain the existing GitHub Pages publishing configuration. There is no separate website deployment workflow in this checkout; confirm the repository's Pages settings before publishing. Do not commit, push, or deploy without the owner's approval.

The existing `.github/workflows/google_scholar_crawler.yaml` workflow runs on `page_build` and daily at 08:00 UTC. It uses the `GOOGLE_SCHOLAR_ID` secret and writes generated JSON to the `google-scholar-stats` branch. The workflow and its dependencies are unchanged. Citation loading is optional: the site fetches statistics only when citation display elements exist and tolerates unavailable records or requests.

Cloudflare analytics is retained. The visitor map script loads only on the About page, so navigating to other sections does not load the map tracker. Returning to or reloading About can still register another view; this does not enforce one view per visitor. Google Analytics initializes only when an ID is configured. These external services, publication badges, and MathJax may require network access; core page content is generated by Jekyll.

## Attribution

Adapted from [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io), influenced by [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) and [AcademicPages](https://github.com/academicpages/academicpages.github.io). Existing theme assets and licenses are retained, including Font Awesome under the SIL OFL 1.1 and MIT licenses. The original [Chinese template documentation](docs/README-zh.md) remains available as an upstream reference.
