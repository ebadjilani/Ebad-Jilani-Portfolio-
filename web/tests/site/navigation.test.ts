import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  isCurrent,
  projectHref,
  resolveHref,
  resolveNavigation,
  siteRoutes,
} from '../../src/lib/site/navigation.ts';

const sections = new Set(['work', 'about', 'experience', 'contact']);
const home = { homePath: '/', sections, routes: ['/'] };

describe('generated pages', () => {
  const nothing = {
    site: false,
    work: false,
    experience: false,
    writing: false,
  };

  it('depend on published content', () => {
    assert.deepEqual(siteRoutes(nothing), ['/']);
    assert.deepEqual(siteRoutes({ ...nothing, work: true }), ['/']);
    assert.deepEqual(siteRoutes({ ...nothing, site: true, work: true }), [
      '/',
      '/about',
      '/contact',
      '/work',
    ]);
  });
});

describe('links without pages', () => {
  it('lead to homepage sections', () => {
    assert.deepEqual(resolveNavigation(home), [
      { label: 'Work', href: '/#work' },
      { label: 'About', href: '/#about' },
      { label: 'Experience', href: '/#experience' },
    ]);
    assert.equal(resolveHref('/contact', home), '/#contact');
  });

  it('stay on the homepage being shown', () => {
    assert.equal(
      resolveHref('/work', { ...home, homePath: '/sample' }),
      '/sample#work',
    );
  });

  it('are left out when the section is absent', () => {
    const context = { ...home, sections: new Set(['work']) };
    assert.deepEqual(
      resolveNavigation(context).map((item) => item.label),
      ['Work'],
    );
    for (const href of ['/about', '/contact', '/#about', '/blog', '/unknown']) {
      assert.equal(resolveHref(href, context), undefined, href);
    }
  });
});

describe('links with pages', () => {
  const routes = ['/', '/work', '/about', '/blog'];

  it('lead to the pages', () => {
    assert.deepEqual(
      resolveNavigation({ ...home, sections: new Set(), routes }).map(
        (item) => item.href,
      ),
      ['/work', '/about', '/blog'],
    );
  });

  it('link projects only when project pages exist', () => {
    assert.equal(projectHref('sample', ['/']), undefined);
    assert.equal(projectHref('sample', routes), '/work/sample');
  });

  it('mark the current page and its children', () => {
    assert.ok(isCurrent('/work', '/work/'));
    assert.ok(isCurrent('/work', '/work/accelerec/'));
    assert.ok(!isCurrent('/work', '/workshop'));
    assert.ok(!isCurrent('/', '/work'));
    assert.ok(!isCurrent('/#work', '/'));
  });
});

describe('other addresses', () => {
  it('pass through', () => {
    for (const href of [
      'https://example.com',
      'mailto:someone@example.com',
      'tel:+10000000000',
    ]) {
      assert.equal(resolveHref(href, home), href);
    }
    assert.equal(resolveHref('/', home), '/');
  });
});
