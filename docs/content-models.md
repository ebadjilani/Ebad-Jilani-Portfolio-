# Content models

"Required" means required to publish. Drafts may be incomplete. Leave unknown
facts empty; never enter placeholder text.

## Documents

| Document | How many |
| --- | --- |
| `siteSettings`, `homePage`, `aboutPage` | One each |
| `project`, `experience`, `skill`, `testimonial` | Many |
| `blogArticle` | Many |

### siteSettings

| Field | Rule |
| --- | --- |
| `title`, `description` | Required |
| `wordmark` | `text` required, `logo` optional |
| `professionalTitle` | Optional |
| `socialLinks` | Platform and `https` address |
| `contact` | `email`, `bookingUrl`, `location`, `availability`; all optional |
| `defaultSeo` | Required |
| `cta` | `primary` and `contact` links, both required |
| `cvFile` | Optional |

### homePage

`headline` (required), `intro`, `services` (title, summary, related projects).

### aboutPage

`introduction`, `portrait`, `biography`, `principles` (title, text).

### project

| Field | Rule |
| --- | --- |
| `title`, `slug` | Required. Slug unique, lowercase with hyphens; `dev` is reserved |
| `shortDescription` | Required, 160 characters at most |
| `fullDescription` | Optional rich text |
| `category` | Required: SaaS, business website, corporate, hospitality, events, publishing, home services, other |
| `coverImage` | Required |
| `mobileImage` | Optional phone capture |
| `accent` | Optional hex colour |
| `client`, `clientApproved` | A client name needs approval |
| `industry` | Optional |
| `myRole` | Optional; needs `roleConfirmed` |
| `technologies` | Skill references |
| `duration` | `startDate`, `endDate`, `ongoing`, `note` |
| `story` | Optional blocks |
| `relatedProjects` | Up to three, not itself |
| `liveUrl`, `urlCheckedOn` | `https` only |
| `agencyCredit` | Optional |
| `featured`, `order` | Control homepage selection and order |
| `visibility` | `listed` or `hidden` |
| `roleConfirmed` | Must be true when a role is entered |
| `permissionGranted` | Must be true |
| `seo` | Falls back to title and summary |

`hidden` removes a project from the website, but it remains publicly readable.
Unpublish to withdraw it.

Only the slugs in `web/src/lib/site/inventory.ts` are accepted by the website.

### blogArticle

`title`, `slug`, `excerpt` (200 characters at most), `body` (rich text and code
blocks) and `publishedAt`. Optional: `coverImage`, `author`, `updatedAt`,
`categories`, `tags`, `relatedProjects`, `seo`.

### experience

`company` and `position` required; `confirmed` must be true. Optional:
`employmentType`, `startDate`, `endDate`, `current`, `description`,
`responsibilities`, `technologies`, `location`, `projects`, `order`.

### skill

`name` and `category` required. `description` and `order` optional.
`showInExpertise` is off by default and needs `confirmed`.

### testimonial

`clientName` and `quote` required; `permissionGranted` must be true. Optional:
`position`, `company`, `image`, `project`, `order`, `receivedOn`.

## Shared objects

| Object | Fields |
| --- | --- |
| `seo` | `title`, `description`, `image` |
| `link` | `label`, `href` |
| `imageWithAlt` | image with `alt` (required once an image is chosen), `caption`, `capturedOn` |
| `richText` | Paragraphs, two heading levels, lists, bold, emphasis, links |
| `socialLink`, `duration`, `service`, `principle` | As above |

## Story blocks

A project has a case study when `story` has content.

| Block | Covers |
| --- | --- |
| `storyText` | Overview, problem, context, features, identity, contribution, approach, implementation, challenge, solution, lesson |
| `storyResults` | Entries with `statement`, `basis` and `confirmed`, all required |
| `storyImage` | One image |
| `storyGallery` | Two or more images |
| `storyAnnotatedImage` | Image with numbered notes |
| `storyComparison` | Before and after images |

## Relationships

```text
homePage    -> services -> project
project     -> skill, project (related)
experience  -> skill, project
testimonial -> project
```

Each is stored once. References to unpublished documents are left out.

## Editing workflow

1. Create a draft and add what is known.
2. Confirm facts and permission, then tick the confirmations.
3. Upload only screenshots that are safe to make public, with alt text.
4. Preview, then publish.
5. Rebuild the website.
