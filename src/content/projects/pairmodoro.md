---
title: Pairmodoro
kind: App
summary: Group pomodoro on one shared clock. Rooms by link for 2 to 8 people, no sign-up.
description: Group pomodoro on one shared clock. Share a link and focus together, no sign-up.
color: coral
logo:
  src: ../../assets/projects/logos/pairmodoro.svg
  shape: mark
order: 1
shelf: big
url: https://pairmodoro.com
linkLabel: pairmodoro.com
repo: https://github.com/teles/pairmodoro
spin: Group pomodoro on one shared clock.
screenshot:
  src: ../../assets/projects/pairmodoro-focus.jpg
  alt: "A Pairmodoro room during focus: one timer for everyone and the task of each person"
  position: 26% 50%
facts:
  - label: Type
    value: Web app, installable (PWA)
  - label: Stack
    value: TypeScript on Cloudflare Workers
  - label: Languages
    value: English, Portuguese, Spanish
  - label: License
    value: MIT
bodyTitle: Why it exists
features:
  - title: One clock for everyone
    text: The server owns the time, so every screen shows the same second, and a reload lands back on it.
    color: blue
  - title: Chat only on breaks
    text: Tasks stay in view while everyone works. Focus stays quiet; the break is for talking.
    color: surface
  - title: A cooperative harvest
    text: Each focus done together adds one tomato per person to the room's basket. No leaderboards, no per-person totals.
    color: green
  - title: Short or long sessions
    text: 1 × 25 min focus (30 min), or 4 × 25 min with breaks (2 h 10).
    color: strong
  - title: Ambient sound
    text: Lo-fi, rain, café or brown noise.
    color: surface
  - title: No accounts, no ads
    text: No third-party scripts either. The room link is the key.
    color: coral
gallery:
  - src: ../../assets/projects/pairmodoro-break.jpg
    alt: "Pairmodoro during a break: the countdown to the next focus"
    caption: The break counts down to the next focus, which starts on its own.
  - src: ../../assets/projects/pairmodoro-summary.jpg
    alt: "Pairmodoro session summary: two cycles of group focus and eight tomatoes picked"
    caption: "The summary: cycles, minutes of group focus and the tomatoes the room picked."
cta:
  title: Three minutes, no sign-up.
  text: A 3-minute session with three simulated teammates, entirely in your browser.
  links:
    - label: Try the demo
      url: https://pairmodoro.com/demo
    - label: Watch the video
      url: https://youtu.be/LuWeuuZGGxs
tags: [Pomodoro, Productivity, PWA, TypeScript, Cloudflare Workers]
license: MIT
language: TypeScript
schema:
  type: WebApplication
  category: ProductivityApplication
  free: true
---

Pomodoro timers are personal, but focusing next to other people helps. Pairmodoro is a shared pomodoro: the whole group is on the same timer, sees what the others are working on and only talks on breaks.

Someone creates a room and shares the link, and 2 to 8 people focus on the same timer. During focus everyone's task is on screen and the chat is read-only. The break opens the chat and asks how the focus went. At the end, the room shows what each person did.
