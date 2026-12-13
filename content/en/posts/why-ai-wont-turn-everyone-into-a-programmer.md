---
title: "Why AI Won't Turn Everyone Into a Programmer"
date: 2026-12-13T14:55:00+01:00
description: "Removing syntax won't make everyone a programmer. Temperament, the curse of knowledge, token maxxers, and the joy filter keep builders and users apart."
lede: "Removing syntax will not turn non-programmers into software engineers, and burning millions of tokens a day does not mean software development is \"solved.\" Between human temperament, the curse of knowledge, status-chasing evangelists, and the simple desire to avoid joyless work, the divide between builders and users is here to stay."
translationKey: "why-ai-wont-turn-everyone-into-a-programmer"
aiAssisted: true
tags:
  - "ai"
  - "programming"
  - "vibe-coding"
  - "society"
---

One of the most popular predictions of the AI era is that software development is about to follow the path of the automobile. Horse-drawn carriages were replaced by cars, the story goes, and suddenly everyone became a driver. Remove the barrier of programming languages, let people describe what they want in plain English, and everyone becomes a developer — leaving traditional programmers unemployed and unemployable.

It is a neat analogy, and it misses the point in almost every direction.

## Drivers, mechanics, and the wrong half of the analogy

Historically, cars did create millions of new drivers — far more people ended up behind a steering wheel than ever owned or drove a carriage. That happened because automotive engineering eventually hid the brutal mechanics behind a standardized interface: a wheel, two pedals, and an automatic transmission. A few weeks of driving school was enough to operate the machine safely.

What did not happen is that those millions of drivers became mechanics, chassis designers, or traffic engineers. They became operators of a constrained machine.

Software is no different. Operating a tool and engineering one are two completely different activities, and the gap between them goes deeper than mechanics. It is rooted in temperament and training. People who do not have the inclination to think in systems — and who have no interest in going through the equivalent of driving school to learn them — will not suddenly start producing reliable software just because the keyboard shortcut changed from Python to English.

## Specification is still programming

The assumption behind "everyone will code" is that syntax was the real barrier. That mistakes typing for thinking.

Human language works well in everyday life precisely because it is fuzzy, contextual, and full of unstated assumptions. Software is the exact opposite: it is ruthless about ambiguity. To build anything beyond a throwaway demo, someone has to think through state transitions, edge cases, failure modes, permission boundaries, and data integrity. Most people do not want to think that way, and they lose patience the moment an AI starts asking clarifying questions or quietly guessing wrong.

Worse, software hides its failures in a way cars never do:

- **Driving gives immediate physical feedback.** Misjudge a turn or miss a shift, and you stall in an intersection or hit a curb within seconds. You know immediately that you failed.
- **Software fails silently.** Bad architecture, race conditions, N+1 queries, silent data corruption, and gaping security holes look completely identical to clean engineering on Day 1. The UI renders, the button clicks, and the happy path works.

Without the underlying mental models — how networks fail, how state drifts, how authentication gets bypassed — a non-programmer has no way to audit what an agent just generated. You cannot prompt an AI to fix a class of bugs you do not know exists.

## The curse of knowledge and the invisible wall

Part of why this myth spreads so easily is a well-documented cognitive bias inside the industry itself: the curse of knowledge (and its close cousin, the expert blind spot). Once you understand a domain deeply, your brain loses the ability to accurately reconstruct what it feels like not to understand it.

Experienced engineers look at modern coding agents, spin up a working service in an afternoon, and conclude that "anyone can do this now." In doing so, they completely erase the years of trial and error, education, broken deployments, and sleepless nights that built their intuition. They forget that they know what to ask the agent, when to reject its output, and where the landmines are buried precisely because of those years.

The entry barrier to the professional IT market — once you move past static websites and basic e-shops — is still remarkably steep. Production systems live in a world of database migrations, identity brokering, concurrency, observability, backups, and security boundaries. AI compresses the time it takes a skilled engineer to cross that terrain. It does not flatten the mountain for someone standing at the base without a map.

