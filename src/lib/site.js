/**
 * Site-wide content. Anything marked "to add" in the Figma file is kept as a
 * placeholder here so it can be filled in from one place.
 */
export const site = {
  name: 'Jasmitha Garre',
  footerTagline: 'create your dreams',
  year: 2026,
  intro: 'a senior at university of illinois urbana-champaign',
  skills: [
    'Figma',
    'UX research',
    'Prototyping',
    'Canva',
    'JavaScript',
    'HTML',
    'CSS',
    'Python',
    'React',
    'Node.js',
    'Express',
    'Vlogging',
    'Editing',
    'Reading',
  ],
  contact: {
    email: 'jasmithagarre@gmail.com',
    linkedin: {
      label: 'jasmitha.garre',
      // TODO: paste the full LinkedIn profile URL.
      href: null,
    },
    resume: {
      label: 'Resume link to add',
      // TODO: add a resume URL, or drop a PDF in /public and link it here.
      href: null,
    },
  },
}
export const projects = [
  {
    slug: 'costco',
    number: '01',
    kicker: 'Mobile experience',
    title: 'Costco App Redesign',
    shortTitle: 'Costco',
    summary: 'Making Costco’s mobile storefront easier to navigate.',
    preview: '/images/projects/costco-preview.png',
    sections: [
      { id: 'overview', label: 'Overview' },
      { id: 'user-research', label: 'User research' },
      { id: 'research-synthesis', label: 'Research synthesis' },
      { id: 'how-might-we', label: 'How might we?' },
      { id: 'paper-low-fi', label: 'Paper & low-fi' },
      { id: 'high-fidelity', label: 'High-fidelity designs' },
    ],
  },
  {
    slug: 'equal-games',
    number: '02',
    kicker: 'Accessible play',
    title: 'Equal Games',
    shortTitle: 'Equal Games',
    summary: 'Learn web accessibility through games.',
    preview: '/images/projects/equal-games-preview.png',
    sections: [
      { id: 'background', label: 'Background' },
      { id: 'website', label: 'Website' },
      { id: 'thoughts', label: 'Thoughts' },
    ],
  },
  {
    slug: 'beauty-bucket',
    number: '03',
    kicker: 'Discover & save',
    title: 'Beauty Bucket',
    shortTitle: 'Beauty Bucket',
    summary:
      'A concept for discovering beauty favorites and bringing them together in one place.',
    preview: '/images/projects/beauty-bucket-preview.png',
    sections: [
      { id: 'low-fis', label: 'Low-fis' },
      { id: 'high-fis', label: 'High-fis' },
      { id: 'next-steps', label: 'Next steps' },
    ],
  },
  {
    slug: 'todoist',
    number: '04',
    kicker: 'UX/Product design',
    title: 'Todoist Redesign',
    shortTitle: 'Todoist',
    summary: 'Making Todoist easier to learn, scan, and organize.',
    preview: '/images/projects/todoist-preview.png',
    sections: [
      { id: 'overview', label: 'Overview' },
      { id: 'research', label: 'Research' },
      { id: 'process', label: 'Process' },
      { id: 'final-design', label: 'Final Design' },
      // TODO: add 'reflection' once that section has content in Figma.
    ],
  },
]
/** The three projects shown on the home page, in order. */
export const featuredProjects = projects.slice(0, 3)
export function getProject(slug) {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}
