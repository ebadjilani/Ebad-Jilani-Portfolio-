// Project listing and case study selection. Pure.
import type {
  Project,
  ProjectCard,
  StoryBlock,
  StorySection,
} from '../content/types.ts';
import { projectYear, toCard } from './home.ts';

export const sectionTitles: Record<StorySection, string> = {
  overview: 'Overview',
  problem: 'Challenge',
  context: 'Context',
  features: 'What the product offers',
  identity: 'Visual identity',
  contribution: 'My contribution',
  approach: 'Approach',
  implementation: 'Technical implementation',
  challenge: 'Challenge',
  solution: 'Solution',
  lesson: 'What I learned',
};

/** The heading a block shows, with a stable anchor; images have none. */
export function sectionHeading(
  block: StoryBlock,
): { id: string; text: string } | undefined {
  const text =
    block.type === 'text'
      ? (block.heading ?? sectionTitles[block.section])
      : block.type === 'results'
        ? (block.heading ?? 'Results')
        : block.type === 'gallery'
          ? block.heading
          : undefined;
  return text ? { id: `section-${block.key}`, text } : undefined;
}

/** A contents list helps only when there is enough to move between. */
export function contents(blocks: StoryBlock[]) {
  const headings = blocks.flatMap((block) => sectionHeading(block) ?? []);
  return headings.length >= 4 ? headings : [];
}

/** The following project in display order, wrapping at the end. */
export function nextProject(
  projects: ProjectCard[],
  slug: string,
): ProjectCard | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0 || projects.length < 2) return undefined;
  return projects[(index + 1) % projects.length];
}

export function buildCaseStudy(
  project: Project,
  all: ProjectCard[],
  routes: readonly string[],
  basePath = '/work',
) {
  const next = nextProject(all, project.slug);
  const facts = [
    { label: 'Industry', value: project.industry },
    { label: 'My role', value: project.myRole },
    { label: 'Client', value: project.client },
    { label: 'Year', value: projectYear(project.duration) },
    {
      label: 'Technologies',
      value:
        project.technologies.map((item) => item.name).join(', ') || undefined,
    },
    { label: 'Credit', value: project.agencyCredit },
  ].flatMap(({ label, value }) => (value ? [{ label, value }] : []));

  return {
    card: toCard(project, routes),
    index: all.findIndex((item) => item.slug === project.slug),
    facts,
    /** Says plainly that a page describes the product, not a contribution. */
    contributionPending:
      !project.myRole &&
      !project.story.some(
        (block) => block.type === 'text' && block.section === 'contribution',
      ),
    fullDescription: project.fullDescription,
    contents: contents(project.story),
    story: project.story,
    checkedOn: project.urlCheckedOn,
    related: project.relatedProjects.map((item) => ({
      title: item.title,
      href: `${basePath}/${item.slug}`,
    })),
    next: next
      ? { title: next.title, href: `${basePath}/${next.slug}` }
      : undefined,
    meta: {
      title: project.seo.title ?? `${project.title} case study | Ebad Jilani`,
      description: project.seo.description ?? project.shortDescription,
      image: project.seo.image ?? project.coverImage,
    },
  };
}

export type CaseStudyModel = ReturnType<typeof buildCaseStudy>;
