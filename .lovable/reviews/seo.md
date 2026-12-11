# Blog pre-deployment review

**Recommendation:** make the small blog-only corrections below before deployment. The blog works; these are content clarity, attribution and discoverability improvements—not evidence that Google is blocking it.

## Stored SEO checks

0 failing stored findings. The refreshed crawler/sitemap and page-basics checks completed on December 1. The homepage metadata scanner has not produced a fresh result and remains **stale (November 13)**; current blog metadata was checked directly instead. These foundation checks do not establish indexing or rankings.

| Finding | Level | State |
| --- | --- | --- |
| Crawler rules look good | low | passing |
| Sitemap looks good | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

## Current blog problems and improvements

| Issue | Evidence and recommended action |
| --- | --- |
| Two report citations do not lead to the actual evidence | DemandSage and PR Newswire link to homepages, not the named articles. Find the exact articles or clearly label those references as unverified; preserve the supplied report content. DemandSage blocked this automated check with HTTP 403, which does not establish that ordinary visitors cannot access it. |
| Research cover sends the wrong message | The search-trends report reuses the SEO guide's “Rank #1 on YouTube Search” picture. It suggests ranking advice rather than a dated research report and repeats artwork on the listing. Give the report a relevant, distinct cover without a ranking promise. |
| No named editorial responsibility or update date | Articles name VidsIQ as publisher, but have no visible author/reviewer and no dateModified. The six existing guides retain October/November publication dates after today's substantive additions. Add truthful editorial attribution and actual significant-update dates; do not invent personal expertise or review credentials. |
| Research answer is buried on phones | Unlike the other six guides, the report has no Quick answer above its contents. At 320px the title takes six lines and the cover fills the rest of the first screen. Add a brief dated answer near the top and reduce only the blog title's phone size. Keep the complete report below it. |
| New report missing from the AI-assistant directory | The sitemap includes the report, but llms.txt still lists only the older six guides. Adding the report would make that directory current; this file is optional and is not a guarantee of AI citations. |
| A few older statements remain too categorical | Examples: “longer videos ... add watch hours faster than one-off uploads,” “If click-through rate is low after a few days, try a clearer title,” and “two or three hashtags help discovery.” Qualify these as context-dependent advice, consistent with the newer source-backed cautions. |

**Secondary opportunities, not deployment blockers:** five guides remain about 348–427 words. They can be concise useful answers, but deeper task-specific examples would improve their usefulness; do not pad them for an arbitrary word count. Research figures are dated, third-party claims—not live rankings or independent VidsIQ measurements. Some cited pages now have different headline dates, so retain the clear snapshot and source limitations.

## Verified working

- All seven articles load successfully; an unknown article returns 404.
- Every article has one main heading, a unique title, a self-referencing canonical, article metadata and absolute breadcrumb identifiers.
- Article text, all 16 report tables and the FAQ answers are present in the initial HTML.
- The report checks pass for 100 appendix entries, 16 tables, 11 FAQs, 16 glossary entries and nine source addresses; these checks verify structure and selected values, not every claim's independent accuracy.
- All seven covers load. The report contents jump reaches the selected heading, and the first FAQ opens.
- Listing, research report and monetization article have no page-wide horizontal overflow at 320, 390 and 693px. Report tables scroll inside their own containers.
- No browser runtime errors appeared during this review. Four focused blog tests passed.
- The new report is in the sitemap. Fourteen of the fifteen distinct reference addresses checked returned HTTP 200, including all seven official YouTube Help references; one was blocked as noted above.

## Approved corrections completed

- Replaced both homepage citations with exact article addresses. The 5W release directly confirms its narrow 15-query/109-source audit; DemandSage's exact article was located through search but still blocks automated access, and that verification limit is stated in its source label. Original report statistics and all nine references remain.
- Added distinct research artwork in locally served 480/960/1088px WebP sizes (about 10/27/32 KB); both listing and article use responsive versions.
- Added organizational VidsIQ bylines and actual December 1 significant-update dates to all seven articles, including article structured data, without replacing original publication dates or inventing reviewer credentials.
- Added the dated research Quick answer before the cover and reduced blog article headings to 28px on phones; other site typography is unchanged.
- Added the report to the approved AI-assistant directory entry.
- Qualified older watch-time, click-through and hashtag advice in the shared article content, so listing excerpts and articles remain consistent.
- Preserved contextual internal links and three relevant guides plus three tools per article.

**Scope rule:** every blog entry point should accurately describe its article and preserve the full report. Checked both blog displays, all seven article pages, the report renderer and its sources, the directory, sitemap and explicit prerender list. The first two use shared content; the directory now includes the report; sitemap and prerender already enumerate the shared posts and need no correction. No blog database records, background jobs or separate article APIs exist in these paths. Other tools, settings and site sections were not changed.

**Verification:** eight focused tests pass; all seven pages serve publication/update dates, organizational authors and quick answers in initial HTML; the report still has 16 tables, 100 appendix rows and 11 FAQs; 320/390/693/1280px checks pass; responsive covers load, contents jumps and related navigation work; no browser errors and the preview build is clean. Nothing was deployed. Search rankings, indexing and AI recommendations cannot be guaranteed.