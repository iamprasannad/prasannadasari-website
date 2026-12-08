export interface StatItem {
  id: string;
  label: string;
  value: string | null;
  suffix?: string;
  description: string;
  verified: boolean;
}

export interface SocialLink {
  id: 'youtube' | 'linkedin' | 'github' | 'x' | 'instagram' | 'facebook' | 'medium' | 'pinterest' | 'goodreads' | 'orcid';
  label: string;
  url: string;
  handle?: string;
  verified: boolean;
}

export const siteConfig = {
  // Centralized domain & hosting configuration (Section 24: Domain-independent architecture)
  domain: 'prasannadasari.com',
  siteUrl: (import.meta.env?.PUBLIC_SITE_URL as string | undefined) || 'https://prasannadasari.com',
  basePath: (import.meta.env?.PUBLIC_BASE_PATH as string | undefined) || '/',

  // Brand identity (Section 2)
  brand: {
    name: 'Prasanna Dasari',
    monogram: 'pd',
    tagline: 'Ideas into knowledge. Knowledge into impact.',
    positioning: 'Author. Strategist. Creator. Innovator.',
    designation: 'Author · Strategist · Creator · Innovator',
    intro:
      'Building an enduring digital ecosystem across research publications, educational libraries, interactive science simulations, strategic writing, and visual storytelling.',
    subBrands: {
      library: 'PD Knowledge Library',
      publications: 'PD Publications',
      lab: 'PD Innovation Lab',
      studio: 'PD Admin Studio',
    },
    assets: {
      logoLight: '/branding/pd-logo-light.png',
      logoDark: '/branding/pd-logo-dark.png',
      logoOriginal: '/branding/original/pd-logo-original.png',
      signatureLight: '/branding/pd-signature-light.png',
      signatureDark: '/branding/pd-signature-dark.png',
      signatureOriginal: '/branding/original/pd-signature-original.png',
      ogDefault: '/og/og-default.png',
    },
  },

  // Author profile assets (only displayed when non-empty & verified)
  profile: {
    // Set to a local path like '/images/prasanna-portrait.jpg' once supplied
    photoUrl: '',
    photoAlt: 'Prasanna Dasari portrait',
    // Set to '/documents/Prasanna-Dasari-Resume.pdf' once supplied
    resumeUrl: '',
    resumeLabel: 'Download Resume',
    location: 'India',
  },

  // Verified professional statistics (Section 6: Never invent statistics; display only verified figures)
  stats: [
    {
      id: 'experience',
      label: 'Years of Experience',
      value: null,
      suffix: '+',
      description: 'Across strategy, publishing, technology, and creative direction.',
      verified: false,
    },
    {
      id: 'books',
      label: 'Books Authored',
      value: null,
      description: 'Original works and digital monographs under PD Publications.',
      verified: false,
    },
    {
      id: 'students',
      label: 'Students Trained',
      value: null,
      suffix: '+',
      description: 'Learners mentored through workshops and educational programs.',
      verified: false,
    },
    {
      id: 'publications',
      label: 'Publications Released',
      value: null,
      description: 'Free educational documents in the PD Knowledge Library.',
      verified: false,
    },
    {
      id: 'projects',
      label: 'Projects Developed',
      value: null,
      description: 'Interactive applications, simulators, and strategic initiatives.',
      verified: false,
    },
  ] satisfies StatItem[],

  // Social links (Section 14 & 18: Only include verified links)
  socials: [
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@PrasannaDasari',
      handle: '@PrasannaDasari',
      verified: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/prasannadasari/',
      handle: '@prasannadasari',
      verified: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/iamprasannad',
      handle: '@iamprasannad',
      verified: true,
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      url: 'https://x.com/iamprasannaD',
      handle: '@iamprasannaD',
      verified: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/iamprasannaD/',
      handle: '@iamprasannaD',
      verified: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/dasari.prasanna.9',
      handle: 'Prasanna Dasari',
      verified: true,
    },
    {
      id: 'medium',
      label: 'Medium',
      url: 'https://prasannadasari.medium.com/',
      handle: '@prasannadasari',
      verified: true,
    },
    {
      id: 'pinterest',
      label: 'Pinterest',
      url: 'https://www.pinterest.com/prasannadasari/',
      handle: '@prasannadasari',
      verified: true,
    },
    {
      id: 'goodreads',
      label: 'Goodreads',
      url: 'https://www.goodreads.com/user/show/27999821-prasanna-dasari',
      handle: 'Prasanna Dasari',
      verified: true,
    },
    {
      id: 'orcid',
      label: 'ORCID',
      url: 'https://orcid.org/0009-0008-0937-8436',
      handle: '0009-0008-0937-8436',
      verified: true,
    },
  ] satisfies SocialLink[],

  // Contact & external integrations (Section 18)
  contact: {
    // Configure your verified public contact email here
    email: 'prasannadasariws@gmail.com',
    // Optional Formspree / Web3Forms / Basin endpoint URL (leave empty until configured)
    formEndpoint: '',
    formProviderName: 'Configured external form service',
    responseWindow: 'Typically within 2–3 business days',
  },

  // GitHub repository & Release API configuration (Section 11 & 19)
  github: {
    owner: 'iamprasannad',
    repo: 'prasannadasari-website',
    branch: 'main',
    // Separate public releases repo if PDFs are hosted there
    releasesOwner: 'iamprasannad',
    releasesRepo: 'prasannadasari-website',
  },

  // Analytics & Search Console (Section 20: Disabled cleanly until configured)
  analytics: {
    ga4MeasurementId: (import.meta.env?.PUBLIC_GA4_MEASUREMENT_ID as string | undefined) || 'G-0HKDW9812W',
    gscVerificationToken: (import.meta.env?.PUBLIC_GSC_VERIFICATION as string | undefined) || '',
  },

  // CMS configuration (Section 19 Stage B)
  cms: {
    enabled: false,
    provider: 'decap-cms',
    oauthBaseUrl: '',
  },

  // SEO defaults
  seo: {
    titleTemplate: '%s · Prasanna Dasari',
    defaultTitle: 'Prasanna Dasari — Author · Strategist · Creator · Innovator',
    defaultDescription:
      'PRASANNADASARI.COM — Personal portfolio and digital knowledge ecosystem featuring PD Knowledge Library, PD Publications, PD Innovation Lab, books, podcasts, videos, articles, and visual work.',
    locale: 'en_US',
    twitterCard: 'summary_large_image' as const,
  },
};

export function getVerifiedSocials(): SocialLink[] {
  return siteConfig.socials.filter((s) => s.verified && Boolean(s.url));
}

export function getVerifiedStats(): StatItem[] {
  return siteConfig.stats.filter((s) => s.verified && s.value !== null && s.value !== '');
}

export function buildCanonicalUrl(pathname: string): string {
  const base = siteConfig.siteUrl.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${cleanPath}`;
}
