// Arranges one project for its case study. Pure: only published content is used,
// and a missing part is left out.
import type { Project, RichTextBlock, StoryBlock } from '../content/types.ts';

const textOf = (block: RichTextBlock) =>
  block.children.map((child) => child.text).join('');

type TextBlock = Extract<StoryBlock, { type: 'text' }>;

export function buildCaseStudy(project: Project) {
  const texts = project.story.filter(
    (block): block is TextBlock => block.type === 'text',
  );
  const named = (section: TextBlock['section']) =>
    texts.find((block) => block.section === section);
  const features = named('features');
  const shown = ['overview', 'context', 'features', 'identity'];

  return {
    slug: project.slug,
    title: project.title,
    summary: project.shortDescription,
    industry: project.industry,
    role: project.myRole,
    accent: project.accent,
    client: project.client,
    technologies: project.technologies.map((item) => item.name),
    cover: project.coverImage,
    phone: project.mobileImage,
    capture: project.homeCapture,
    overview: named('overview')?.body ?? project.fullDescription,
    context: named('context'),
    features: features
      ? {
          heading: features.heading,
          items: features.body.map(textOf).filter(Boolean),
        }
      : undefined,
    identity: named('identity'),
    /** Written sections beyond the four with their own layout, in order. */
    more: texts.filter((block) => !shown.includes(block.section)),
    screens: project.story.flatMap((block) => {
      if (block.type === 'image') return [block.image];
      if (block.type === 'annotatedImage') return [block.image];
      if (block.type === 'gallery') return block.images;
      if (block.type === 'comparison') return [block.before, block.after];
      return [];
    }),
    results: project.story.flatMap((block) =>
      block.type === 'results' ? block.entries : [],
    ),
    seo: project.seo,
  };
}

export type CaseStudy = ReturnType<typeof buildCaseStudy>;
