import { youtubeSearchReport, type BlogBlock } from './youtube-search-report';
import { blogEditorial, estimatedBlogReadTime } from './blog-editorial';
import { creatorSearchQuestions } from './creator-search-questions';

/**
 * BLOG POSTS — edit this list to add, remove or change articles (newest first).
 * - slug: the web address, e.g. /blogs/how-to-get-monetized (lowercase, hyphens, unique).
 * - image: a key from src/lib/blog-images.ts (add the picture there).
 * - tool: exact tool name the article recommends.
 * - sections: the article body; add as many { h, p } blocks as you like.
 * New posts automatically get their own page, search metadata and sitemap entry.
 */
export type BlogPost = {
  slug: string; title: string; excerpt: string; category: string;
  date: string; isoDate: string; readTime: string; image: string; tool: string;
  sections: { h: string; p: string }[];
  blocks?: BlogBlock[];
  answer?: string;
  sources?: { label: string; url: string }[];
  author?: string;
  modifiedDate?: string;
  isoModifiedDate?: string;
};

const originalBlogPosts: BlogPost[] = [
  { slug: 'top-10-youtube-creator-questions-december-2026', title: 'Top 10 YouTube Creator Searches & Questions', excerpt: 'Comprehensive Answers & Actionable Guidance • Early December 2026', category: 'Creator Guides', date: 'Dec 11, 2026', isoDate: '2026-12-11', modifiedDate: 'Dec 11, 2026', isoModifiedDate: '2026-12-11', author: 'VidsIQ', readTime: estimatedBlogReadTime(creatorSearchQuestions.reduce((total, block) => total + (block.type === 'heading' || block.type === 'paragraph' ? block.text : block.type === 'list' ? block.items.join(' ') : block.type === 'table' ? [block.caption, ...block.headers, ...block.rows.flat()].join(' ') : block.type === 'faq' ? `${block.question} ${block.answer}` : block.label).split(/\s+/).length, 0)), image: 'creatorQuestions', tool: 'Title Generator', sections: [], blocks: creatorSearchQuestions },
  { slug: 'what-the-world-searches-about-youtube-2026', title: 'What the World Searches About YouTube in 2026', excerpt: 'Explore the top 100 YouTube searches worldwide, creator and channel rankings, search categories, a keyword playbook, FAQs and glossary—with dated estimates and sources.', category: 'Research', date: 'Dec 1, 2026', isoDate: '2026-12-01', readTime: `${Math.max(1, Math.ceil(youtubeSearchReport.reduce((total, block) => total + (block.type === 'heading' || block.type === 'paragraph' ? block.text : block.type === 'list' ? block.items.join(' ') : block.type === 'table' ? [block.caption, ...block.headers, ...block.rows.flat()].join(' ') : block.type === 'faq' ? `${block.question} ${block.answer}` : block.label).split(/\s+/).length, 0) / 200))} min read`, image: 'rank', tool: 'SEO Score Checker', sections: [], blocks: youtubeSearchReport },
  { slug: 'how-to-get-a-transcript-of-a-youtube-video', title: 'How to Get a Transcript of a YouTube Video (and Use It With AI)', excerpt: 'Three free ways to get a YouTube transcript — on YouTube, on your phone, or as copyable text — plus how to use it with ChatGPT, Claude or Gemini.', category: 'Guides', date: 'Nov 19, 2026', isoDate: '2026-11-19', readTime: '6 min read', image: 'transcript', tool: 'Transcript Generator', sections: [
    { h: 'What a YouTube transcript is', p: 'A transcript is the spoken words of a video written out as text, usually with timestamps. YouTube builds it from the video’s captions — either captions the creator uploaded or automatic captions YouTube generated. If a video has no captions at all, there is no transcript to retrieve.' },
    { h: 'Method 1: Open the transcript on YouTube (computer)', p: 'Open the video on a computer, click “...more” under the title to expand the description, scroll down and click “Show transcript”. A panel opens beside the video with timestamped lines. Click any line to jump to that moment. You can select and copy the text, but it copies with timestamps mixed in and long videos are slow to scroll.' },
    { h: 'Method 2: View the transcript in the YouTube app (phone)', p: 'In the YouTube app, tap the video description, scroll down and tap “Show transcript”. This is handy for reading along, but copying a full transcript on a phone is awkward, so it works best for finding one quote or moment.' },
    { h: 'Method 3: Get clean, copyable text with VidsIQ', p: 'Paste the video link into the free VidsIQ Transcript Generator. It loads the video’s available captions as a full timestamped transcript you can search, copy in one click, or export as a TXT file. It works in any browser, on phone or computer, with no sign-up. It reads existing captions rather than transcribing audio, so videos without captions show as unavailable instead of producing invented text.' },
    { h: 'How to use a YouTube transcript with AI tools', p: 'Copy the transcript and paste it into an AI assistant such as ChatGPT, Claude or Gemini with a clear instruction. Useful prompts: “Summarize this video in five bullet points”, “List every step mentioned, in order”, “Turn this into study notes with key terms”, “Write a blog post based on this talk”, or “Find where the speaker discusses pricing and give the timestamp”. Keeping timestamps in the text lets the AI point you back to the exact moment.' },
    { h: 'Tips for long videos', p: 'Very long transcripts can exceed what an AI tool accepts in one message. Split the text into parts (for example, by each 15–20 minutes of timestamps), ask for a summary of each part, then ask for one combined summary. If you only need a quick overview, the VidsIQ Video Summarizer drafts one directly from the captions.' },
    { h: 'Check accuracy before you quote', p: 'Automatic captions can mishear names, numbers and technical terms, and AI summaries can leave things out. Before quoting or publishing anything, check important lines against the original video using the timestamps.' },
    { h: 'Respect the creator', p: 'A transcript is the creator’s words. Use it for notes, study, accessibility and research, and credit or link the original video when you share quotes. Republishing a full transcript as your own content may need the creator’s permission.' },
  ] },
  { slug: 'how-to-get-monetized-on-youtube', title: 'How to Get Monetized on YouTube in 2026', excerpt: 'Requirements for the Partner Program: 1,000 subscribers plus 4,000 watch hours, or 10 million Shorts views in 90 days — and how to close the gap.', category: 'Monetization', date: 'Nov 11, 2026', isoDate: '2026-11-11', readTime: '7 min read', image: 'monetized', tool: 'Monetization Checker', sections: [
    { h: 'The eligibility thresholds', p: 'To join the YouTube Partner Program for ad revenue, a channel needs 1,000 subscribers plus either 4,000 valid public watch hours in the last 12 months or 10 million valid public Shorts views in the last 90 days. Lower fan-funding tiers may open earlier in some regions.' },
    { h: 'Measure your gap', p: 'Work out how many subscribers and watch hours you still need, then divide by the weeks you want to reach the goal. A clear weekly target turns a vague ambition into a publishing plan.' },
    { h: 'Grow watch time deliberately', p: 'Videos that sustain attention, relevant playlists and end screens can help viewers continue watching. Longer videos do not automatically earn more qualifying hours; choose a length that serves the topic and use your own Studio results to evaluate it.' },
    { h: 'Stay within the policies', p: 'Reused content, misleading metadata and community guideline strikes can block approval even when thresholds are met. Review the monetization policies before you apply.' },
  ] },
  { slug: 'how-to-rank-youtube-videos-in-search', title: 'How to Rank YouTube Videos in Search', excerpt: 'Pick one keyword, place it early, add chapters and captions, and keep viewers watching. Score your metadata before you publish.', category: 'SEO', date: 'Nov 05, 2026', isoDate: '2026-11-05', readTime: '9 min read', image: 'rank', tool: 'SEO Score Checker', sections: [
    { h: 'Choose one main keyword', p: 'Each video should target one phrase people actually type. Use YouTube search suggestions to find wording viewers use, then build the title and description around it.' },
    { h: 'Place the keyword where it counts', p: 'Put the phrase near the start of the title and in the first sentence of the description. Say it naturally in the video so captions reinforce it.' },
    { h: 'Add chapters and captions', p: 'Timestamped chapters help viewers jump to answers and can appear in search results. Accurate captions make spoken content readable and accessible.' },
    { h: 'Relevance and viewer response both matter', p: 'YouTube describes search ranking in terms of how well titles, descriptions and video content match a query, alongside engagement for that query. A clear opening and delivery of the promised answer help viewers, but retention alone does not determine every search result.' },
  ] },
  { slug: 'youtube-titles-and-descriptions-that-get-clicks', title: 'Write Titles and Descriptions That Get Clicks', excerpt: 'Keep titles near 60–70 characters, promise one clear result, and use the first two description lines as a summary.', category: 'Growth', date: 'Oct 30, 2026', isoDate: '2026-10-30', readTime: '6 min read', image: 'titles', tool: 'Title Generator', sections: [
    { h: 'One promise per title', p: 'State a single, specific outcome. Around 60–70 characters can be a useful drafting target, but display length varies by device and context; put essential words early rather than assuming the whole title will appear.' },
    { h: 'Match title and thumbnail', p: 'The thumbnail should show what the title promises without repeating the same words. Together they answer “why should I watch this now?”' },
    { h: 'Use the first two description lines', p: 'Only the opening lines show before “more”. Summarize the value and include your main keyword there; put links and chapters below.' },
    { h: 'Test and refine', p: 'Compare click-through rate with impressions, traffic sources and retention over a meaningful period before changing a title. There is no universal number of days or target rate. Try accurate, clearer wording when the evidence supports it; a change does not guarantee better performance.' },
  ] },
  { slug: 'youtube-tags-and-hashtags-that-help', title: 'Tags and Hashtags That Still Help', excerpt: 'Understand the limited role of tags, choose relevant hashtags, and inspect public examples without assuming they caused a video to rank.', category: 'SEO', date: 'Oct 22, 2026', isoDate: '2026-10-22', readTime: '5 min read', image: 'tags', tool: 'Tag Extractor', sections: [
    { h: 'What tags really do', p: 'YouTube says tags play a minor role, mainly helping with commonly misspelled words. Use a handful of accurate tags rather than long lists.' },
    { h: 'Hashtags for discovery', p: 'Relevant hashtags link to topic pages, and YouTube may display up to three selected hashtags near the title. A small relevant set is a practical choice, not a guaranteed discovery boost. Avoid unrelated or excessive hashtags.' },
    { h: 'Learn from top videos', p: 'Extract tags from videos already ranking for your topic to see which related phrases they cover, then use only the ones that genuinely fit your video.' },
  ] },
  { slug: 'how-much-do-youtubers-earn', title: 'How Much Do YouTubers Earn?', excerpt: 'Earnings depend on audience country, niche and watch time. Compare realistic scenarios rather than one number.', category: 'Analytics', date: 'Oct 15, 2026', isoDate: '2026-10-15', readTime: '8 min read', image: 'earn', tool: 'Money Calculator', sections: [
    { h: 'Why there is no single number', p: 'Ad rates vary widely by viewer location, topic, season and how many views are monetized. Two channels with equal views can earn very different amounts.' },
    { h: 'RPM versus CPM', p: 'CPM measures advertiser cost per thousand ad impressions before YouTube’s share. RPM measures creator revenue per thousand views after the share and includes views without ads; YouTube’s overall RPM can include several revenue sources, not only advertising. Shorts RPM is calculated per thousand engaged views.' },
    { h: 'Beyond ads', p: 'Memberships, Super Thanks, sponsorships, affiliate links and products often outweigh ad revenue for established creators.' },
    { h: 'Estimate with scenarios', p: 'Use low, typical and high RPM scenarios to see a realistic range instead of relying on one figure. Actual earnings are only visible in YouTube Studio.' },
  ] },
];

export const blogPosts: BlogPost[] = originalBlogPosts.map(post => {
  // These articles received substantive editorial additions on this date; never use build time.
  const updatedPost = { ...post, author: 'VidsIQ', modifiedDate: 'Dec 1, 2026', isoModifiedDate: '2026-12-01' };
  const editorial = blogEditorial[post.slug];
  if (!editorial) return post.slug === 'what-the-world-searches-about-youtube-2026'
    ? { ...updatedPost, image: 'research', answer: 'ASMR leads the supplied February 2026 worldwide YouTube-search snapshot at an estimated 27 million monthly searches, followed by Bad Bunny and music. This is a dated third-party estimate, not a live ranking; the complete report below explains its sources and limits.' }
    : post;
  const sections = [...post.sections, ...editorial.sections];
  const words = [post.title, post.excerpt, editorial.answer, ...sections.flatMap(section => [section.h, section.p]), ...editorial.sources.map(source => source.label)].join(' ').split(/\s+/).length;
  return { ...updatedPost, sections, answer: editorial.answer, sources: editorial.sources, readTime: estimatedBlogReadTime(words) };
});

export const findBlogPost = (slug: string) => blogPosts.find(p => p.slug === slug);
