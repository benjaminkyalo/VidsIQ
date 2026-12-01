/** Browser-safe structured content transcribed from the supplied 2026 search report. */
export type BlogBlock =
  | { type: 'heading'; level: 2 | 3; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'faq'; question: string; answer: string }
  | { type: 'source'; label: string; url: string };

export const youtubeSearchReport: BlogBlock[] = [
  {
    "type": "paragraph",
    "text": "SEARCH TRENDS REPORT | 2026 EDITION"
  },
  {
    "type": "paragraph",
    "text": "Snapshot, not live rankings: this article reproduces the supplied December 1, 2026 report in full, with print-page references replaced by section links. Worldwide YouTube query figures use the February 2026 snapshot. Regional geography is anonymized to keep the site’s wording global; regional numbers remain explicitly single-market estimates and must not be quoted as worldwide figures. Reported statistics and interpretations are attributed to the supplied report, not independently measured by VidsIQ."
  },
  {
    "type": "paragraph",
    "text": "A structured guide to the most searched YouTube-related terms worldwide, from everyday viewers to professional creators, with explanations, rankings, FAQ and glossary."
  },
  {
    "type": "paragraph",
    "text": "Compiled: December 1, 2026 Data snapshot: Semrush YouTube keyword data (February 2026), Google search-volume studies from Semrush, Ahrefs and Exploding Topics, subscriber data compiled from YouTube, Social Blade and Wikipedia, and Kaspersky's 2026 children's search report. Topics covered: most searched term on Google, top 100 YouTube searches worldwide, most searched creators, most subscribed channels, search categories, regional versus global behavior, platform statistics, creator keyword playbook, FAQ, glossary."
  },
  {
    "type": "paragraph",
    "text": "Search volumes are third-party estimates and differ between tools. See Section 11 for methodology and limitations."
  },
  {
    "type": "heading",
    "level": 2,
    "id": "1-executive-summary",
    "text": "1. Executive summary"
  },
  {
    "type": "paragraph",
    "text": "YouTube is searched for in two different ways. Billions of people type the word into Google to reach the site, and billions more type queries into YouTube's own search box once they are there. This report separates the two, ranks what people look for, explains why, and turns the findings into practical guidance for creators."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "key-findings",
    "text": "Key findings"
  },
  {
    "type": "list",
    "ordered": false,
    "items": [
      "\"youtube\" is the most searched word on Google worldwide and in the report’s regional comparison. Estimates range from about 579 million to about 1.5 billion monthly searches depending on the tool.",
      "ASMR is the most searched term inside YouTube at 27,000,000 monthly searches, ahead of Bad Bunny (19,000,000), music (13,000,000) and MrBeast (12,000,000).",
      "Name variants stack up. MrBeast's two spellings total 17.0M monthly searches. Three Bad Bunny phrases total 31.4M. Three Epstein phrases total 14.5M.",
      "Music and gaming are the most consistent categories, creators are the largest single-name demand, and news and politics have become a major search category.",
      "Subscribers, searches and views are three different measures. Children's and Indian-language channels dominate subscriber lists but barely appear in search lists.",
      "Events create spikes. Super Bowl phrases alone total 30.8M monthly searches in the top 100 when Bad Bunny's halftime variants are included.",
      "YouTube is also a utility. People search for white noise, 4K test video and their personal mix, not only for entertainment."
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "2-two-kinds-of-youtube-searches",
    "text": "2. Two kinds of YouTube searches"
  },
  {
    "type": "paragraph",
    "text": "When people talk about \"what people search for on YouTube,\" they can mean two separate things. Mixing them up leads to wrong conclusions, so this report keeps them apart."
  },
  {
    "type": "table",
    "caption": "Google searches about YouTube versus searches inside YouTube: editorial comparison.",
    "headers": [
      "Comparison",
      "Searches on Google about YouTube",
      "Searches inside YouTube"
    ],
    "rows": [
      [
        "Where it happens",
        "Google, Bing and other web search engines",
        "The YouTube search bar and app"
      ],
      [
        "Typical intent",
        "Navigational: reach the site, find the app, fix a problem, learn how it works",
        "Discovery: find a video, song, creator, game or event"
      ],
      [
        "Top term",
        "youtube",
        "asmr"
      ],
      [
        "Who uses it",
        "Everyone, including first-time and casual users",
        "Active viewers and creators"
      ],
      [
        "Best for",
        "Understanding the brand's reach and public questions",
        "Choosing video topics, titles and keywords"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "3-what-people-search-about-youtube-on-google",
    "text": "3. What people search about YouTube on Google"
  },
  {
    "type": "paragraph",
    "text": "The single most searched word on Google is \"youtube.\" People type it instead of the full web address or using the app, which makes it a navigational search: the goal is to arrive, not to learn something. Several research firms measure this, and their numbers differ because each uses its own data panel and method."
  },
  {
    "type": "table",
    "caption": "Monthly Google-search estimates reproduced from the report; the single-market column is not global data.",
    "headers": [
      "Source (tool)",
      "Single-market estimate, monthly (not global)",
      "Worldwide, monthly"
    ],
    "rows": [
      [
        "Exploding Topics (Semrush data)",
        "226 million",
        "1.3 billion"
      ],
      [
        "DemandSage (Ahrefs data)",
        "104.2 million",
        "579 million"
      ],
      [
        "Bloggers Passion compilation (several tools)",
        "Ranked #1",
        "About 1.51 billion"
      ]
    ]
  },
  {
    "type": "paragraph",
    "text": "Take-away: the exact number depends on the tool, but every source ranks \"youtube\" number one."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "how-it-compares",
    "text": "How it compares"
  },
  {
    "type": "paragraph",
    "text": "In the report’s single-market comparison, the next most searched terms after YouTube are Amazon (151 million monthly searches in the Exploding Topics data), Facebook (101 million), then Gmail, Google and ChatGPT (68 million each). Worldwide, the Ahrefs-based list puts WhatsApp Web second at 527 million, followed by Facebook, Google Translate, Google and Gmail."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "what-kids-search-for",
    "text": "What kids search for"
  },
  {
    "type": "paragraph",
    "text": "Kaspersky's 2026 report, covering March to May 2026 and filtering out unsafe topics, found that video streaming platforms were the fourth largest category of children's Google searches at 8.72%. YouTube, in various spellings, was the most popular platform, followed by Netflix, Twitch, Prime Video, 9anime and Disney Plus."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "common-question-types-around-youtube",
    "text": "Common question types around YouTube"
  },
  {
    "type": "paragraph",
    "text": "The following grouping is editorial, not measured volume. It describes the kinds of questions people typically bring to search engines about the platform, and is useful for planning explainer content."
  },
  {
    "type": "table",
    "caption": "Editorial question families; no measured search volumes are claimed.",
    "headers": [
      "Question family",
      "Typical wording",
      "What searchers want"
    ],
    "rows": [
      [
        "Access",
        "youtube, youtube login, youtube app",
        "To reach the site or fix access"
      ],
      [
        "Starting out",
        "how to start a youtube channel, how to upload a video",
        "Step-by-step setup"
      ],
      [
        "Earning",
        "how does youtube pay, youtube monetization requirements",
        "Rules for the Partner Program"
      ],
      [
        "Growth",
        "how to get more views, youtube algorithm",
        "Tactics and explanations"
      ],
      [
        "Products",
        "youtube premium, youtube music, youtube shorts",
        "Features and pricing"
      ],
      [
        "Troubleshooting",
        "youtube not working, no sound, buffering",
        "Quick fixes"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "4-what-people-search-inside-youtube-global",
    "text": "4. What people search inside YouTube (global)"
  },
  {
    "type": "paragraph",
    "text": "Inside YouTube, search behavior looks very different from Google. The data below comes from Semrush's YouTube keyword tool for February 2026 and measures searches on YouTube itself. The full top 100 is in Appendix A."
  },
  {
    "type": "paragraph",
    "text": "Top 10 global YouTube searches (millions per month)"
  },
  {
    "type": "table",
    "caption": "Top 10 worldwide monthly YouTube searches: February 2026 Semrush estimates, via Analyze AI.",
    "headers": [
      "Search term",
      "Millions per month"
    ],
    "rows": [
      [
        "asmr",
        "27.0"
      ],
      [
        "bad bunny",
        "19.0"
      ],
      [
        "music",
        "13.0"
      ],
      [
        "mrbeast",
        "12.0"
      ],
      [
        "asmongold",
        "11.0"
      ],
      [
        "poppy playtime chapter 5",
        "9.6"
      ],
      [
        "markiplier",
        "9.3"
      ],
      [
        "song",
        "9.2"
      ],
      [
        "karaoke",
        "8.9"
      ],
      [
        "minecraft",
        "8.4"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "id": "top-25-explained",
    "text": "Top 25 explained"
  },
  {
    "type": "table",
    "caption": "Top 25 worldwide searches and the report’s editorial explanations: February 2026 estimates.",
    "headers": [
      "Rank",
      "Search term",
      "Monthly searches",
      "What it means"
    ],
    "rows": [
      [
        "1",
        "asmr",
        "27,000,000",
        "Relaxation and sensory content, searched steadily every day"
      ],
      [
        "2",
        "bad bunny",
        "19,000,000",
        "Artist demand lifted by the 2026 Super Bowl halftime show"
      ],
      [
        "3",
        "music",
        "13,000,000",
        "Generic discovery: people want something to play"
      ],
      [
        "4",
        "mrbeast",
        "12,000,000",
        "Most searched creator (one of two spellings)"
      ],
      [
        "5",
        "asmongold",
        "11,000,000",
        "Gaming and commentary streamer"
      ],
      [
        "6",
        "poppy playtime chapter 5",
        "9,600,000",
        "New episode of a horror game series"
      ],
      [
        "7",
        "markiplier",
        "9,300,000",
        "Gaming creator"
      ],
      [
        "8",
        "song",
        "9,200,000",
        "Generic music discovery"
      ],
      [
        "9",
        "karaoke",
        "8,900,000",
        "Sing-along tracks with on-screen lyrics"
      ],
      [
        "10",
        "minecraft",
        "8,400,000",
        "Evergreen game with constant demand"
      ],
      [
        "11",
        "meri zindagi hai tu",
        "7,600,000",
        "Hindi-language song title; regional music demand"
      ],
      [
        "12",
        "wwe",
        "7,600,000",
        "Wrestling clips and events"
      ],
      [
        "13",
        "bad bunny super bowl",
        "7,400,000",
        "Event-driven variant of the artist search"
      ],
      [
        "14",
        "sml",
        "7,300,000",
        "Comedy channel"
      ],
      [
        "15",
        "lofi",
        "7,300,000",
        "Low-fidelity background music for study and focus"
      ],
      [
        "16",
        "songs",
        "7,300,000",
        "Plural form of generic music search"
      ],
      [
        "17",
        "coryxkenshin",
        "7,200,000",
        "Gaming and comedy creator"
      ],
      [
        "18",
        "penguiz0",
        "6,900,000",
        "Commentary and gaming creator"
      ],
      [
        "19",
        "super bowl",
        "6,700,000",
        "Annual live event and highlights"
      ],
      [
        "20",
        "dream",
        "6,500,000",
        "Single-word term; ambiguous, may refer to a creator"
      ],
      [
        "21",
        "ishowspeed",
        "6,100,000",
        "Streamer and creator"
      ],
      [
        "22",
        "caseoh",
        "6,000,000",
        "Gaming streamer"
      ],
      [
        "23",
        "phonk",
        "5,900,000",
        "Music genre popular in short videos and playlists"
      ],
      [
        "24",
        "arknights endfield",
        "5,800,000",
        "Game generating interest around its launch"
      ],
      [
        "25",
        "epstein files",
        "5,700,000",
        "News story with documentary-style interest"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "id": "why-asmr-leads",
    "text": "Why ASMR leads"
  },
  {
    "type": "paragraph",
    "text": "ASMR, short for autonomous sensory meridian response, is content designed to produce a calming, tingling or relaxing feeling through soft sounds and close-up visuals. At 27,000,000 monthly searches it works out to roughly ten searches every second. Unlike news or releases, it does not depend on a calendar, so the report interprets it as evergreen demand; a single month alone does not prove year-round volume."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "why-name-variants-matter",
    "text": "Why name variants matter"
  },
  {
    "type": "paragraph",
    "text": "Search tools count each spelling separately, so one person or topic can appear several times in a top-100 list. Adding the variants shows combined query volume, not a count of unique people; overlapping searches can come from the same viewer."
  },
  {
    "type": "table",
    "caption": "Combined query spellings from the report; totals do not represent unique viewers.",
    "headers": [
      "Topic cluster",
      "Keywords combined",
      "Total monthly searches"
    ],
    "rows": [
      [
        "Bad Bunny",
        "bad bunny, bad bunny super bowl, bad bunny halftime show",
        "31,400,000"
      ],
      [
        "MrBeast",
        "mrbeast, mr beast",
        "17,000,000"
      ],
      [
        "Epstein",
        "epstein files, epstein, jeffrey epstein",
        "14,500,000"
      ]
    ]
  },
  {
    "type": "table",
    "caption": "Additional topic clusters from the same top-100 snapshot; categories may overlap.",
    "headers": [
      "Topic cluster",
      "Keywords combined",
      "Total monthly searches"
    ],
    "rows": [
      [
        "Super Bowl (event only)",
        "super bowl, super bowl 2026, superbowl, super bowl halftime show",
        "18,400,000"
      ],
      [
        "Generic music",
        "music, song, songs, karaoke, lofi, phonk, type beat, musica",
        "58,900,000"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "5-search-categories-compared",
    "text": "5. Search categories compared"
  },
  {
    "type": "paragraph",
    "text": "To see where attention goes, the 100 keywords were sorted into categories. This grouping is editorial: each keyword is placed in the category that best matches its main meaning, and ambiguous terms are left out. Variants of the same name are counted separately, so use the shares as a guide to scale, not as precise market share."
  },
  {
    "type": "table",
    "caption": "Report-defined categories and estimated share of the top-100 query total; not platform market share.",
    "headers": [
      "Category",
      "Keywords in top 100",
      "Combined monthly searches",
      "Share of top-100 total"
    ],
    "rows": [
      [
        "Creators and personalities",
        "21",
        "117,500,000",
        "22.8%"
      ],
      [
        "Gaming titles and showcases",
        "16",
        "74,300,000",
        "14.4%"
      ],
      [
        "Music (generic and regional)",
        "10",
        "69,900,000",
        "13.6%"
      ],
      [
        "Music artists",
        "9",
        "48,000,000",
        "9.3%"
      ],
      [
        "ASMR, ambient and utility",
        "5",
        "40,900,000",
        "7.9%"
      ],
      [
        "Film, TV and formats",
        "10",
        "36,100,000",
        "7.0%"
      ],
      [
        "Live events and awards",
        "7",
        "34,100,000",
        "6.6%"
      ],
      [
        "News and politics",
        "8",
        "34,000,000",
        "6.6%"
      ],
      [
        "Sports, wrestling and esports",
        "6",
        "28,400,000",
        "5.5%"
      ],
      [
        "Kids",
        "1",
        "3,500,000",
        "0.7%"
      ],
      [
        "Unclassified or ambiguous",
        "7",
        "27,800,000",
        "5.4%"
      ]
    ]
  },
  {
    "type": "paragraph",
    "text": "Unclassified or ambiguous terms: dream, iron lung, youtube, ign, high guard, lacari, flamingo."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "creators-and-personalities",
    "text": "Creators and personalities"
  },
  {
    "type": "paragraph",
    "text": "Searching for a person or channel by name (the largest single-name demand on the platform). Leading terms: mrbeast (12.0M), asmongold (11.0M), markiplier (9.3M), sml (7.3M), coryxkenshin (7.2M), penguiz0 (6.9M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "gaming-titles-and-showcases",
    "text": "Gaming titles and showcases"
  },
  {
    "type": "paragraph",
    "text": "Gameplay, trailers and first looks, including games not yet fully released. Leading terms: poppy playtime chapter 5 (9.6M), minecraft (8.4M), arknights endfield (5.8M), arc raiders (4.7M), marvel rivals (4.7M), valorant (4.7M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "music-generic-and-regional",
    "text": "Music (generic and regional)"
  },
  {
    "type": "paragraph",
    "text": "Looking for something to play or sing along to; includes genres and Hindi-language song searches. Leading terms: music (13.0M), song (9.2M), karaoke (8.9M), meri zindagi hai tu (7.6M), songs (7.3M), lofi (7.3M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "music-artists",
    "text": "Music artists"
  },
  {
    "type": "paragraph",
    "text": "Direct searches for a named artist. Leading terms: bad bunny (19.0M), j cole (4.2M), michael jackson (4.0M), drake (3.8M), taylor swift (3.7M), kendrick lamar (3.5M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "asmr-ambient-and-utility",
    "text": "ASMR, ambient and utility"
  },
  {
    "type": "paragraph",
    "text": "Relaxation, sleep, focus and display-testing content. Leading terms: asmr (27.0M), my mix (4.6M), 4k (3.2M), 4k video (3.1M), white noise (3.0M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "film-tv-and-formats",
    "text": "Film, TV and formats"
  },
  {
    "type": "paragraph",
    "text": "Clips, trailers, reaction videos, podcasts and television-adjacent content. Leading terms: movies (4.9M), snl (3.8M), podcast (3.7M), movie (3.6M), react to (3.5M), tmkoc (3.5M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "live-events-and-awards",
    "text": "Live events and awards"
  },
  {
    "type": "paragraph",
    "text": "Searches that spike around a specific broadcast date. Leading terms: bad bunny super bowl (7.4M), super bowl (6.7M), super bowl 2026 (5.2M), bad bunny halftime show (5.0M), superbowl (3.6M), grammys 2026 (3.3M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "news-and-politics",
    "text": "News and politics"
  },
  {
    "type": "paragraph",
    "text": "News, commentary and investigative stories. Leading terms: epstein files (5.7M), epstein (5.2M), news (4.9M), iran (4.4M), trump (4.0M), jeffrey epstein (3.6M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "sports-wrestling-and-esports",
    "text": "Sports, wrestling and esports"
  },
  {
    "type": "paragraph",
    "text": "Highlights, fights and league content. Leading terms: wwe (7.6M), nba (5.5M), ufc (4.9M), nfl (3.9M), alysa liu (3.5M), ick (3.0M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "kids",
    "text": "Kids"
  },
  {
    "type": "paragraph",
    "text": "Only one children's brand appears, because young children mostly watch through recommendations. Leading terms: cocomelon (3.5M)."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "what-stands-out",
    "text": "What stands out"
  },
  {
    "type": "list",
    "ordered": false,
    "items": [
      "Creators, music and gaming are the three biggest groups. Together they account for the large majority of the classified volume.",
      "Gaming interest starts before release. Titles such as Arknights Endfield, Hytale and Crimson Desert draw millions of searches for trailers and first looks.",
      "Reaction content is its own genre. \"react to,\" \"movie reaction\" and \"fandoms react to\" each appear as standalone searches.",
      "News has a documentary angle. The Epstein cluster shows viewers use YouTube for long-form explanations when a story breaks.",
      "Utility searches are real. White noise, 4K video and \"my mix\" show people use YouTube as a tool for sleep, focus and testing screens."
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "6-creators-and-channels",
    "text": "6. Creators and channels"
  },
  {
    "type": "paragraph",
    "text": "Creator names are the single largest block of demand on YouTube. People search for a person, not a topic. This section shows who is searched most and who has the biggest audiences, which are not always the same."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "most-searched-creators-combined-spellings",
    "text": "Most searched creators (combined spellings)"
  },
  {
    "type": "table",
    "caption": "Most searched creators in the report’s selected creator list: combined spellings, February 2026 estimates.",
    "headers": [
      "Rank",
      "Creator",
      "Monthly YouTube searches"
    ],
    "rows": [
      [
        "1",
        "MrBeast",
        "17,000,000"
      ],
      [
        "2",
        "Asmongold",
        "11,000,000"
      ],
      [
        "3",
        "Markiplier",
        "9,300,000"
      ],
      [
        "4",
        "SML",
        "7,300,000"
      ],
      [
        "5",
        "CoryxKenshin",
        "7,200,000"
      ],
      [
        "6",
        "Penguiz0",
        "6,900,000"
      ],
      [
        "7",
        "IShowSpeed",
        "6,100,000"
      ],
      [
        "8",
        "CaseOh",
        "6,000,000"
      ],
      [
        "9",
        "Sidemen",
        "5,200,000"
      ],
      [
        "10",
        "Jynxzi",
        "4,900,000"
      ]
    ]
  },
  {
    "type": "paragraph",
    "text": "MrBeast's 17.0M combined searches exceed the combined searches for Taylor Swift (3.7M), Drake (3.8M) and Kendrick Lamar (3.5M) together."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "most-subscribed-channels-early-2026",
    "text": "Most subscribed channels (early 2026)"
  },
  {
    "type": "table",
    "caption": "Top 10 subscriber totals as labeled early 2026 in the cited compilation; not live counts.",
    "headers": [
      "Channel",
      "Subscribers (millions)"
    ],
    "rows": [
      [
        "MrBeast",
        "468"
      ],
      [
        "T-Series",
        "310"
      ],
      [
        "Cocomelon",
        "200"
      ],
      [
        "SET India",
        "188"
      ],
      [
        "Vlad and Niki",
        "147"
      ],
      [
        "Kids Diana Show",
        "137"
      ],
      [
        "Stokes Twins",
        "137"
      ],
      [
        "Like Nastya",
        "131"
      ],
      [
        "KIMPRO",
        "131"
      ],
      [
        "Zee Music Company",
        "122"
      ]
    ]
  },
  {
    "type": "table",
    "caption": "Top 15 channel subscriber and lifetime-view figures from the cited early-2026 compilation; not live counts.",
    "headers": [
      "Rank",
      "Channel",
      "Subscribers",
      "Total views"
    ],
    "rows": [
      [
        "1",
        "MrBeast",
        "468M",
        "100.54B"
      ],
      [
        "2",
        "T-Series",
        "310M",
        "319.41B"
      ],
      [
        "3",
        "Cocomelon",
        "200M",
        "212.48B"
      ],
      [
        "4",
        "SET India",
        "188M",
        "183.41B"
      ],
      [
        "5",
        "Vlad and Niki",
        "147M",
        "114.73B"
      ],
      [
        "6",
        "Kids Diana Show",
        "137M",
        "120.53B"
      ],
      [
        "7",
        "Stokes Twins",
        "137M",
        "27.44B"
      ],
      [
        "8",
        "Like Nastya",
        "131M",
        "118.22B"
      ],
      [
        "9",
        "KIMPRO",
        "131M",
        "118.06B"
      ],
      [
        "10",
        "Zee Music Company",
        "122M",
        "83.27B"
      ],
      [
        "11",
        "WWE",
        "112M",
        "100.82B"
      ],
      [
        "12",
        "PewDiePie",
        "110M",
        "29.43B"
      ],
      [
        "13",
        "Goldmines",
        "109M",
        "31.50B"
      ],
      [
        "14",
        "Alejo Igoa",
        "108M",
        "29.18B"
      ],
      [
        "15",
        "Sony SAB",
        "105M",
        "136.65B"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "id": "patterns-in-the-subscriber-data",
    "text": "Patterns in the subscriber data"
  },
  {
    "type": "list",
    "ordered": false,
    "items": [
      "Subscribers do not equal views. T-Series has fewer subscribers than MrBeast (310M versus 468M) but about three times the total views (319B versus 101B), because its large music catalog keeps collecting views for years.",
      "Children's channels are a hidden giant. Eight of the top 50 channels are for kids, with about 935 million subscribers between them. Young children rarely type searches, so these channels grow through recommendations and autoplay, and only Cocomelon appears in the search top 100.",
      "India dominates the leaderboard. The compiling source counts sixteen of the top 50 channels as Hindi or India-focused, and reports India as the largest national YouTube audience at 462 million users.",
      "Few videos can still mean a huge audience. Mark Rober has 73.2 million subscribers across just 235 videos, while Aaj Tak reaches a similar count with a very large upload volume. Both approaches work."
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "7-regional-searches-compared-with-the-world",
    "text": "7. Regional searches compared with the world"
  },
  {
    "type": "paragraph",
    "text": "The report’s comparison market accounts for roughly 16% of YouTube traffic. Searches there lean more toward named creators, television-adjacent content and locally popular sports. Note that YouTube does not publish regional search data, so the single-market figures below are estimates scaled from global data."
  },
  {
    "type": "table",
    "caption": "Single-market monthly search estimates reproduced from the report; these are neither measured regional totals nor worldwide volumes.",
    "headers": [
      "Rank",
      "Single-market search term (estimated; not global)",
      "Estimated monthly searches"
    ],
    "rows": [
      [
        "1",
        "asmr",
        "8,100,000"
      ],
      [
        "2",
        "mrbeast",
        "5,400,000"
      ],
      [
        "3",
        "markiplier",
        "4,200,000"
      ],
      [
        "4",
        "snl",
        "3,800,000"
      ],
      [
        "5",
        "coryxkenshin",
        "3,600,000"
      ],
      [
        "6",
        "super bowl 2026",
        "3,500,000"
      ],
      [
        "7",
        "bad bunny",
        "3,400,000"
      ],
      [
        "8",
        "ishowspeed",
        "3,200,000"
      ],
      [
        "9",
        "joe rogan",
        "3,100,000"
      ],
      [
        "10",
        "fox news",
        "2,900,000"
      ],
      [
        "11",
        "nba",
        "2,800,000"
      ],
      [
        "12",
        "minecraft",
        "2,700,000"
      ],
      [
        "13",
        "music",
        "2,600,000"
      ],
      [
        "14",
        "ufc",
        "2,500,000"
      ],
      [
        "15",
        "lofi",
        "2,400,000"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "id": "key-differences",
    "text": "Key differences"
  },
  {
    "type": "list",
    "ordered": false,
    "items": [
      "Creators weigh more. Half of the regional top 10 are specific YouTubers or media personalities, compared with three of the global top 10.",
      "Television clips travel well. SNL, Fox News and ESPN rank higher in that comparison market because YouTube works as a second screen for TV.",
      "Sports demand is region-specific. NBA, NFL, UFC and ESPN appear in the regional list and rank lower worldwide.",
      "Music takes a smaller share. Globally, music terms form a much larger part of the top 100 than in the regional list."
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "8-platform-statistics-at-a-glance",
    "text": "8. Platform statistics at a glance"
  },
  {
    "type": "paragraph",
    "text": "The numbers below are reported by research compilations and company earnings summaries. They are included for context and should be checked against primary sources before being quoted in formal work."
  },
  {
    "type": "table",
    "caption": "Platform figures as reported by the PDF’s named compilers; dates and methods vary and figures are not live.",
    "headers": [
      "Metric",
      "Reported figure",
      "Reported source"
    ],
    "rows": [
      [
        "Monthly active users",
        "About 2.49 billion",
        "Analyze AI compilation"
      ],
      [
        "Daily watch time",
        "More than 1 billion hours",
        "TheWorldData compilation"
      ],
      [
        "New video uploaded",
        "About 500 hours every minute",
        "Analyze AI compilation"
      ],
      [
        "Shorts daily views",
        "More than 200 billion",
        "TheWorldData compilation"
      ],
      [
        "Adults using YouTube in the report’s comparison market (not global)",
        "81% to 84% depending on compilation",
        "Pew Research Center (via compilations)"
      ],
      [
        "Advertising revenue, Q2 2026",
        "$11.06 billion",
        "Alphabet earnings (via TheWorldData)"
      ],
      [
        "Premium and Music subscribers",
        "More than 100 million combined",
        "Analyze AI compilation"
      ],
      [
        "Largest age group",
        "25 to 34 years",
        "Analyze AI compilation"
      ],
      [
        "Audience gender split",
        "About 54% male, 46% female",
        "Analyze AI compilation"
      ],
      [
        "Largest national audience",
        "India, about 462 million users",
        "Analyze AI compilation"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "9-playbook-turning-search-data-into-video-topics",
    "text": "9. Playbook: turning search data into video topics"
  },
  {
    "type": "paragraph",
    "text": "This section is editorial guidance based on the patterns above, not a guarantee of results. Search demand shows what people want, but quality and originality still decide what succeeds."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "match-the-intent-behind-the-search",
    "text": "Match the intent behind the search"
  },
  {
    "type": "table",
    "caption": "Search intent and creator actions: editorial guidance, not promises of rankings or views.",
    "headers": [
      "Intent",
      "Examples from the data",
      "What to do as a creator"
    ],
    "rows": [
      [
        "Navigational (by name)",
        "mrbeast, markiplier, sidemen",
        "Build a recognizable channel name and use it consistently in titles and descriptions."
      ],
      [
        "Relaxation and ambient",
        "asmr, lofi, white noise",
        "Make long, consistent, high-quality audio-first videos. These are evergreen."
      ],
      [
        "Event-driven",
        "super bowl, grammys 2026, ballon d'or 2026",
        "Plan ahead for calendar events and publish within the spike window."
      ],
      [
        "Pre-release discovery",
        "arknights endfield, hytale, crimson desert",
        "Cover trailers, announcements and first impressions early."
      ],
      [
        "Format-led",
        "react to, movie reaction, mukbang",
        "Use the format name in the title so it matches how people search."
      ],
      [
        "News and explanation",
        "epstein files, iran",
        "Provide clear, sourced, long-form explainers while a story is active."
      ],
      [
        "Generic music",
        "music, song, karaoke, phonk, type beat",
        "Label genre, mood and use (study, gym, sleep) clearly."
      ]
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "id": "a-practical-title-and-metadata-checklist",
    "text": "A practical title and metadata checklist"
  },
  {
    "type": "list",
    "ordered": true,
    "items": [
      "Put the main search phrase near the start of the title, and keep the title readable for humans first.",
      "Repeat the phrase naturally in the first two lines of the description, since those lines are visible before expansion.",
      "Add related phrases and common spelling variants, because tools count variants separately.",
      "Use chapters and a clear transcript so viewers and search engines can understand each section.",
      "Write a thumbnail and title that agree with each other, and avoid promises the video does not keep.",
      "Check what already ranks for your phrase and aim to be measurably more useful, not just similar.",
      "Pair a video with a written page for the same topic, because web search often shows both.",
      "Track searches for your own channel name over time. Growing branded search is a sign of channel health."
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "id": "a-note-on-ai-answer-engines",
    "text": "A note on AI answer engines"
  },
  {
    "type": "paragraph",
    "text": "Evidence on how often AI chatbots cite YouTube is mixed. One PR-agency audit published in May 2026 found no YouTube videos among 109 sources cited for 15 buyer-intent questions, while other industry writers argue that clear descriptions and transcripts make videos easier for AI tools to use. Either way, structured titles, descriptions and transcripts help people and machines understand your video."
  },
  {
    "type": "heading",
    "level": 2,
    "id": "10-frequently-asked-questions",
    "text": "10. Frequently asked questions"
  },
  {
    "type": "faq",
    "question": "What is the most searched word on Google?",
    "answer": "\"youtube\" is the most searched word on Google worldwide and in the report’s regional comparison, according to Semrush, Ahrefs and Exploding Topics data. Exact monthly volumes differ by tool."
  },
  {
    "type": "faq",
    "question": "What is the most searched term on YouTube?",
    "answer": "ASMR, with about 27,000,000 monthly searches worldwide in February 2026 Semrush data. Bad Bunny ranks second and music third."
  },
  {
    "type": "faq",
    "question": "Who is the most searched creator on YouTube?",
    "answer": "MrBeast. His two spellings together total about 17.0M monthly searches."
  },
  {
    "type": "faq",
    "question": "Which YouTube channel has the most subscribers?",
    "answer": "MrBeast, with about 468 million subscribers in early 2026. T-Series is second with about 310 million."
  },
  {
    "type": "faq",
    "question": "Why do people search for YouTube on YouTube?",
    "answer": "\"youtube\" itself gets about 4.2M monthly searches inside the platform, likely from people resetting their search, looking for the home page, or typing the name out of habit."
  },
  {
    "type": "faq",
    "question": "What do people search for most on YouTube besides music?",
    "answer": "Gaming titles and creators, creator names, reaction videos, sports, relaxation content such as ASMR and white noise, and news."
  },
  {
    "type": "faq",
    "question": "Why are children's channels so big but rarely searched?",
    "answer": "Young children mostly watch through recommendations and autoplay, and parents rarely type the channel name each time, so subscriber counts rise without matching search volume."
  },
  {
    "type": "faq",
    "question": "Is YouTube a search engine?",
    "answer": "Yes, in practice. People use it to look up how-to videos, songs, news and reviews, and it is one of the most used search destinations online."
  },
  {
    "type": "faq",
    "question": "How can I find what people search for on YouTube?",
    "answer": "Use YouTube's own search suggestions, keyword tools such as vidIQ or Semrush, Google Trends for rising topics, and the comments and titles of videos that already perform well."
  },
  {
    "type": "faq",
    "question": "Do regional and global searches differ?",
    "answer": "Yes. The comparison market skews toward named creators, television clips and locally popular sports, while the global list leans more toward music."
  },
  {
    "type": "faq",
    "question": "Are these numbers exact?",
    "answer": "No. They are third-party estimates from keyword tools, vary by month and method, and YouTube does not publish official search volumes."
  },
  {
    "type": "heading",
    "level": 2,
    "id": "glossary-of-searched-terms",
    "text": "Glossary of searched terms"
  },
  {
    "type": "table",
    "caption": "Glossary of terms appearing in the report.",
    "headers": [
      "Term",
      "Meaning"
    ],
    "rows": [
      [
        "ASMR",
        "Autonomous sensory meridian response: soft sounds and visuals meant to relax."
      ],
      [
        "Lofi",
        "Low-fidelity background music, popular for studying and focus."
      ],
      [
        "Phonk",
        "A music genre with roots in Memphis rap, widely used in short videos."
      ],
      [
        "Type beat",
        "An instrumental labeled as being in the style of a known artist, searched by rappers and producers."
      ],
      [
        "Karaoke",
        "Instrumental tracks with on-screen lyrics for singing along."
      ],
      [
        "Mukbang",
        "A video format in which the host eats a meal while talking to viewers."
      ],
      [
        "React to / reaction",
        "Videos where a creator or group watches and comments on other content."
      ],
      [
        "My mix",
        "A personalized playlist that YouTube builds from a viewer's history."
      ],
      [
        "State of Play",
        "PlayStation's recurring video showcase of upcoming games."
      ],
      [
        "SNL",
        "Saturday Night Live, the sketch comedy show whose clips are widely searched."
      ],
      [
        "TMKOC",
        "Taarak Mehta Ka Ooltah Chashmah, a long-running Indian television sitcom."
      ],
      [
        "LCK",
        "League of Legends Champions Korea, a professional esports league."
      ],
      [
        "4K video",
        "Ultra high definition footage, often used to test screens and connections."
      ],
      [
        "Search volume",
        "Estimated number of times a phrase is searched per month."
      ],
      [
        "Navigational search",
        "A search whose goal is to reach a specific site or channel."
      ],
      [
        "Branded search",
        "A search that includes a creator, channel or company name."
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "id": "11-methodology-limitations-and-sources",
    "text": "11. Methodology, limitations and sources"
  },
  {
    "type": "paragraph",
    "text": "Source check: the cited Analyze AI and TheWorldData pages reproduce the main keyword and channel values. Source pages update independently and their headline dates do not always match the underlying February 2026 table. Kaspersky’s page confirms the 8.72% streaming-search figure. Other platform totals, scaled regional estimates, and the narrow AI-citation audit are retained as claims from the report, not newly verified measurements. Summed variants can overlap, category shares are rounded, and query spellings such as “penguiz0”, “helldriver 2” and “ick” are preserved exactly rather than silently corrected."
  },
  {
    "type": "paragraph",
    "text": "Search-volume figures come from keyword-research tools that estimate monthly searches from panels of users and public data. Different tools give different totals for the same word, so figures are best read as relative scale. The YouTube global rankings are Semrush Keyword Analytics for YouTube data for February 2026, as published by Analyze AI in 2026. The regional list is an estimate published by the same source and should be treated as indicative. The category table and topic-cluster totals were calculated in the supplied report by grouping the published top-100 keywords. Statistics in Section 8 are as reported by the named compilers."
  },
  {
    "type": "paragraph",
    "text": "Limitations: monthly figures change quickly; ambiguous single words such as \"dream\" or \"flamingo\" may not refer to one topic; and some tools merge or split spellings differently. This report is informational and is not financial or advertising advice."
  },
  {
    "type": "heading",
    "level": 3,
    "id": "sources",
    "text": "Sources"
  },
  {
    "type": "source",
    "label": "Analyze AI, Top YouTube Searches (Semrush data, Feb 2026; subscriber table from Backlinko, YouTube, Social Blade and Wikipedia)",
    "url": "https://www.tryanalyze.ai/blog/top-youtube-searches"
  },
  {
    "type": "source",
    "label": "Exploding Topics, Most Searched Things on Google",
    "url": "https://explodingtopics.com/blog/top-google-searches"
  },
  {
    "type": "source",
    "label": "DemandSage, 100 Most Searched Things on Google (Ahrefs data; exact article located, direct automated verification blocked)",
    "url": "https://www.demandsage.com/most-searched-things-on-google/"
  },
  {
    "type": "source",
    "label": "Bloggers Passion, Most Searched Things on Google",
    "url": "https://bloggerspassion.com/most-searched-things-on-google/"
  },
  {
    "type": "source",
    "label": "Kaspersky, Kids Report 2026: what interests kids",
    "url": "https://www.kaspersky.com/blog/kids-report-2026/"
  },
  {
    "type": "source",
    "label": "TheWorldData, YouTube Popular Search Statistics",
    "url": "https://theworlddata.com/youtube-popular-search-statistics/"
  },
  {
    "type": "source",
    "label": "vidIQ, YouTube Keyword Research Tools (data updated Oct 31, 2026)",
    "url": "https://vidiq.com/keyword-tools/"
  },
  {
    "type": "source",
    "label": "Similarweb, Top Trending Keywords",
    "url": "https://www.similarweb.com/blog/marketing/content-marketing/top-trending-keywords/"
  },
  {
    "type": "source",
    "label": "5W Public Relations, AI citation audit of YouTube (May 20, 2026)",
    "url": "https://www.prnewswire.com/news-releases/youtube-is-the-worlds-2-search-engine-ai-chatbots-cite-it-zero-percent-of-the-time-a-5w-audit-of-15-buyer-intent-queries-finds-109-cited-sources--and-not-a-single-youtube-video-the-same-searches-surface-30-plus-creator-video-302777604.html"
  },
  {
    "type": "heading",
    "level": 2,
    "id": "appendix-a-top-100-youtube-searches-worldwide-february-2026",
    "text": "Appendix A. Top 100 YouTube searches worldwide (February 2026)"
  },
  {
    "type": "paragraph",
    "text": "Monthly search volume on YouTube, Semrush Keyword Analytics via Analyze AI. Keywords are shown as typed."
  },
  {
    "type": "table",
    "caption": "All 100 worldwide monthly YouTube-search estimates: February 2026 Semrush data, via Analyze AI. Original query spellings retained.",
    "headers": [
      "Rank",
      "Keyword as searched",
      "Estimated monthly searches"
    ],
    "rows": [
      [
        "1",
        "asmr",
        "27,000,000"
      ],
      [
        "2",
        "bad bunny",
        "19,000,000"
      ],
      [
        "3",
        "music",
        "13,000,000"
      ],
      [
        "4",
        "mrbeast",
        "12,000,000"
      ],
      [
        "5",
        "asmongold",
        "11,000,000"
      ],
      [
        "6",
        "poppy playtime chapter 5",
        "9,600,000"
      ],
      [
        "7",
        "markiplier",
        "9,300,000"
      ],
      [
        "8",
        "song",
        "9,200,000"
      ],
      [
        "9",
        "karaoke",
        "8,900,000"
      ],
      [
        "10",
        "minecraft",
        "8,400,000"
      ],
      [
        "11",
        "meri zindagi hai tu",
        "7,600,000"
      ],
      [
        "12",
        "wwe",
        "7,600,000"
      ],
      [
        "13",
        "bad bunny super bowl",
        "7,400,000"
      ],
      [
        "14",
        "sml",
        "7,300,000"
      ],
      [
        "15",
        "lofi",
        "7,300,000"
      ],
      [
        "16",
        "songs",
        "7,300,000"
      ],
      [
        "17",
        "coryxkenshin",
        "7,200,000"
      ],
      [
        "18",
        "penguiz0",
        "6,900,000"
      ],
      [
        "19",
        "super bowl",
        "6,700,000"
      ],
      [
        "20",
        "dream",
        "6,500,000"
      ],
      [
        "21",
        "ishowspeed",
        "6,100,000"
      ],
      [
        "22",
        "caseoh",
        "6,000,000"
      ],
      [
        "23",
        "phonk",
        "5,900,000"
      ],
      [
        "24",
        "arknights endfield",
        "5,800,000"
      ],
      [
        "25",
        "epstein files",
        "5,700,000"
      ],
      [
        "26",
        "nba",
        "5,500,000"
      ],
      [
        "27",
        "sidemen",
        "5,200,000"
      ],
      [
        "28",
        "epstein",
        "5,200,000"
      ],
      [
        "29",
        "super bowl 2026",
        "5,200,000"
      ],
      [
        "30",
        "bad bunny halftime show",
        "5,000,000"
      ],
      [
        "31",
        "mr beast",
        "5,000,000"
      ],
      [
        "32",
        "news",
        "4,900,000"
      ],
      [
        "33",
        "jynxzi",
        "4,900,000"
      ],
      [
        "34",
        "ufc",
        "4,900,000"
      ],
      [
        "35",
        "iron lung",
        "4,900,000"
      ],
      [
        "36",
        "movies",
        "4,900,000"
      ],
      [
        "37",
        "arc raiders",
        "4,700,000"
      ],
      [
        "38",
        "marvel rivals",
        "4,700,000"
      ],
      [
        "39",
        "valorant",
        "4,700,000"
      ],
      [
        "40",
        "my mix",
        "4,600,000"
      ],
      [
        "41",
        "moist critical",
        "4,500,000"
      ],
      [
        "42",
        "iran",
        "4,400,000"
      ],
      [
        "43",
        "forza horizon 6",
        "4,200,000"
      ],
      [
        "44",
        "sourav joshi vlogs",
        "4,200,000"
      ],
      [
        "45",
        "j cole",
        "4,200,000"
      ],
      [
        "46",
        "wemmbu",
        "4,200,000"
      ],
      [
        "47",
        "roblox",
        "4,200,000"
      ],
      [
        "48",
        "hytale",
        "4,200,000"
      ],
      [
        "49",
        "youtube",
        "4,200,000"
      ],
      [
        "50",
        "michael jackson",
        "4,000,000"
      ],
      [
        "51",
        "type beat",
        "4,000,000"
      ],
      [
        "52",
        "deadlock",
        "4,000,000"
      ],
      [
        "53",
        "trump",
        "4,000,000"
      ],
      [
        "54",
        "joe bartolozzi",
        "4,000,000"
      ],
      [
        "55",
        "nfl",
        "3,900,000"
      ],
      [
        "56",
        "snl",
        "3,800,000"
      ],
      [
        "57",
        "drake",
        "3,800,000"
      ],
      [
        "58",
        "podcast",
        "3,700,000"
      ],
      [
        "59",
        "taylor swift",
        "3,700,000"
      ],
      [
        "60",
        "jeffrey epstein",
        "3,600,000"
      ],
      [
        "61",
        "joe rogan",
        "3,600,000"
      ],
      [
        "62",
        "superbowl",
        "3,600,000"
      ],
      [
        "63",
        "movie",
        "3,600,000"
      ],
      [
        "64",
        "techno gamerz",
        "3,600,000"
      ],
      [
        "65",
        "state of play",
        "3,600,000"
      ],
      [
        "66",
        "react to",
        "3,500,000"
      ],
      [
        "67",
        "alysa liu",
        "3,500,000"
      ],
      [
        "68",
        "cocomelon",
        "3,500,000"
      ],
      [
        "69",
        "tmkoc",
        "3,500,000"
      ],
      [
        "70",
        "kendrick lamar",
        "3,500,000"
      ],
      [
        "71",
        "eminem",
        "3,500,000"
      ],
      [
        "72",
        "trailer",
        "3,400,000"
      ],
      [
        "73",
        "overwatch",
        "3,400,000"
      ],
      [
        "74",
        "movie reaction",
        "3,400,000"
      ],
      [
        "75",
        "dhurandhar song",
        "3,400,000"
      ],
      [
        "76",
        "grammys 2026",
        "3,300,000"
      ],
      [
        "77",
        "resident evil requiem",
        "3,300,000"
      ],
      [
        "78",
        "musica",
        "3,300,000"
      ],
      [
        "79",
        "mukbang",
        "3,300,000"
      ],
      [
        "80",
        "ludwig",
        "3,200,000"
      ],
      [
        "81",
        "bruno mars",
        "3,200,000"
      ],
      [
        "82",
        "4k",
        "3,200,000"
      ],
      [
        "83",
        "mewgenics",
        "3,200,000"
      ],
      [
        "84",
        "carryminati",
        "3,200,000"
      ],
      [
        "85",
        "fox news",
        "3,200,000"
      ],
      [
        "86",
        "helldriver 2",
        "3,200,000"
      ],
      [
        "87",
        "ign",
        "3,200,000"
      ],
      [
        "88",
        "4k video",
        "3,100,000"
      ],
      [
        "89",
        "bts",
        "3,100,000"
      ],
      [
        "90",
        "crimson desert",
        "3,100,000"
      ],
      [
        "91",
        "high guard",
        "3,100,000"
      ],
      [
        "92",
        "jacksepticeye",
        "3,100,000"
      ],
      [
        "93",
        "fandoms react to",
        "3,000,000"
      ],
      [
        "94",
        "white noise",
        "3,000,000"
      ],
      [
        "95",
        "xqc",
        "3,000,000"
      ],
      [
        "96",
        "lacari",
        "3,000,000"
      ],
      [
        "97",
        "candace owens",
        "3,000,000"
      ],
      [
        "98",
        "lck",
        "3,000,000"
      ],
      [
        "99",
        "flamingo",
        "2,900,000"
      ],
      [
        "100",
        "super bowl halftime show",
        "2,900,000"
      ]
    ]
  }
];
