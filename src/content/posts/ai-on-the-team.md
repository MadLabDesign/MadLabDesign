---
title: AI writes more of the code now. I still own every line.
date: 2026-12-16T15:00:00+02:00
summary: AI made the typing faster, not the thinking optional. How planning, written rules and hard review keep AI-assisted code from turning into a mess.
tags: AI, code review, process
case: onedayonly-frontend-architecture
---

A year ago, most of my day was spent writing code. Today, a good share of the first draft comes from an AI assistant. That sounds like the developer's job got smaller. In practice it got bigger, and it moved.

The typing is faster. The thinking isn't optional. Someone still has to decide what gets built, make sure it fits the project, and understand it well enough to fix it when it breaks. That someone is still the developer.

## Planning matters more, not less

AI is very good at answering the question you asked. It is not good at noticing you asked the wrong one. So the work before any code is written matters more than ever.

When a new feature comes in, I still start the same way: understand the spec, investigate how to achieve it, and work out what logic and code changes it needs. If it touches payments, data or another team's system, those people are involved from the start. Then I break the work into small increments that can each be built, tested and added to the project on their own, and map them to the deadline.

The difference now is that each increment doubles as a well-scoped prompt. A small, clear task gets a small, clear answer. A vague one gets a confident pile of code you didn't ask for.

## Set the rules before you hand over the keyboard

Left alone, an AI assistant will happily add a new library, switch styling approaches halfway through a file, or invent a pattern your codebase has never used. Each choice might be reasonable on its own. Together, they turn a tidy project into five projects wearing one trench coat.

So we give it rules, written down in the repository where it reads them every time:

- **The stack is fixed.** Use the languages, frameworks and libraries already in the project. No new dependencies without a human decision.
- **Follow the existing patterns.** Folder structure, naming, state management and styling match what is already there. Point it at a real example file to copy.
- **Stay in scope.** Build the increment that was asked for. No bonus features, no "while I was here" refactors.
- **Small is better.** Prefer the simplest change that works over a clever one nobody will want to maintain.

Rules don't make the output perfect. They make it predictable, and predictable is what lets you review it properly.

## Reviewing is the job now

Because more code arrives faster, review is where most of my senior time goes. When I read an AI-written change, I look for:

- **Bloat.** Extra abstractions, unused helpers, duplicated logic, and three files where one would do.
- **Scope creep.** Anything that wasn't in the increment, however helpful it looks.
- **Consistency.** Does it look like the rest of the codebase, or like code from a different company?
- **Correctness at the edges.** Empty states, slow networks, failed payments, and the shopper who double-clicks Buy.
- **Safety.** No secrets in code, and personal information handled properly. In South Africa that means POPIA, not just good manners.

To make this repeatable, I turned my review checklist into tooling the team can run before anything is pushed. Automated checks catch the obvious things, so human review can focus on judgement.

## Never ship code you can't explain

This is the rule I care about most. If AI wrote it and nobody on the team understands it, nobody can fix it at 7 a.m. on a sale day when it falls over.

Before a change goes out, the developer who submitted it should be able to explain, in their own words, what it does, how it works and where it could go wrong. If they can't, it isn't ready, no matter how green the tests are. Understanding the code is what tells you where to look when something breaks.

After that comes the part that hasn't changed at all: QA tests it, stakeholders review it and sign it off, and only then does it go into production.

## What the role looks like now

I still write code every day. But the job looks more like this now:

1. Plan the work so it can be built in small, safe pieces.
2. Set the rules that keep the codebase consistent.
3. Let AI speed up the first draft.
4. Review hard for bloat, scope and correctness.
5. Make sure a human understands every line before it ships.

AI made the team faster. Planning, rules and review are what keep that speed from turning into a mess you pay for later.

The planning, review and release process this builds on is part of the [OneDayOnly front-end architecture case study](/work/onedayonly-frontend-architecture).
