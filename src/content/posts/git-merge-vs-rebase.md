---
title: Git Rebase vs Merge — What Actually Happens to Your Commits?
date: 2026-12-22T09:00:00+02:00
summary: Merge connects histories. Rebase replays changes. Here is what each one does to your commits, when to use which, and why --force-with-lease matters.
tags: git, workflow, basics
---

Git merge and git rebase can both combine branches. They get you to the same code, but they leave very different footprints in your Git history. Memorising the commands won't help much here. Picturing the graph will.

The simplest mental model:

**Merge connects histories. Rebase replays changes.**

Neither is universally better. The right choice depends on the history you are working with.

![Three commit graphs: before, after git merge, and after git rebase](/blog/git-merge-vs-rebase.svg)

Here is the whole story in one picture. The rest of this post walks through it step by step.

## The starting point

Say you branched `feature` off `main`. Since then, `main` has moved on and so has your branch:

```text
        A---B---C        feature
       /
  D---E---F---G          main
```

You want your work and the latest `main` together. There are two ways to get there.

## Merge: connect the two histories

```bash
git switch feature
git merge main
```

Git creates a new commit, `M`, with two parents: the tip of `feature` and the tip of `main`.

```text
        A---B---C---M    feature
       /           /
  D---E---F---G---+      main
```

What happened to your commits?

- `A`, `B` and `C` are untouched. Same content, same hashes.
- The merge commit `M` records the moment the two lines of work came together.
- The history shows what actually happened, in the order it happened.

The trade-off is noise. Merge `main` into your branch five times and your log fills up with merge commits that say very little.

## Rebase: replay your changes on a new base

```bash
git switch feature
git rebase main
```

Git takes your commits, sets them aside, moves your branch to the tip of `main`, then replays `A`, `B` and `C` on top, one at a time.

```text
                      A'--B'--C'   feature
                     /
  D---E---F---G                    main
```

The history is now a straight line. It reads as if you started your work after `G`.

## Why rebased commits get new hashes

This is the bit that catches people out. A commit's hash is calculated from its content, its message, its author, **and its parent**.

When you rebase, `A` gets a new parent (`G` instead of `E`). A new parent means a new hash, so `A` becomes `A'`. The change inside it may be identical, but Git sees a brand new commit. The same goes for `B'` and `C'`, because each one's parent changed too.

The old `A`, `B` and `C` don't vanish straight away. They hang around in the reflog for a while, but nothing on your branch points to them any more.

## When to use merge

Merge is the safe, honest option. Reach for it when:

- **The branch is shared.** Other people have it checked out, or have based work on it.
- **You are bringing a finished feature into `main`.** A merge commit marks exactly where the feature landed, and makes it easy to revert as one unit.
- **The real history matters.** For audits, or when you need to see how a bug crept in, an accurate record beats a tidy one.
- **You want zero risk of rewriting anything.** Merge only ever adds commits.

## When rebase makes sense

Rebase earns its keep when you want a clean, readable story:

- **Updating your own local branch** with the latest `main`, before you open a pull request.
- **Tidying up before review.** An interactive rebase (`git rebase -i`) lets you squash "fix typo" commits, reword messages and reorder work.
- **Keeping history linear**, if your team prefers it. A straight line is much easier to read, bisect and scan.

The common thread: the commits being rebased are **yours alone**, and nobody else has built on them yet.

## The golden rule: don't rewrite shared history

Because rebase creates new commits, it **rewrites history**. On a branch only you use, that is harmless. On a shared branch, it is trouble.

Picture a teammate who has pulled your `feature` branch, with the old `A`, `B` and `C`. You rebase and push. Now the remote has `A'`, `B'` and `C'`. To your teammate's copy, those look like completely different commits. Their next pull produces conflicts, duplicated commits, or both, and nobody is having a good afternoon.

So the rule is simple: **never rebase commits that other people already have.** If in doubt, merge.

## Why --force-with-lease matters after a rebase

If you rebase a branch you have already pushed, a normal `git push` will be rejected. Your local history and the remote's history have diverged, because the hashes changed.

The fix is a force push, but plain `--force` is a blunt instrument:

```bash
git push --force
```

It overwrites the remote branch with whatever you have locally, **even if someone pushed new commits you haven't seen**. Those commits are gone.

Use this instead:

```bash
git push --force-with-lease
```

It says: "Overwrite the remote branch, but only if it is still exactly where I last saw it." If a teammate has pushed in the meantime, Git refuses and tells you. You fetch, take a look, and decide what to do. It is the same force push with a safety catch on.

## Quick comparison

| | Merge | Rebase |
| --- | --- | --- |
| What it does | Joins two histories with a merge commit | Replays your commits on a new base |
| Existing commits | Preserved as they are | Rewritten with new hashes |
| History shape | Branches and merge commits | Straight line |
| Safe on shared branches | Yes | No |
| Needs force push | No | Yes, if already pushed |

## What to take away

- **Merge** keeps your commits exactly as they were and records where the histories joined.
- **Rebase** replays your commits onto a new base, giving them new hashes.
- Merge is the safe choice for shared branches. Rebase is for tidying your own work.
- Never rewrite history other people depend on.
- If you must force push, use `--force-with-lease`.

Merge connects histories. Rebase replays changes. Pick the one that suits the history in front of you.
