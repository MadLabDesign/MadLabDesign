---
title: AI foundations: what tokens are and why they set the price
date: 2026-12-19T09:00:00+02:00
summary: AI models don't read words, they read tokens. Here is what a token is, why you pay per token, and why replies appear one chunk at a time.
tags: AI, tokens, pricing, basics
---

If you use AI to write code, one small word decides how fast it feels and how much it costs: token. It is worth five minutes of your time, because once you get it, a lot of AI behaviour stops being mysterious.

## What is a token?

Think of tokens as the words an AI model actually understands. They are not quite the words you and I use.

Your computer doesn't understand the letter A. It works with ones and zeros. In the same way, an AI model doesn't work with "hello" or "world". It breaks everything down into smaller chunks first. Those chunks are tokens.

## See it for yourself

OpenAI has a free tokenizer page that shows how its models chop text up. Type "hello world" and the colour coding shows two tokens, one per word.

Paste in a longer sentence and it gets more interesting:

- "Hello" may be a single token.
- A longer word like "understanding" can be several tokens.
- Parts of words, punctuation and even spaces can become tokens of their own.

So a token is not a word, and it is not a character. It sits somewhere in between.

## Why tokens matter: you pay per token

This is the important bit. Models are priced per token, not per word or per character.

It helps to think of an AI model as a very powerful API. Tokens are the unit used to measure and charge for the traffic going in and out. There are two kinds:

- **Input tokens:** everything you send. Your prompt, plus the conversation so far.
- **Output tokens:** everything the model writes back.

Output tokens usually cost more than input tokens. Generating new text takes more computing work than reading what you sent.

Tokens also measure speed. A faster model produces more tokens per second, which is how quickly your answer comes back.

## Why replies appear bit by bit

Ever noticed how ChatGPT and other chatbots seem to type in real time? That is not a visual trick. It is how the models work.

A model generates one token at a time. It predicts the next token, then uses that prediction to help predict the one after, and so on. That is why replies arrive token by token.

It is also good news for you:

- You don't wait for the whole answer, which could take minutes.
- You can interrupt the model the moment it heads in the wrong direction, and save the tokens it would have spent.

## How tools save you money

Coding tools such as Cursor use a few tricks to cut down what they send to the underlying model. One example is caching: parts of a prompt you reuse, especially in long conversations, can be cached so you are not charged full price for them again.

## What to take away

- Tokens are chunks of text, not whole words.
- You pay for input tokens and output tokens, and output costs more.
- Longer conversations send more input tokens every time.
- Streaming lets you stop a bad answer early.

That long-conversation point leads straight into the next idea: context, meaning everything the model can see at once. That is next up.
