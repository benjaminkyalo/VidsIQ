import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  checkRapidApi,
  rapidApiConfigured,
  rapidApiDirectKey,
  rapidApiEligible,
  rapidApiFile,
  rapidApiJob,
  startRapidApi,
} from './rapidapi-service';

const KEYS = ['RAPIDAPI_YOUTUBE_MP3_KEY', 'RAPIDAPI_KEY', 'UDC_RAPIDAPI_YOUTUBE_MP3_API_KEY', 'LOVABLE_API_KEY'] as const;
let saved: Record<string, string | undefined> = {};
const payload = {
  status: 'ok',
  link: 'https://gamma.123tokyo.xyz/get.php/1/bb/jNQXAC9IVRw.mp3?signature=test',
  title: 'Test audio',
  filesize: 123456,
};

beforeEach(() => {
  saved = {};
  for (const key of KEYS) { saved[key] = process.env[key]; delete process.env[key]; }
});
afterEach(() => {
  for (const key of KEYS) {
    if (saved[key] === undefined) delete process.env[key];
    else process.env[key] = saved[key];
  }
  vi.unstubAllGlobals();
});

it('uses RapidAPI only for the 128 kbps MP3 option it actually supports', () => {
  expect(rapidApiEligible('audio', '128')).toBe(true);
  expect(rapidApiEligible('audio', '192')).toBe(false);
  expect(rapidApiEligible('audio', '320')).toBe(false);
  expect(rapidApiEligible('video', '128')).toBe(false);
});

it('reports RapidAPI unconfigured without direct or connector credentials', () => {
  expect(rapidApiConfigured()).toBe(false);
  expect(rapidApiDirectKey()).toBe('');
});

it('accepts a cleaned direct RapidAPI key for the self-hosted server', () => {
  process.env['RAPIDAPI_KEY'] = ' "rapid-key"\r';
  expect(rapidApiDirectKey()).toBe('rapid-key');
  expect(rapidApiConfigured()).toBe(true);
});

it('requires both connector secrets before using the gateway', () => {
  process.env['UDC_RAPIDAPI_YOUTUBE_MP3_API_KEY'] = 'connection-key';
  expect(rapidApiConfigured()).toBe(false);
  process.env['LOVABLE_API_KEY'] = 'project-key';
  expect(rapidApiConfigured()).toBe(true);
});

it('creates an opaque ticket without calling the provider or exposing a file link', () => {
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  const started = startRapidApi('jNQXAC9IVRw');
  expect(started).toEqual({ job: 'rapid:jNQXAC9IVRw', state: 'ready' });
  expect(checkRapidApi(started.job)).toEqual(started);
  expect(fetch).not.toHaveBeenCalled();
});

it('calls the documented RapidAPI endpoint directly without exposing the key in the URL', async () => {
  process.env['RAPIDAPI_KEY'] = 'rapid-key';
  const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify(payload)));
  vi.stubGlobal('fetch', fetch);
  const started = startRapidApi('jNQXAC9IVRw');
  const file = await rapidApiFile(started.job);
  expect(file.filename).toBe('Test audio.mp3');
  expect(file.size).toBe(123456);
  expect(file.url).toBe(payload.link);
  const [url, init] = fetch.mock.calls[0]!;
  expect(String(url)).toBe('https://youtube-mp36.p.rapidapi.com/dl?id=jNQXAC9IVRw');
  expect(String(url)).not.toContain('rapid-key');
  expect((init!.headers as Record<string, string>)['X-RapidAPI-Key']).toBe('rapid-key');
  expect((init!.headers as Record<string, string>)['X-RapidAPI-Host']).toBe('youtube-mp36.p.rapidapi.com');
  expect(fetch).toHaveBeenCalledTimes(1);
});

it('routes through the linked connector when no direct key is configured', async () => {
  process.env['UDC_RAPIDAPI_YOUTUBE_MP3_API_KEY'] = 'connection-key';
  process.env['LOVABLE_API_KEY'] = 'project-key';
  const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify(payload)));
  vi.stubGlobal('fetch', fetch);
  await rapidApiFile(startRapidApi('jNQXAC9IVRw').job);
  const [url, init] = fetch.mock.calls[0]!;
  expect(String(url)).toBe('https://connector-gateway.lovable.dev/udc_rapidapi_youtube_mp3/dl?id=jNQXAC9IVRw');
  expect((init!.headers as Record<string, string>)['Authorization']).toBe('Bearer project-key');
  expect((init!.headers as Record<string, string>)['X-Connection-Api-Key']).toBe('connection-key');
});

it('accepts the provider pool server returned by the newly connected key', async () => {
  process.env['RAPIDAPI_KEY'] = 'rapid-key';
  const link = 'https://mu.123tokyo.xyz/get.php/3/68/jNQXAC9IVRw.mp3?signature=test';
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ ...payload, link }))));
  await expect(rapidApiFile('rapid:jNQXAC9IVRw')).resolves.toMatchObject({ url: link });
});

it('rejects an untrusted converted-file host', async () => {
  process.env['RAPIDAPI_KEY'] = 'rapid-key';
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({
    ...payload,
    link: 'https://example.com/jNQXAC9IVRw.mp3',
  }))));
  await expect(rapidApiFile('rapid:jNQXAC9IVRw')).rejects.toThrow('unsupported download address');
});

it('accepts only well-formed RapidAPI tickets', () => {
  expect(rapidApiJob.safeParse('rapid:jNQXAC9IVRw').success).toBe(true);
  expect(rapidApiJob.safeParse('rapid:bad').success).toBe(false);
  expect(rapidApiJob.safeParse('rapid:jNQXAC9IVRw:extra').success).toBe(false);
  expect(rapidApiJob.safeParse('apify:run1234567890ab').success).toBe(false);
});
