import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { SiteImage } from '../../src/lib/content/types.ts';
import { imageAttributes } from '../../src/lib/sanity/image.ts';

const project = { projectId: 'testproject', dataset: 'development' };
const image: SiteImage = {
  assetId: 'image-test0000-2000x1000-jpg',
  alt: 'Test image',
  width: 2000,
  height: 1000,
  lqip: 'data:image/png;base64,AAAA',
};

const widthsOf = (srcset: string) =>
  [...srcset.matchAll(/ (\d+)w/g)].map((match) => Number(match[1]));

describe('image addresses', () => {
  it('builds responsive addresses with dimensions and alt text', () => {
    const result = imageAttributes(image, project, { sizes: '50vw' });
    assert.match(result.src, /^https:\/\/cdn\.sanity\.io\/images\/testproject/);
    assert.match(result.src, /auto=format/);
    assert.equal(result.width, 2000);
    assert.equal(result.height, 1000);
    assert.equal(result.alt, 'Test image');
    assert.equal(result.sizes, '50vw');
    assert.equal(result.placeholder, image.lqip);
  });

  it('never enlarges beyond the original', () => {
    const { srcset } = imageAttributes(image, project);
    assert.deepEqual(widthsOf(srcset), [400, 640, 960, 1280, 1600, 2000]);
  });

  it('allows for a crop', () => {
    const result = imageAttributes(
      { ...image, crop: { top: 0, bottom: 0.5, left: 0.25, right: 0.25 } },
      project,
    );
    assert.equal(result.width, 1000);
    assert.equal(result.height, 500);
    assert.equal(Math.max(...widthsOf(result.srcset)), 1000);
    assert.match(result.src, /rect=/);
  });
});
