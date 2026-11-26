import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createSanityClient } from '../../src/lib/sanity/client.ts';
import { readSanityConfig } from '../../src/lib/sanity/config.ts';

const build = { isBuild: true };
const dev = { isBuild: false };
const full = { projectId: 'testproject', dataset: 'development' };

describe('CMS configuration', () => {
  it('is optional: nothing set means not configured', () => {
    for (const env of [{}, { projectId: '', dataset: '  ' }]) {
      assert.deepEqual(readSanityConfig(env, build), { configured: false });
    }
  });

  it('fails when only one value is set', () => {
    for (const env of [
      { projectId: 'testproject' },
      { dataset: 'development' },
    ]) {
      assert.throws(() => readSanityConfig(env, build), /or neither/);
    }
  });

  it('fails on badly formed values', () => {
    assert.throws(
      () => readSanityConfig({ ...full, projectId: 'Bad Id' }, build),
      /PROJECT_ID/,
    );
    assert.throws(
      () => readSanityConfig({ ...full, dataset: 'a/b' }, build),
      /DATASET/,
    );
  });

  it('refuses preview during a build, even without other settings', () => {
    for (const env of [{ preview: true }, { ...full, preview: true }]) {
      assert.throws(() => readSanityConfig(env, build), /production build/);
    }
  });

  it('needs a project and a token for preview', () => {
    assert.throws(() => readSanityConfig({ preview: true }, dev), /Preview/);
    assert.throws(
      () => readSanityConfig({ ...full, preview: true }, dev),
      /TOKEN/,
    );
  });

  it('drops the token unless preview needs it', () => {
    const config = readSanityConfig({ ...full, token: 'test-token' }, build);
    assert.ok(config.configured);
    assert.equal(config.token, undefined);
  });
});

describe('CMS client', () => {
  it('reads published content without a token or API cache', () => {
    const config = readSanityConfig(full, build);
    assert.ok(config.configured);
    const options = createSanityClient(config).config();
    assert.equal(options.perspective, 'published');
    assert.equal(options.useCdn, false);
    assert.equal(options.token, undefined);
  });

  it('reads drafts with a token only in preview', () => {
    const config = readSanityConfig(
      { ...full, preview: true, token: 'test-token' },
      dev,
    );
    assert.ok(config.configured);
    const options = createSanityClient(config).config();
    assert.equal(options.perspective, 'drafts');
    assert.equal(options.token, 'test-token');
  });
});
