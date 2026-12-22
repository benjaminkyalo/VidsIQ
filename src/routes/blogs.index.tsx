import { createFileRoute, Link } from '@tanstack/react-router';
import { Calendar, Clock } from 'lucide-react';
import { SiteShell } from '@/components/toolkit/site-shell';
import { SiteImage } from '@/components/toolkit/site-image';
import { infoHead } from '@/components/toolkit/info-page';
import { blogPosts } from '@/lib/blog-posts';
import { blogImages, blogImageSrcSets } from '@/lib/blog-images';

const T = 'YouTube Blog – Search Trends, SEO & Creator Guides | VidsIQ';
const D = 'Explore worldwide YouTube search trends, transcripts and AI workflows, SEO tips, monetization guides, titles, tags and earnings scenarios.';

function Blogs() {
  return <SiteShell><main className="blog-page">
    <header className="blog-hero"><h1>Recent <span className="text-primary">Articles</span></h1><p>YouTube search research and practical guides to transcripts, video SEO, channel growth and monetization.</p></header>
    <div className="blog-grid">{blogPosts.map((p, i) => <article key={p.title} className="blog-card">
      <Link to="/blogs/$slug" params={{ slug: p.slug }}>
        <div className="blog-media"><SiteImage src={blogImages[p.image]} srcSet={blogImageSrcSets[p.image]} alt={p.title} width={1088} height={p.blocks ? 612 : 608} priority={i < 3} sizes="(max-width: 700px) 100vw, 33vw" /><span className="blog-badge">{p.category}</span></div>
        <div className="blog-body"><div className="blog-meta"><span><Calendar />{p.date}</span><span><Clock />{p.readTime}</span></div><h2>{p.title}</h2><p>{p.excerpt}</p></div>
      </Link>
    </article>)}</div>
  </main></SiteShell>;
}

export const Route = createFileRoute('/blogs/')({ head: () => infoHead('/blogs', T, D, [], 'CollectionPage'), component: Blogs });
