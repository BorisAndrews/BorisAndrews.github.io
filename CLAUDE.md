# CLAUDE.md — borisandrews.github.io

Jekyll academic portfolio. Theme: `jekyll-theme-minimal` (heavily customised).

**The detail is in `Claude/`, a local, gitignored folder: one file per kind of task, listed at the end. Read the file for your task before you start.** If the folder isn't in the checkout, as in a cloud session, copy the nearest existing example and ask Boris about anything the rules below leave open.

## Private notes

**Read `private/_NOTES.md` before touching** the collaborator order, a draft or in-review paper, hidden pages, talk image credits or the reading group schedule. It holds what can't be said in this public file, and lives in the private repo `BorisAndrews/website-private` (see `Claude/unpublished pages.md`). If `private/` isn't in the checkout, as in a cloud session, ask Boris rather than guessing.

## Nothing committed here is private

This repo is **public on GitHub**, so "unlinked" is not "hidden". A page with no links to it and `sitemap: false`, a Liquid `{% comment %}`, an HTML comment, a commented-out list row: all of it is readable in the repo (and its history) by anyone and by crawlers, and an unlinked page is still served at its URL. Keeping something out of public view means not committing it: put pages in `private/` (`Claude/unpublished pages.md`). **This file is public too**, so nothing about people beyond what the site shows, unannounced work, where a paper was sent, or what is hidden and why belongs in it, or in a commit message. That goes in the private notes.

- **Never `git add` anything under `private/` here**, and never `git mv` into it: that stages the files in this public repo.
- **Never link to a private page from a public one.** The link works locally and is broken on the live site, and `site-check` can't see it.
- **Never name the journal for a paper that is only in review**, on the site, in the CVs or in a commit message. It appears at acceptance.
- **Never name a draft by title.** It gets a vague hint in `_includes/publications/hints/<slug>.md`, whose wording is Boris's: ask him for it.

## Build

**Build and check locally with `_tools/site-check`** (run from this directory, or by absolute path):

```sh
_tools/site-check            # build out of tree, report Jekyll errors, broken internal links and missing `#anchor` targets
_tools/site-check --serve    # live preview at http://localhost:4000
```

Run it after any edit. It reports Liquid errors, missing includes, broken links and anchors, and split tables. It builds into `~/Library/Caches/claude-site/_site`, never the repo, and is safe to run while Boris's own preview is up (that one serves `_serve`). Boris starts his preview with `website preview.command`.

The deployed site is built by GitHub Pages on push to `main`, so **a push here publishes the public site**. Like every commit and push in this workspace, it needs Boris's explicit permission for that specific commit or push (root CLAUDE.md).

- The build needs Ruby 3.3 and the pinned `github-pages` gem. `site-check` handles both: don't use the default `ruby`, and don't bump the pin unless GitHub Pages moves.
- Jekyll 3 drops its default `exclude` list because `_config.yml` sets one. So `Gemfile`, `vendor/` and the rest must stay listed there.
- A script that serves only this site goes in `_tools/`, not the workspace's `Software/`. `_tools/latex-check` is a copy of `Software/latex-check`: port a fix to one into the other.
- Before moving or renaming `_tools/`, `website preview.command` or any CLAUDE.md, read `Claude/building and previewing.md`: their paths are hard-wired elsewhere.
- **Edit styles in `_sass/jekyll-theme-minimal.scss`** and in `assets/css/`, whose files are hand-written and belong to the component (or, for `fetc-workshop.css`, the page) of the same name. The compiled `/assets/css/style.css` is not in the repo.
- The PDF CV is built by hand: see `cv/assets/pdf/CLAUDE.md`. It shares no includes with the site, so edit it separately.
- **Show Boris layout changes at phone width as well as desktop.** Headless Chrome's command line can't go below 500px: use `puppeteer-core`, as in `Claude/building and previewing.md`. It doesn't render `backdrop-filter` either, so don't "fix" the blur of the paper previews from a screenshot.

## Directory map

| Path | Purpose |
|---|---|
| `_config.yml` | Site-wide settings (title, email, logo, theme) |
| `_layouts/default.html` | Master template (header, portrait, sidebar nav, footer) |
| `_layouts/blank.html` | Stripped template: no sidebar, no nav, **no maths rendering**, just a "Back to home" arrow. Used by the reading-group page and `fetc-workshop/` |
| `_layouts/forward.html` | Redirect stub: front matter `forward_to` (path) and `forward_hash` (default `#anchor`). Forwards in JS so an incoming `#anchor` survives, with a meta refresh for no-JS. Deliberately not called `redirect_to`, which is jekyll-redirect-from's key (that plugin isn't enabled) |
| `_sass/jekyll-theme-minimal.scss` | All custom styles — edit here |
| `_sass/fonts.scss` | Font config (JetBrains Mono preferred) |
| `_includes/` | Reusable Liquid components (see below) |
| `index.md` | Homepage (research, highlights, CV section, conferences, collaborators, reading group; open-problems section commented out) |
| `publications/<slug>/index.md` | Individual paper pages |
| `collaborators/` | Collaborator listing page |
| `students/` | Boris's students (since 23 Nov 2026). See `Claude/collaborators and students.md` |
| `cv/` | CV page |
| `reading-group/` | FEM reading group, one page. `past/`, `references/` and `past/references/` are `layout: forward` stubs, kept so old links still land. The SUGGESTED READS link is commented out: see the private notes |
| `open-problems/` | Open problems page, **hidden**: `published: false`, and every link to it commented out. To restore it, see `Claude/conferences, events and new pages.md`. Liquid still runs inside HTML comments, so the commented includes must keep resolving |
| `fetc-workshop/` | Page for the FETC workshop Boris co-organises (Oxford, 24–28 May 2027, to Friday noon) |
| `assets/img/` | Images (portrait, collaborator photos, favicon) |
| `assets/js/` | `deck.js` (embedded slide decks that expand to the window), `gallery.js` (homepage carousel arrows), `reading-group.js` (opens collapsed sections for anchor links), `cv-link.js` (opens the PDF CV alongside `/cv/`), `scale.fix.js` (theme) |
| `assets/pdf/` | PDF files |
| `assets/ipynb/` | Jupyter notebooks, referenced from the private `notebooks/` page |
| `private/` | Unpublished pages and private notes: a separate private repo, ignored by this one |
| `_options/` | Scripts and scratch files for the site's images. Local only |

