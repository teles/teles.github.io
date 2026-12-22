---
title: Visual CSP
kind: Dev tool
summary: A visual editor for Content Security Policy headers, with real-time security evaluation.
description: A visual editor for Content Security Policy (CSP) headers with real-time security evaluation, templates and shareable configurations.
color: blue
logo:
  src: ../../assets/projects/logos/visual-csp.svg
  shape: icon
order: 3
shelf: small
url: https://visual-csp.pages.dev
linkLabel: visual-csp.pages.dev
repo: https://github.com/teles/visual-csp
spin: A visual editor for Content Security Policy headers.
specimen:
  type: chip
  text: "script-src 'self'"
facts:
  - label: Type
    value: Web app
  - label: Stack
    value: TypeScript
  - label: License
    value: MIT
features:
  - title: Security evaluation
    text: Real-time analysis of the policy, powered by Google's CSP Evaluator.
    color: blue
  - title: URL tester
    text: Check whether the browser would load a URL and, if it is blocked, get the exact change that allows it.
    color: surface
  - title: Templates
    text: "Ready-made policies for common cases: strict, basic, single-page app and more."
    color: green
  - title: Shareable links
    text: The whole configuration lives in a compressed URL, so a policy can be sent as a link.
    color: surface
  - title: Reports
    text: Export a detailed security report as JSON.
    color: coral
tags: [Security, CSP, TypeScript]
license: MIT
language: TypeScript
schema:
  type: WebApplication
  category: DeveloperApplication
  free: true
---

Content Security Policy headers are easy to get wrong and hard to read. Visual CSP is an editor for them: you build the policy directive by directive, and it tells you in real time how safe the result is.

Directive names and values are validated as you type, and the finished header is one click away from your clipboard.
