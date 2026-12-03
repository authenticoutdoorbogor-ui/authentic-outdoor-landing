import type { SVGProps } from 'react';

export type SocialPlatform = 'instagram' | 'tiktok' | 'whatsapp';

export interface SocialChannel {
  id: SocialPlatform;
  label: string;
  handle: string;
  title: string;
  href: string;
}

export const OFFICIAL_SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@authentic.outdoor',
    title: 'Instagram — @authentic.outdoor',
    href: 'https://www.instagram.com/authentic.outdoor/',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@authenticoutdoorbogor',
    title: 'TikTok — Authentic Outdoor Bogor (@authenticoutdoorbogor)',
    href: 'https://www.tiktok.com/@authenticoutdoorbogor',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+62 831-9836-2358',
    title: 'WhatsApp — +62 831-9836-2358',
    href: 'https://wa.me/6283198362358',
  },
];

export function SocialIcon({
  platform,
  className = 'w-4 h-4',
  ...props
}: { platform: SocialPlatform } & SVGProps<SVGSVGElement>) {
  if (platform === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
        {...props}
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
        <circle cx="12" cy="12" r="4.3" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (platform === 'tiktok') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
        {...props}
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35A9.95 9.95 0 0 0 12.03 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.06.8.82-2.98-.2-.31A8.17 8.17 0 0 1 3.82 12c0-4.53 3.69-8.2 8.21-8.2 4.52 0 8.2 3.67 8.2 8.2 0 4.53-3.68 8.2-8.2 8.2Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.71-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.65 4.2 3.71.59.25 1.05.41 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.57.21-1.07.14-1.17-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}
