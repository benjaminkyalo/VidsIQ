import type { BlogBlock } from '@/lib/youtube-search-report';
import { linkBlogText } from '@/lib/blog-links';
import { BlogLinkedText } from './blog-linked-text';

export function BlogReportBody({ blocks, slug }: { blocks: BlogBlock[]; slug: string }) {
  const sections = blocks.filter(block => block.type === 'heading' && block.level === 2);
  const usedLinks = new Set<string>();
  return <div className="min-w-0 space-y-6 leading-7">
    <nav aria-label="Report contents" className="border-y border-border py-6">
      <h2 className="!mt-0">Contents</h2>
      <ol className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {sections.map(section => section.type === 'heading' && <li key={section.id}>
          <a href={`#${section.id}`} onClick={event => {
            const target = document.getElementById(section.id);
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ block: 'start', behavior: 'instant' });
          }} className="text-primary underline-offset-4 hover:underline">{section.text}</a>
        </li>)}
      </ol>
    </nav>
    {blocks.map((block, index) => {
      switch (block.type) {
        case 'heading': return block.level === 2
          ? <h2 key={block.id} id={block.id} className="scroll-mt-28 border-t border-border pt-6">{block.text}</h2>
          : <h3 key={block.id} id={block.id} className="scroll-mt-28 text-xl font-semibold">{block.text}</h3>;
        case 'paragraph': return <p key={index}><BlogLinkedText parts={linkBlogText(block.text, slug, usedLinks)} /></p>;
        case 'list': {
          const List = block.ordered ? 'ol' : 'ul';
          return <List key={index} className={`${block.ordered ? 'list-decimal' : 'list-disc'} space-y-3 pl-6 text-muted-foreground`}>
            {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
          </List>;
        }
        case 'table': return <div key={index} tabIndex={0} role="region" aria-label={block.caption} className="max-w-full overflow-x-auto rounded-md border border-border focus-visible:outline-2 focus-visible:outline-ring">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <caption className="p-4 text-left text-muted-foreground">{block.caption}</caption>
            <thead className="bg-muted text-foreground"><tr>
              {block.headers.map((header, cellIndex) => <th key={cellIndex} scope="col" className="px-4 py-3 font-semibold">{header}</th>)}
            </tr></thead>
            <tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex} className="border-t border-border even:bg-muted/30">
              {row.map((cell, cellIndex) => cellIndex === 0
                ? <th key={cellIndex} scope="row" className="px-4 py-3 align-top font-medium">{cell}</th>
                : <td key={cellIndex} className="px-4 py-3 align-top text-muted-foreground">{cell}</td>)}
            </tr>)}</tbody>
          </table>
        </div>;
        case 'faq': return <details key={index} className="border-b border-border pb-4">
          <summary className="cursor-pointer font-semibold text-foreground">{block.question}</summary>
          <p className="!mb-0 mt-3">{block.answer}</p>
        </details>;
        case 'source': return <p key={index}>
          <a href={block.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 [overflow-wrap:anywhere]">{block.label}</a>
        </p>;
      }
    })}
  </div>;
}