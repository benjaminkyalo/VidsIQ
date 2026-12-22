// Cover pictures for blog posts. To add one: put the image in src/assets, import it, add a key.
import monetized from '@/assets/blog-monetized.jpg';
import rank from '@/assets/blog-rank.jpg';
import titles from '@/assets/blog-titles.jpg';
import tags from '@/assets/blog-tags.jpg';
import earn from '@/assets/blog-earn.jpg';
import transcript from '@/assets/blog-transcript.jpg';

export const blogImages: Record<string, string> = { monetized, rank, titles, tags, earn, transcript, research: '/youtube-search-trends-1088.webp', creatorQuestions: '/youtube-creator-questions-1088.webp' };
export const blogImageSrcSets: Record<string, string> = {
  creatorQuestions: '/youtube-creator-questions-480.webp 480w, /youtube-creator-questions-960.webp 960w, /youtube-creator-questions-1088.webp 1088w',
  research: '/youtube-search-trends-480.webp 480w, /youtube-search-trends-960.webp 960w, /youtube-search-trends-1088.webp 1088w',
};
