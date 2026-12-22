import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiteShell } from '@/components/toolkit/site-shell';
import { SiteImage } from '@/components/toolkit/site-image';
import { findBlogPost } from '@/lib/blog-posts';
import { blogImages, blogImageSrcSets } from '@/lib/blog-images';
import { toolSlug } from '@/lib/tools';
import { breadcrumbUrl } from '@/lib/breadcrumb-url';
import { BlogReportBody } from '@/components/toolkit/blog-report-body';
import { linkBlogText, relatedBlogSlugs, relatedBlogTools } from '@/lib/blog-links';
import { BlogLinkedText } from '@/components/toolkit/blog-linked-text';

export const Route = createFileRoute('/blogs/$slug')({
  loader: ({ params }) => { const post = findBlogPost(params.slug); if (!post) throw notFound(); return post; },
  head: ({ params, loaderData: p }) => {
    const path = `/blogs/${params.slug}`;
    if (!p) return { meta: [{ title: 'Article not found | VidsIQ' }, { name: 'robots', content: 'noindex' }] };
    const title = `${p.title} | VidsIQ`;
    return {
      meta: [
        { title }, { name: 'description', content: p.excerpt },
        { property: 'og:title', content: title }, { property: 'og:description', content: p.excerpt },
        { property: 'og:type', content: 'article' }, { property: 'og:url', content: breadcrumbUrl(path) },
        { property: 'article:published_time', content: p.isoDate }, { property: 'article:section', content: p.category },
        ...(p.isoModifiedDate ? [{ property: 'article:modified_time', content: p.isoModifiedDate }] : []),
        { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:title', content: title }, { name: 'twitter:description', content: p.excerpt },
      ],
      links: [{ rel: 'canonical', href: breadcrumbUrl(path) }],
      scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
        { '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.isoDate, ...(p.isoModifiedDate ? { dateModified: p.isoModifiedDate } : {}), author: { '@type': 'Organization', name: p.author ?? 'VidsIQ', url: breadcrumbUrl('/about') }, articleSection: p.category, url: breadcrumbUrl(path), mainEntityOfPage: breadcrumbUrl(path), inLanguage: 'en', publisher: { '@type': 'Organization', name: 'VidsIQ', url: breadcrumbUrl('/') }, ...(p.blocks ? { about: [{ '@type': 'Thing', name: 'YouTube search trends' }, { '@type': 'Thing', name: 'YouTube keyword research' }] } : {}) },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: breadcrumbUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: breadcrumbUrl('/blogs') },
          { '@type': 'ListItem', position: 3, name: p.title, item: breadcrumbUrl(path) },
        ] },
      ] }) }],
    };
  },
  notFoundComponent: () => <SiteShell><main className="content-page"><h1>Article not found</h1><Button asChild><Link to="/blogs">Back to the blog</Link></Button></main></SiteShell>,
  component: Article,
});

function Article() {
  const p = Route.useLoaderData();
  const usedLinks = new Set<string>();
  const linkedSections = p.sections.map(section => ({ ...section, parts: linkBlogText(section.p, p.slug, usedLinks) }));
  const relatedPosts = (relatedBlogSlugs[p.slug] ?? []).flatMap(slug => {
    const post = findBlogPost(slug);
    return post ? [post] : [];
  });
  return <SiteShell><main className="content-page blog-article">
    <Link to="/blogs" className="block w-fit text-primary">← All articles</Link>
    <span className="blog-badge blog-badge-inline">{p.category}</span>
    <h1>{p.title}</h1>
    <div className="blog-meta flex-wrap"><span><Calendar /><time dateTime={p.isoDate}>{p.date}</time></span><span><Clock />{p.readTime}</span></div>
    <p className="!mb-3 text-sm">By <Link to="/about" className="text-primary underline underline-offset-4">{p.author}</Link>{p.isoModifiedDate && <> · Updated <time dateTime={p.isoModifiedDate}>{p.modifiedDate}</time></>}</p>
    {p.blocks && p.answer && <section className="my-6 border-y border-border py-5"><h2 className="!mt-0">Quick answer</h2><p className="!mb-0">{p.answer}</p></section>}
    {blogImages[p.image] && <SiteImage src={blogImages[p.image]} srcSet={blogImageSrcSets[p.image]} sizes="(max-width: 800px) calc(100vw - 48px), 760px" alt={p.title} width={1088} height={p.blocks ? 612 : 608} priority className="blog-cover" />}
    <p>{p.excerpt}</p>
    {!p.blocks && p.answer && <section className="my-6 border-y border-border py-5"><h2 className="!mt-0">Quick answer</h2><p className="!mb-0">{p.answer}</p></section>}
    {p.blocks ? <BlogReportBody blocks={p.blocks} slug={p.slug} /> : linkedSections.map(s => <section key={s.h}><h2>{s.h}</h2><p><BlogLinkedText parts={s.parts} /></p></section>)}
    {p.slug === 'how-to-get-a-transcript-of-a-youtube-video' && <section>
      <h2>Need an audio or video file instead of a transcript?</h2>
      <p>A transcript is written text, not an MP3 audio file or MP4 video. For a video you own or have permission to download, <a href="https://mp3fox.net/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">MP3Fox</a> offers a separate YouTube-to-MP3 and MP4 conversion service. Check its current availability and limits before using it; downloading a file does not create a transcript.</p>
    </section>}
    {p.sources && <section className="mt-8 border-t border-border pt-5"><h2>Sources and further reading</h2>
      <ul className="space-y-3">{p.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{source.label}</a></li>)}</ul>
      <p className="mt-4">Platform rules and menus can change. Follow the linked official guidance for current details; examples here are not promises of views or earnings.</p>
    </section>}
    <aside className="mt-10 border-t border-border pt-6" aria-label="Related creator guides">
      <h2>Related guides</h2>
      <ul className="space-y-3">{relatedPosts.map(post => <li key={post.slug}>
        <Link to="/blogs/$slug" params={{ slug: post.slug }} className="text-primary underline underline-offset-4">{post.title}</Link>
      </li>)}</ul>
      <h3 className="mb-3 mt-6 text-xl font-semibold">Related tools</h3>
      <ul className="grid gap-3 sm:grid-cols-2">{(relatedBlogTools[p.slug] ?? []).map(tool => <li key={tool}>
        <Link to="/tools/$slug" params={{ slug: toolSlug(tool) }} className="text-primary underline underline-offset-4">{tool}</Link>
      </li>)}</ul>
      {p.blocks && <p className="mt-4">Keyword Finder extracts candidate phrases from public metadata, not measured search volumes; subscriber totals are public, rounded counts.</p>}
    </aside>
    <Button asChild className="mt-6 h-auto min-h-9 max-w-full whitespace-normal text-center"><Link to="/tools/$slug" params={{ slug: toolSlug(p.tool) }}>Try the free {p.tool} <ArrowRight /></Link></Button>
  </main></SiteShell>;
}
