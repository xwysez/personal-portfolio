// Everything personal lives here. Replace the placeholders and the whole site updates.
export const site = {
  name: 'Your Name',
  role: 'Software developer and AI automation',
  email: 'hello@example.com',
  headline: 'I build software that takes the busywork off your team.',
  intro:
    'Custom apps and AI automations for businesses that have outgrown copy, paste and spreadsheets.',
  description:
    'Portfolio of a software developer who builds custom apps and AI automations for growing businesses.',
  about: [
    'Placeholder story: say who you are, how you got into software, and the kind of problem you enjoy most. Two or three honest sentences beat a full biography.',
    'Then say what it is like to work with you: how often you update clients, how you handle changes, and what happens after launch.',
  ],
  tools: ['TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'n8n', 'Claude API', 'Docker'],
  links: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
  // While true, search engines are asked not to index the site. Set to false at launch.
  draft: true,
};

export const services = [
  {
    title: 'AI automation',
    text: 'Email, documents and requests get read, sorted and prepared by AI, with a person approving anything that matters.',
    examples: ['Inbox triage', 'Document extraction', 'Lead qualification'],
  },
  {
    title: 'Custom software',
    text: 'Web apps and internal tools shaped around how your team already works, instead of the other way round.',
    examples: ['Client portals', 'Booking systems', 'Internal dashboards'],
  },
  {
    title: 'Integrations',
    text: 'The tools you already pay for start sharing data, so nobody has to type the same thing twice.',
    examples: ['CRM and accounting sync', 'Payments', 'Custom APIs'],
  },
];

export const process = [
  { title: 'Discover', text: 'We map the task as it happens today and agree what a good result looks like.' },
  { title: 'Build', text: 'I start with the smallest useful version, so you can react to something real.' },
  { title: 'Launch', text: 'We test it on your own cases, train the team and switch it on carefully.' },
  { title: 'Support', text: 'I watch how it performs, fix what comes up and improve it as you grow.' },
];
