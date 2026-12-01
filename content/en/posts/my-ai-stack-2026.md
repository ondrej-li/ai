---
title: "My AI Stack in 2026"
date: 2026-12-01T13:00:00+01:00
description: "My 2026 AI developer stack — coding agents, pricing, a €12.69 Hetzner VPS, how I build web and Apple apps, and the agent that maintains the server."
translationKey: "my-ai-stack-2026"
tags:
  - "ai"
  - "agents"
  - "tooling"
  - "vps"
---

This is my AI developer stack in 2026 — including what it costs and how it holds up in practice.

## How I generate code

- **Claude Code ($200/month):** My workhorse for serious work. It is expensive, but brutally productive. It is a much better programmer than I am and rarely needs my input. The only catch, as I already mentioned, is the price — you need to pay $200 a month to do anything meaningful with it.
- **Antigravity ($10/month on a Black Friday offer):** Roughly the same performance — maybe slightly behind, yet still on par with Claude Opus and arguably close to Fable — for a fraction of the price. For $10 a month, I get not only Antigravity with generous limits that reset routinely, but also Gemini CLI, NotebookLM, plenty of cloud storage, Flow, and much, much more.
- **DeepSeek (fallback):** Whenever I run out of tokens, I fall back on DeepSeek. It is ridiculously cheap, yet still on par with Claude Opus — at least for coding. And of course, DeepSeek plugs straight into Claude Code, so I keep the same harness.

## Where I generate code

I currently run a VPS with 8 GB RAM and a 40 GB SSD from Hetzner for €12.69 a month — backups and virtually unlimited ingress/egress included. It lets me keep agents running 24/7 while keeping costs reasonable. In fact, that is where I am writing this post right now: `vim` on the VPS inside `tmux`.

The box runs Debian with all the developer tools I actually need — except Xcode for my iOS and macOS apps, which brings me to the next part.

## How I build my apps

My apps fall into two categories:

- **Web apps:** Built directly on the VPS. No Docker, no heavy CI — just the server and standard tooling.
- **iOS and macOS apps:** Since the VPS runs Debian, I cannot build Apple apps on it, so I use GitHub Actions runners instead. Open-source projects get unlimited free CI runners and can deploy straight to App Store Connect and publish `.dmg` installers on GitHub. Private projects are paid, though there is a free quota as well.

## The bonus

I also have an agent looking after the VPS itself. It monitors the box, handles routine maintenance, and listens on an email server so I have an easy way to talk to it. I get a digest twice a day to stay in the loop and do not have to worry about anything else.

And that is pretty much it. Whenever I still need to do something by hand, I reach for `vim`, `git` for version control, and `zsh` with all the trimmings on the command line.
