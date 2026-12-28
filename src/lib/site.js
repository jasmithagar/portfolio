/**
 * Site-wide content. Anything marked "to add" in the Figma file is kept as a
 * placeholder here so it can be filled in from one place.
 */
export const site = {
  name: 'Jasmitha Garre',
  footerTagline: 'create your dreams',
  aboutHref: '/about',
  year: 2026,
  intro: 'a senior at university of illinois urbana-champaign',
  bio: 'hi! im jasmitha! i’m graduating in may with a b.s. in information science from the university of illinois urbana-champaign. i love playing around with color and texture with my work. im a huge supporter of local cafes, most of this portfolio got done in cafes in champaign and the dfw area.',
  interests: [
    { label: 'beli', value: '@jasmitha' },
    { label: 'currently reading', value: 'the dutch house by ann patchett' },
    { label: 'currently watching', value: 'ghosts (2021)' },
  ],
  // The big words under "what is jasmitha up to?", in the order they show.
  upTo: [
    { label: 'listening to music', file: 'listening-to-music', width: 485 },
    { label: 'traveling', file: 'traveling', width: 379 },
    { label: 'reading', file: 'reading', width: 325 },
    { label: 'cafe-hopping', file: 'cafe-hopping', width: 586 },
  ],
  // A skill with a logo (public/images/logos) shows it on hover.
  skills: [
    { name: 'Figma', logo: 'figma' },
    { name: 'Figma Make' }, // TODO: add the Figma Make logo.
    { name: 'UX research' },
    { name: 'Claude', logo: 'claude' },
    { name: 'Prototyping' },
    { name: 'Canva', logo: 'canva' },
    { name: 'JavaScript', logo: 'javascript' },
    { name: 'HTML', logo: 'html' },
    { name: 'CSS', logo: 'css' },
    { name: 'Python', logo: 'python' },
    { name: 'React', logo: 'react' },
    { name: 'Node.js', logo: 'nodejs' },
    { name: 'Express', logo: 'express' },
    { name: 'Vlogging' },
    { name: 'Editing' },
    { name: 'Reading' },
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
    kicker: 'UX design',
    title: 'Todoist Website Redesign',
    shortTitle: 'Todoist',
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
    kicker: 'UX design',
    title: 'Costco App Redesign',
    shortTitle: 'Costco',
    preview: '/images/projects/costco-preview.png',
    sections: [
      { id: 'overview', label: 'overview' },
      { id: 'research', label: 'research' },
      { id: 'process', label: 'process' },
      { id: 'final-design', label: 'final design' },
      { id: 'closing', label: 'closing' },
    ],
  },
  {
    slug: 'equal-games',
    number: '03',
    kicker: 'Front-end development',
    title: 'Equal Games',
    shortTitle: 'Equal Games',
    preview: '/images/projects/equal-games-preview.png',
    sections: [
      { id: 'overview', label: 'overview' },
      { id: 'games', label: 'games' },
      { id: 'process', label: 'process' },
      { id: 'closing', label: 'closing' },
    ],
  },
  {
    slug: 'beauty-bucket',
    number: '04',
    kicker: 'Product design',
    title: 'Beauty Bucket',
    shortTitle: 'Beauty Bucket',
    preview: '/images/projects/beauty-bucket-preview.png',
    sections: [
      { id: 'overview', label: 'overview' },
      { id: 'process', label: 'process' },
      { id: 'final-design', label: 'final design' },
      { id: 'closing', label: 'closing' },
    ],
  },
]
/** Main links, shared by the navbar and footer. A link with no address shows but does nothing. */
export const mainLinks = [
  { label: 'work', href: '/#selected-works' },
  { label: 'about', href: site.aboutHref },
  { label: 'resume', href: site.contact.resume.href, newTab: true },
]
export function getProject(slug) {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}
