/**
 * /llms.txt — a plain-text map of the site for AI assistants and answer
 * engines (https://llmstxt.org). Generated from the content collections and
 * results data at build time, so it never drifts from the site itself.
 */
import type { APIRoute } from 'astro';
import { site, socials } from '../config';
import { archive, getAllWork, getArchive, disciplines, hrefFor } from '../lib/collections';
import { visibleResultGroups as resultGroups } from '../data/results';

const abs = (path: string) => new URL(path, site.url).href;

export const GET: APIRoute = async () => {
  const work = await getAllWork();
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is moving into game design and XR development, based in Ireland. He is studying for an MSc in Computing (Games & XR), making games in Unity and Unreal Engine, Blender animation and XR prototypes. Since November 2026 he has been Multimedia Content Developer at SQT Training (a training provider), after in-house marketing roles at Beara Beara (handcrafted leather bags), Flemings Department Store (including its Toymaster and Expert departments) and Mersus Technologies (VR training). Qualifications: a Bachelor of Business (Hons) in Digital Marketing and a Professional Diploma in Graphic Design.`,
    '',
    '## Key pages',
    '',
    `- [Work](${abs('/work')}): every case study, grouped by discipline`,
    `- [Results](${abs('/results')}): measured campaign and channel results by employer`,
    `- [${archive.seoTitle}](${abs(archive.href)}): early personal artwork made as Neo Android`,
    `- [About](${abs('/about')}): background, experience and a contact form`,
    `- [Marketing Portfolio](${abs('/marketing')}): email, social, paid and video campaigns, grouped by employer`,
    `- [Graphic Design Portfolio](${abs('/design')}): brand identity, print, social graphics, web mockups and coursework`,
    `- [Game Design & XR Portfolio](${abs('/games')}): playable Unreal Engine 5 and C# games, VR and narrative design concepts, Blender animation and interactive prototypes`,
    ...socials.map((s) => `- [${s.label}](${s.href})`),
    '',
    '## Results highlights',
    '',
  ];

  for (const group of resultGroups) {
    lines.push(`### ${group.org} (${group.role}, ${group.period})`, '');
    for (const section of group.sections) {
      for (const stat of section.stats) {
        lines.push(`- ${stat.label}: ${stat.value} (${stat.context})`);
      }
    }
    lines.push('');
  }

  for (const key of ['writing', 'design', 'games'] as const) {
    const entries = work[key];
    if (!entries.length) continue;
    lines.push(`## ${disciplines[key].label}`, '', disciplines[key].blurb, '');
    for (const entry of entries) {
      const client = 'client' in entry.data ? ` (${entry.data.client}, ${entry.data.year})` : ` (${entry.data.year})`;
      lines.push(`- [${entry.data.title}](${abs(hrefFor(entry))})${client}: ${entry.data.summary}`);
    }
    lines.push('');
  }

  const archived = await getArchive();
  lines.push(
    `## ${archive.seoTitle}`,
    '',
    `${archive.description} [Archive page](${abs(archive.href)}). ${archive.notice}`,
    '',
    ...archived.map((entry) => `- [${entry.data.title}](${abs(hrefFor(entry))}): ${entry.data.summary}`),
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
