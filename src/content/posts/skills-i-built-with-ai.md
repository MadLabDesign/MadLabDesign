---
title: The AI skills I built to test my work and keep me learning
date: 2026-12-17T09:00:00+02:00
summary: Two small Claude skills I built and now give away. One writes a QA checklist for every branch. The other quizzes me each morning on the code I'm working on.
tags: AI, QA, learning, Claude
---

Using AI to write code is the easy part. The harder question is what you build around it: how you check the work, and how you make sure you keep getting better while a machine does more of the typing.

I ended up building two small tools for that. Both are Claude "skills" (a skill is a plain text file that teaches Claude how to do one job the way you want it done). One helps me and my QA testers check work. The other tests me every morning. Both are free on the [Freebies page](/freebies).

## The QA checklist: a handover that actually helps

When I finish a piece of work, the next person to touch it is usually a QA tester. They didn't write the code and they don't want to read a diff. They want to know one thing: what do I click, and what should I see?

Writing that by hand is slow, so it tends to get skipped or squeezed into a rushed "please test the thing". The `/qa-checklist` skill does it for me. It compares my branch with the base branch, reads the whole change, and turns it into a checklist a human can work through:

- **Plain language.** Every item is something a tester can see or do, with the expected result. "The badge does not appear on the Sale page", not "the flag is now false".
- **Grouped by what the user sees**, not by file, so it matches how a tester thinks.
- **The awkward bits included.** Edge cases, empty states, mobile and tablet layouts, keyboard use, and a regression section for anything that was refactored or shared.
- **Judgement calls flagged.** Where the code makes a product decision, it marks it "confirm with the product owner" instead of pretending it's settled.
- **A test data tip** at the end, because a tester who only ever sees empty states hasn't tested much.

I use it two ways. First, as the handover: the checklist goes to QA with the work, so they start with a plan instead of a guess. Second, on myself. Before I hand anything over, I work through the checklist like a tester would. It's a surprisingly good way to catch the thing I was sure I'd handled.

## Code Dojo: a kata every morning

The second one is closer to my heart. If AI writes a good share of the first draft, there's a real risk: you ship code you can't fully explain, and you stop sharpening the skills that got you here. I wrote about the first half of that in [AI writes more of the code now. I still own every line.](/blog/ai-on-the-team) Code Dojo is my answer to the second half.

Every weekday morning, it gives me a short kata (a bit of practice) built from the work I'm actually doing. Here's what it does:

- **One concept, one example.** A short lesson on a single idea, with a code example, based on my recent work when Claude can see it (GitHub, Sentry and Jira, if connected) or on a fresh tutorial when it can't.
- **At least four questions.** Multiple choice, so it takes minutes, not an hour. Each one has a hint.
- **An AI tutor when I'm stuck.** Every question has an "I'm stuck, explain it" button that opens a tutor right in the page, so a wrong answer turns into a proper explanation.
- **A progress dashboard.** XP, belts from white to black, weekday streaks, a 12-week training calendar, accuracy for each track, and a list of weak spots.
- **Weak spots come back.** If I keep missing something, future lessons circle back to it until it sticks.
- **Private to me.** Your lessons and scores belong to you. It's told never to copy secrets, tokens, internal URLs or customer details into a lesson, so it teaches from the pattern, not the data.

The effect is simple. Because the questions come from what I'm building, I'm tested on code I need to understand, and "can I explain this?" becomes a daily habit instead of a good intention. The belts and streaks help too. A streak is a surprisingly effective reason to show up on a Tuesday.

## Why I'm giving them away

Neither skill is clever. They're careful instructions, written down once, that Claude follows every time. That is exactly why they work: the value is in the process, and a process is easy to share.

You can download both from the [Freebies page](/freebies), along with two more I built: a PR writer and an accessibility audit. Each one is a small ZIP with a README. Unzip it, point Claude Code at it, and run the command. The Code Dojo needs Claude with artifacts, because it builds your private dojo page there.

If you build your own, start with a job you keep doing badly, or keep skipping. Write down how you'd want it done. Then let the AI do it the same way every time, and keep the thinking for yourself.
