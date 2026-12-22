---
title: new-branch
kind: Git tool
summary: Generate and create standardized git branch names from a pattern.
description: A composable CLI to generate and create standardized Git branch names using a pattern and a transform pipeline.
color: green
logo:
  src: ../../assets/projects/logos/new-branch.svg
  shape: mark
order: 5
shelf: small
url: https://teles.github.io/new-branch/
linkLabel: new-branch docs
repo: https://github.com/teles/new-branch
links:
  - label: npm
    url: https://www.npmjs.com/package/new-branch
spin: Standardized git branch names from a pattern.
specimen:
  type: chip
  text: feat/add-login-page
facts:
  - label: Type
    value: Command-line tool
  - label: Stack
    value: TypeScript
  - label: Install
    value: npx new-branch
  - label: License
    value: MIT
tags: [Git, CLI, TypeScript, npm]
license: MIT
language: TypeScript
schema:
  type: SoftwareSourceCode
---

Every team has a branch naming convention and nobody remembers it. new-branch turns the convention into a pattern: give it a type, a title and a ticket id, and it builds the name and creates the branch.

```bash
npx new-branch --type feat --title "Add login page" --id PROJ-123 --create
```

The pattern lives in a `.newbranchrc.json` file, which `npx new-branch init` writes for you.
