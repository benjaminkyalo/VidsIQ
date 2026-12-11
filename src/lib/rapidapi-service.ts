import { z } from 'zod';
import { serverSetting } from './server-env';

const GATEWAY = 'https://connector-gateway.lovable.dev/udc_rapidapi_youtube_mp3';
const DIRECT_BASE = 'https://youtube-mp36.p.rapidapi.com';
const RAPIDAPI_HOST = 'youtube-mp36.p.rapidapi.com';
const FILE_DOMAIN = '123tokyo.xyz';

export const rapidApiJob = z.string().regex(/^rapid:[A-Za-z0-9_-]{11}$/);
export type RapidApiState = { job: string; state: 'ready' };

// This RapidAPI product returns 128 kbps MP3 only. Never silently substitute it
// for a different requested bitrate or for MP4.
export function rapidApiEligible(mode: 'audio' | 'video', bitrate: string) {
  return mode === 'audio' && bitrate === '128';
}

export function rapidApiDirectKey() {
  return serverSetting('RAPIDAPI_YOUTUBE_MP3_KEY', 'RAPIDAPI_KEY');
}

export function rapidApiConfigured() {
  return Boolean(rapidApiDirectKey() || (serverSetting('UDC_RAPIDAPI_YOUTUBE_MP3_API_KEY') && serverSetting('LOVABLE_API_KEY')));
}

function safeFilename(title: string | undefined) {
  const base = (title ?? 'YouTube audio').replace(/[^\p{L}\p{N} ._-]+/gu, '').trim().slice(0, 80) || 'YouTube audio';
  return `${base}.mp3`;
}

function validatedFileUrl(value: string | undefined) {
  if (!value) throw new Error('This video could not be converted to MP3. Please try another video.');
  let url: URL;
  try { url = new URL(value); } catch { throw new Error('The MP3 service returned an invalid download address.'); }
  const providerHost = url.hostname === FILE_DOMAIN || url.hostname.endsWith(`.${FILE_DOMAIN}`);
  if (url.protocol !== 'https:' || !providerHost || !url.pathname.toLowerCase().endsWith('.mp3')) {
    throw new Error('The MP3 service returned an unsupported download address.');
  }
  return url.toString();
}

async function requestConversion(videoId: string) {
  const direct = rapidApiDirectKey();
  const headers = direct
    ? { 'X-RapidAPI-Key': direct, 'X-RapidAPI-Host': RAPIDAPI_HOST }
    : {
        Authorization: `Bearer ${serverSetting('LOVABLE_API_KEY')}`,
        'X-Connection-Api-Key': serverSetting('UDC_RAPIDAPI_YOUTUBE_MP3_API_KEY'),
      };
  const base = direct ? DIRECT_BASE : GATEWAY;
  let response: Response;
  try {
    response = await fetch(`${base}/dl?id=${encodeURIComponent(videoId)}`, {
      headers,
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new Error('The MP3 service did not respond. Please try again.');
  }
  if (!response.ok) {
    console.error(`RapidAPI MP3 request failed [${response.status}]: ${await response.text()}`);
    throw new Error('The MP3 service is unavailable right now. Please try again later.');
  }
  const result = z.object({
    status: z.string().optional(),
    link: z.string().optional(),
    title: z.string().optional(),
    filesize: z.number().nonnegative().optional(),
    msg: z.string().optional(),
  }).passthrough().parse(await response.json());
  if (result.status !== 'ok') {
    console.error(`RapidAPI MP3 conversion failed: ${result.msg ?? result.status ?? 'unknown response'}`);
    throw new Error('This video could not be converted to MP3. It may be private, restricted or unavailable.');
  }
  return {
    url: validatedFileUrl(result.link),
    filename: safeFilename(result.title),
    ...(result.filesize ? { size: result.filesize } : {}),
  };
}

// The opaque ticket contains only the public video ID. Conversion and its
// expiring address stay inside the file request, so links are never cached or
// exposed to the browser and each download needs only one provider request.
export function startRapidApi(videoId: string): RapidApiState {
  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) throw new Error('Enter a valid YouTube video.');
  return { job: `rapid:${videoId}`, state: 'ready' };
}

export function checkRapidApi(job: string): RapidApiState {
  return { job: rapidApiJob.parse(job), state: 'ready' };
}

export async function rapidApiFile(job: string) {
  const parsed = rapidApiJob.parse(job);
  const videoId = parsed.slice(6);
  return requestConversion(videoId);
}
