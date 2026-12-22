/** Source-backed additions to existing guides, without changing their public addresses. */
export const blogEditorial: Record<string, {
  answer: string;
  sections: { h: string; p: string }[];
  sources: { label: string; url: string }[];
}> = {
  'how-to-get-a-transcript-of-a-youtube-video': {
    answer: 'Open the description of a captioned video and choose “Show transcript”, or paste its link into VidsIQ Transcript Generator to copy and export the available captions. Neither method can retrieve captions that do not exist.',
    sections: [
      { h: 'A prompt that keeps the summary grounded', p: 'Try: “Use only the transcript below. Summarize the main argument, list the steps in order, and keep timestamps for important claims. If a detail is missing, say so. Do not invent names, numbers or quotations.” Then compare the result with the original video before sharing it. A polished AI answer is not proof that its details are correct.' },
      { h: 'When Show transcript is missing', p: 'Check whether the video offers captions and whether another available caption language is suitable. Menus can differ between app versions and devices, so try the watch page on a computer if needed. If no caption track is available, VidsIQ cannot supply an existing transcript; creating one would require a separate speech-to-text process and permission where applicable.' },
    ], sources: [{ label: 'YouTube Help: View video transcripts', url: 'https://support.google.com/youtube/answer/15930243?hl=en' }],
  },
  'how-to-get-monetized-on-youtube': {
    answer: 'The ad-revenue eligibility routes are 1,000 subscribers plus 4,000 qualifying public watch hours in 12 months, or 1,000 subscribers plus 10 million qualifying public Shorts views in 90 days; reaching a threshold does not guarantee approval.',
    sections: [
      { h: 'Check the Earn tab, not a public verdict', p: 'YouTube Studio’s Earn tab is the place to check your channel’s qualifying progress and application steps. Public subscribers and lifetime views cannot reveal qualifying watch hours, policy review results or whether a channel is already earning. VidsIQ Monetization Checker provides public channel context and illustrative estimates—not access to the creator’s private monetization status.' },
      { h: 'A realistic weekly planning example', p: 'If your Studio progress shows 750 subscribers and 3,000 qualifying hours, the gaps to the long-form route are 250 subscribers and 1,000 hours. Over ten weeks that is a planning target of 25 subscribers and 100 hours per week, not a forecast. The eligibility window rolls forward, so older hours can drop out. Shorts-feed watch time does not count toward the long-form watch-hour threshold. Check the official guidance for availability, account requirements and current policy changes before applying.' },
    ], sources: [{ label: 'YouTube Help: Partner Program overview and eligibility', url: 'https://support.google.com/youtube/answer/72851?hl=en' }],
  },
  'how-to-rank-youtube-videos-in-search': {
    answer: 'Answer a specific viewer question, use accurate titles and descriptions, and deliver the promised content. YouTube search considers relevance and engagement; no metadata checklist or tool score guarantees a position.',
    sections: [
      { h: 'Turn a broad topic into an answerable question', p: 'Instead of targeting “YouTube tips”, choose a task you can demonstrate, such as “how to copy a YouTube transcript on a phone”. Look at suggestions and existing results to understand the question; suggestions are not measured volumes. Show the task, explain limitations, and use your own examples. A large keyword does not automatically make a good topic for your audience.' },
      { h: 'Use the score as a checklist, then measure real outcomes', p: 'VidsIQ SEO Score Checker reviews public metadata; it does not inspect YouTube’s ranking system or private retention analytics. After publishing, use your own YouTube Studio search traffic, impressions, click-through rate and audience retention to understand results. Compare similar videos and adequate time periods rather than attributing every change to one keyword edit. Search results can differ by viewer and time.' },
    ], sources: [{ label: 'YouTube Help: Search and discovery performance FAQ', url: 'https://support.google.com/youtube/answer/141805?hl=en' }],
  },
  'youtube-titles-and-descriptions-that-get-clicks': {
    answer: 'Write an accurate title with the important topic early, pair it with a complementary thumbnail, and explain the video in the description’s opening lines. Shorter titles can help readability, but there is no universal character count or guaranteed click-through rate.',
    sections: [
      { h: 'Before-and-after title example', p: '“You NEED This Amazing Trick!!!” gives little information. “Copy a YouTube Transcript on Your Phone” states a clear task and audience. If the video includes downloading text, say that only when the demonstration actually supports it. Use Title Generator for drafts, then remove invented claims and choose wording that matches the footage. A 60–70-character target is a drafting preference, not a promise that every device displays the whole title.' },
      { h: 'A description opening you can adapt', p: 'Example: “Learn how to open a captioned YouTube video’s transcript on a phone and copy its text for notes. We also explain what to do when Show transcript is missing.” Follow with real chapter times, relevant links and credits. Do not paste unrelated trending terms or invent chapters before the video is finished. Review click-through rate alongside impressions and retention: a misleading title can attract clicks without satisfying viewers.' },
    ], sources: [{ label: 'YouTube Help: Thumbnail and title tips', url: 'https://support.google.com/youtube/answer/12340300?hl=en' }],
  },
  'youtube-tags-and-hashtags-that-help': {
    answer: 'Tags and hashtags are different: tags are video metadata, while hashtags connect visible topics. YouTube says tags generally play a minimal discovery role except for common misspellings; neither guarantees reach.',
    sections: [
      { h: 'Choose relevance over copying', p: 'For a transcript tutorial, candidate metadata might include “YouTube transcript” and a genuinely useful spelling variant. Hashtags such as #YouTubeTutorial and #Transcripts describe the topic, but a popular music hashtag would not. Use Tag Extractor to inspect public examples, not to assume the tags caused a video to rank. Some videos publish no tags, and a missing list is not an error.' },
      { h: 'What to avoid', p: 'Do not add misleading hashtags, irrelevant creator names or long blocks of ordinary tags to the description. YouTube may show up to three selected hashtags near the title; your order is not a guarantee of which appear. The official hashtag guidance says more than 60 hashtags causes all hashtags on that content to be ignored. A small relevant set is an editorial choice, not a measured growth formula.' },
    ], sources: [
      { label: 'YouTube Help: Add tags to your videos', url: 'https://support.google.com/youtube/answer/146402?hl=en' },
      { label: 'YouTube Help: Find videos using hashtags', url: 'https://support.google.com/youtube/answer/6390658?hl=en' },
    ],
  },
  'how-much-do-youtubers-earn': {
    answer: 'There is no fixed payment per view. Estimate an illustrative scenario as views ÷ 1,000 × your chosen RPM; only the creator’s private analytics can show actual revenue.',
    sections: [
      { h: 'An illustrative calculation, not a claimed rate', p: 'For 100,000 views, a hypothetical RPM of $1 gives $100, $3 gives $300, and $5 gives $500. These are chosen examples, not benchmark rates or claims about a channel. Enter a rate supported by your own analytics if available, and compare similar formats and time periods. Lifetime public views cannot establish current monthly income or whether any of those views were monetized.' },
      { h: 'Keep revenue sources separate', p: 'YouTube’s RPM can include ads, Premium, memberships, Super Chat and Super Stickers. Sponsorships, merchandise and other income are not all included in that metric. If you are estimating advertising alone, choose a matching advertising-only assumption rather than calling an overall RPM an ad rate. Shorts RPM uses a different view basis, so do not apply a long-form rate to Shorts without qualification. Public subscriber counts are not a revenue formula.' },
    ], sources: [{ label: 'YouTube Help: Understand ad revenue analytics', url: 'https://support.google.com/youtube/answer/9314357?hl=en' }],
  },
};

export function estimatedBlogReadTime(words: number): string {
  return `${Math.max(1, Math.ceil(Math.max(0, words) / 200))} min read`;
}