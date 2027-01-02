// Everything personal lives here. Replace the placeholders and the whole site updates.
export const site = {
  name: 'Your Name',
  role: 'Software developer and AI automation',
  email: 'hello@example.com',
  description: 'Portfolio of a software developer who builds web apps and AI automations.',

  // Hero. The last words rotate through `builds`.
  lead: 'I’m a software developer who builds',
  builds: ['AI automations', 'web apps', 'internal tools', 'integrations'],
  intro:
    'I like taking a messy manual process, finding out what really needs to happen, and turning it into software people trust.',
  facts: [
    { label: 'Focus', value: 'AI automation and full-stack web' },
    { label: 'Open to', value: 'Full-time and remote roles' },
    { label: 'Based in', value: 'Your city, your time zone' },
  ],

  about: [
    'Placeholder story: say who you are, how you got into software, and the kind of problem you enjoy most. Two or three honest sentences beat a full biography.',
    'Then say how you work on a team: how you plan, ask for feedback, and handle something you have never done before.',
  ],

  // Newest first. Internships, freelance work, courses and degrees all count.
  experience: [
    {
      when: 'Year to now',
      title: 'Your latest role',
      place: 'Company or freelance',
      text: 'What you were responsible for, and one thing you shipped that people still use.',
    },
    {
      when: 'Year to year',
      title: 'An earlier role or internship',
      place: 'Company',
      text: 'What you learned there, and a problem you solved with the team.',
    },
    {
      when: 'Year',
      title: 'Your degree, bootcamp or certificate',
      place: 'School',
      text: 'The subject, plus a final project if it is worth mentioning.',
    },
  ],

  links: [
    { label: 'GitHub', href: 'https://github.com/xwysez' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],

  // While true, search engines are asked not to index the site. Set to false at launch.
  draft: true,
};

export const strengths = [
  {
    title: 'AI that stays under control',
    text: 'The model reads and drafts, ordinary code checks the facts, and a person approves anything that matters.',
  },
  {
    title: 'Full-stack delivery',
    text: 'From the database to the last button, so a feature doesn’t stall between two teams.',
  },
  {
    title: 'Systems that connect',
    text: 'APIs, webhooks and scheduled jobs that keep tools in step, and say so clearly when something fails.',
  },
];
