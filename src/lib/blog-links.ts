/** Curated, browser-safe destinations used only within blog articles. */
export type BlogDestination =
  | { kind: 'tool'; name: string }
  | { kind: 'article'; slug: string };

export const blogTextLinks: { phrase: string; destination: BlogDestination }[] = [
  ...['Transcript Generator', 'Video Summarizer', 'Monetization Checker', 'SEO Score Checker', 'Title Generator', 'Description Generator', 'Tag Extractor', 'Keyword Finder', 'Thumbnail Downloader', 'Watch Time Calculator'].map(name => ({ phrase: name, destination: { kind: 'tool' as const, name } })),
  { phrase: 'titles, descriptions and transcripts', destination: { kind: 'article', slug: 'youtube-titles-and-descriptions-that-get-clicks' } },
  { phrase: 'transcripts', destination: { kind: 'article', slug: 'how-to-get-a-transcript-of-a-youtube-video' } },
  { phrase: 'RPM', destination: { kind: 'article', slug: 'how-much-do-youtubers-earn' } },
  { phrase: 'tags and hashtags', destination: { kind: 'article', slug: 'youtube-tags-and-hashtags-that-help' } },
];

export const relatedBlogSlugs: Record<string, string[]> = {
  'top-10-youtube-creator-questions-december-2026': ['how-to-get-monetized-on-youtube', 'youtube-titles-and-descriptions-that-get-clicks', 'how-much-do-youtubers-earn'],
  'what-the-world-searches-about-youtube-2026': ['how-to-rank-youtube-videos-in-search', 'youtube-tags-and-hashtags-that-help', 'how-to-get-a-transcript-of-a-youtube-video'],
  'how-to-get-a-transcript-of-a-youtube-video': ['how-to-rank-youtube-videos-in-search', 'youtube-titles-and-descriptions-that-get-clicks', 'what-the-world-searches-about-youtube-2026'],
  'how-to-get-monetized-on-youtube': ['how-much-do-youtubers-earn', 'how-to-rank-youtube-videos-in-search', 'top-10-youtube-creator-questions-december-2026'],
  'how-to-rank-youtube-videos-in-search': ['youtube-titles-and-descriptions-that-get-clicks', 'youtube-tags-and-hashtags-that-help', 'how-to-get-a-transcript-of-a-youtube-video'],
  'youtube-titles-and-descriptions-that-get-clicks': ['how-to-rank-youtube-videos-in-search', 'youtube-tags-and-hashtags-that-help', 'top-10-youtube-creator-questions-december-2026'],
  'youtube-tags-and-hashtags-that-help': ['how-to-rank-youtube-videos-in-search', 'youtube-titles-and-descriptions-that-get-clicks', 'what-the-world-searches-about-youtube-2026'],
  'how-much-do-youtubers-earn': ['how-to-get-monetized-on-youtube', 'how-to-rank-youtube-videos-in-search', 'top-10-youtube-creator-questions-december-2026'],
};

export const relatedBlogTools: Record<string, string[]> = {
  'top-10-youtube-creator-questions-december-2026': ['Thumbnail Downloader', 'Monetization Checker', 'Title Generator'],
  'what-the-world-searches-about-youtube-2026': ['Keyword Finder', 'SEO Score Checker', 'Live Subscriber Count'],
  'how-to-get-a-transcript-of-a-youtube-video': ['Transcript Generator', 'Subtitle Downloader', 'Video Summarizer'],
  'how-to-get-monetized-on-youtube': ['Monetization Checker', 'Watch Time Calculator', 'Money Calculator'],
  'how-to-rank-youtube-videos-in-search': ['SEO Score Checker', 'Keyword Finder', 'Thumbnail Viewer'],
  'youtube-titles-and-descriptions-that-get-clicks': ['Title Generator', 'Description Generator', 'Thumbnail Downloader'],
  'youtube-tags-and-hashtags-that-help': ['Tag Extractor', 'Tag Generator', 'Hashtag Generator'],
  'how-much-do-youtubers-earn': ['Money Calculator', 'Views to Money', 'Advanced Money Calculator'],
};

export type BlogTextPart = { text: string; destination?: BlogDestination };

/** Link each destination once per article body; preserve every original character. */
export function linkBlogText(text: string, currentSlug: string, used: Set<string>): BlogTextPart[] {
  const parts: BlogTextPart[] = [];
  let remaining = text;
  let count = 0;
  while (remaining && count < 2) {
    const candidates = blogTextLinks.flatMap(link => {
      const key = link.destination.kind === 'tool' ? `tool:${link.destination.name}` : `article:${link.destination.slug}`;
      if (used.has(key) || (link.destination.kind === 'article' && link.destination.slug === currentSlug)) return [];
      const position = remaining.toLowerCase().indexOf(link.phrase.toLowerCase());
      if (position < 0) return [];
      const before = remaining[position - 1];
      const after = remaining[position + link.phrase.length];
      if ((before && /[\p{L}\p{N}]/u.test(before)) || (after && /[\p{L}\p{N}]/u.test(after))) return [];
      return [{ ...link, key, position }];
    }).sort((a, b) => a.position - b.position || b.phrase.length - a.phrase.length);
    const next = candidates[0];
    if (!next) break;
    if (next.position > 0) parts.push({ text: remaining.slice(0, next.position) });
    parts.push({ text: remaining.slice(next.position, next.position + next.phrase.length), destination: next.destination });
    used.add(next.key);
    remaining = remaining.slice(next.position + next.phrase.length);
    count += 1;
  }
  if (remaining) parts.push({ text: remaining });
  return parts;
}