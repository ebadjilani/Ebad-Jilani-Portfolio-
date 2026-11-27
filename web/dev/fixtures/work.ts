// SAMPLE CONTENT for development pages, exercising every story block. It must
// never reach production.
import type {
  Post,
  Project,
  RichTextBlock,
  SiteImage,
} from '../../src/lib/content/types.ts';
import { DEV_ONLY_MARKER } from '../marker.mjs';

const image = (name: string): SiteImage => ({
  assetId: `sample:${name}`,
  alt: `Sample image: ${name}`,
  width: 1600,
  height: 1000,
});

const text = (
  key: string,
  value: string,
  extra: Partial<RichTextBlock> = {},
): RichTextBlock => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  children: [{ _type: 'span', _key: `${key}s`, text: value }],
  markDefs: [],
  ...extra,
});

const body: RichTextBlock[] = [
  text('p', 'Sample paragraph describing a stage of the work.'),
  text('h', 'Sample heading', { style: 'h2' }),
  text('l1', 'Sample list item', { listItem: 'bullet', level: 1 }),
  text('l2', 'Another sample list item', { listItem: 'bullet', level: 1 }),
  {
    _type: 'block',
    _key: 'k',
    style: 'normal',
    markDefs: [{ _type: 'link', _key: 'a', href: 'https://example.com/' }],
    children: [
      { _type: 'span', _key: 'k1', text: 'Bold', marks: ['strong'] },
      { _type: 'span', _key: 'k2', text: ', emphasis', marks: ['em'] },
      { _type: 'span', _key: 'k3', text: ' and a ' },
      { _type: 'span', _key: 'k4', text: 'sample link', marks: ['a'] },
      { _type: 'span', _key: 'k5', text: '.' },
    ],
  },
];

export const sampleProject: Project = {
  title: 'Sample project',
  slug: 'sample-project',
  shortDescription: `Sample summary. ${DEV_ONLY_MARKER}`,
  category: 'other',
  industry: 'Sample industry',
  accent: '#64d6a5',
  coverImage: image('cover'),
  mobileImage: { ...image('phone'), width: 780, height: 1560 },
  featured: true,
  hasCaseStudy: true,
  liveUrl: 'https://example.com/',
  urlCheckedOn: '2000-01-01',
  fullDescription: [text('f', 'Sample full description.')],
  technologies: [{ name: 'Sample tool', category: 'tools' }],
  story: [
    { key: 'a', type: 'text', section: 'overview', body },
    { key: 'b', type: 'text', section: 'problem', body },
    { key: 'c', type: 'image', image: image('single') },
    { key: 'd', type: 'text', section: 'approach', body },
    {
      key: 'e',
      type: 'gallery',
      heading: 'Sample gallery',
      images: [image('one'), image('two')],
    },
    {
      key: 'f',
      type: 'annotatedImage',
      image: image('annotated'),
      notes: ['Sample note one.', 'Sample note two.'],
    },
    {
      key: 'g',
      type: 'comparison',
      before: image('before'),
      after: image('after'),
    },
    {
      key: 'h',
      type: 'results',
      entries: [{ statement: 'Sample result', basis: 'Sample basis' }],
    },
  ],
  relatedProjects: [{ title: 'Sample related project', slug: 'sample' }],
  seo: {},
};

export const samplePost: Post = {
  title: 'Sample article',
  slug: 'sample-article',
  excerpt: `Sample excerpt. ${DEV_ONLY_MARKER}`,
  body: [
    ...body,
    {
      _type: 'codeBlock',
      _key: 'code',
      language: 'Sample',
      code: 'const sample = "a long line that scrolls inside its own box rather than widening the page on a narrow screen";',
    },
  ],
  publishedAt: '2000-01-01T00:00:00Z',
  categories: [],
  tags: [],
  relatedProjects: [],
  seo: {},
};
