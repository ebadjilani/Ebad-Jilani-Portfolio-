import { aboutPage } from './documents/aboutPage.ts';
import { blogArticle } from './documents/blogArticle.ts';
import { experience } from './documents/experience.ts';
import { homePage } from './documents/homePage.ts';
import { project } from './documents/project.ts';
import { siteSettings } from './documents/siteSettings.ts';
import { skill } from './documents/skill.ts';
import { testimonial } from './documents/testimonial.ts';
import { codeBlock } from './objects/codeBlock.ts';
import { duration } from './objects/duration.ts';
import { faq } from './objects/faq.ts';
import { imageWithAlt } from './objects/imageWithAlt.ts';
import { link } from './objects/link.ts';
import { principle } from './objects/principle.ts';
import { richText } from './objects/richText.ts';
import { seo } from './objects/seo.ts';
import { service } from './objects/service.ts';
import { socialLink } from './objects/socialLink.ts';
import { storyAnnotatedImage } from './objects/storyAnnotatedImage.ts';
import { storyComparison } from './objects/storyComparison.ts';
import { storyGallery } from './objects/storyGallery.ts';
import { storyImage } from './objects/storyImage.ts';
import { storyResults } from './objects/storyResults.ts';
import { storyText } from './objects/storyText.ts';

/** Documents of which there is exactly one. */
export const singletonTypes = ['siteSettings', 'homePage', 'aboutPage'];

export const schemaTypes = [
  siteSettings,
  homePage,
  aboutPage,
  project,
  experience,
  skill,
  testimonial,
  blogArticle,
  seo,
  codeBlock,
  link,
  imageWithAlt,
  richText,
  socialLink,
  duration,
  service,
  principle,
  faq,
  storyText,
  storyResults,
  storyImage,
  storyGallery,
  storyAnnotatedImage,
  storyComparison,
];
