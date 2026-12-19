---
title: How I cut page load time from about 4s to about 1.5s
date: 2026-12-16
summary: A new front-end architecture for a busy e-commerce site with millions of visitors a month took the average page load from about 4 seconds to about 1.5.
tags: performance, e-commerce
case: onedayonly-frontend-architecture
---

On a busy e-commerce site, shoppers decide fast. Offers can be time-limited, so every second a page spends loading is a second someone can spend deciding to go elsewhere. That was the situation on a platform with millions of visitors a month, and it is why page speed became the most important thing I worked on.

## The problem

The site worked, but it felt slower than it should have, and it was getting harder for the team to change without making it slower still. Pages took about 4 seconds to load on average. For a business built on quick decisions, that is a long time to ask people to wait.

## The approach

I led the front-end technical decisions and created a new architecture and framework for the website (the [full case study](/work/onedayonly-frontend-architecture) has the detail). The goal had two halves that depend on each other: make the pages faster, and make the code something the team could keep building on without undoing the gains.

Speed that only lasts until the next release is not really speed, so the architecture came with structure the whole team could follow, not just a one-off clean-up.

## Keeping it fast

A fast site stays fast only if the way you ship changes is sound. Alongside the new framework I set up the process from ticket to release:

1. New features start as Figma prototypes that I build and demo to the business, so decisions are made on something people can click before any code is written.
2. Every change goes through code review and QA.
3. Releases use a Git cherry-pick deployment workflow, so only what has been reviewed and approved goes live.

## The result

The average page load went from about 4 seconds to about 1.5 seconds, on a platform with millions of visitors a month. Pages now load in roughly a third of the time they used to, and the team has a clear, repeatable way to keep delivering on top of it.

## What I took from it

Performance is not a one-time task. The architecture got the numbers down, but the review and release process is what keeps them there. If I started again, I would treat both as one project from day one.

Want the full story? Read the [OneDayOnly front-end architecture case study](/work/onedayonly-frontend-architecture), or see [all my work](/work).
