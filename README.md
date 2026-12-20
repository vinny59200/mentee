# IT Mentorship Roadmap

A lightweight English checklist for volunteer mentoring by Vincent Vauban.
The links work without JavaScript. Checking a step saves its ID in the current
browser. Sharing copies the page URL or opens the device’s share sheet.
Progress stays on the device.

## Edit the timeline

Open `index.html` and find `<ol id="steps">`. Duplicate a list item,
give it a unique, permanent `id`, then change its heading, resource links and
illustration. You can add several links, as in the English step. The numbers,
progress bar and checkboxes update automatically. Keep existing IDs when
reordering steps to preserve progress.

Use an existing sketch class in `style.css` or include a decorative SVG with
`class="sketch"`, `aria-hidden="true"` and a viewBox. The original WebP poster
supplies the photo and eight illustrations. The local font subsets are
distributed under the license in `assets/OFL.txt`. Oswald and Caveat include
only the glyphs needed for the title and byline.

## Preview and publish

Run `python3 -m http.server 8000` from the repository root and visit
[localhost:8000](http://localhost:8000/). No build or package installation
is needed. All site assets use relative paths for GitHub Pages.

The site entry point is `index.html` at the branch root. GitHub Pages can
publish this folder directly. The `.nojekyll` file keeps it static.

For a quick layout check, open [the responsive preview](tests/responsive.html)
on your local server. It checks five viewport sizes, missing links and
duplicate IDs. The main site never loads the test page.

GitHub Pages publishes the **root of `gh-pages`** at
[vinny59200.github.io/mentee/](https://vinny59200.github.io/mentee/).
After committing on `main`, push the tested commit to both branches with
`git push origin main main:gh-pages`. If either branch has diverged, review
the remote changes before merging.
