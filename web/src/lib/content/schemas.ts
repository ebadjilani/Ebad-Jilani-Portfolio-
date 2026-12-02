// Build-time validation. Studio rules do not check content written by API.
import { z } from 'astro/zod';
// One definition of a safe link, shared with the Studio.
import {
  httpsUrl,
  projectSlug,
  safeHref,
  consistentDates,
} from '../../../../studio/schemaTypes/validation/rules.ts';
import { ContentValidationError } from './errors.ts';

/** Removes null and blank values, so an unanswered field is simply absent. */
export function withoutEmpty(value: unknown): unknown {
  if (value === null) return undefined;
  if (typeof value === 'string') return value.trim() === '' ? undefined : value;
  if (Array.isArray(value)) {
    return value.map(withoutEmpty).filter((item) => item !== undefined);
  }
  if (typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, item]) => [key, withoutEmpty(item)] as const)
        .filter(([, item]) => item !== undefined),
    );
  }
  return value;
}

const text = z.string().min(1);
const date = z.iso.date();
const confirmed = z.literal(true, { error: 'must be confirmed' });
const checked = (rule: (value: unknown) => true | string) =>
  text.refine((value) => rule(value) === true, {
    error: 'is not an allowed address',
  });
const href = checked(safeHref);
const secureUrl = checked(httpsUrl);
const list = <T extends z.ZodType>(item: T) => z.array(item).default([]);

const fraction = z.number().min(0).max(1);

export const image = z.object({
  assetId: text,
  alt: text,
  dimensions: z.object({
    width: z.number().positive(),
    height: z.number().positive(),
  }),
  lqip: text.optional(),
  caption: text.optional(),
  capturedOn: date.optional(),
  crop: z
    .object({
      top: fraction,
      bottom: fraction,
      left: fraction,
      right: fraction,
    })
    .optional(),
  hotspot: z
    .object({
      x: fraction,
      y: fraction,
      width: fraction,
      height: fraction,
    })
    .optional(),
});

/** An image field with no file chosen counts as absent. */
const optionalImage = z.preprocess(
  (value) =>
    typeof value === 'object' && value !== null && 'assetId' in value
      ? value
      : undefined,
  image.optional(),
);

const seo = z.object({
  title: text.optional(),
  description: text.optional(),
  image: optionalImage,
});

const link = z.object({ label: text, href });

const richText = list(
  z.object({
    _type: z.literal('block'),
    _key: text,
    style: z.enum(['normal', 'h2', 'h3']).optional(),
    listItem: z.enum(['bullet', 'number']).optional(),
    level: z.number().int().positive().optional(),
    children: z.array(
      z.object({
        _type: z.literal('span'),
        _key: text,
        // Empty spans are valid; blank text is removed by withoutEmpty.
        text: z.string().default(''),
        marks: z.array(z.string()).optional(),
      }),
    ),
    markDefs: z
      .array(z.object({ _type: z.literal('link'), _key: text, href }))
      .optional(),
  }),
);

/** A reference to an unpublished document arrives as nothing and is dropped. */
export const projectReference = z.object({
  title: text,
  slug: text,
  visibility: z.enum(['listed', 'hidden']).optional(),
});

export const siteSettings = z.object({
  title: text,
  description: text,
  wordmark: z.object({ text, logo: optionalImage }),
  professionalTitle: text.optional(),
  socialLinks: list(z.object({ platform: text, url: secureUrl })),
  contact: z
    .object({
      email: z.email().optional(),
      bookingUrl: secureUrl.optional(),
      location: text.optional(),
      availability: text.optional(),
    })
    .default({}),
  defaultSeo: seo,
  cta: z.object({ primary: link, contact: link }),
  cvUrl: secureUrl.optional(),
});

export const homePage = z.object({
  headline: text,
  intro: text.optional(),
  services: list(
    z.object({
      title: text,
      summary: text,
      relatedProjects: list(projectReference),
    }),
  ),
  faqs: list(z.object({ question: text, answer: text })),
  /** Words that take turns in the headline's accent. */
  headlineWords: list(text),
});

export const aboutPage = z.object({
  introduction: text.optional(),
  portrait: optionalImage,
  biography: richText,
  principles: list(z.object({ title: text, text })),
});

const duration = z
  .object({
    startDate: date.optional(),
    endDate: date.optional(),
    ongoing: z.boolean().optional(),
    note: text.optional(),
  })
  .refine((value) => consistentDates(value) === true, {
    error: 'dates are inconsistent',
  });

