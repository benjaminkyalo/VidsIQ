/** Shared browser-safe routing policy for media download entry points. */
export const MEDIA_DOWNLOAD_URL = 'https://mp3fox.net/';
const mediaDownloadSlugs = new Set([
  'mp3-downloader', 'youtube-to-mp3', 'youtube-to-mp4',
  'shorts-to-mp3', 'youtube-shorts-downloader', 'youtube-url-downloader',
  'video-downloader', 'audio-downloader', 'playlist-downloader',
]);
export function downloadDestination(nameOrSlug: string): string | undefined {
  const slug = nameOrSlug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return mediaDownloadSlugs.has(slug) ? MEDIA_DOWNLOAD_URL : undefined;
}
export function externalDownloadHref(href: string | undefined): string | undefined {
  const match = href?.match(/^\/tools\/([^/?#]+)(?:[/?#]|$)/);
  return match?.[1] ? downloadDestination(match[1]) : undefined;
}
