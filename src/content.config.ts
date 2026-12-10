import { defineCollection, z, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';

// Courses, FAQ and testimonials are content collections rather than
// hardcoded page markup.

const courseSchema = ({ image }: SchemaContext) =>
  z
    .object({
      title: z.string(),
      order: z.number(),
      // When set, the page offers a date-request email for this offer.
      requestOffer: z.string().optional(),
      // Search/meta description; falls back to the tagline when absent.
      description: z.string().optional(),
      tagline: z.string(),
      duration: z.string(),
      format: z.string(),
      level: z.string(),
      // Free text so each language can phrase the price, e.g.
      // "€7,140 incl. 19% VAT (€6,000 net)".
      price: z.string(),
      certificate: z.string().optional(),
      // When set, the page shows a registration box linking this form.
      registrationForm: z.string().optional(),
      // One line on fees and payment, shown in the registration box.
      registrationNote: z.string().optional(),
      // `image()` validates the path resolves to a real asset and gives Astro
      // an optimizable reference; kept as two fields (not one object) because
      // content-collection `image()` helpers can't be nested inside z.object().
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
    })
    .refine((data) => !data.heroImage || !!data.heroImageAlt, {
      message: 'heroImageAlt is required whenever heroImage is set',
      path: ['heroImageAlt'],
    });

const courses = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/courses' }),
  schema: courseSchema,
});

// German translations of the course pages, same ids as `courses`.
const coursesDe = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/courses-de' }),
  schema: courseSchema,
});

const faq = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    order: z.number(),
  }),
});

// Only real testimonials, with consent for any published name or photo.
const testimonials = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    quote: z.string(),
  }),
});

// Gallery photos, one YAML file per photo. Edited by the owner through
// Pages CMS (see .pages.yml). `image` is the path Pages CMS writes
// (/gallery/<file>); gallery.astro resolves it by file name against
// src/assets/gallery/ so astro:assets can optimise it.
const gallery = defineCollection({
  loader: glob({ pattern: '*.{yml,yaml}', base: './src/content/gallery' }),
  schema: z.object({
    image: z.string().min(1),
    alt: z.string().min(1),
    alt_de: z.string().optional(),
    date: z.coerce.date(),
    wide: z.boolean().default(false),
    // Only photos with consent confirmed are published.
    consent: z.boolean().default(false),
  }),
});

export const collections = { courses, coursesDe, faq, testimonials, gallery };
