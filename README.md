# Radhesh Shrestha, portfolio

Personal website of Er. Radhesh Shrestha, structural design engineer and team manager at Aron Engineering Pvt. Ltd., with an M.Sc. in Earthquake Engineering.

Live at https://stha-radhesh2955.github.io/radheshshresthaportfolio/

A static site in plain HTML, CSS and JavaScript, with no build step.

## Structure

```
index.html          all page content
css/style.css       styles
js/main.js          project filter, section highlighting, sketch animation
assets/avatar.jpg   circular sidebar portrait (square crop)
assets/profile.jpg  full photo, used as the link-preview image
assets/favicon.svg  browser tab icon
```

## Editing content

All text is in `index.html`, section by section.

- **Add a project:** copy one `<li>` inside `<ol class="projects">`. Set `data-r="us"` or `data-r="np"` so the filter puts it under United States or Nepal.
- **Change the photo:** replace `assets/avatar.jpg` with a square head-and-shoulders crop (about 480 x 480 px). `assets/profile.jpg` is the full photo used when the link is shared.

## Run locally

Open `index.html` in a browser.

## Hosting

GitHub Pages serves the root of the `main` branch. A push to `main` updates the live site within a minute or two.
