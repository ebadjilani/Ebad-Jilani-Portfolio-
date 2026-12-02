// What pages receive. Independent of the CMS. Empty optional values are absent.

export interface SiteImage {
  assetId: string;
  alt: string;
  width: number;
  height: number;
  lqip?: string | undefined;
  caption?: string | undefined;
  capturedOn?: string | undefined;
  crop?:
    { top: number; bottom: number; left: number; right: number } | undefined;
  hotspot?: { x: number; y: number; width: number; height: number } | undefined;
}

export interface Link {
  label: string;
  href: string;
}

export interface Seo {
  title?: string | undefined;
  description?: string | undefined;
  image?: SiteImage | undefined;
}

export interface RichTextBlock {
  _type: 'block';
  _key: string;
  style?: 'normal' | 'h2' | 'h3' | undefined;
  listItem?: 'bullet' | 'number' | undefined;
  level?: number | undefined;
  children: {
    _type: 'span';
    _key: string;
    text: string;
    marks?: string[] | undefined;
  }[];
  markDefs?: { _type: 'link'; _key: string; href: string }[] | undefined;
}

export interface SiteSettings {
  title: string;
  description: string;
  wordmark: { text: string; logo?: SiteImage | undefined };
  professionalTitle?: string | undefined;
  socialLinks: { platform: string; url: string }[];
  contact: {
    email?: string | undefined;
    bookingUrl?: string | undefined;
    location?: string | undefined;
    availability?: string | undefined;
  };
  defaultSeo: Seo;
  cta: { primary: Link; contact: Link };
  cvUrl?: string | undefined;
}

export interface ProjectReference {
  title: string;
  slug: string;
}

export interface Service {
  title: string;
  summary: string;
  relatedProjects: ProjectReference[];
}

export interface HomePage {
  headline: string;
  intro?: string | undefined;
  services: Service[];
  faqs: { question: string; answer: string }[];
  headlineWords: string[];
}

export interface AboutPage {
  introduction?: string | undefined;
  portrait?: SiteImage | undefined;
  biography: RichTextBlock[];
  principles: { title: string; text: string }[];
}

export type ProjectCategory =
  | 'events'
  | 'publishing'
  | 'home-services'
  | 'saas'
  | 'business-website'
  | 'corporate'
  | 'hospitality'
  | 'other';

export interface Duration {
  startDate?: string | undefined;
  endDate?: string | undefined;
  ongoing?: boolean | undefined;
  note?: string | undefined;
}

export interface ProjectCard {
  title: string;
  slug: string;
  shortDescription: string;
  category: ProjectCategory;
  coverImage: SiteImage;
  mobileImage?: SiteImage | undefined;
  accent?: string | undefined;
  client?: string | undefined;
  industry?: string | undefined;
  myRole?: string | undefined;
  duration?: Duration | undefined;
  featured: boolean;
  order?: number | undefined;
  liveUrl?: string | undefined;
  hasCaseStudy: boolean;
}

export type StorySection =
  | 'overview'
  | 'problem'
  | 'context'
  | 'features'
  | 'identity'
  | 'contribution'
  | 'approach'
  | 'implementation'
  | 'challenge'
  | 'solution'
  | 'lesson';

export type StoryBlock = { key: string } & (
  | {
      type: 'text';
      section: StorySection;
      heading?: string | undefined;
      body: RichTextBlock[];
    }
  | {
      type: 'results';
      heading?: string | undefined;
      entries: { statement: string; basis: string }[];
    }
  | { type: 'image'; image: SiteImage }
  | { type: 'gallery'; heading?: string | undefined; images: SiteImage[] }
  | { type: 'annotatedImage'; image: SiteImage; notes: string[] }
  | { type: 'comparison'; before: SiteImage; after: SiteImage }
);

export interface Technology {
  name: string;
  category: string;
}

export interface Project extends ProjectCard {
  fullDescription: RichTextBlock[];
  technologies: Technology[];
  story: StoryBlock[];
  /** The whole home page of the project's website, as one tall image. */
  homeCapture?: SiteImage | undefined;
  relatedProjects: ProjectReference[];
  urlCheckedOn?: string | undefined;
  agencyCredit?: string | undefined;
  seo: Seo;
}

export interface Experience {
  company: string;
  position: string;
  employmentType?: string | undefined;
  startDate?: string | undefined;
  endDate?: string | undefined;
  current: boolean;
  description?: string | undefined;
  responsibilities: string[];
  technologies: Technology[];
  location?: string | undefined;
  projects: ProjectReference[];
}

export interface Skill {
  name: string;
  category: string;
  description?: string | undefined;
  showInExpertise: boolean;
}

export interface Testimonial {
  clientName: string;
  position?: string | undefined;
  company?: string | undefined;
  quote: string;
  image?: SiteImage | undefined;
  project?: ProjectReference | undefined;
  receivedOn?: string | undefined;
}

export interface CodeBlock {
  _type: 'codeBlock';
  _key: string;
  language?: string | undefined;
  code: string;
}

export interface Post {
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: SiteImage | undefined;
  body: (RichTextBlock | CodeBlock)[];
  author?: string | undefined;
  publishedAt: string;
  updatedAt?: string | undefined;
  categories: string[];
  tags: string[];
  relatedProjects: ProjectReference[];
  seo: Seo;
}
