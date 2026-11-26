import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  projectHref,
  resolveHref,
  resolveNavigation,
} from '../../src/lib/site/navigation.ts';

const all = new Set(['work', 'about', 'experience', 'contact']);
const home = { homePath: '/', sections: all };

describe('links before pages exist', () => {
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
      resolveHref('/work', { homePath: '/sample', sections: all }),
      '/sample#work',
    );
  });

  it('are left out when the section is absent', () => {
    const context = { homePath: '/', sections: new Set(['work']) };
    assert.deepEqual(
      resolveNavigation(context).map((item) => item.label),
      ['Work'],
    );
    for (const href of ['/about', '/contact', '/#about', '/blog', '/unknown']) {
      assert.equal(resolveHref(href, context), undefined, href);
    }
  });
});

describe('links once pages exist', () => {
  const routes = ['/', '/work', '/about'];

  it('lead to the pages', () => {
    assert.deepEqual(
      resolveNavigation({ ...home, routes }).map((item) => item.href),
      ['/work', '/about', '/about#experience'],
    );
  });

  it('link projects only when project pages exist', () => {
    assert.equal(projectHref('sample'), undefined);
    assert.equal(projectHref('sample', routes), '/work/sample');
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
