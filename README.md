# Radhesh Shrestha, portfolio

Personal website of Er. Radhesh Shrestha, structural design engineer and team manager at Aron Engineering Pvt. Ltd., with an M.Sc. in Earthquake Engineering.

Live at https://stha-radhesh2955.github.io/radheshshresthaportfolio/

A static site in plain HTML, CSS and JavaScript, with no build step.

## Structure

```
index.html          all page content
css/style.css       styles
js/main.js          project filter, section highlighting, sketch animation
assets/profile.jpg  portrait
assets/favicon.svg  browser tab icon
```

## Editing content

All text is in `index.html`, section by section.

- **Add a project:** copy one `<li>` inside `<ol class="projects">`. Set `data-r="us"` or `data-r="np"` so the filter puts it under United States or Nepal.
- **Change the photo:** replace `assets/profile.jpg` with another portrait, ideally 3:4 and about 1000 px wide.

## Run locally

Open `index.html` in a browser.

## Hosting

GitHub Pages serves the root of the `main` branch. A push to `main` updates the live site within a minute or two.
