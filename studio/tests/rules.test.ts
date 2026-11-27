// Artificial values only. Two layers: the rule functions, and whether the schema
// fields actually call them.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { schemaTypes } from '../schemaTypes/index.ts';
import * as rules from '../schemaTypes/validation/rules.ts';

type Custom = (value: unknown, context: unknown) => unknown;

/** Runs a field's validation against a recorder and returns what it set up. */
function inspect(typeName: string, fieldName: string) {
  const type = schemaTypes.find((t) => t.name === typeName) as unknown as {
    fields: { name: string; validation?: (rule: unknown) => unknown }[];
  };
  const field = type.fields.find((f) => f.name === fieldName);
  assert.ok(field, `${typeName}.${fieldName} exists`);

  const calls: string[] = [];
  const customs: Custom[] = [];
  const rule: unknown = new Proxy(
    {},
    {
      get: (_target, method: string) => (argument: unknown) => {
        calls.push(method);
        if (method === 'custom') customs.push(argument as Custom);
        return rule;
      },
    },
  );
  field.validation?.(rule);

  return {
    calls,
    run: (value: unknown, document: Record<string, unknown> = {}) =>
      customs.map((custom) => custom(value, { document })),
  };
}

describe('registered types', () => {
  const documents = schemaTypes
    .filter((t) => t.type === 'document')
    .map((t) => t.name)
    .sort();

  it('has exactly the approved documents', () => {
    assert.deepEqual(documents, [
      'aboutPage',
      'blogArticle',
      'experience',
      'homePage',
      'project',
      'siteSettings',
      'skill',
      'testimonial',
    ]);
  });
});

describe('project publishing', () => {
  it('blocks publishing without permission', () => {
    const field = inspect('project', 'permissionGranted');
    for (const value of [undefined, false, 'true']) {
      assert.equal(typeof field.run(value)[0], 'string');
    }
    assert.deepEqual(field.run(true), [true]);
  });

  it('blocks a stated role until it is confirmed', () => {
    const field = inspect('project', 'roleConfirmed');
    const document = { myRole: 'Test role' };
    assert.equal(typeof field.run(false, document)[0], 'string');
    assert.deepEqual(field.run(true, document), [true]);
    assert.deepEqual(field.run(false, {}), [true]);
  });

  it('blocks a client name that is not approved', () => {
    const field = inspect('project', 'clientApproved');
    const document = { client: 'Example Client' };
    assert.equal(typeof field.run(false, document)[0], 'string');
    assert.deepEqual(field.run(true, document), [true]);
    assert.deepEqual(field.run(false, {}), [true]);
  });

  it('reserves the dev slug and rejects badly formed slugs', () => {
    const field = inspect('project', 'slug');
    for (const current of ['dev', 'Has Space', '-start', 'a--b']) {
      assert.equal(typeof field.run({ current })[0], 'string', current);
    }
    assert.deepEqual(field.run({ current: 'sample-project' }), [true]);
    assert.ok(field.calls.includes('required'));
  });

  it('rejects a project related to itself, including from a draft', () => {
    const field = inspect('project', 'relatedProjects');
    const own = { _id: 'drafts.sample' };
    assert.equal(typeof field.run([{ _ref: 'sample' }], own)[0], 'string');
    assert.deepEqual(field.run([{ _ref: 'other' }], own), [true]);
    assert.ok(field.calls.includes('max'));
  });

  it('requires the agreed fields and leaves the rest optional', () => {
    for (const name of [
      'title',
      'slug',
      'shortDescription',
      'category',
      'coverImage',
    ]) {
      assert.ok(inspect('project', name).calls.includes('required'), name);
    }
    for (const name of [
      'fullDescription',
      'myRole',
      'client',
      'industry',
      'technologies',
      'duration',
      'story',
      'liveUrl',
      'agencyCredit',
      'order',
      'seo',
    ]) {
      assert.ok(!inspect('project', name).calls.includes('required'), name);
    }
  });
});

describe('other confirmations', () => {
  it('blocks unconfirmed experience and testimonials', () => {
    for (const [type, field] of [
      ['experience', 'confirmed'],
      ['testimonial', 'permissionGranted'],
    ] as const) {
      assert.equal(typeof inspect(type, field).run(false)[0], 'string', type);
    }
  });

  it('needs confirmation only for a skill shown as expertise', () => {
    const field = inspect('skill', 'confirmed');
    assert.equal(
      typeof field.run(false, { showInExpertise: true })[0],
      'string',
    );
    assert.deepEqual(field.run(false, { showInExpertise: false }), [true]);
  });

  it('leaves experience dates optional', () => {
    for (const name of ['startDate', 'endDate', 'employmentType', 'location']) {
      assert.ok(!inspect('experience', name).calls.includes('required'), name);
    }
  });
});

describe('links and addresses', () => {
  it('rejects unsafe links', () => {
    for (const value of [
      'javascript:alert(1)',
      'JavaScript:alert(1)',
      'data:text/html,x',
      'http://example.com',
      '//example.com',
      '/\\example.com',
      'example.com',
      ' https://example.com',
    ]) {
      assert.equal(typeof rules.safeHref(value), 'string', value);
    }
  });

  it('accepts safe links', () => {
    for (const value of [
      'https://example.com',
      'mailto:someone@example.com',
      'tel:+10000000000',
      '/work',
      '',
      undefined,
    ]) {
      assert.equal(rules.safeHref(value), true, String(value));
    }
  });

  it('requires https for website addresses', () => {
    assert.equal(rules.httpsUrl('https://example.com/a'), true);
    assert.equal(typeof rules.httpsUrl('http://example.com'), 'string');
    assert.equal(typeof rules.httpsUrl('https://'), 'string');
    assert.equal(rules.httpsUrl(undefined), true);
  });
});

describe('dates, results and images', () => {
  it('checks date consistency', () => {
    assert.equal(rules.consistentDates(undefined), true);
    assert.equal(rules.consistentDates({ startDate: '2000-01-01' }), true);
    assert.equal(
      typeof rules.consistentDates({
        startDate: '2000-02-01',
        endDate: '2000-01-01',
      }),
      'string',
    );
    for (const flag of ['ongoing', 'current']) {
      assert.equal(
        typeof rules.consistentDates({ endDate: '2000-01-01', [flag]: true }),
        'string',
      );
    }
  });

  it('blocks an unconfirmed result', () => {
    interface Node {
      name?: string;
      fields?: Node[];
      of?: Node[];
      validation?: (rule: unknown) => unknown;
    }
    const results = schemaTypes.find(
      (t) => t.name === 'storyResults',
    ) as unknown as Node;
    const confirmed = results.fields
      ?.find((f) => f.name === 'entries')
      ?.of?.[0]?.fields?.find((f) => f.name === 'confirmed');
    let custom: Custom | undefined;
    confirmed?.validation?.({
      custom: (fn: Custom) => {
        custom = fn;
      },
    });
    assert.ok(custom, 'the confirmed field has a rule');
    assert.equal(typeof custom(false, {}), 'string');
    assert.equal(custom(true, {}), true);
  });

  it('requires alt text only once an image is chosen', () => {
    assert.equal(rules.altWhenImageChosen(undefined), true);
    assert.equal(rules.altWhenImageChosen({}), true);
    assert.equal(
      typeof rules.altWhenImageChosen({ asset: {}, alt: ' ' }),
      'string',
    );
    assert.equal(rules.altWhenImageChosen({ asset: {}, alt: 'Sample' }), true);
  });
});
