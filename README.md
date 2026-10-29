# Arduino Component Guide

A course website for Arduino sensors and components. Every component gets its own page with **Description**, **Pinout**, **Wiring**, and **Example Code** sections. Pages are written in Markdown, and code blocks get a one-click **Copy** button automatically.

Built with [Jekyll](https://jekyllrb.com/) and deployed to GitHub Pages by GitHub Actions.

---

## How content is organized

The folder tree under `components/` is the site's hierarchy:

```
components/
├── environmental-sensing/          ← group      (index.md: layout: group)
│   ├── atmosphere/                 ← category   (index.md: layout: category)
│   │   ├── gas-sensors/            ← component
│   │   │   ├── index.md
│   │   │   └── images/
│   │   └── …
│   └── …
├── getting-started/                ← category with no group (pages listed directly)
└── common-components/              ← category with no group
```

Groups, categories, and components all appear automatically in the sidebar, on the home page, on **All Components**, and in search.

## Adding content

### Add a component

1. Copy [`_templates/component-template.md`](_templates/component-template.md) to a new folder inside its category:

   ```
   components/motion-and-position/proximity-and-presence/ir-sensor/index.md
   ```

2. Put that component's images next to it:

   ```
   components/motion-and-position/proximity-and-presence/ir-sensor/images/wiring.png
   ```

3. Fill in the front matter (`title`, `category`, `summary`, …) and write the sections.

### Add a category

Create a folder with an `index.md`, inside a group folder (or directly in `components/` for a standalone section):

```yaml
---
layout: category
title: Temperature
category: temperature            # component pages use this value in their `category:`
group: environmental-sensing     # optional: the `group:` of the parent group
icon: wind                       # any file name from _includes/icons/ (without .html)
color: "#10b981"                 # accent color
order: 5                         # position within its group
description: Measure air, water, and surface temperature.
---
```

Add `item_label: guide` to make a category count its pages as "guides" instead of "components" (used by Getting Started).

### Add a group

```yaml
---
layout: group
title: Power
group: power                     # categories point here with `group: power`
icon: plug
color: "#0ea5e9"
order: 5                         # position on the home page and sidebar
description: Batteries, regulators, and power supplies.
---
```

### Writing a page

Each `## Heading` becomes its own card. Headings containing **Description**/**About**, **Pinout**, **Wiring**, or **Code** get matching icons; any other heading gets a generic one. A `###` heading stays inside its parent card.

| You want                | Write this |
| ----------------------- | ---------- |
| An image with a caption | `{% include figure.html src="images/wiring.png" caption="..." caption_prefix="Fig 1:" %}` |
| A narrower image        | add `width="60%"` (or `size="small"` / `size="medium"`) |
| Link the caption to a source | add `link="https://..."` |
| A plain image           | `![Alt text](images/photo.jpg)` |
| A warning / note box    | put `{: .callout-warning }` or `{: .callout-note }` on the line after a paragraph |
| A tip / warning box (alternative) | `{% include callout.html type="tip" content="..." %}` (types: `note`, `tip`, `warning`) |
| Arduino code            | a fenced block starting with ` ```arduino ` |
| Filename + Download button | put `{: data-filename="sketch.ino"}` on the line right after the closing ` ``` ` |
| Hide line numbers       | put `{: data-line-numbers="false"}` after the closing ` ``` ` |

Every image in a page can be clicked to view it full screen.

---

## Running it locally

You need Ruby 3.x and Bundler.

```bash
bundle install
```

```bash
bundle exec jekyll serve --livereload
```

Then open <http://localhost:4000>.

## Publishing on GitHub Pages

1. Push this repository to GitHub.
2. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` now builds and deploys the site (see [`.github/workflows/pages.yml`](.github/workflows/pages.yml)). The site's base URL is set automatically.

Optionally, set `repo_url` in [`_config.yml`](_config.yml) to show a GitHub link in the header and an **Edit this page** link on each component.

> The site uses a small plugin (`_plugins/arduino_lexer.rb`) to highlight Arduino code, so it must be built by the Actions workflow, not the classic "Deploy from a branch" option.

---

## Project structure

```
├── _config.yml               Site settings (title, course name, repo link)
├── index.md                  Home page
├── search.json               Search index (generated)
├── components/
│   ├── index.md              "All Components" page
│   └── <group>/
│       ├── index.md          Group page + its icon, color, description
│       └── <category>/
│           ├── index.md      Category page
│           └── <component>/
│               ├── index.md  The component page (Markdown)
│               └── images/   That component's images
├── _templates/               Copy-paste starting points (not published)
├── _layouts/                 Page templates
│   ├── default.html          HTML shell (head, header, footer)
│   ├── home.html             Landing page
│   ├── docs.html             Sidebar + content shell
│   ├── catalog.html          All Components page
│   ├── group.html            Group page
│   ├── category.html         Category page
│   └── component.html        Component page (splits sections into cards)
├── _includes/                Reusable pieces (header, sidebar, cards, figure, callout, icons/)
├── _data/navigation.yml      Top navigation links
├── _sass/                    Styles, one partial per piece
│   ├── abstracts/            Breakpoints and mixins
│   ├── base/                 Colors/theme tokens, reset, typography
│   ├── layout/               Header, sidebar, docs grid, footer
│   ├── components/           Cards, code blocks, figures, search, TOC…
│   ├── pages/                Home and catalog page styles
│   └── utilities/            Animations and reduced-motion handling
├── assets/
│   ├── css/main.scss         Imports every Sass partial
│   └── js/
│       ├── main.js           Starts each feature module
│       └── modules/          code-blocks, search, toc, theme, lightbox, reveal…
└── _plugins/arduino_lexer.rb ```arduino syntax highlighting
```

To change colors or fonts, edit [`_sass/base/_tokens.scss`](_sass/base/_tokens.scss).
