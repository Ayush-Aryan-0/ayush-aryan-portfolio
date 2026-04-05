// ──────────────────────────────────────
// Single source of truth for all profile data
// ──────────────────────────────────────

export const PROFILE = {
  name: 'Ayush Aryan',
  shortName: 'Ayush',
  alias: 'Ayush',
  title: 'Full Stack Developer, UI/UX Developer',
  email: 'ayusharyan00000@gmail.com',
  phone: '+91 8651812853',
  website: 'www.ayusharyan.com',
  blogHost: 'hashnode.dev',
} as const;

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Ayush-Aryan-0',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ayusharyan00000/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/aayussshhhhh__/',
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '#',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:ayusharyan00000@gmail.com',
  },
] as const;

export type SocialLinkId = (typeof SOCIAL_LINKS)[number]['id'];

/** Helper to get a social link by id */
export const getSocialLink = (id: SocialLinkId) =>
  SOCIAL_LINKS.find((link) => link.id === id)!;
