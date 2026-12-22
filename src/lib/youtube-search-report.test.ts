import { describe, expect, it } from 'vitest';
import { youtubeSearchReport } from './youtube-search-report';

const tables = youtubeSearchReport.filter(block => block.type === 'table');

describe('supplied YouTube search report data', () => {
  it('preserves all 100 distinct ranked entries and the supplied boundary volumes', () => {
    const appendix = tables.at(-1);
    if (!appendix) throw new Error('Missing appendix data');
    expect(appendix.rows).toHaveLength(100);
    expect(appendix.rows.map(row => Number(row[0]))).toEqual(Array.from({ length: 100 }, (_, index) => index + 1));
    expect(appendix.rows[0]).toEqual(['1', 'asmr', '27,000,000']);
    expect(appendix.rows[49]).toEqual(['50', 'michael jackson', '4,000,000']);
    expect(appendix.rows[99]).toEqual(['100', 'super bowl halftime show', '2,900,000']);
  });

  it('retains all 16 report tables including 15 channel records and 15 regional estimates', () => {
    expect(tables).toHaveLength(16);
    const channels = tables.find(table => table.headers.includes('Total views'));
    expect(channels?.rows).toHaveLength(15);
    expect(channels?.rows[0]).toEqual(['1', 'MrBeast', '468M', '100.54B']);
    expect(channels?.rows[14]).toEqual(['15', 'Sony SAB', '105M', '136.65B']);
    const regional = tables.find(table => table.headers.includes('Single-market search term (estimated; not global)'));
    expect(regional?.rows).toHaveLength(15);
    expect(regional?.rows[0]).toEqual(['1', 'asmr', '8,100,000']);
  });

  it('preserves the 11 supplied answers, 16 glossary entries, and all nine source addresses', () => {
    expect(youtubeSearchReport.filter(block => block.type === 'faq')).toHaveLength(11);
    const glossary = tables.find(table => table.headers[0] === 'Term' && table.headers[1] === 'Meaning');
    expect(glossary?.rows).toHaveLength(16);
    const sources = youtubeSearchReport.filter(block => block.type === 'source').map(block => block.url);
    expect(sources).toHaveLength(9);
    expect(new Set(sources).size).toBe(9);
    expect(sources).toContain('https://www.tryanalyze.ai/blog/top-youtube-searches');
    expect(sources).toContain('https://www.kaspersky.com/blog/kids-report-2026/');
    expect(sources).toContain('https://www.prnewswire.com/news-releases/youtube-is-the-worlds-2-search-engine-ai-chatbots-cite-it-zero-percent-of-the-time-a-5w-audit-of-15-buyer-intent-queries-finds-109-cited-sources--and-not-a-single-youtube-video-the-same-searches-surface-30-plus-creator-video-302777604.html');
    expect(sources).toContain('https://www.demandsage.com/most-searched-things-on-google/');
  });
});