// Artificial values only.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { ProjectCard } from '../../src/lib/content/types.ts';
import {
  buildPage,
  contactLinks,
  isReady,
  sortProjects,
  type PageContent,
  type ReadyContent,
} from '../../src/lib/site/page.ts';

const image = { assetId: 'sample:t', alt: 't', width: 1, height: 1 };

const project = (title: string, extra: Partial<ProjectCard> = {}) => ({
  title,
  slug: title.toLowerCase(),
  shortDescription: 'd',
  category: 'other' as const,
  coverImage: image,
  featured: false,
  hasCaseStudy: false,
  ...extra,
});

const ready: ReadyContent = {
  settings: {
    title: 'Title',
    description: 'Description',
    wordmark: { text: 'Name' },
    socialLinks: [{ platform: 'Profile', url: 'https://example.com/p' }],
    contact: { email: 'someone@example.com' },
    defaultSeo: {},
    cta: {
      primary: { label: 'Work', href: '/#work' },
      contact: { label: 'Contact', href: '/#contact' },
    },
  },
  home: { headline: 'Headline', services: [] },
  projects: [project('One')],
  experience: [],
  testimonials: [],
};

describe('readiness', () => {
  it('needs settings, a home page, a project and a contact', () => {
    assert.ok(isReady(ready));
    const incomplete: PageContent[] = [
      { ...ready, settings: undefined },
      { ...ready, home: undefined },
      { ...ready, projects: [] },
      {
        ...ready,
        settings: { ...ready.settings, contact: {}, socialLinks: [] },
      },
    ];
    for (const content of incomplete) assert.equal(isReady(content), false);
  });
});

describe('page', () => {
  it('lists every project, ordered, then by title', () => {
    const result = sortProjects([
      project('Zed'),
      project('Second', { order: 2 }),
      project('Alpha'),
      project('First', { order: 1 }),
    ]);
    assert.deepEqual(
      result.map((p) => p.title),
      ['First', 'Second', 'Alpha', 'Zed'],
    );
  });

  it('links only to sections it shows', () => {
    const bare = buildPage(ready);
    assert.deepEqual(
      bare.navigation.map((link) => link.href),
      ['#work', '#contact'],
    );
    assert.equal(bare.about, undefined);
    const full = buildPage({
      ...ready,
      about: { introduction: 'Hi', biography: [], principles: [] },
    });
    assert.deepEqual(
      full.navigation.map((link) => link.href),
      ['#work', '#about', '#contact'],
    );
  });

  it('names a project website by its domain', () => {
    const page = buildPage({
      ...ready,
      projects: [project('One', { liveUrl: 'https://www.example.com/a' })],
    });
    assert.deepEqual(page.projects[0]?.link, {
      href: 'https://www.example.com/a',
      label: 'example.com',
    });
  });

  it('offers only the contacts that exist', () => {
    assert.deepEqual(
      contactLinks(ready.settings).map((link) => link.label),
      ['Email me', 'Profile'],
    );
  });
});
