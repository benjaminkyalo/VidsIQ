import { describe, expect, it } from 'vitest';
import { allTools, toolSlug } from './tools';
import { downloadDestination, externalDownloadHref } from './download-destination';
describe('sitewide media download destination', () => {
  it.each(['MP3 Downloader', 'YouTube to MP3', 'YouTube to MP4', 'Shorts to MP3', 'YouTube Shorts Downloader', 'YouTube URL Downloader', 'Video Downloader', 'Audio Downloader', 'Playlist Downloader'])('%s goes to the requested external site', name => {
    expect(downloadDestination(name)).toBe('https://mp3fox.net/');
    expect(externalDownloadHref(`/tools/${toolSlug(name)}?url=https%3A%2F%2Fyoutu.be%2FjNQXAC9IVRw`)).toBe('https://mp3fox.net/');
  });
  it('leaves all non-media tools internal', () => {
    const internal = allTools.filter(t => !/MP3|MP4/.test(t.description));
    expect(internal.length).toBeGreaterThan(0);
    for (const tool of internal) expect(downloadDestination(tool.name)).toBeUndefined();
    expect(externalDownloadHref('/blogs/youtube-to-mp3')).toBeUndefined();
    expect(externalDownloadHref('https://example.com/tools/youtube-to-mp4')).toBeUndefined();
  });
});
