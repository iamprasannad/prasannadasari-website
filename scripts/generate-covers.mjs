import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'public', 'covers');
fs.mkdirSync(outDir, { recursive: true });

const covers = [
  {
    file: 'library-ecosystem-guide.svg',
    badge: 'PD KNOWLEDGE LIBRARY',
    title: 'Building Open Digital',
    subtitle: 'Knowledge Ecosystems',
    accent: '#29C7B8',
    motif: 'book',
  },
  {
    file: 'book-systems-clarity.svg',
    badge: 'PD PUBLICATIONS',
    title: 'Architecture of',
    subtitle: 'Clear Thinking',
    accent: '#D4B574',
    motif: 'orbit',
  },
  {
    file: 'portfolio-brand-ecosystem.svg',
    badge: 'CASE STUDY · BRANDING',
    title: 'PD Ecosystem',
    subtitle: 'Visual & Digital Identity',
    accent: '#29C7B8',
    motif: 'grid',
  },
  {
    file: 'portfolio-science-strategy.svg',
    badge: 'CASE STUDY · INTERACTIVE',
    title: 'Interactive STEM',
    subtitle: 'Simulation Suite',
    accent: '#D4B574',
    motif: 'wave',
  },
  {
    file: 'lab-chemiverse.svg',
    badge: 'PD INNOVATION LAB',
    title: 'Chemiverse Lab',
    subtitle: 'Interactive Molecular World',
    accent: '#29C7B8',
    motif: 'orbit',
  },
  {
    file: 'lab-colorverse.svg',
    badge: 'PD INNOVATION LAB',
    title: 'Colorverse Lab',
    subtitle: 'Color Theory & Spectrum Studio',
    accent: '#D4B574',
    motif: 'grid',
  },
  {
    file: 'lab-world-of-physics.svg',
    badge: 'PD INNOVATION LAB',
    title: 'World of Physics',
    subtitle: 'Interactive Mechanics & Waves',
    accent: '#29C7B8',
    motif: 'wave',
  },
  {
    file: 'lab-acqua-world.svg',
    badge: 'PD INNOVATION LAB',
    title: 'PD Acqua World',
    subtitle: 'Living Aquarium Simulator',
    accent: '#38BDF8',
    motif: 'wave',
  },
  {
    file: 'lab-aeroverse.svg',
    badge: 'PD INNOVATION LAB',
    title: 'PD Aeroverse',
    subtitle: 'Aerodynamics & Flight Explorer',
    accent: '#29C7B8',
    motif: 'orbit',
  },
  {
    file: 'lab-veyra.svg',
    badge: 'PD INNOVATION LAB · CONCEPT',
    title: 'Veyra',
    subtitle: 'The Living Universe',
    accent: '#D4B574',
    motif: 'orbit',
  },
  {
    file: 'article-static-ownership.svg',
    badge: 'ARTICLE · TECHNOLOGY',
    title: 'Why Creators Need',
    subtitle: 'Portable Knowledge Systems',
    accent: '#29C7B8',
    motif: 'grid',
  },
  {
    file: 'podcast-knowledge-craft.svg',
    badge: 'PD DIALOGUES',
    title: 'Ideas Into Impact',
    subtitle: 'Season 1 · Episode 01',
    accent: '#D4B574',
    motif: 'wave',
  },
  {
    file: 'gallery-editorial-grid.svg',
    badge: 'VISUAL STUDY',
    title: 'Geometric Harmony',
    subtitle: 'Minimalist Brand & Grid Study',
    accent: '#29C7B8',
    motif: 'grid',
  },
  {
    file: 'gallery-kinetic-horizon.svg',
    badge: 'DIGITAL ARTWORK',
    title: 'Midnight Horizon',
    subtitle: 'Atmospheric Gradient Composition',
    accent: '#D4B574',
    motif: 'wave',
  },
];

function motifSvg(type, accent) {
  if (type === 'orbit') {
    return `
      <circle cx="620" cy="240" r="140" fill="none" stroke="${accent}" stroke-opacity="0.24" stroke-width="1.5"/>
      <circle cx="620" cy="240" r="95" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="6 6"/>
      <circle cx="620" cy="240" r="14" fill="${accent}" fill-opacity="0.8"/>
      <circle cx="715" cy="240" r="7" fill="#F5F7FA" fill-opacity="0.85"/>
    `;
  }
  if (type === 'wave') {
    return `
      <path d="M0 390 Q 200 310, 400 375 T 800 345" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="2.5"/>
      <path d="M0 420 Q 220 340, 440 405 T 800 375" fill="none" stroke="#F5F7FA" stroke-opacity="0.18" stroke-width="1.5"/>
      <path d="M0 450 Q 240 370, 480 430 T 800 405" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="1.5"/>
    `;
  }
  if (type === 'book') {
    return `
      <rect x="510" y="130" width="200" height="260" rx="14" fill="#14243B" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
      <line x1="538" y1="130" x2="538" y2="390" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
      <line x1="564" y1="190" x2="676" y2="190" stroke="#F5F7FA" stroke-opacity="0.35" stroke-width="3"/>
      <line x1="564" y1="215" x2="652" y2="215" stroke="${accent}" stroke-opacity="0.5" stroke-width="3"/>
    `;
  }
  return `
    <g stroke="${accent}" stroke-opacity="0.22" stroke-width="1">
      <line x1="480" y1="80" x2="480" y2="460"/>
      <line x1="580" y1="80" x2="580" y2="460"/>
      <line x1="680" y1="80" x2="680" y2="460"/>
      <line x1="440" y1="160" x2="760" y2="160"/>
      <line x1="440" y1="260" x2="760" y2="260"/>
      <line x1="440" y1="360" x2="760" y2="360"/>
    </g>
    <rect x="580" y="160" width="100" height="100" fill="${accent}" fill-opacity="0.14"/>
  `;
}

for (const item of covers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#081320"/>
      <stop offset="60%" stop-color="#0F2036"/>
      <stop offset="100%" stop-color="#14243B"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.3" r="0.5">
      <stop offset="0%" stop-color="${item.accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${item.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  <rect width="800" height="500" fill="url(#glow)"/>
  ${motifSvg(item.motif, item.accent)}
  <rect x="32" y="32" width="736" height="436" rx="22" fill="none" stroke="${item.accent}" stroke-opacity="0.22" stroke-width="1.5"/>
  <text x="64" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="3.2" fill="${item.accent}">${item.badge}</text>
  <text x="64" y="255" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="700" fill="#F5F7FA">${item.title}</text>
  <text x="64" y="308" font-family="Georgia, serif" font-size="30" font-style="italic" fill="#CBD5E1">${item.subtitle}</text>
  <line x1="64" y1="396" x2="220" y2="396" stroke="${item.accent}" stroke-width="2" stroke-opacity="0.7"/>
  <text x="64" y="428" font-family="Segoe UI, Arial, sans-serif" font-size="14" letter-spacing="2" fill="#94A3B8">PRASANNA DASARI · PRASANNADASARI.COM</text>
</svg>`;
  fs.writeFileSync(path.join(outDir, item.file), svg, 'utf8');
}

console.log(`[covers] Generated ${covers.length} editorial SVG covers in public/covers/`);
