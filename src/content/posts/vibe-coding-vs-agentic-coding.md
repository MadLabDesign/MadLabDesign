---
title: Vibe Coding vs Agentic Coding: from prompts to coding agents
date: 2026-12-22T14:00:00+02:00
summary: Vibe coding is fast and loose. Agentic coding adds structure, tests and guardrails. Here is how the two differ, where they fit, and how to use agents without losing control.
tags: AI, agentic coding, vibe coding, workflow
---

AI coding tools have moved on a long way from finishing your current line. Today you can describe a feature in plain English and watch a tool plan it, write it, run the tests and open a pull request. That shift has a few names, and they get muddled: vibe coding, agentic coding, and agentic engineering.

This post sorts them out, using [IBM's overview of agentic coding](https://www.ibm.com/think/topics/agentic-coding) as a starting point, plus a few opinions of my own. IBM is a vendor with its own tools to sell, so read its framing with that in mind.

## What is agentic coding?

Agentic coding uses **coding agents**: AI systems that pair a large language model's reasoning with real tools, such as your file system, a terminal, a test runner and Git.

A chat window can only talk. An agent can act. Give it a task like this:

> Add authentication to the front end, update the API to match, and write unit tests.

A coding agent can read the relevant parts of your codebase, break the job into steps, make the changes across several files, run the tests, read the failures and try again. Some setups go further and hand pieces of the work to specialised sub-agents, such as one that writes code and another that reviews it.

## The spectrum of AI-assisted coding

It helps to see this as a spectrum rather than three separate boxes.

| | Autocomplete | Vibe coding | Agentic coding | Agentic engineering |
| --- | --- | --- | --- | --- |
| **Scope** | The next line or function | Whatever you can describe in a prompt | A whole task across the codebase | A whole system |
| **Style** | Suggestions as you type | Loose, fast, exploratory | Defined roles, constraints and tests | Production-grade design |
| **Your role** | Driver | Prompter | Orchestrator and reviewer | Architect and owner |
| **Best for** | Everyday typing | Prototypes and experiments | Real features with review | High-stakes, long-lived systems |

**Vibe coding** is the relaxed end. You describe what you want, accept what comes back, and steer by feel. It is brilliant for speed and for exploring an idea, and not so brilliant when you need to know exactly why something works.

**Agentic coding** keeps the speed but adds discipline. The agent has a clear brief, limits on what it may touch, and output you can test and iterate on.

**Agentic engineering** treats agents as part of a production system. Reliability, observability and clear hand-offs between humans and agents matter as much as the code itself.

These are not rivals. A common path is to prototype with vibe coding, firm things up with agentic coding, and move towards agentic engineering as the stakes rise.

## Why teams like it

- **Less mechanical work.** Scaffolding modules, writing boilerplate and generating docs can be handed off, leaving you with the design and problem-solving.
- **Wider view.** Agents can reason across a whole codebase, not just the function under your cursor.
- **Lower barrier.** Open-source models and frameworks mean small teams can experiment without heavy infrastructure.

## Where it can bite

- **Plausible but wrong.** AI output can look perfectly correct while hiding subtle bugs or security holes. Treat every result as a first draft.
- **Regressions.** An agent with no guardrails can change things you never meant it to touch.
- **Skill fade.** If you outsource all the thinking, your own fundamentals get rusty.
- **Exposure.** An agent with broad access can reach sensitive systems and data. Keep customer data and secrets well away from it, and think about POPIA before pointing an agent at anything real.

## Best practices

1. **Set guardrails.** Limit write access, require tests to pass before merging, and log what the agent does.
2. **Keep a human in the loop.** Review anything headed for production, and be extra careful with infrastructure changes.
3. **Make it observable.** Keep a record of the agent's decisions and tool calls, so you can work out what happened when something breaks.
4. **Give it context.** Clear success criteria and up-to-date architecture notes cut down on guesswork and hallucination.
5. **Give feedback.** Treat the agent like a new teammate. Correct it, and it gets better results.

## What to take away

- Vibe coding is great for exploring. Agentic coding is for shipping with review.
- An agent is a model with tools. It can plan, act, test and retry, not just suggest.
- The more it can touch, the more guardrails it needs.
- The human review step is not optional. It is the whole point.

Pick the approach that matches the stakes. Vibe for the sketch, agents for the build, and a human for the final say.

## Reference

- Anna Gutowska, IBM: [What is agentic coding?](https://www.ibm.com/think/topics/agentic-coding), published 27 March 2026.
