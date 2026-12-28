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
  // color is the background of the label that replaces the mouse.
  albums: [
    {
      title: 'octane',
      artist: 'don toliver',
      cover: 'octane',
      color: '#3e3e3e',
      href: 'https://open.spotify.com/album/131x9G87mD0hP0hGZc9qYN',
    },
    {
      title: 'so close to what',
      artist: 'tate mcrae',
      cover: 'so-close-to-what',
      color: '#00102f',
      href: 'https://open.spotify.com/album/4AIX5TN8oT656mgxRwDevJ',
    },
    {
      title: 'chuck timely & the hourglass',
      artist: 'role model',
      cover: 'chuck-timely',
      color: '#a3195b',
      href: 'https://open.spotify.com/album/7fZFja60WuvgF48NW1au0R',
    },
    {
      title: 'spider-man: across the spider-verse',
      artist: 'metro boomin',
      cover: 'spider-verse',
      color: '#4a0d5c',
      href: 'https://open.spotify.com/album/1bwbZJ6khPJyVpOaqgKsoZ',
    },
    {
      title: 'reputation',
      artist: 'taylor swift',
      cover: 'reputation',
      color: '#1f1f1f',
      href: 'https://open.spotify.com/album/6DEjYFkNZh67HP7R9PSZvv',
    },
    {
      title: 'hamilton',
      artist: 'lin-manuel miranda',
      cover: 'hamilton',
      color: '#5c3b00',
      href: 'https://open.spotify.com/album/1kCHru7uhxBUdzkm4gzRQc',
    },
  ],
  // A logo is a file in public/images/logos and shows on hover, on a white
  // tile unless it is bare.
  skills: [
    { name: 'Figma', logo: 'figma.svg' },
    { name: 'Figma Make', logo: 'figma-make.webp' },
    { name: 'UX research' },
    { name: 'Claude', logo: 'claude.svg' },
    { name: 'Prototyping' },
    { name: 'Canva', logo: 'canva.svg', bare: true },
    { name: 'JavaScript', logo: 'javascript.svg', bare: true },
    { name: 'HTML', logo: 'html.svg' },
    { name: 'CSS', logo: 'css.svg', bare: true },
    { name: 'Python', logo: 'python.svg' },
    { name: 'React', logo: 'react.svg' },
    { name: 'Node.js', logo: 'nodejs.svg' },
    { name: 'Express', logo: 'express.svg' },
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
      label: 'Resume (PDF)',
      // To update the resume, replace this file in /public.
      href: '/Jasmitha-Garre-Resume.pdf',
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
