# Radhesh Shrestha — Portfolio

Personal portfolio website of **Er. Radhesh Shrestha**, Structural Design Engineer and Team Manager at Aron Engineering Pvt. Ltd., with an M.Sc. in Earthquake Engineering.

A static site — plain HTML, CSS and JavaScript, with no build step.

## Structure

```
index.html        page content
css/style.css     styles (dark blueprint theme)
js/main.js        experience, projects, education and skills data + interactions
assets/           favicon and images
```

## Editing content

Most content lives in arrays at the top of `js/main.js`:

- `jobs` — experience timeline
- `projects` — project cards (`r: 'us'` or `r: 'np'` sets the filter)
- `edu`, `kit`, `train`, `lang` — education, software, training, languages

The intro text, research and contact details are in `index.html`.

## Adding a photo

Put a square photo at `assets/profile.jpg`, then in `index.html` replace

```html
<div class="mono-av" aria-hidden="true">RS</div>
```

with

```html
<img class="mono-av" src="assets/profile.jpg" alt="Radhesh Shrestha">
```

and add `object-fit:cover;` to the `.mono-av` rule in `css/style.css`.

## Run locally

Open `index.html` in a browser.

## Hosting

Served with GitHub Pages from the `main` branch root.
