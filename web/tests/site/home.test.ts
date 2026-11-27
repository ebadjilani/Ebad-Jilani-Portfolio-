// Artificial values only.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { ProjectCard } from '../../src/lib/content/types.ts';
import { contactLinks } from '../../src/lib/site/chrome.ts';
import {
  buildHome,
  isHomeReady,
  projectYear,
  routesFor,
  selectFeatured,
  type HomeContent,
  type ReadyContent,
} from '../../src/lib/site/home.ts';

const image = {
  assetId: 'sample:t',
  alt: 't',
  width: 1,
  height: 1,
};

const project = (title: string, extra: Partial<ProjectCard> = {}) => ({
  title,
  slug: title.toLowerCase(),
  shortDescription: 'd',
  category: 'other' as const,
  coverImage: image,
  featured: true,
  hasCaseStudy: false,
  ...extra,
});

const ready: ReadyContent = {
  settings: {
    title: 'Title',
    description: 'Description',
    wordmark: { text: 'Name' },
    socialLinks: [],
    contact: { email: 'someone@example.com' },
    defaultSeo: {},
    cta: {
      primary: { label: 'Work', href: '/work' },
      contact: { label: 'Contact', href: '/contact' },
    },
  },
  home: { headline: 'Headline', services: [] },
  projects: [project('One')],
  experience: [],
  testimonials: [],
};

const build = (content: ReadyContent = ready, routes = ['/']) =>
  buildHome(content, { homePath: '/', routes });

describe('featured projects', () => {
  it('keeps featured ones, ordered, then by title, at most four', () => {
    const result = selectFeatured([
      project('Zed'),
      project('Hidden', { featured: false, order: 1 }),
      project('Second', { order: 2 }),
      project('Alpha'),
      project('First', { order: 1 }),
      project('Third', { order: 3 }),
    ]);
    assert.deepEqual(
      result.map((p) => p.title),
      ['First', 'Second', 'Third', 'Alpha'],
    );
  });
});

describe('readiness', () => {
  it('needs settings, a home page, a featured project and a contact', () => {
    assert.ok(isHomeReady(ready));
    const incomplete: HomeContent[] = [
      { ...ready, settings: undefined },
      { ...ready, home: undefined },
      { ...ready, projects: [] },
      { ...ready, projects: [project('x', { featured: false })] },
      { ...ready, settings: { ...ready.settings, contact: {} } },
    ];
    for (const content of incomplete) assert.ok(!isHomeReady(content));
  });

  it('decides which pages exist', () => {
    assert.deepEqual(routesFor(ready), ['/', '/about', '/contact', '/work']);
  });
});

describe('empty content', () => {
  const model = build();

  it('omits sections and the navigation that would point to them', () => {
    assert.deepEqual(model.services, []);
    assert.deepEqual(model.principles, []);
    assert.deepEqual(model.experience, []);
    assert.deepEqual(model.posts, []);
    assert.equal(model.introduction, undefined);
    assert.deepEqual(model.testimonials, []);
    assert.deepEqual(model.navigation, [{ label: 'Work', href: '/#work' }]);
  });

  it('invents no supporting text', () => {
    assert.equal(model.hero.intro, undefined);
    assert.equal(model.hero.title, undefined);
    assert.equal(model.projects[0]?.role, undefined);
    assert.equal(model.projects[0]?.year, undefined);
  });

  it('links to no page that does not exist', () => {
    assert.equal(model.projects[0]?.href, undefined);
    assert.equal(model.allWork, undefined);
  });
});

describe('links', () => {
  it('point to homepage sections without pages', () => {
    const model = build();
    assert.equal(model.hero.action?.href, '/#work');
    assert.equal(model.contact?.href, '/#contact');
    assert.deepEqual(
      model.contactSection.links.map((link) => link.label),
      ['Email'],
    );
  });

  it('point to pages once they exist', () => {
    const model = build(ready, ['/', '/work', '/contact']);
    assert.equal(model.hero.action?.href, '/work');
    assert.equal(model.allWork?.href, '/work');
    assert.equal(model.projects[0]?.href, '/work/one');
    assert.equal(model.contact?.href, '/contact');
  });

  it('drop an action that would lead nowhere', () => {
    const model = build({
      ...ready,
      settings: {
        ...ready.settings,
        cta: {
          ...ready.settings.cta,
          primary: { label: 'Blog', href: '/blog' },
        },
      },
    });
    assert.equal(model.hero.action, undefined);
  });

  it('show confirmed experience with only the dates known', () => {
    const model = build({
      ...ready,
      experience: [
        {
          company: 'c',
          position: 'p',
          current: true,
          responsibilities: [],
          technologies: [],
          projects: [],
        },
      ],
    });
    assert.equal(model.experience[0]?.start, undefined);
    assert.equal(model.experience[0]?.end, 'Present');
    assert.ok(model.navigation.some((item) => item.href === '/#experience'));
  });

  it('lists only supplied contact details', () => {
    assert.deepEqual(
      contactLinks({
        ...ready.settings,
        socialLinks: [{ platform: 'Profile', url: 'https://example.com' }],
      }),
      [
        { label: 'Email', href: 'mailto:someone@example.com' },
        { label: 'Profile', href: 'https://example.com' },
      ],
    );
  });
});

describe('project year', () => {
  it('shows only what the dates support', () => {
    assert.equal(projectYear(undefined), undefined);
    assert.equal(projectYear({ note: 'n' }), undefined);
    assert.equal(projectYear({ ongoing: true }), undefined);
    assert.equal(
      projectYear({ startDate: '2000-05-01', ongoing: true }),
      'Since 2000',
    );
    assert.equal(
      projectYear({ startDate: '2000-01-01', endDate: '2000-02-01' }),
      '2000',
    );
    assert.equal(
      projectYear({ startDate: '2000-01-01', endDate: '2001-01-01' }),
      '2000 to 2001',
    );
    assert.equal(projectYear({ startDate: '2000-01-01' }), '2000');
  });
});
