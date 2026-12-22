import { describe, expect, it } from 'vitest';
import { blogPosts } from './blog-posts';
import { allTools } from './tools';
import { blogTextLinks, linkBlogText, relatedBlogSlugs, relatedBlogTools } from './blog-links';

describe('blog internal links', () => {
  it('uses existing articles and tools, without self-links or duplicated related articles', () => {
    const slugs = new Set(blogPosts.map(post => post.slug));
    const tools = new Set(allTools.map(tool => tool.name));
    for (const post of blogPosts) {
      const related = relatedBlogSlugs[post.slug] ?? [];
      expect(related).toHaveLength(3);
      expect(new Set(related).size).toBe(3);
      expect(related).not.toContain(post.slug);
      for (const slug of related) expect(slugs.has(slug)).toBe(true);
      for (const tool of relatedBlogTools[post.slug] ?? []) expect(tools.has(tool)).toBe(true);
    }
    for (const link of blogTextLinks) {
      expect(link.destination.kind === 'tool' ? tools.has(link.destination.name) : slugs.has(link.destination.slug)).toBe(true);
    }
  });

  it('preserves text and links each destination only once across paragraphs', () => {
    const text = 'Use Transcript Generator, then Video Summarizer. Transcript Generator reads captions.';
    const used = new Set<string>();
    const parts = linkBlogText(text, 'how-to-get-a-transcript-of-a-youtube-video', used);
    expect(parts.map(part => part.text).join('')).toBe(text);
    expect(parts.filter(part => part.destination).map(part => part.text)).toEqual(['Transcript Generator', 'Video Summarizer']);
    expect(linkBlogText('Transcript Generator again.', 'example', used)).toEqual([{ text: 'Transcript Generator again.' }]);
  });

  it('avoids self-links and matching inside other words', () => {
    expect(linkBlogText('Read transcripts.', 'how-to-get-a-transcript-of-a-youtube-video', new Set())).toEqual([{ text: 'Read transcripts.' }]);
    expect(linkBlogText('RPMeter', 'example', new Set())).toEqual([{ text: 'RPMeter' }]);
  });
});