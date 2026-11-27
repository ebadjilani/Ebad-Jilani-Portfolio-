import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ContentValidationError } from '../../src/lib/content/errors.ts';
import * as schemas from '../../src/lib/content/schemas.ts';
import {
  rawImage,
  rawProject,
  rawSiteSettings,
  rawStory,
  rawTextBlock,
} from './fixtures.ts';

const check = (raw: unknown) =>
  schemas.validate(schemas.project, raw, 'project');

/** Asserts that validation fails and names the document and field. */
function rejects(change: object, field: RegExp) {
  assert.throws(
    () => check({ ...rawProject, ...change }),
    (error: unknown) => {
      assert.ok(error instanceof ContentValidationError);
      assert.match(error.message, /Invalid project "test-project"/);
      assert.match(error.message, field);
      return true;
    },
  );
}

describe('valid and optional data', () => {
  it('accepts a project with only the required fields', () => {
    const project = check(rawProject);
    assert.equal(project.client, undefined);
    assert.equal(project.duration, undefined);
    assert.deepEqual(project.story, []);
    assert.deepEqual(project.technologies, []);
    assert.equal(project.featured, false);
    assert.equal(project.visibility, 'listed');
  });

  it('accepts every story block', () => {
    assert.equal(check({ ...rawProject, story: rawStory }).story.length, 6);
  });

  it('treats blank text and untouched image fields as absent', () => {
    const settings = schemas.validate(
      schemas.siteSettings,
      { ...rawSiteSettings, professionalTitle: '   ' },
      'siteSettings',
    );
    assert.equal(settings.professionalTitle, undefined);
    assert.equal(settings.wordmark.logo, undefined);
    assert.deepEqual(settings.contact, {});
  });

  it('drops references to unpublished documents', () => {
    const project = check({
      ...rawProject,
      relatedProjects: [null, { title: 'Other', slug: 'other' }],
    });
    assert.equal(project.relatedProjects.length, 1);
  });
});

describe('invalid required data', () => {
  it('names each missing required field', () => {
    for (const field of [
      'title',
      'shortDescription',
      'category',
      'coverImage',
    ]) {
      rejects({ [field]: null }, new RegExp(`- ${field}:`));
    }
  });

  it('rejects unconfirmed role or permission', () => {
    rejects({ roleConfirmed: false }, /roleConfirmed: must be confirmed/);
    assert.doesNotThrow(() =>
      check({ ...rawProject, myRole: null, roleConfirmed: false }),
    );
    rejects({ permissionGranted: null }, /permissionGranted: must be/);
  });

  it('rejects an unapproved client name', () => {
    rejects(
      { client: 'Test Client', clientApproved: false },
      /clientApproved: client name is not approved/,
    );
  });

  it('rejects an unconfirmed result', () => {
    rejects(
      {
        story: [
          {
            _key: 'k',
            _type: 'storyResults',
            entries: [{ statement: 'x', basis: 'y', confirmed: false }],
          },
        ],
      },
      /story\.0\.entries\.0\.confirmed/,
    );
  });

  it('rejects a reserved address', () => {
    assert.throws(() => check({ ...rawProject, slug: 'dev' }), /slug:/);
  });

  it('rejects unsafe links, including inside text', () => {
    rejects({ liveUrl: 'http://example.com' }, /liveUrl/);
    rejects(
      {
        fullDescription: [
          {
            ...rawTextBlock,
            markDefs: [
              { _type: 'link', _key: 'l', href: 'javascript:alert(1)' },
            ],
          },
        ],
      },
      /fullDescription\.0\.markDefs\.0\.href/,
    );
  });

  it('requires alt text on a chosen image', () => {
    rejects({ coverImage: { ...rawImage, alt: '' } }, /coverImage\.alt/);
  });

  it('rejects an empty text section and an unknown block', () => {
    rejects(
      {
        story: [
          { _key: 'k', _type: 'storyText', section: 'overview', body: [] },
        ],
      },
      /story\.0\.body/,
    );
    rejects({ story: [{ _key: 'k', _type: 'unknown' }] }, /story\.0/);
  });

  it('rejects unconfirmed experience, skills and testimonials', () => {
    const cases = [
      [schemas.experience, { company: 'a', position: 'b', confirmed: false }],
      [schemas.skill, { name: 'a', category: 'b', showInExpertise: true }],
      [
        schemas.testimonial,
        { clientName: 'a', quote: 'b', permissionGranted: false },
      ],
    ] as const;
    for (const [schema, raw] of cases) {
      assert.throws(
        () => schemas.validate(schema, raw, 'test'),
        ContentValidationError,
      );
    }
  });
});
