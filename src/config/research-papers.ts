// Public SSRN abstract records, checked 3 December 2026.
// Keep full papers and download options on SSRN.
export const researchPapers = [
  {
    ssrnId: '5384712',
    title: 'AI Anxiety among Creative Professionals: Global Stress and Future Outlook',
    author: 'Prasanna Dasari',
    postedDate: '2025-08-12',
    description: 'An examination of AI-related anxiety, creative identity and job insecurity, with strategies for supporting creative professionals as generative AI changes their work.',
    topics: ['Artificial Intelligence', 'Creative Work', 'Wellbeing'],
  },
  {
    ssrnId: '5376025',
    title: 'Assessment of Allegations Against General Asim Munir Regarding the 2025 Pahalgam Attack',
    author: 'Prasanna Dasari',
    postedDate: '2025-08-12',
    description: 'An independent assessment of allegations surrounding the 2025 Pahalgam attack, drawing on publicly available sources and examining India’s counter-terrorism response.',
    topics: ['Public Policy', 'Security', 'India–Pakistan Relations'],
  },
  {
    ssrnId: '5092390',
    title: 'Digital Lending in India: Harassment, Settlements, and the Rise of Financial Exploitation',
    author: 'Prasanna Dasari',
    postedDate: '2025-03-04',
    description: 'A study of borrower harassment, debt-settlement practices and gaps in consumer protection within India’s digital lending ecosystem, with proposals for reform.',
    topics: ['Digital Lending', 'Consumer Protection', 'Public Policy'],
  },
  {
    ssrnId: '5038699',
    title: "Bias, Sensationalism, and Inclusion: Media's Double-Edged Role in Caste and Gender Issues",
    author: 'Prasanna Dasari',
    postedDate: '2025-01-24',
    description: 'An exploration of how bias, sensationalism and representation shape Indian media coverage of caste and gender, and the implications for responsible journalism.',
    topics: ['Media Ethics', 'Caste', 'Gender'],
  },
  {
    ssrnId: '4741757',
    title: 'The Dark Side of Reality TV: A Case Study of "Bigg Boss"',
    author: 'Prasanna Dasari',
    postedDate: '2024-03-06',
    description: 'A case study exploring the psychological and social effects of reality television through Bigg Boss, including viewing habits, emotional responses and media ethics.',
    topics: ['Reality Television', 'Media Ethics', 'Wellbeing'],
  },
].map((paper) => ({
  ...paper,
  url: `https://papers.ssrn.com/sol3/papers.cfm?abstract_id=${paper.ssrnId}`,
  doi: `10.2139/ssrn.${paper.ssrnId}`,
}));
