import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkCollection = 'design' | 'games' | 'writing';

export type WorkEntry =
  | CollectionEntry<'design'>
  | CollectionEntry<'games'>
  | CollectionEntry<'writing'>;

/** Presentation metadata per discipline: label, colour token, route prefix. */
export const disciplines = {
  design: {
    id: 'design',
    label: 'Design',
    blurb: 'Identity, print, web and photo-manipulation work, from client briefs to coursework and experiments.',
    accent: 'var(--color-design)',
    href: '/design',
    banner: {
      title: 'The DeviantArt Era (2003–2011)',
      detail: 'Where my creative journey began: 37 recovered pieces from my early Photoshop years as Neo Android, from fan art and photo edits to an early website concept.',
      href: '/design/deviantart-era',
      linkLabel: 'Explore the Full Archive',
    },
  },
  games: {
    id: 'games',
    label: 'Games & XR',
    blurb: "3D modelling and interactive projects, including what I'm learning in Blender.",
    accent: 'var(--color-games)',
    href: '/games',
  },
  writing: {
    id: 'writing',
    label: 'Marketing',
    blurb: 'Campaigns, social content and video for retail, lifestyle and tech brands.',
    accent: 'var(--color-writing)',
    href: '/writing',
    note: "I've created a lot of video content for brands that isn't hosted here. If you'd like to see more of my video editing, get in touch and I'll send links to the videos live on the brands' TikTok and Instagram channels.",
    banner: {
      title: 'Finalist, Best Student — Digital Media Awards Ireland 2025',
      detail: 'Shortlisted for my final-year digital marketing project at TUS Athlone, built around the challenges Mersus Technologies was facing.',
      href: 'https://www.linkedin.com/posts/stuartmay90_dma2025-activity-7370502087454904320-MOeb',
      linkLabel: 'See the announcement',
    },
  },
} as const satisfies Record<WorkCollection, {
  id: WorkCollection;
  label: string;
  blurb: string;
  accent: string;
  href: string;
  /** Optional callout shown under the section heading on /work. */
  note?: string;
  /** Optional full-width banner shown after the section's grid on /work. */
  banner?: { title: string; detail?: string; href?: string; linkLabel?: string };
}>;

/** The DeviantArt Era: early personal work, kept as a separate archive within Design. */
export const archive = {
  title: 'The DeviantArt Era',
  period: '2003–2011',
  subtitle: 'Where my creative journey began.',
  href: '/design/deviantart-era',
  seoTitle: 'The DeviantArt Era (2003–2011)',
  description:
    'Early creative work by Stuart May, made as Neo Android from 2003 to 2011: Photoshop compositions, fan art, photography, abstract graphics and early web design.',
  notice:
    'Historical personal artwork created during 2003–2011. Some pieces incorporate third-party characters, illustrations or photographs. Original source imagery and characters remain the property of their respective rights holders.',
  categories: [
    {
      id: 'compositing',
      label: 'Digital Compositing & Fan Art',
      blurb: 'Anime, video games, celebrities, fantasy and whatever else caught my imagination, mostly as signature banners.',
    },
    {
      id: 'photography',
      label: 'Photography & Image Manipulation',
      blurb: 'Photo edits, animal portraits (including my childhood dogs, Jessica and Maxie), a Galway night street and a painterly winter scene.',
    },
    {
      id: 'web',
      label: 'Early Web Design',
      blurb: 'Where my interest in web design started: the Heaven on Earth concept.',
    },
    {
      id: 'identity',
      label: 'Visual Identity & Community Graphics',
      blurb: 'Avatars, name signatures, emblems and banners: the little graphics we all used to show who we were online.',
    },
    {
      id: 'abstract',
      label: 'Abstract & Experimental Design',
      blurb: 'Textures, symmetry, geometry and plenty of Photoshop experiments, a few typos included.',
    },
  ],
} as const;

export type ArchiveCategory = (typeof archive.categories)[number]['id'];

/** Drafts are visible while developing, hidden in production builds. */
const isVisible = (entry: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !entry.data.draft;

const isArchived = (entry: WorkEntry) => 'archive' in entry.data && !!entry.data.archive;

/** Newest first; `order` breaks ties within a year. */
const byRecency = (a: WorkEntry, b: WorkEntry) =>
  b.data.year - a.data.year || a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);

/** Current work only; archive entries live on their own page via getArchive. */
/**
 * Marketing is grouped by employer, most recent role first (Stuart's order, 2026-12-06).
 * Flemings, SuperValu, Toymaster and Expert were one role under one overall brand.
 * Within a group, entries fall back to `byRecency`.
 */
const marketingEras: RegExp[] = [
  /^SQT Training/,
  /^Beara Beara/,
  /^(Flemings|SuperValu|Toymaster|Expert)/,
  /^Mersus/,
  /^Marks & Spencer/,
];

const marketingEra = (entry: WorkEntry) => {
  const client = 'client' in entry.data ? entry.data.client : '';
  const i = marketingEras.findIndex((re) => re.test(client));
  return i === -1 ? marketingEras.length : i;
};

export async function getWork(collection: WorkCollection) {
  const entries = await getCollection(collection, isVisible);
  const sort =
    collection === 'writing'
      ? (a: WorkEntry, b: WorkEntry) => marketingEra(a) - marketingEra(b) || byRecency(a, b)
      : byRecency;
  return entries.filter((entry) => !isArchived(entry)).sort(sort);
}

/** DeviantArt Era entries: highlights first, then the curated `order`. */
export async function getArchive() {
  const entries = await getCollection('design', (entry) => isVisible(entry) && !!entry.data.archive);
  return entries.sort(
    (a, b) =>
      Number(b.data.archive!.highlight) - Number(a.data.archive!.highlight) ||
      a.data.order - b.data.order ||
      a.data.title.localeCompare(b.data.title),
  );
}

/** "2003–2011" for archive entries, the year otherwise. */
export const periodFor = (entry: WorkEntry) =>
  'archive' in entry.data && entry.data.archive ? entry.data.archive.period : String(entry.data.year);

/**
 * The most recent work across disciplines, taking turns in page order (Games & XR,
 * Marketing, Design) and using each section's own most-recent-first ordering, so the
 * current employer leads Marketing.
 */
export async function getLatest(limit = 5) {
  const { design, games, writing } = await getAllWork();
  const queues = [games, writing, design].map((list) => [...list]);
  const picked: WorkEntry[] = [];
  while (picked.length < limit && queues.some((q) => q.length)) {
    for (const q of queues) {
      const next = q.shift();
      if (next && picked.length < limit) picked.push(next);
    }
  }
  return picked;
}

export async function getAllWork() {
  const [design, games, writing] = await Promise.all([
    getWork('design'),
    getWork('games'),
    getWork('writing'),
  ]);
  return { design, games, writing };
}

export async function getFeatured(limit = 6) {
  const { design, games, writing } = await getAllWork();
  const all = [...design, ...games, ...writing];
  const featured = all
    .filter((entry) => entry.data.featured)
    .sort(
      (a, b) =>
        (a.data.featuredOrder ?? Infinity) - (b.data.featuredOrder ?? Infinity) || byRecency(a, b),
    );
  // Fall back to most recent so the homepage is never empty before content lands.
  return (featured.length ? featured : all.sort(byRecency)).slice(0, limit);
}

export const hrefFor = (entry: WorkEntry) =>
  `${disciplines[entry.collection as WorkCollection].href}/${entry.id}`;
