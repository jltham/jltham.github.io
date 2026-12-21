import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * A case study is only allowed to build if it carries the three things
 * every project page promises: one specific number, one specific failure,
 * and 3-5 curated moments showing how AI was used to build it.
 * See docs/project-template.md for how to fill these in.
 */

const aiMoment = z.object({
  /** What you were trying to get done, in one line. */
  task: z.string().min(1),
  /** Exact model name/version, e.g. "claude-opus-5-5". */
  model: z.string().min(1),
  /** The harness or tool it ran in, e.g. "Claude Code", "own Python agent loop". */
  harness: z.string().min(1),
  /** The prompt (or a faithful excerpt). Keep it real, not cleaned up. */
  prompt: z.string().min(1),
  /** What you kept from the output. */
  accepted: z.string().min(1),
  /** What you rejected or rewrote. */
  rejected: z.string().min(1),
  /** Why. This is the part that shows judgement. */
  why: z.string().min(1),
});

const projects = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** One sentence for the home page card. */
    summary: z.string(),
    /** The question the project answers. */
    question: z.string(),
    /** Short theme label used to group and tag the project, e.g. "Retrieval & evals". */
    area: z.string(),
    status: z.enum(['planned', 'in-progress', 'done']),
    /** Sort order on the home page, lowest first. */
    order: z.number().int(),
    repo: z.url().optional(),
    stack: z.array(z.string()).default([]),
    /** The one number. Value is a string so "TODO" and "1.8x" both work. */
    headline: z.object({
      value: z.string(),
      unit: z.string().optional(),
      /** What it measures, and against what baseline. */
      context: z.string(),
    }),
    /** The one failure: what went wrong, how you found out, what changed. */
    failure: z.object({
      title: z.string(),
      detail: z.string(),
    }),
    aiMoments: z.array(aiMoment).min(3).max(5),
    /** True while any field is still placeholder. Shows a visible banner. */
    placeholder: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date().optional(),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
