/**
 * Site-wide content. Anything marked "to add" in the Figma file is kept as a
 * placeholder here so it can be filled in from one place.
 */
export const site = {
  name: 'Jasmitha Garre',
  footerTagline: 'create your dreams',
  // The about and resume links stay hidden until they have an address.
  aboutHref: null, // TODO: set to '/about' once the About Me page is built.
  year: 2026,
  intro: 'a senior at university of illinois urbana-champaign',
  skills: [
    'Figma',
    'Figma Make',
    'UX research',
    'Claude',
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
      href: 'https://www.linkedin.com/in/jasmithagarre',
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
    slug: 'todoist',
    number: '01',
    kicker: 'UX/Product design',
    title: 'Todoist Website Redesign',
    shortTitle: 'Todoist',
    summary: 'Making Todoist easier to learn, scan, and organize.',
    preview: '/images/projects/todoist-preview.png',
    sections: [
      { id: 'overview', label: 'overview' },
      { id: 'research', label: 'research' },
      { id: 'process', label: 'process' },
      { id: 'final-design', label: 'final design' },
      { id: 'closing', label: 'closing' },
    ],
  },
  {
    slug: 'costco',
    number: '02',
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
    number: '03',
    kicker: 'Accessible play',
    title: 'Equal Games',
    shortTitle: 'Equal Games',
    summary: 'Learn web accessibility through games.',
    preview: '/images/projects/equal-games-preview.png',
    sections: [
      { id: 'background', label: 'background' },
      { id: 'website', label: 'website' },
      { id: 'thoughts', label: 'thoughts' },
    ],
  },
  {
    slug: 'beauty-bucket',
    number: '04',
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
]
/** Main links, shared by the navbar and footer. Links with no address are left out. */
export const mainLinks = [
  { label: 'work', href: '/#selected-works' },
  { label: 'about', href: site.aboutHref },
  { label: 'resume', href: site.contact.resume.href, newTab: true },
].filter((link) => link.href)
/** The three projects shown on the home and projects pages, in order. */
export const featuredProjects = projects.slice(0, 3)
export function getProject(slug) {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}
