// Artificial values only.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { ProjectCard } from '../../src/lib/content/types.ts';
import {
  accentParts,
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
  home: { headline: 'Headline', services: [], faqs: [], headlineWords: [] },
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

  it('links only to pages and sections it shows', () => {
    const bare = buildPage(ready);
    assert.deepEqual(
      bare.navigation.map((link) => link.href),
      ['/', '/work', '#contact'],
    );
    assert.equal(bare.about, undefined);
    const full = buildPage({
      ...ready,
      about: { introduction: 'Hi', biography: [], principles: [] },
    });
    assert.deepEqual(
      full.navigation.map((link) => link.href),
      ['/', '/work', '/about', '#contact'],
    );
  });

  it('sends a project to its case study, never its live website', () => {
    const liveUrl = 'https://www.example.com/a';
    const page = buildPage({
      ...ready,
      projects: [
        project('One', { liveUrl, hasCaseStudy: true }),
        project('Two', { liveUrl }),
      ],
    });
    assert.deepEqual(
      page.projects.map((p) => p.href),
      ['/work/one', undefined],
    );
    assert.ok(!JSON.stringify(page.projects).includes('example.com'));
  });

  it('claims availability only when it is stated', () => {
    const title = { ...ready.settings, professionalTitle: 'Engineer' };
    assert.equal(
      buildPage({ ...ready, settings: title }).hero.badge,
      'Engineer',
    );
    const open = { ...title, contact: { availability: 'Open to work' } };
    assert.equal(
      buildPage({ ...ready, settings: open }).hero.badge,
      'Open to work',
    );
  });

  it('lists only technologies marked as expertise', () => {
    const skill = { name: 'One', category: 'c', showInExpertise: true };
    const page = buildPage({
      ...ready,
      skills: [skill, { ...skill, name: 'Two', showInExpertise: false }],
    });
    assert.deepEqual(page.skills, ['One']);
  });

  it('sets only asterisked words in the accent', () => {
    assert.deepEqual(accentParts('Made to *last*'), [
      { text: 'Made to', accent: false },
      { text: 'last', accent: true },
    ]);
    assert.deepEqual(accentParts('Five * five'), [
      { text: 'Five * five', accent: false },
    ]);
  });

  it('offers only the contacts that exist', () => {
    assert.deepEqual(
      contactLinks(ready.settings).map((link) => link.label),
      ['Email me', 'Profile'],
    );
  });
});
