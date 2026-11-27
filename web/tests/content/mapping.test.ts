import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ContentFetchError,
  ContentValidationError,
} from '../../src/lib/content/errors.ts';
import { createContent } from '../../src/lib/content/source.ts';
import * as queries from '../../src/lib/sanity/queries.ts';
import {
  rawProject,
  rawProjectCard,
  rawSiteSettings,
  rawStory,
} from './fixtures.ts';

/** A stand-in for the CMS: no network. */
const returning = (value: unknown) =>
  createContent(
    async () => value,
    () => true,
  );

describe('without a configured CMS', () => {
  const content = createContent(null);

  it('returns nothing from every getter', async () => {
    assert.equal(await content.getSiteSettings(), undefined);
    assert.equal(await content.getHomePage(), undefined);
    assert.equal(await content.getAboutPage(), undefined);
    assert.equal(await content.getProjectBySlug('x'), undefined);
    assert.deepEqual(await content.getProjects(), []);
    assert.deepEqual(await content.getExperience(), []);
    assert.deepEqual(await content.getSkills(), []);
    assert.deepEqual(await content.getTestimonials(), []);
  });
});

describe('mapping', () => {
  it('maps a card and keeps confirmation flags out of pages', async () => {
    const [card] = await returning([rawProjectCard]).getProjects();
    assert.ok(card);
    assert.equal(card.coverImage.width, 2000);
    for (const key of [
      'roleConfirmed',
      'permissionGranted',
      'clientApproved',
      '_id',
    ]) {
      assert.ok(!(key in card), key);
    }
  });

  it('maps story blocks and removes result confirmation flags', async () => {
    const project = await returning({
      ...rawProject,
      story: rawStory,
    }).getProjectBySlug('test-project');
    assert.ok(project);
    assert.equal(project.hasCaseStudy, true);
    assert.deepEqual(
      project.story.map((block) => block.type),
      ['text', 'results', 'image', 'gallery', 'annotatedImage', 'comparison'],
    );
    assert.ok(!JSON.stringify(project.story).includes('confirmed'));
  });

  it('does not link to hidden projects', async () => {
    const project = await returning({
      ...rawProject,
      relatedProjects: [
        { title: 'Hidden', slug: 'hidden', visibility: 'hidden' },
        { title: 'Shown', slug: 'shown', visibility: 'listed' },
      ],
    }).getProjectBySlug('test-project');
    assert.deepEqual(project?.relatedProjects, [
      { title: 'Shown', slug: 'shown' },
    ]);
  });

  it('maps site settings', async () => {
    const settings = await returning(rawSiteSettings).getSiteSettings();
    assert.equal(settings?.cta.primary.href, '/work');
    assert.deepEqual(settings?.socialLinks, []);
  });

  it('returns undefined for an unpublished or unknown document', async () => {
    assert.equal(await returning(null).getProjectBySlug('none'), undefined);
  });

  it('passes the slug as a parameter, never inside the query', async () => {
    let seen: unknown;
    await createContent(async (query, params) => {
      seen = { query, params };
      return null;
    }).getProjectBySlug('x"] | *');
    assert.deepEqual(seen, {
      query: queries.projectBySlugQuery,
      params: { slug: 'x"] | *' },
    });
  });
});

describe('failures', () => {
  it('rejects two projects with one address', async () => {
    await assert.rejects(
      returning([rawProjectCard, rawProjectCard]).getProjects(),
      /used by more than one project/,
    );
  });

  it('rejects a result that is not a list', async () => {
    await assert.rejects(returning({}).getSkills(), ContentValidationError);
  });

  it('reports an unreachable CMS without hiding the cause', async () => {
    const failure = new Error('network down');
    const content = createContent(async () => {
      throw failure;
    });
    await assert.rejects(content.getProjects(), (error: unknown) => {
      assert.ok(error instanceof ContentFetchError);
      assert.equal(error.cause, failure);
      return true;
    });
  });
});
