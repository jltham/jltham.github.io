---
title: "Tokens per joule on a Mac"
summary: "Energy per generated token for MLX, llama.cpp and Ollama on an M4 with 32 GB, measured two ways: powermetrics and a wall meter."
question: "TODO: e.g. Which local inference runtime gives the most tokens per joule on an M4, and how far apart are software and wall-meter readings?"
area: "Efficiency"
status: planned
order: 2
# repo: "https://github.com/jltham/mac-tokens-per-joule"  # TODO: uncomment once the repo exists
stack: ["MLX", "llama.cpp", "Ollama", "powermetrics", "TODO: smart plug model"]
headline:
  value: "TODO"
  unit: "tokens/J"
  context: "TODO: model, quantisation, runtime, and whether measured at the wall or by powermetrics"
failure:
  title: "TODO: one specific failure"
  detail: "TODO: what went wrong, how you noticed, and what you changed"
aiMoments:
  - task: "TODO: what you were trying to get done"
    model: "TODO: exact model id"
    harness: "TODO: e.g. Claude Code, own agent loop, notebook"
    prompt: |
      TODO: the real prompt or a faithful excerpt
    accepted: "TODO: what you kept"
    rejected: "TODO: what you threw out or rewrote"
    why: "TODO: the reason. This is the part readers are here for."
  - task: "TODO"
    model: "TODO"
    harness: "TODO"
    prompt: |
      TODO
    accepted: "TODO"
    rejected: "TODO"
    why: "TODO"
  - task: "TODO"
    model: "TODO"
    harness: "TODO"
    prompt: |
      TODO
    accepted: "TODO"
    rejected: "TODO"
    why: "TODO"
placeholder: true
---

## Why this question

TODO: who would care about the answer and what decision it informs. Two or three sentences.

## Method

TODO: setup, data, what was held fixed, what was varied, how many runs. Enough for someone to reproduce it.

## Results

TODO: the main table or chart, with the caveats that matter.

## What I'd do differently

TODO: one or two honest changes for a second attempt.
