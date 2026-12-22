/** Addresses with a close replacement. Anything else that is missing must stay a 404. */
const moved: Record<string, string> = {
  '/blog': '/blogs',
  '/tools': '/',
};

/** Returns the permanent destination path for a request path, or null when none applies. */
export function permanentRedirectPath(pathname: string): string | null {
  if (pathname.startsWith('/api/') || pathname.startsWith('/_') || pathname.startsWith('/@')) return null;
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') || '/' : pathname;
  if (trimmed.includes('.')) return null;
  const target = moved[trimmed] ?? trimmed;
  return target === pathname ? null : target;
}