## `_includes/` structure

The site is data-driven via includes — avoid duplicating information by adding it here first.

| Subdirectory | Content |
|---|---|
| `collaborators/<name>/full.md` + `short.md` | Collaborator profile (full and inline versions) |
| `conferences/<year>/<name>.md` | Conference entry, filed under the year it happens |
| `publications/` | Publication lists by status (papers, review, drafts, other) |
| `journals/<abbrev>.md` | Journal name/link |
| `organisations/` | Funding bodies, universities |
| `interest/` | Research interest snippets |
| `highlight-box.md` | Clickable highlighted box component |
| `reveal-box.md` | Expandable/collapsible section component |
| `gallery.md` | Collaborator photo gallery |
| `timeline.md` | CV timeline component |

Usage in pages: Liquid include tags pointing to files under `_includes/`, e.g. `collaborators/patrick/short.md`, `journals/sisc.md`.

## Style rules for any edit

These are Boris's decisions. Reasons, measurements and rejected versions are in the files named.

**Look** (`look and feel.md`, `bands and page frame.md`)

- **JetBrains Mono throughout, and diagonal stripes** on the nav buttons, `highlight-box` and `reveal-box`. He firmly rejected a serif body font and flat colours.
- Colours (in the scss): background beige `#FBF6E5`, headings brown `#B3532A`, links blue `#578ACC`, dark bands `#252A2C`, page frame sand `#E9DDBF`.
- A rule on a light band is always the warm `$light-rule`, never a neutral grey, which looks blue to him.
- Pages are alternating light and dark **full-width, square-edged bands**, not rounded cards. A band starts at every `##`, and the first full section is light (dark on `layout: blank` pages). `<!-- band -->`, `<!-- own-band -->` and `{: .band-keep}` adjust this. An `##` inside an unclosed `<div>` or `<details>` doesn't start a band.
- A new component needs its dark colours under `.band-dark` in the scss, and any `.band-dark .cv` rule needs its twin `.band-dark.cv`.
- Hovering slides the stripes and adds a 1px ring. If a stripe's width changes, the 28.2843px slide must change with it.
- Write CSS `max()` in the scss as `unquote("max(…)")`: the old Sass fails on it otherwise.

**Text**

