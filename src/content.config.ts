import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Fields every discipline shares. Anything the card grid needs to render
 * lives here so ProjectCard can stay collection-agnostic.
 */
const common = ({ image }: { image: () => any }) => ({
  title: z.string(),
  summary: z.string().max(200),
  year: z.number().int().min(1990).max(2100),
  cover: image(),
  coverAlt: z.string(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  /** Position on the homepage when featured; lower comes first. */
  featuredOrder: z.number().optional(),
  draft: z.boolean().default(false),
  /** Lower sorts first within a year. */
  order: z.number().default(0),
  /** Self-hosted tracks. `src` is a path under public/, e.g. "/audio/foo/track.mp3". */
  audio: z
    .array(z.object({ src: z.string(), title: z.string(), caption: z.string().optional() }))
    .default([]),
  /** Vimeo videos, embedded with Do Not Track. `hash` is the private-link key after the id. */
  vimeo: z
    .array(
      z.object({
        id: z.string(),
        hash: z.string().optional(),
        title: z.string(),
        caption: z.string().optional(),
      }),
    )
    .default([]),
  /** Self-hosted clips. `src` is a path under public/, e.g. "/videos/foo/clip.mp4". */
  videos: z
    .array(
      z.object({
        src: z.string(),
        poster: image().optional(),
        caption: z.string().optional(),
      }),
    )
    .default([]),
});

const design = defineCollection({
  loader: glob({ base: './src/content/design', pattern: '**/*.md' }),
  schema: (ctx) =>
    z.object({
      ...common(ctx),
      client: z.string(),
      role: z.string(),
      deliverables: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      gallery: z
        .array(z.object({ src: ctx.image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      /** Full print/PDF artefact — e.g. a brochure. Path under public/, or an external URL. */
      pdfUrl: z.string().optional(),
      /**
       * Marks an entry as part of The DeviantArt Era archive (2003–2011). These
       * entries are undated individually, so `period` is shown instead of `year`,
       * and they're kept out of the main Design grid. See `archive` in lib/collections.
       */
      archive: z
        .object({
          category: z.enum(['compositing', 'photography', 'web', 'identity', 'abstract']),
          /** Pulled to the front of its category with a badge. */
          highlight: z.boolean().default(false),
          /** Position under the archive banner on /work; unset entries stay on the archive page. */
          showcase: z.number().int().positive().optional(),
          period: z.string().default('2003–2011'),
          /** Original filenames, as recovered, in display order. */
          files: z.array(z.string()).min(1),
        })
        .optional(),
    }),
});

const games = defineCollection({
  loader: glob({ base: './src/content/games', pattern: '**/*.md' }),
  schema: (ctx) =>
    z.object({
      ...common(ctx),
      role: z.string(),
      /** Left out for concepts that haven't picked an engine yet. */
      engine: z.string().optional(),
      platforms: z.array(z.string()).default([]),
      teamSize: z.number().int().positive().optional(),
      status: z.enum(['concept', 'prototype', 'in-development', 'released', 'archived']).default('in-development'),
      /** Playable build. The grid badges entries that have one. */
      itchUrl: z.url().optional(),
      /** A build hosted on this site, e.g. a password-protected prototype under /play/. */
      playUrl: z.string().optional(),
      /** Button text for playUrl. */
      playLabel: z.string().default('Play the prototype'),
      sourceUrl: z.url().optional(),
      trailerUrl: z.url().optional(),
      /** Set for MSc coursework so it can be grouped as academic work. */
      course: z.string().optional(),
      gallery: z
        .array(z.object({ src: ctx.image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
    }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.md' }),
  schema: (ctx) =>
    z.object({
      ...common(ctx),
      client: z.string(),
      role: z.string(),
      channels: z.array(z.string()).default([]),
      /** Short outcome strings, e.g. "+38% organic sessions". */
      results: z.array(z.string()).default([]),
      /** Keep `results` in the file but don't show them (e.g. awaiting sign-off). */
      hideResults: z.boolean().default(false),
      externalUrl: z.url().optional(),
      gallery: z
        .array(z.object({ src: ctx.image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
    }),
});

export const collections = { design, games, writing };
