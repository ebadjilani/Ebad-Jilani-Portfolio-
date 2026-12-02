// Every query lives here. Run `pnpm typegen` after changing one.
import { defineQuery } from 'groq';

const image = /* groq */ `{
  "assetId": asset->_id,
  "dimensions": asset->metadata.dimensions{width, height},
  "lqip": asset->metadata.lqip,
  crop,
  hotspot,
  alt,
  caption,
  capturedOn
}`;

const seo = /* groq */ `{title, description, image ${image}}`;

const link = /* groq */ `{label, href}`;

const projectReference = /* groq */ `{
  title,
  "slug": slug.current,
  visibility
}`;

const technologies = /* groq */ `technologies[]->{name, category}`;

const projectCard = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  category,
  coverImage ${image},
  mobileImage ${image},
  accent,
  client,
  clientApproved,
  industry,
  myRole,
  duration{startDate, endDate, ongoing, note},
  featured,
  order,
  visibility,
  roleConfirmed,
  permissionGranted,
  liveUrl,
  "hasCaseStudy": count(story) > 0
`;

export const siteSettingsQuery = defineQuery(`
  *[_id == "siteSettings"][0]{
    _id,
    title,
    description,
    wordmark{text, logo ${image}},
    professionalTitle,
    socialLinks[]{platform, url},
    contact{email, bookingUrl, location, availability},
    defaultSeo ${seo},
    cta{primary ${link}, contact ${link}},
    "cvUrl": cvFile.asset->url
  }
`);

export const homePageQuery = defineQuery(`
  *[_id == "homePage"][0]{
    _id,
    headline,
    intro,
    services[]{
      title,
      summary,
      "relatedProjects": relatedProjects[]->${projectReference}
    },
    faqs[]{question, answer},
    headlineWords
  }
`);

export const aboutPageQuery = defineQuery(`
  *[_id == "aboutPage"][0]{
    _id,
    introduction,
    portrait ${image},
    biography,
    principles[]{title, text}
  }
`);

export const projectsQuery = defineQuery(`
  *[_type == "project" && visibility != "hidden"]
    | order(coalesce(order, 999999) asc, title asc){${projectCard}}
`);

export const projectBySlugQuery = defineQuery(`
  *[_type == "project" && slug.current == $slug && visibility != "hidden"][0]{
    ${projectCard},
    fullDescription,
    ${technologies},
    story[]{
      _key,
      _type,
      section,
      heading,
      body,
      entries[]{statement, basis, confirmed},
      image ${image},
      images[] ${image},
      notes[]{text},
      before ${image},
      after ${image}
    },
    homeCapture ${image},
    "relatedProjects": relatedProjects[]->${projectReference},
    urlCheckedOn,
    agencyCredit,
    seo ${seo}
  }
`);

export const experienceQuery = defineQuery(`
  *[_type == "experience"]
    | order(coalesce(order, 999999) asc, startDate desc){
      _id,
      company,
      position,
      employmentType,
      startDate,
      endDate,
      current,
      description,
      responsibilities,
      ${technologies},
      location,
      "projects": projects[]->${projectReference},
      confirmed
    }
`);

export const skillsQuery = defineQuery(`
  *[_type == "skill"] | order(coalesce(order, 999999) asc, name asc){
    _id,
    name,
    category,
    description,
    showInExpertise,
    confirmed
  }
`);

export const testimonialsQuery = defineQuery(`
  *[_type == "testimonial"] | order(coalesce(order, 999999) asc){
    _id,
    clientName,
    position,
    company,
    quote,
    image ${image},
    "project": project->${projectReference},
    receivedOn,
    permissionGranted
  }
`);

export const postsQuery = defineQuery(`
  *[_type == "blogArticle"] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage ${image},
    body,
    author,
    publishedAt,
    updatedAt,
    categories,
    tags,
    "relatedProjects": relatedProjects[]->${projectReference},
    seo ${seo}
  }
`);
