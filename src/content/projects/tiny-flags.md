---
title: Tiny Flags
kind: Tailwind plugin
summary: The flags of the world for Tailwind CSS, drawn only with CSS.
description: A Tailwind CSS v4 plugin with 249 flags of the world in small sizes, drawn only with CSS. No images, no emoji, no fonts.
color: strong
logo:
  src: ../../assets/projects/logos/tiny-flags.svg
  shape: mark
order: 13
url: https://teles.dev.br/tailwindcss-tiny-flags/
linkLabel: Playground
repo: https://github.com/teles/tailwindcss-tiny-flags
links:
  - label: npm
    url: https://www.npmjs.com/package/tailwindcss-tiny-flags
cover:
  src: ../../assets/projects/covers/tiny-flags.png
  alt: All 249 flags, side by side
tags: [Tailwind CSS, CSS, Flags, TypeScript, npm]
license: MIT
language: TypeScript
schema:
  type: SoftwareSourceCode
---

```html
<i class="flag-br"></i> Brazil
```

- **249 flags**, by their official ISO 3166-1 alpha-2 code.
- **One empty element** for each flag, with no request to the network.
- **As big as your text**, or as any `h-*` you give it. They are made for up to about 32 pixels tall.
- **You only ship what you use.** Tailwind writes the CSS of the flags it finds in your code, and nothing else.
- **The same on every system.** Flag emoji show up as two letters on Windows.

### Install

```bash
npm install -D tailwindcss-tiny-flags
```

Then add it to your CSS, after Tailwind:

```css
@import "tailwindcss";
@plugin "tailwindcss-tiny-flags";
```
