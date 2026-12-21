/**
 * JSON-LD builders. Every page carries the WebSite + Person graph so search
 * and answer engines resolve the same entity everywhere; case studies point
 * back at it by @id rather than repeating it.
 */
import { site, socials } from '../config';
import { archive, disciplines, type WorkCollection, type WorkEntry } from './collections';

const abs = (path: string) => new URL(path, site.url).href;

export const personId = abs('/#person');
const websiteId = abs('/#website');

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  // The alias the DeviantArt Era archive was made under.
  alternateName: 'Neo Android',
  url: site.url,
  image: abs('/og-default.png'),
  jobTitle: 'Multimedia Content Developer',
  worksFor: { '@type': 'Organization', name: 'SQT Training', url: 'https://www.sqt-training.com' },
  nationality: { '@type': 'Country', name: 'Ireland' },
  description: site.description,
  sameAs: socials.map((s) => s.href),
  knowsAbout: [
    'Game design',
    'Narrative design',
    'Extended reality (XR)',
    'Virtual reality (VR) training design',
    'Unreal Engine',
    'C++',
    'C#',
    'Unity',
    'Blender',
    '3D animation',
    'Storyboarding',
    'Digital marketing',
    'Social media marketing',
    'Paid social advertising',
    'Search engine optimisation',
    'E-commerce marketing',
    'Email marketing',
    'HTML email design',
    'Answer engine optimisation',
    'E-learning content development',
    'Content creation',
    'Video editing',
    'Graphic design',
    'Photo manipulation',
    'Brand identity',
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Google Analytics 4',
    'Game development',
  ],
};

export const websiteGraph = [
  {
    '@type': 'WebSite',
    '@id': websiteId,
    url: site.url,
    name: `${site.name} — Portfolio`,
    description: site.description,
    inLanguage: 'en-GB',
    author: { '@id': personId },
  },
  person,
];

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

/** CreativeWork + breadcrumbs for a single case study page. */
export function caseStudySchema(entry: WorkEntry, imagePath: string) {
  const collection = entry.collection as WorkCollection;
  const discipline = disciplines[collection];
  const path = `${discipline.href}/${entry.id}`;
  const data = entry.data;
  const client = 'client' in data ? data.client : undefined;
  const tools = 'tools' in data ? data.tools : [];
  const archived = 'archive' in data && !!data.archive;

  // Playable games are VideoGames (a CreativeWork and a SoftwareApplication); everything else stays a CreativeWork.
  const engine = 'engine' in data ? (data.engine ?? '') : '';
  const itchUrl = 'itchUrl' in data ? data.itchUrl : undefined;
  const platforms = 'platforms' in data ? data.platforms : [];
  const isGame = collection === 'games' && (!!itchUrl || /Unreal|Unity|C#/.test(engine));
  const game = isGame
    ? {
        applicationCategory: 'Game',
        ...(platforms.length ? { gamePlatform: platforms, operatingSystem: platforms.join(', ') } : {}),
        ...(engine ? { runtimePlatform: engine } : {}),
        ...(itchUrl ? { sameAs: itchUrl, installUrl: itchUrl } : {}),
      }
    : {};

  return [
    {
      '@type': isGame ? 'VideoGame' : 'CreativeWork',
      ...game,
      '@id': abs(`${path}#work`),
      name: data.title,
      headline: data.title,
      description: data.summary,
      url: abs(path),
      image: abs(imagePath),
      // Archive pieces are only dated to a range, so they don't claim a year.
      ...(archived ? { temporalCoverage: archive.period.replace('–', '/') } : { dateCreated: String(data.year) }),
      inLanguage: 'en-GB',
      genre: discipline.label,
      keywords: [...data.tags, ...tools].join(', '),
      creator: { '@id': personId },
      author: { '@id': personId },
      // "Personal project" is a label, not an organisation.
      ...(client && client !== 'Personal project'
        ? { sourceOrganization: { '@type': 'Organization', name: client } }
        : {}),
      isPartOf: archived ? [{ '@id': abs(`${archive.href}#page`) }, { '@id': websiteId }] : { '@id': websiteId },
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Work', path: '/work' },
      { name: discipline.label, path: collection === 'games' ? '/games' : `/work#${collection}` },
      ...(archived ? [{ name: archive.seoTitle, path: archive.href }] : []),
      { name: data.title, path },
    ]),
  ];
}

/** A plain page that's about Stuart, e.g. /results or /work. */
export function pageSchema(name: string, path: string, description: string, type = 'WebPage') {
  return [
    {
      '@type': type,
      '@id': abs(`${path}#page`),
      name,
      url: abs(path),
      description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': websiteId },
      ...(type === 'ProfilePage' ? { mainEntity: { '@id': personId } } : { about: { '@id': personId } }),
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name, path },
    ]),
  ];
}