- Headings are ALL CAPS.
- Dates are `MON.YYYY` (`NOV.2025`), with no commas in a publication's date cell.
- Lists of names and dates are divided by a light `|` that the CSS draws. A wrapped line may end with `|` but never start with one. Don't type separators between `<span class="au">…</span>` authors or `{: .byline}` items.
- Group labels in a publication list (Upcoming, In review) are a plain line with `{: .pubs-group}` under it. The label says "In review", so the rows don't.
- Inline maths in markdown is `$$…$$`, never a bare `\(…\)`, which kramdown can break. Inside raw HTML blocks plain `\(…\)` is right. KaTeX only, and a single `$` is not a delimiter (`maths.md`).
- Talks still to come carry no "(upcoming)" marker. Give the timeline item a `data-date="YYYY-MM-DD"` and it styles itself.

**Pages**

- Paper page sections are always in this order: VIDEOS (or SLIDES), RELATED WORKS, RELATED OPEN PROBLEMS (commented out), CO-AUTHORS, TALKS.
- **The arXiv date is that of the latest version**, never v1, on published papers too.
- Publication lists are ordered newest first by hand.
- Each work on a collaborator's card carries `.pub-published`, `.pub-preprint` or `.pub-draft`, in that order. When a paper's status changes, change it in every co-author's `full.md`.
- Keep the collaborators' existing order, on their page and in the homepage carousel: its rule is in the private notes. Boris's students are in the STUDENTS row, not that carousel. Nobody on `placeholder.svg` appears in either.
- Works in preparation are not on the CV page or the PDF CV.
- Row pictures go on the right only (`row pictures.md`).
- The sidebar sticks only when every nav button fits in the window. Each new button raises that height by about 44px (`sidebar.md`).
- A new page sets its own `description`. The homepage deliberately has no `title`. A page that search engines shouldn't find needs `sitemap: false`, which also adds it to `robots.txt`.

**Silent failures**

- **A publication row file must not end with a newline**: it splits the table. Write it with `printf`. `interests.md` must not end with one either.
- A list item's id goes right after the bullet, `- {: #id} text`. On an indented line below, a list with one entry loses it.
- An accepted or upcoming paper is invisible until its heading and include are uncommented in `index.md`, `cv/index.md` and `publications/index.md`.
- A new page isn't in the sidebar: the nav is hardcoded in `_layouts/default.html`.
- An embedded slide deck's iframe must never be moved in the DOM, and no ancestor may have a `transform` or `filter`.

## What not to touch

- `googleddcaaf3c3cd4feed.html` — Google Search Console verification file.
- There is no `sitemap.xml` in the repo: `jekyll-sitemap` generates it.

## Adding CLAUDE.md files

Any new CLAUDE.md inside this directory must be added to the `exclude` list in `_config.yml`. Jekyll processes every `.md` file it finds, and Liquid syntax in one breaks the build. `Claude/` is in that list for the same reason.

## Findings

Files in `Claude/`, by task:

- `adding a publication.md`: read before adding a paper, a draft or a paper page.
- `paper status changes.md`: read when a paper is submitted, revised on arXiv, accepted or published. Each touches five or more places.
- `unpublished pages.md`: read before making, moving or publishing a page in `private/`.
- `adding a talk.md`: read before adding slides or a talk to a paper page, after re-rendering a deck that is on the site, or before editing `deck.js` or the timeline.
- `conferences, events and new pages.md`: read before adding a conference, a co-organised event or a standalone page, editing the FETC workshop page, or restoring open problems.
- `homepage and cv layout.md`: read before editing the UPCOMING list, the homepage's other sections or the CV page's layout.
- `row pictures.md`: read before adding a conference with a map, or changing a map or a research interest picture.
- `collaborators and students.md`: read before adding a person, a student or a photo, or changing a card or carousel.
- `reading group.md`: read before editing the schedule, references, mailing list text or organisers, and at the end of each term.
- `look and feel.md`: read before changing fonts, stripes, cards, dividers or spacing.
- `bands and page frame.md`: read before changing bands, the page frame, the mesh background or `bands.html`.
- `sidebar.md`: read before adding a nav item or changing the header.
- `maths.md`: read before adding maths, to check that it renders.
- `link previews and sitemap.md`: read before changing `description`, `image`, `sitemap` or `robots.txt`.
- `building and previewing.md`: read when the build breaks, before moving a tool, and before taking screenshots or remaking paper previews.
