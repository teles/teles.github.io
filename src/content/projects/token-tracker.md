---
title: Token Tracker
kind: App
summary: Track token quota usage across billing cycles and see whether it will last until reset.
description: A web app to monitor token quota usage across billing cycles. Register cumulative daily consumption, plan future on and off days, and predict whether your quota will last until reset.
color: strong
logo:
  src: ../../assets/projects/logos/token-tracker.svg
  shape: icon
order: 9
shelf: mini
url: https://token-tracker.pages.dev
linkLabel: token-tracker.pages.dev
repo: https://github.com/teles/token-tracker
specimen:
  type: meter
facts:
  - label: Type
    value: Web app, installable (PWA)
  - label: Stack
    value: Vue 3, TypeScript, Tailwind CSS
  - label: Languages
    value: English, Portuguese
features:
  - title: Daily usage
    text: Register cumulative consumption per day and keep the history of measurements.
    color: blue
  - title: Plan ahead
    text: Mark future days on or off and see the effect on the forecast.
    color: surface
  - title: Projection
    text: Risk, pace, safe daily budget and the estimated day the quota runs out.
    color: coral
  - title: Your data stays local
    text: Import and export for backup. It works offline as an installed app.
    color: green
tags: [Vue, TypeScript, PWA]
language: TypeScript
schema:
  type: WebApplication
  category: UtilitiesApplication
  free: true
---

Token Tracker answers one question: at this pace, will the quota last until it resets? It keeps several accounts, each with a monthly or weekly cycle, and turns the numbers you type in into a forecast.
