---
title: "Spec-sheet RAG analyst"
summary: "A retrieval-augmented analyst over public AI accelerator datasheets and MLPerf results, with retrieval evals."
question: "TODO: e.g. How often does retrieval surface the right datasheet table before the model answers, and what breaks it?"
area: "Retrieval & evals"
status: planned
order: 1
# repo: "https://github.com/jltham/spec-sheet-rag"  # TODO: uncomment once the repo exists
stack: ["TODO"]
headline:
  value: "TODO"
  context: "TODO: what the number measures and against which baseline (e.g. retrieval recall@k on a hand-labelled question set)"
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
