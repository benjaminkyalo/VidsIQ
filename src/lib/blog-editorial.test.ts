import { describe, expect, it } from 'vitest';
import { estimatedBlogReadTime } from './blog-editorial';
import { blogPosts } from './blog-posts';

describe('blog reading-time calculation', () => {
  it('records the actual December 1 editorial update without replacing publication dates', () => {
    expect(blogPosts).toHaveLength(8);
    for (const post of blogPosts.filter(post => post.isoDate < '2026-12-11')) {
      expect(post.isoModifiedDate).toBe('2026-12-01');
      expect(post.isoDate <= (post.isoModifiedDate ?? '')).toBe(true);
    }
    expect(blogPosts.find(post => post.slug === 'youtube-tags-and-hashtags-that-help')?.isoDate).toBe('2026-10-22');
  });
  it('keeps the new December 11 article date distinct from earlier editorial updates', () => {
    const post = blogPosts.find(post => post.slug === 'top-10-youtube-creator-questions-december-2026');
    expect(post?.isoDate).toBe('2026-12-11');
    expect(post?.isoModifiedDate).toBe('2026-12-11');
    expect(blogPosts[0]?.slug).toBe(post?.slug);
  });
  it('uses a minimum one minute and rounds up at 200 words per minute', () => {
    expect(estimatedBlogReadTime(0)).toBe('1 min read');
    expect(estimatedBlogReadTime(200)).toBe('1 min read');
    expect(estimatedBlogReadTime(201)).toBe('2 min read');
    expect(estimatedBlogReadTime(4600)).toBe('23 min read');
  });
});