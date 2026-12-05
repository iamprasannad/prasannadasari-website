export interface NavItem {
  label: string;
  shortLabel?: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Knowledge Library', shortLabel: 'Library', href: '/library/' },
  { label: 'Books', href: '/books/' },
  { label: 'Podcasts', href: '/podcasts/' },
  { label: 'Video Library', shortLabel: 'Videos', href: '/videos/' },
  { label: 'Innovation Lab', shortLabel: 'Lab', href: '/lab/' },
  { label: 'Articles', href: '/articles/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];

export const legalNav: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms of Use', href: '/terms-of-use/' },
  { label: 'Copyright Notice', href: '/copyright-notice/' },
  { label: 'Publication Disclaimer', href: '/publication-disclaimer/' },
  { label: 'Accessibility Statement', href: '/accessibility/' },
];
