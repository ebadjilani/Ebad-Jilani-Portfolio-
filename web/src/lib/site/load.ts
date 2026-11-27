// Loads everything the pages share, once per build.
import {
  getAboutPage,
  getExperience,
  getHomePage,
  getPosts,
  getProjects,
  getSiteSettings,
  getTestimonials,
} from '../content/index.ts';
import { buildChrome } from './chrome.ts';
import { routesFor, type HomeContent } from './home.ts';

async function load() {
  const [settings, home, about, projects, experience, testimonials, posts] =
    await Promise.all([
      getSiteSettings(),
      getHomePage(),
      getAboutPage(),
      getProjects(),
      getExperience(),
      getTestimonials(),
      getPosts(),
    ]);
  const content = {
    settings,
    home,
    about,
    projects,
    experience,
    testimonials,
    posts,
  } satisfies HomeContent;
  const routes = routesFor(content);
  const chrome = settings
    ? buildChrome(settings, { homePath: '/', sections: new Set(), routes })
    : undefined;

  return { content, routes, chrome };
}

let cache: ReturnType<typeof load> | undefined;

export function loadSite() {
  // Development reloads content on every request.
  if (import.meta.env.DEV) return load();
  cache ??= load();
  return cache;
}
