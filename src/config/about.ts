/**
 * Configurable About Me profile data (Section 7).
 *
 * IMPORTANT: Do not add unverified employers, dates, degrees, certifications,
 * or testimonials here. Only entries with `verified: true` are displayed
 * publicly on /about/.
 */

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
  verified: boolean;
}

export interface CredentialItem {
  title: string;
  institution: string;
  year?: string;
  verified: boolean;
}

export const aboutConfig = {
  headline: 'Ideas into knowledge. Knowledge into impact.',
  lead: 'Prasanna Dasari works at the intersection of strategic communication, educational publishing, digital product design, and interactive science & technology storytelling.',
  professionalIntro: [
    'Across writing, curriculum design, visual communication, and experimental software, my work is guided by one principle: complex ideas become transformative only when they are structured clearly, designed thoughtfully, and shared openly.',
    'Through PD Publications, the PD Knowledge Library, and the PD Innovation Lab, this digital ecosystem brings together long-form publications, case studies, interactive simulators, podcasts, and visual craft in a single domain-independent home.',
  ],
  philosophy:
    'Clarity is an act of respect for the reader and the learner. Whether architecting a business strategy, illustrating constitutional policy, or building an interactive simulation, precision and accessibility belong together.',
  mission:
    'To create enduring, freely accessible educational resources and thoughtful digital tools that empower curious minds to understand complex systems deeply.',
  vision:
    'A unified personal publishing and innovation ecosystem that remains independent, open, verifiable, and resilient across decades.',
  expertiseAreas: [
    {
      title: 'Strategy & Growth',
      items: ['Business Growth & Strategy', 'Product & Event Marketing', 'Corporate Presentations'],
    },
    {
      title: 'Publishing & Editorial',
      items: ['Technical & Policy Writing', 'Educational Knowledge Libraries', 'Content Strategy'],
    },
    {
      title: 'Creative & Visual Direction',
      items: ['Brand Identity Systems', 'Graphic Design & Posters', 'AI-Powered Video Production'],
    },
    {
      title: 'Technology & Simulation',
      items: ['Web Ecosystems (Astro / TypeScript)', 'Interactive STEM Simulators', 'Applied AI Experiments'],
    },
  ],
  // Add verified career milestones here and set verified: true when ready to publish
  careerTimeline: [
    {
      period: 'Ongoing',
      role: 'Founder, Author & Creative Technologist',
      organization: 'PD Ecosystem (PD Publications · PD Knowledge Library · PD Innovation Lab)',
      summary:
        'Architecting independent digital publishing workflows, open educational documents, interactive STEM simulation prototypes, and multimedia storytelling.',
      verified: true,
    },
    {
      period: 'Configurable Milestone',
      role: 'Editable Career Role Placeholder',
      organization: 'Verified Organization Name',
      summary: 'Replace with verified role details and set verified: true in src/config/about.ts.',
      verified: false,
    },
  ] satisfies TimelineEntry[],
  // Add verified education & certifications here and set verified: true
  education: [
    {
      title: 'Editable Degree / Program Placeholder',
      institution: 'Verified University / Institution',
      year: 'YYYY',
      verified: false,
    },
  ] satisfies CredentialItem[],
  certifications: [
    {
      title: 'Editable Certification Placeholder',
      institution: 'Verified Issuing Body',
      year: 'YYYY',
      verified: false,
    },
  ] satisfies CredentialItem[],
  leadershipAndTraining: [
    'Designing modular educational guides and visual explainers tailored for self-directed learners and workshops.',
    'Building open static-first knowledge infrastructure that prioritizes accessibility and long-term reader ownership.',
  ],
  creativeAndTechInterests: [
    'Interactive physics, chemistry, aerodynamics, color perception, and aquatic ecosystem simulators.',
    'Editorial typography, minimalism in brand monograms, photography, and cinematic visual essays.',
  ],
};
