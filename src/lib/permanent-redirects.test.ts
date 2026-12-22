import { describe, expect, it } from 'vitest';
import { permanentRedirectPath } from './permanent-redirects';

describe('permanent redirects', () => {
  it('sends trailing-slash addresses to the slashless page', () => {
    expect(permanentRedirectPath('/blogs/')).toBe('/blogs');
    expect(permanentRedirectPath('/tools/youtube-to-mp3/')).toBe('/tools/youtube-to-mp3');
  });
  it('redirects only near-miss addresses that have a close replacement', () => {
    expect(permanentRedirectPath('/blog')).toBe('/blogs');
    expect(permanentRedirectPath('/blog/')).toBe('/blogs');
    expect(permanentRedirectPath('/tools')).toBe('/');
    expect(permanentRedirectPath('/tools/')).toBe('/');
  });
  it('leaves real pages, files, server endpoints and unknown addresses alone', () => {
    for (const path of ['/', '/blogs', '/tools/youtube-to-mp3', '/sitemap.xml', '/api/media', '/nope-xyz', '/tools/nope-xyz', '/blogs/nope-xyz']) {
      expect(permanentRedirectPath(path)).toBeNull();
    }
  });
});
