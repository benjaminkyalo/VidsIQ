import { createLink } from '@tanstack/react-router';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { externalDownloadHref } from '@/lib/download-destination';
const SiteAnchor = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<'a'>>(
  function SiteAnchor({ href, onClick, onMouseEnter, onTouchStart, onFocus, ...props }, ref) {
    const external = externalDownloadHref(href);
    // Native external navigation also supports middle-click and copying the address.
    if (external) return <a {...props} ref={ref} href={external} />;
    return <a {...props} ref={ref} href={href} onClick={onClick} onMouseEnter={onMouseEnter} onTouchStart={onTouchStart} onFocus={onFocus} />;
  },
);
export const SiteLink = createLink(SiteAnchor);
