# Jaivanth Melanaturu · Portfolio

A static personal site: a home page plus one write-up page per project. There's no build step. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works as is).

## Folder layout

```
index.html                 Home page: intro, featured thesis, project list, stack, contact
projects/                  One page per project (they all share the same structure)
  wastesep.html            WasteSep: GRPO fine-tuned VLM + waste sorter (has the clip player)
  video-detection.html     M.S. thesis: cross-generator AI-video detection
  kart-perception.html     Road segmentation for an autonomous go-kart
  rgbd-range.html          RGB-D detection with metric range on a Raspberry Pi 5
  feral-animal.html        Nighttime animal detection on a Jetson Nano
  daps.html                Parking-space detection with Mask R-CNN
  miq-forecasting.html     Ad-inventory forecasting at MiQ
  voxel51.html             Visual AI Hackathon, 1st place
css/style.css              All styles. Numbered sections; the contents list is at the top of the file.
js/theme.js                Light/dark toggle
js/toc.js                  Left side nav: highlights the current section, fills the progress line
js/motion.js               Smooth scrolling and reveal-on-scroll
js/clips.js                Clip player on the WasteSep page
vendor/lenis.min.js        Lenis smooth-scroll library (MIT), saved locally rather than loaded from a CDN
assets/                    Images and videos. WasteSep files are in assets/wsep_assets/
assets/og.png              1200×630 preview image shown when the site is shared on LinkedIn, Slack, etc.
```

## Common edits

**Change text.** Edit the HTML directly. Each page has comments like `<!-- ===== Results ===== -->` marking its sections.

**Change a number in a metric tile.** Project pages have a row of tiles under the overview box (`<div class="mx">`). Each tile is `<div class="n">` (the number, with its unit in `<span class="y">`) plus `<div class="l">` (what was measured and under which conditions). Only put real measurements there.

**Pick the right list marker.** Results and limitations use one list style with three variants:

| Class | Marker | Use for |
|---|---|---|
| `res-list` | green + | results |
| `res-list res-list--done` | neutral check mark | results on pages with no Limitations section |
| `res-list res-list--gaps` | red – | limitations and failures |

**Add an image.**

```html
<div class="fig-block">
  <img class="fig" width="1600" height="900" src="../assets/my-image.png" alt="What the image shows" loading="lazy" />
  <div class="figcap">Fig 3. What the reader should notice</div>
</div>
```

Always include the image's real `width` and `height` (in pixels). The browser uses them to reserve space, so the page doesn't jump while images load. For several images side by side, wrap the `<img>` tags in `<div class="fig-row">`. For a chart with a white background, add `fig--chart` to the class so it's inverted in dark mode.

**Swap a placeholder for a real image.** WasteSep has one visible dashed placeholder box (`<figure class="fig-ph" ...>`, the empty-tile comparison) and one hidden in an HTML comment (the base vs. fine-tuned model comparison, in the Results section). Each carries the final path in `data-src` and the alt text in `data-alt`. Replace the whole `<figure>` with an `<img>` as above, using those two values. For the hidden one, also remove the comment wrapper and renumber the figure captions.

**Add a clip to the WasteSep player.** In `projects/wastesep.html`, copy one `<button class="clips__tab" ...>` and set `data-src` (the .mp4), `data-poster` (a still .jpg) and `data-label`. Keep clips short and H.264 encoded so every browser plays them.

**Add a new project.**

1. Copy an existing file in `projects/` and rename it.
2. Update its `<title>`, meta description, breadcrumb (`<b aria-current="page">`), side nav links and content.
3. Every side nav link's `data-target` must match the `id` of a section on that page.
4. Add a row for it in the project list in `index.html`.
5. Point the "Next project" card of the page before it at the new page.
6. Optional title morph between the home list and the page: give the home-page `<h3>` and the page's `<h1>` the same class, e.g. `vt-my-project`, and add one line for it at the end of section 13 in `css/style.css`.

**Change colours, fonts or spacing.** Everything is a token at the top of `css/style.css`. Section 1 is the light theme and section 2 the dark theme. Change a token once and it updates everywhere.

**Tune the motion.** In `css/style.css` (section 1): `--dur` (reveal speed) and `--stagger` (delay between blocks entering together). In `js/motion.js`: `SCROLL_SMOOTHNESS` (how long the scroll glides) and `REVEAL_SELECTORS` (which blocks animate). Visitors who turn on "reduce motion" in their OS settings get no animation at all.

**Make the headshot bigger or smaller.** Change `--headshot` in section 1 of `css/style.css`.

## Design rules

- **Colour and accessibility.** The accent colours are for fills and decoration only. Any coloured text uses the matching `-ink` token, which meets WCAG AA contrast (4.5:1) in both themes. The details are in the comment at the top of `css/style.css`.
- **Themes.** Light is the default. A short inline script in each page's `<head>` sets `data-theme` before the page is drawn, so there's no flash of the wrong theme. Keep it inline. `js/theme.js` handles the toggle and remembers the visitor's choice.
- **Writing.** Describe, don't sell. Give every number its conditions (dataset, split, hardware, baseline). Each project page states its limitations where they're known. No em dashes.

## Deploying to GitHub Pages

1. Push the repo to GitHub.
2. In the repo, go to **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. The site goes live at `https://<username>.github.io/<repo-name>/` within a minute or two.

The preview-image tags in `index.html` (`og:image`, `twitter:image`) use an absolute URL. Update it if the site lives somewhere else. For a custom domain, add a `CNAME` file containing the domain and point your DNS at GitHub Pages.

## Don't commit

- The original, uncompressed videos in `assets/wsep_assets/` (some are over GitHub's 100 MB limit). The site only uses the small web copies in `assets/wsep_assets/clips/`. These are already in `.gitignore`.
- `node_modules/`, also in `.gitignore`.
