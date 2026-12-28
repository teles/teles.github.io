---
title: Colorful Stripes
kind: Tailwind plugin
summary: Striped backgrounds for Tailwind CSS, with as many colors as you like.
description: A Tailwind CSS v4 plugin for striped backgrounds, with as many colors as you like, at any width and any angle.
color: coral
logo:
  src: ../../assets/projects/logos/colorful-stripes.svg
  shape: icon
order: 12
url: https://teles.dev.br/tailwindcss-colorful-stripes/
linkLabel: Playground
repo: https://github.com/teles/tailwindcss-colorful-stripes
links:
  - label: npm
    url: https://www.npmjs.com/package/tailwindcss-colorful-stripes
cover:
  src: ../../assets/projects/covers/colorful-stripes.png
  alt: Colorful Stripes, written in red, yellow and green stripes
gallery:
  - src: ../../assets/projects/colorful-stripes/awning.png
    alt: Wide vertical stripes in red and white
    caption: Awning
  - src: ../../assets/projects/colorful-stripes/rainbow.png
    alt: Horizontal stripes in the colors of the rainbow
    caption: Rainbow
  - src: ../../assets/projects/colorful-stripes/deck-chair.png
    alt: Vertical stripes of different widths in blue and cream
    caption: Deck chair
tags: [Tailwind CSS, CSS, TypeScript, npm]
license: MIT
language: TypeScript
schema:
  type: SoftwareSourceCode
---

```html
<div class="stripes-[red-500,amber-400,teal-600] stripes-w-4 stripes-45"></div>
```

- **Any number of colors**, from your theme or from CSS.
- **Any width**, shared by all the stripes or different for each one.
- **Transparent gaps** between the stripes, to let the background through.
- **Any angle**, repeating or just once.
- **Only CSS**: a gradient, with no JavaScript in the browser and no images.

### Install

```bash
npm install -D tailwindcss-colorful-stripes
```

Then add it to your CSS, after Tailwind:

```css
@import "tailwindcss";
@plugin "tailwindcss-colorful-stripes";
```
