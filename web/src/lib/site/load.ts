// Everything the site's pages share, loaded once per build step. Undefined until
// there is enough published content, including a way to make contact.
import {
  getAboutPage,
  getExperience,
  getHomePage,
  getProjects,
  getSiteSettings,
  getSkills,
  getTestimonials,
} from '../content/index.ts';
import { buildPage, isReady } from './page.ts';

export async function loadSite() {
  const [settings, home, about, projects, experience, testimonials, skills] =
    await Promise.all([
      getSiteSettings(),
      getHomePage(),
      getAboutPage(),
      getProjects(),
      getExperience(),
      getTestimonials(),
      getSkills(),
    ]);
  const content = {
    settings,
    home,
    about,
    projects,
    experience,
    testimonials,
    skills,
  };
  if (!isReady(content)) return undefined;
  return { settings: content.settings, model: buildPage(content) };
}
