---
title: Zero Release
kind: CI tool
summary: Semantic release automation for GitHub Actions with zero runtime dependencies. Written in Bash.
description: Zero-runtime-dependency semantic release automation for GitHub Actions, written in Bash and based on Conventional Commits.
color: strong
pattern: rings
order: 4
shelf: small
url: https://zero-release.github.io/
linkLabel: zero-release.github.io
repo: https://github.com/zero-release/zero-release
spin: Semantic releases for GitHub Actions, written in Bash.
specimen:
  type: chip
  text: zero-release --dry-run
facts:
  - label: Type
    value: CLI and GitHub Action
  - label: Stack
    value: Bash
  - label: License
    value: MIT
features:
  - title: Conventional Commits in, SemVer out
    text: It reads the commit history, works out the next version, creates the Git tag and writes the release notes.
    color: green
  - title: Nothing to install
    text: No Node packages, jq, Python or gh. It is built for release automation in CI without a runtime dependency tree.
    color: surface
  - title: Explicit configuration
    text: CLI flags, action inputs and environment variables. Inspired by semantic-release, not compatible with it.
    color: blue
  - title: Dry run and doctor
    text: See the next release decision before it happens, or check whether the repository is ready to release.
    color: coral
tags: [CI/CD, GitHub Actions, Bash, Semantic versioning]
license: MIT
language: Bash
schema:
  type: SoftwareSourceCode
---

Zero Release analyzes Conventional Commits, calculates the next SemVer version, creates Git tags, generates release notes, and runs explicit publish and notify plugins.

It ships with a composite GitHub Action, so adding it to a repository is one workflow file.
