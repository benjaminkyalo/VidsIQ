import { SiteLink as Link } from '@/components/toolkit/site-link';
import type { BlogTextPart } from '@/lib/blog-links';
import { toolSlug } from '@/lib/tools';

export function BlogLinkedText({ parts }: { parts: BlogTextPart[] }) {
  return <>{parts.map((part, index) => {
    const destination = part.destination;
    if (!destination) return part.text;
    const className = 'text-primary underline underline-offset-4';
    return destination.kind === 'tool'
      ? <Link key={index} to="/tools/$slug" params={{ slug: toolSlug(destination.name) }} className={className}>{part.text}</Link>
      : <Link key={index} to="/blogs/$slug" params={{ slug: destination.slug }} className={className}>{part.text}</Link>;
  })}</>;
}