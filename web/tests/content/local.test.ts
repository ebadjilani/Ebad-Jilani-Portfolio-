// The published local content must pass the same rules as CMS content.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';
import { localFetcher } from '../../src/lib/content/local/fetcher.ts';
import { projects } from '../../src/lib/content/local/data.ts';
import { createContent } from '../../src/lib/content/source.ts';
import { isReady } from '../../src/lib/site/page.ts';
import { approvedProjects } from '../../src/lib/site/inventory.ts';
import { rawProjectCard } from './fixtures.ts';

const content = createContent(localFetcher);

describe('local content', () => {
  it('holds exactly the six approved projects, in order', async () => {
    const list = await content.getProjects();
    assert.deepEqual(
      list.map((p) => p.slug),
      [...approvedProjects],
    );
    assert.equal(list.length, 6);
  });

  it('validates every project and its details', async () => {
    for (const slug of approvedProjects) {
      const project = await content.getProjectBySlug(slug);
      assert.ok(project, slug);
      assert.match(project.liveUrl ?? '', /^https:\/\//);
      assert.ok(project.story.length > 0);
      assert.ok(project.homeCapture);
    }
  });

  it('states a role only where the owner has stated one', async () => {
    const list = await content.getProjects();
    assert.deepEqual(
      list.filter((p) => p.myRole).map((p) => [p.slug, p.myRole]),
      [['accelerec', 'Full Stack Developer']],
    );
  });

  it('claims no technologies, results, dates or clients', async () => {
    for (const slug of approvedProjects) {
      const project = await content.getProjectBySlug(slug);
      assert.deepEqual(project?.technologies, []);
      assert.equal(project?.duration, undefined);
      assert.equal(project?.client, undefined);
      assert.ok(!project?.story.some((block) => block.type === 'results'));
    }
  });

  it('has a file for every image', () => {
    const ids = JSON.stringify(projects).match(/local:[a-z-]+/g) ?? [];
    assert.ok(ids.length >= 18);
    for (const id of ids) {
      const file = new URL(
        `../../src/assets/projects/${id.slice(6)}.jpg`,
        import.meta.url,
      );
      assert.ok(existsSync(file), id);
    }
  });

  it('is complete enough to publish, with a real contact', async () => {
    const [settings, home, list] = await Promise.all([
      content.getSiteSettings(),
      content.getHomePage(),
      content.getProjects(),
    ]);
    assert.ok(settings?.contact.email);
    assert.equal(settings.contact.bookingUrl, undefined);
    assert.ok((await content.getAboutPage())?.biography.length);
    assert.ok(
      isReady({
        settings,
        home,
        projects: list,
        experience: [],
        testimonials: [],
      }),
    );
    assert.equal((await content.getSkills()).length, 12);
    assert.deepEqual(await content.getExperience(), []);
    assert.deepEqual(await content.getTestimonials(), []);
    assert.deepEqual(await content.getPosts(), []);
  });
});

describe('approved projects only', () => {
  it('refuses any other project from any source', async () => {
    const other = createContent(async () => [rawProjectCard]);
    await assert.rejects(other.getProjects(), /not one of the approved/);
  });
});
