// Artificial test data in the shape the queries return. Nothing here describes
// a real person, project or client.

export const rawImage = {
  assetId: 'image-test0000-2000x1000-jpg',
  dimensions: { width: 2000, height: 1000 },
  lqip: 'data:image/png;base64,AAAA',
  crop: null,
  hotspot: null,
  alt: 'Test image',
  caption: null,
  capturedOn: null,
};

/** Only the required fields have values, as a query would return them. */
export const rawProjectCard = {
  _id: 'test-project',
  title: 'Test project',
  slug: 'test-project',
  shortDescription: 'Artificial description.',
  category: 'other',
  coverImage: rawImage,
  client: null,
  clientApproved: false,
  industry: null,
  myRole: 'Test role',
  duration: null,
  featured: null,
  order: null,
  visibility: null,
  roleConfirmed: true,
  permissionGranted: true,
  hasCaseStudy: null,
};

export const rawProject = {
  ...rawProjectCard,
  fullDescription: null,
  technologies: null,
  story: null,
  relatedProjects: null,
  liveUrl: null,
  urlCheckedOn: null,
  agencyCredit: null,
  seo: null,
};

export const rawTextBlock = {
  _type: 'block',
  _key: 'b1',
  style: 'normal',
  children: [{ _type: 'span', _key: 's1', text: 'Test text.', marks: [] }],
  markDefs: [],
};

export const rawStory = [
  {
    _key: 'k1',
    _type: 'storyText',
    section: 'overview',
    heading: null,
    body: [rawTextBlock],
  },
  {
    _key: 'k2',
    _type: 'storyResults',
    heading: null,
    entries: [
      { statement: 'Test statement', basis: 'Test basis', confirmed: true },
    ],
  },
  { _key: 'k3', _type: 'storyImage', image: rawImage },
  {
    _key: 'k4',
    _type: 'storyGallery',
    heading: null,
    images: [rawImage, rawImage],
  },
  {
    _key: 'k5',
    _type: 'storyAnnotatedImage',
    image: rawImage,
    notes: [{ text: 'Test note' }],
  },
  { _key: 'k6', _type: 'storyComparison', before: rawImage, after: rawImage },
];

export const rawSiteSettings = {
  _id: 'siteSettings',
  title: 'Test site',
  description: 'Artificial description.',
  wordmark: {
    text: 'Test wordmark',
    // An untouched image field, as the query returns it.
    logo: { assetId: null, alt: null },
  },
  professionalTitle: null,
  socialLinks: null,
  contact: null,
  defaultSeo: { title: null, description: null, image: null },
  cta: {
    primary: { label: 'See work', href: '/work' },
    contact: { label: 'Contact', href: '/contact' },
  },
  cvUrl: null,
};
