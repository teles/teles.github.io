import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Everything the site shows is a Markdown file under src/content/.
 * The schemas below are the contract for each file's frontmatter:
 * a typo or a missing required field fails the build with a clear message.
 */

const color = z.enum(['coral', 'blue', 'green', 'strong', 'surface']);
const link = z.object({ label: z.string(), url: z.string().url() });
const yearMonth = z.string().regex(/^\d{4}-\d{2}$/, 'Use "YYYY-MM", in quotes');

const site = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/site' }),
  schema: z.object({
    name: z.string(),
    fullName: z.string().optional(),
    jobTitle: z.string(),
    employer: z.string(),
    since: z.number(),
    description: z.string(),
    hero: z.object({ title: z.string(), lead: z.string() }),
    footer: z.string(),
    career: z.object({ title: z.string(), lead: z.string() }),
    about: z.object({
      title: z.string(),
      highlights: z.array(z.object({ value: z.string(), text: z.string(), color })).default([]),
      shelf: z.object({ title: z.string(), text: z.string() }),
    }),
    projects: z.object({ title: z.string(), lead: z.string() }),
    blog: z.object({ title: z.string(), lead: z.string() }),
    social: z.array(link),
    education: z
      .array(z.object({ school: z.string(), years: z.string(), text: z.string() }))
      .default([]),
    knowsAbout: z.array(z.string()).default([]),
  }),
});

const career = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/career' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    start: yearMonth,
    /** Leave out while the job is current. */
    end: yearMonth.optional(),
    color: z.enum(['coral', 'blue', 'green']).default('coral'),
    url: z.string().url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short label above the title: App, Library, Dev tool… */
      kind: z.string(),
      /** One sentence, shown on tiles. */
      summary: z.string(),
      /** Longer text for the project page and search engines. Falls back to summary. */
      description: z.string().optional(),
      color: color.default('surface'),
      /** Lower comes first. */
      order: z.number().default(100),
      /** Puts the project on the home shelf, at this size. Leave out to list it only on /projects/. */
      shelf: z.enum(['big', 'small', 'mini']).optional(),
      /** Main public link (site, demo, CodePen…). */
      url: z.string().url().optional(),
      linkLabel: z.string().optional(),
      repo: z.string().url().optional(),
      links: z.array(link).default([]),
      /**
       * The project's logo, shown as a badge on tiles and on the project page.
       * shape: mark = a drawing with no background (goes on a white plate),
       * wide = a wordmark, icon = an app icon that has its own background.
       */
      logo: z.object({ src: image(), shape: z.enum(['mark', 'wide', 'icon']).default('mark') }).optional(),
      /** A CSS pattern drawn in the top right corner of the tile. Meant for projects that have no logo. */
      pattern: z.enum(['dots', 'rings', 'grid', 'squares', 'stripes']).optional(),
      /** The small drawing at the bottom of a tile. */
      specimen: z
        .object({
          type: z.enum(['chip', 'stars', 'meter', 'park', 'boop']),
          text: z.string().optional(),
          value: z.number().optional(),
        })
        .optional(),
      screenshot: z
        .object({
          src: image(),
          alt: z.string(),
          /** CSS object-position used when the picture is cropped. */
          position: z.string().default('50% 50%'),
          /** On the home shelf, put the picture before the text. */
          first: z.boolean().default(false),
        })
        .optional(),
      /** Fallback picture for the project page when there is no screenshot. */
      cover: z.object({ src: image(), alt: z.string() }).optional(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      bodyTitle: z.string().default('About'),
      features: z
        .array(z.object({ title: z.string(), text: z.string(), color: color.default('surface') }))
        .default([]),
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
      /**
       * The project's mascot. Its picture goes beside the title, and it gets a
       * section of its own. `src` can be an animated WebP or GIF; `still` is
       * what visitors who ask for less motion see.
       */
      mascot: z
        .object({
          src: image(),
          still: image().optional(),
          alt: z.string(),
          title: z.string(),
          text: z.string().optional(),
          moods: z
            .array(
              z.object({
                title: z.string(),
                text: z.string(),
                src: image(),
                still: image().optional(),
                alt: z.string(),
              }),
            )
            .default([]),
          outfitsTitle: z.string().default('Outfits'),
          outfitsText: z.string().optional(),
          outfits: z.array(z.object({ src: image(), alt: z.string(), name: z.string(), note: z.string().optional() })).default([]),
        })
        .optional(),
      /** Phone screenshots, shown side by side in phone frames. `more` lists what has no picture. */
      screens: z
        .object({
          title: z.string(),
          text: z.string().optional(),
          items: z.array(z.object({ src: image(), alt: z.string(), title: z.string(), caption: z.string().optional() })),
          moreLabel: z.string().default('More'),
          more: z.array(z.string()).default([]),
        })
        .optional(),
      /** A row of small pictures with a name under each: characters, stickers, icons. */
      cards: z
        .object({
          title: z.string(),
          text: z.string().optional(),
          items: z.array(z.object({ src: image(), name: z.string() })),
        })
        .optional(),
      cta: z.object({ title: z.string(), text: z.string(), links: z.array(link) }).optional(),
      /** Line shown on the home game strip. Setting it puts the project in the game. */
      spin: z.string().optional(),
      tags: z.array(z.string()).default([]),
      license: z.string().optional(),
      language: z.string().optional(),
      /** schema.org description of the project. */
      schema: z
        .object({
          type: z
            .enum(['WebApplication', 'SoftwareApplication', 'SoftwareSourceCode', 'CreativeWork'])
            .default('SoftwareApplication'),
          category: z.string().optional(),
          free: z.boolean().default(false),
        })
        .default({ type: 'SoftwareApplication', free: false }),
      draft: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Language of the post, as a BCP 47 tag: en, pt-BR… */
    lang: z.string().default('en'),
    tags: z.array(z.string()).default([]),
    /** Slug of a file in src/content/projects/. */
    project: reference('projects').optional(),
    /** Where else the post was published. */
    devto: z.string().url().optional(),
    /** A few lines of code shown next to the post on the blog index. */
    snippet: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { site, career, projects, blog };
