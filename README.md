# lantonshen.github.io

Yang Shen's professional homepage, served by GitHub Pages at https://lantonshen.github.io

Plain HTML, CSS and a few lines of JavaScript, with no build step:

- `index.html`: all the text, with a comment marking each tab
- `assets/style.css`: colours (listed at the top) and layout
- `assets/tabs.js`: switches between tabs
- `images/`: photos

## Adding photos

Save a photo in `images/` with one of these exact names (lowercase, `.jpg`) and it replaces its placeholder:

- `images/profile.jpg`
- `images/pub-california-30.jpg`
- `images/pub-exploratory-analysis.jpg`
- `images/pub-harmonized-dataset.jpg`
- `images/research-whole-life-carbon.jpg`
- `images/research-ai-lca.jpg`
- `images/research-urban-energy.jpg`
- `images/research-energy-structure.jpg`
- `images/research-computer-vision.jpg`
- `images/pub-material-use.jpg`
- `images/pub-coastal-texas.jpg`
- `images/pub-energy-structure.jpg`
- `images/pub-multi-task-learning.jpg`
- `images/pub-optimization.jpg`
- `images/pub-simbuild.jpg`
- `images/pub-fatigue-crack.jpg`
- `images/pub-california-report.jpg`
- `images/pub-california-takeaways.jpg`
- `images/pub-cable-stayed.jpg`
- `images/beyond-1.jpg`
- `images/beyond-2.jpg`
- `images/beyond-3.jpg`
- `images/beyond-4.jpg`
- `images/beyond-5.jpg`
- `images/beyond-6.jpg`

## Adding a publication

1. In `index.html`, find `<h2>Journal papers</h2>`. Paste this block directly below it, so the newest paper comes first:

```html
    <article class="item pub">
      <figure class="photo"><img src="images/pub-SHORT-NAME.jpg" alt="" onerror="this.remove()"></figure>
      <div><h3><a href="https://doi.org/YOUR-DOI">PAPER TITLE</a></h3><p class="meta"><b>Y. Shen</b>, A. Coauthor, B. Coauthor</p><p class="tags"><span class="tag">JOURNAL NAME, YEAR</span><a href="https://doi.org/YOUR-DOI">Paper</a></p></div>
    </article>
```

2. Replace the words in capitals. The DOI appears twice.
3. Optional: save a figure as `images/pub-SHORT-NAME.jpg`.
4. Optional: to announce it, find `<h2>News</h2>` and add this as the first line after `<ul>`:

```html
    <li><span class="tag">MONTH YEAR</span><p><a href="https://doi.org/YOUR-DOI">New paper</a> on TOPIC, in JOURNAL NAME.</p></li>
```

If a paper moves from "Under review" to published, delete its old block from that section.