## The token maxxers and the illusion of a "solved" profession

If the curse of knowledge explains why some veterans underestimate the barrier, a much louder group explains why the "programmers are obsolete" narrative dominates social feeds: the token maxxers.

Every time a shiny new technology arrives, it attracts an evangelist class that turns early adoption into a contest for moral and intellectual dominance. We saw it with every previous hype cycle, and we are seeing it again now. The token maxxers spend their entire days orchestrating agents, bragging about their monthly API bills, and shipping a new app or micro-SaaS every weekend. Because many of them are terrible at sales, distribution, and understanding real market pain, they end up sitting on mountains of generated software with zero paying customers.

When nobody is buying what you built, preaching the revolution becomes the next best source of validation. Broadcasting that traditional engineering is dead — and that anyone skeptical of the hype is a stubborn dinosaur — is an easy way to claim the high ground without ever having to prove your software survives contact with real users.

What makes this cycle genuinely tricky to read, though, is that AI is not a gimmick. Unlike empty past fads, coding agents produce real, tangible value. The demos actually work. The prototypes actually run. When you combine undeniable, visible output with a hyper-vocal subculture aggressively equating token volume with mastery, it creates a powerful optical illusion: that software development has been "solved," and that professional programmers are on a short countdown to becoming unemployed and unemployable.

In reality, generating ten unmaintained apps that nobody uses proves that typing code has become cheap. It says nothing about solving the hard parts of engineering — or building something people actually rely on.

## The joy filter (or why "laziness" wins)

Even if we set aside temperament, production complexity, and internet bravado, there is a much simpler human reality that most tech predictions overlook: people do not want to do work that brings them no joy.

You could call it laziness, though it is really something far more rational than not wanting to do anything at all. It is a refusal to spend your limited time on tasks you dislike when you can afford to pay someone else to handle them.

We already ran a twenty-year global experiment on this with YouTube. Free tutorials, cheap tools, and online manuals made basic plumbing, car maintenance, cooking from scratch, tailoring, and home renovation accessible to almost any reasonably capable adult. Yet restaurants are full, mechanics are booked weeks ahead, and people gladly pay strangers to assemble flat-pack furniture. Capability was never the bottleneck. Joy was.

Technologists and token maxxers constantly project their own psychology onto the rest of the world. If you love tinkering, automating annoyances, and burning tokens at midnight, coding agents feel like a superpower. If you are a dentist, a logistics manager, or a small business owner, prompting, testing, and debugging your own custom scheduling app is not empowerment — it is an unpaid second job.

And the small hit of novelty a non-programmer gets from generating an app on Day 1 evaporates the moment something breaks on Day 2. When people pay a monthly fee for boring SaaS or hire a specialist, they are not really paying for lines of code. They are buying two things DIY AI tools do not give you: the right not to care how it works, and someone else to hold responsible when it fails.

## Excel, not the automobile

If we want a historical parallel that actually predicts where this goes, spreadsheets are far more accurate than cars.

When VisiCalc and Excel arrived, they genuinely put programming power into the hands of millions of non-programmers. Accountants, analysts, and managers started writing formulas, conditionals, and lookups. They did not become software engineers, and they did not make software engineers unemployable. Instead, they created a massive layer of informal, personal, and departmental software — much of it genuinely useful, and much of it notoriously fragile until it grew too complex, broke silently, and had to be handed over to real engineers to rebuild properly.

AI is Excel scaled up to general-purpose applications. The total volume of code in the world will explode, token maxxers will keep filling the internet with half-finished projects, and a smaller group of high-agency engineers who actually enjoy the craft — and understand what happens after Day 1 — will become dramatically more productive.

Everyone else will keep doing what humans have always done: happily paying someone else to deal with the parts of life they have no interest in doing themselves, completely indifferent to whether a human or an agent wrote the code behind the curtain.