const projectCardShape = {
  title: text,
  slug: text.refine((current) => projectSlug({ current }) === true, {
    error: 'is reserved or badly formed',
  }),
  shortDescription: text.max(160),
  category: z.enum([
    'events',
    'publishing',
    'home-services',
    'saas',
    'business-website',
    'corporate',
    'hospitality',
    'other',
  ]),
  coverImage: image,
  mobileImage: optionalImage,
  accent: z
    .string()
    .regex(/^#[0-9a-f]{6}$/i)
    .optional(),
  client: text.optional(),
  clientApproved: z.boolean().optional(),
  industry: text.optional(),
  myRole: text.optional(),
  duration: duration.optional(),
  featured: z.boolean().default(false),
  order: z.number().optional(),
  visibility: z.enum(['listed', 'hidden']).default('listed'),
  roleConfirmed: z.boolean().optional(),
  permissionGranted: confirmed,
  liveUrl: secureUrl.optional(),
  hasCaseStudy: z.boolean().default(false),
};

const approvedClient = (value: {
  client?: string | undefined;
  clientApproved?: boolean | undefined;
}) => value.client === undefined || value.clientApproved === true;

const clientIssue = {
  error: 'client name is not approved for publication',
  path: ['clientApproved'],
};

const confirmedRole = (value: {
  myRole?: string | undefined;
  roleConfirmed?: boolean | undefined;
}) => value.myRole === undefined || value.roleConfirmed === true;

const roleIssue = { error: 'must be confirmed', path: ['roleConfirmed'] };

export const projectCard = z
  .object(projectCardShape)
  .refine(approvedClient, clientIssue)
  .refine(confirmedRole, roleIssue);

const key = { _key: text };

export const storyBlock = z.discriminatedUnion('_type', [
  z.object({
    ...key,
    _type: z.literal('storyText'),
    section: z.enum([
      'overview',
      'problem',
      'context',
      'features',
      'identity',
      'contribution',
      'approach',
      'implementation',
      'challenge',
      'solution',
      'lesson',
    ]),
    heading: text.optional(),
    body: richText.pipe(z.array(z.any()).min(1)),
  }),
  z.object({
    ...key,
    _type: z.literal('storyResults'),
    heading: text.optional(),
    entries: z
      .array(z.object({ statement: text, basis: text, confirmed }))
      .min(1),
  }),
  z.object({ ...key, _type: z.literal('storyImage'), image }),
  z.object({
    ...key,
    _type: z.literal('storyGallery'),
    heading: text.optional(),
    images: z.array(image).min(2),
  }),
  z.object({
    ...key,
    _type: z.literal('storyAnnotatedImage'),
    image,
    notes: z.array(z.object({ text })).min(1),
  }),
  z.object({
    ...key,
    _type: z.literal('storyComparison'),
    before: image,
    after: image,
  }),
]);

const technology = z.object({ name: text, category: text });

export const project = z
  .object({
    ...projectCardShape,
    fullDescription: richText,
    technologies: list(technology),
    story: list(storyBlock),
    homeCapture: image.optional(),
    relatedProjects: list(projectReference),
    urlCheckedOn: date.optional(),
    agencyCredit: text.optional(),
    seo: seo.default({}),
  })
  .refine(approvedClient, clientIssue)
  .refine(confirmedRole, roleIssue);

export const experience = z
  .object({
    company: text,
    position: text,
    employmentType: text.optional(),
    startDate: date.optional(),
    endDate: date.optional(),
    current: z.boolean().default(false),
    description: text.optional(),
    responsibilities: list(text),
    technologies: list(technology),
    location: text.optional(),
    projects: list(projectReference),
    confirmed,
  })
  .refine((value) => consistentDates(value) === true, {
    error: 'dates are inconsistent',
    path: ['endDate'],
  });

export const skill = z
  .object({
    name: text,
    category: text,
    description: text.optional(),
    showInExpertise: z.boolean().default(false),
    confirmed: z.boolean().optional(),
  })
  .refine((value) => !value.showInExpertise || value.confirmed === true, {
    error: 'must be confirmed before showing as expertise',
    path: ['confirmed'],
  });

export const testimonial = z.object({
  clientName: text,
  position: text.optional(),
  company: text.optional(),
  quote: text,
  image: optionalImage,
  project: projectReference.optional(),
  receivedOn: date.optional(),
  permissionGranted: confirmed,
});

const codeBlock = z.object({
  _type: z.literal('codeBlock'),
  _key: text,
  language: text.optional(),
  code: text,
});

export const post = z.object({
  title: text,
  slug: text,
  excerpt: text.max(200),
  coverImage: optionalImage,
  body: z
    .array(
      z.discriminatedUnion('_type', [richText.unwrap().element, codeBlock]),
    )
    .min(1),
  author: text.optional(),
  publishedAt: text,
  updatedAt: text.optional(),
  categories: list(text),
  tags: list(text),
  relatedProjects: list(projectReference),
  seo: seo.default({}),
});

/** Validates one raw document, naming it and each failing field. */
export function validate<T extends z.ZodType>(
  schema: T,
  raw: unknown,
  documentType: string,
): z.output<T> {
  const cleaned = withoutEmpty(raw);
  const result = schema.safeParse(cleaned);
  if (result.success) return result.data;

  const record = cleaned as { _id?: string; slug?: string } | undefined;
  throw new ContentValidationError(
    documentType,
    record?.slug ?? record?._id ?? 'unknown',
    result.error.issues.map(
      (issue) => `${issue.path.join('.') || '(document)'}: ${issue.message}`,
    ),
  );
}
