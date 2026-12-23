# teles.dev.br

My personal site: a shelf of the projects I build, my career since 2008 and a blog.

Built with [Astro](https://astro.build). Every text on the site lives in a Markdown file under `src/content/`, so changing the site means editing Markdown, not code.

## Run it

Needs Node 22.12 or newer (`nvm use` picks the version from `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # writes the static site to dist/
npm run preview  # serves dist/ to check the real build
```

## Edit the content

| To change | Edit |
| --- | --- |
| Name, job title, hero text, footer, social links, About highlights, education | `src/content/site/profile.md` |
| A job in the career timeline | one file per job in `src/content/career/` |
| A project | one file per project in `src/content/projects/` |
| A blog post | one file per post in `src/content/blog/` |

The fields each file accepts are defined in `src/content.config.ts`. A typo or a missing field fails the build with a message that names the file and the field.

### Add a project

Create `src/content/projects/my-project.md`. The file name becomes the URL: `/projects/my-project/`.

```md
---
title: My Project
kind: Dev tool            # the small label on the tile, and the filter on /projects/
summary: One line for the tile.
color: blue               # coral | blue | green | strong | surface
order: 11                 # lower numbers come first
url: https://example.com  # optional: the live project
repo: https://github.com/teles/my-project   # optional
tags: [TypeScript, CLI]
schema:
  type: SoftwareSourceCode  # WebApplication | SoftwareApplication | SoftwareSourceCode | CreativeWork
---

The write-up, in plain Markdown.
```

Optional fields:

- `logo` (`src`, `shape`) shows the project's logo as a badge on its tile, on its page and in the cards that link to it. Put the file in `src/assets/projects/logos/`. `shape` is `mark` for a drawing with no background (it goes on a white plate), `wide` for a wordmark, or `icon` for an app icon that already has its own background.
- `pattern: dots | rings | grid | squares | stripes` draws a CSS pattern in the top right corner of the tile. Meant for projects that have no logo.
- `shelf: big | small | mini` puts the project on the home page shelf.
- `mascot` gives the project page a character: its picture goes beside the title and it gets a section with `moods` and `outfits`. `src` can be an animated WebP or GIF; `still` is the picture shown to visitors who ask for less motion.
- `screens` shows phone screenshots side by side, with `more` for the names that have no picture.
- `cards` is a row of small pictures with a name under each. Without it, the project only shows on `/projects/`.
- `spin: A short line.` adds the project to the strip game in the home page hero.
- `specimen` draws a small visual on the tile: `chip` (a code-like label), `stars`, `meter`, `park` or `boop`.
- `screenshot` (`src`, `alt`) shows an image on the tile and at the top of the project page. Put the image in `src/assets/projects/` and point to it with a relative path, such as `../../assets/projects/my-project.jpg`. Astro resizes and converts it.
- `cover` does the same for a logo or illustration, on the project page only.
- `facts`, `features`, `gallery` and `cta` add the fact tiles, feature tiles, extra screenshots and the closing banner. `pairmodoro.md` uses all of them.
- `draft: true` hides the project.

### Add a blog post

Create `src/content/blog/my-post.md`. The file name becomes the URL: `/blog/my-post/`.

```md
---
title: The title
description: One or two sentences, used in the list, in search results and when the link is shared.
date: 2026-12-22
lang: en                 # or pt-BR
tags: [Astro]
project: pairmodoro      # optional: links the post to a project page
devto: https://dev.to/teles/...   # optional: where else it is published
---

The post, in Markdown. Code blocks get syntax highlighting.
```

### Add or change a job

Each job is a file in `src/content/career/`, named `<start>-<company>.md`. The body is an optional list of highlights.

```md
---
company: Company
role: Senior Software Engineer
start: "2022-12"
end: "2024-09"    # leave out for the current job
color: green      # coral | blue | green
---

- What I did there.
```

## What the build adds

- **Structured data.** Every page carries schema.org JSON-LD generated from the same Markdown: `Person` and `WebSite` everywhere, `ProfilePage` on About, `ItemList` for the shelf, `WebApplication` / `SoftwareApplication` / `SoftwareSourceCode` / `CreativeWork` per project, `Blog` and `BlogPosting` for the blog, and `BreadcrumbList` on inner pages. The code is in `src/lib/schema.ts`.
- **JSON and text for machines.** `/api/projects.json`, `/api/posts.json` and `/api/profile.json` expose the content; `/llms.txt` maps the site in plain text; `/sitemap.xml` and `/robots.txt` are generated.
- **WebMCP tools.** In browsers that support [WebMCP](https://developer.chrome.com/docs/ai/webmcp) (a W3C Community Group draft, in Chrome behind an origin trial), the site registers tools an AI agent can call: `list_projects`, `get_project`, `list_blog_posts`, `get_blog_post`, `get_profile` and `set_theme`. The filter form on `/projects/` is also exposed as the `filter_projects` tool. Other browsers ignore all of it. The code is in `src/scripts/webmcp.ts`.

## Where things are

```
src/
  content/         all the text: site/, career/, projects/, blog/
  content.config.ts  the fields each content file accepts
  assets/          avatar and project images
  pages/           one file per route
  layouts/         the page shell: <head>, header, footer, JSON-LD
  components/      header, footer, project tile, strip game, career strip
  lib/             content helpers and the schema.org builders
  scripts/         theme switch, strip game, project filter, WebMCP tools
  styles/global.css  colors, type and every component style
  site.config.ts   site URL and analytics id
public/            files served as they are (favicon, og-image)
```

Colors come from combination 320 of Sanzo Wada's *A Dictionary of Color Combinations*: Coral Red, Sulphur Yellow, Oil Green and Light Glaucous Blue. They are CSS variables at the top of `src/styles/global.css`, with a second set for the dark theme.

## Deploy

Pushing to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/publish.yml`). The domain comes from the `CNAME` file.
