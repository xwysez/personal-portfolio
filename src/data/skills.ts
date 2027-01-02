import {
  siAstro, siClaude, siCss, siDocker, siFastapi, siGit, siHtml5, siJavascript, siN8n,
  siNodedotjs, siPostgresql, siPython, siReact, siTypescript, type SimpleIcon,
} from 'simple-icons';

// Keep only what you can talk about in an interview. More logos: https://simpleicons.org
// A project lists a skill under `tools`, and the site links the two automatically.
interface SkillSource {
  name: string;
  icon: SimpleIcon;
  /** True when this website itself is built with it. */
  here?: boolean;
}

export const skillGroups: { name: string; skills: SkillSource[] }[] = [
  {
    name: 'Languages',
    skills: [
      { name: 'TypeScript', icon: siTypescript, here: true },
      { name: 'JavaScript', icon: siJavascript, here: true },
      { name: 'Python', icon: siPython },
    ],
  },
  {
    name: 'Front end',
    skills: [
      { name: 'React', icon: siReact, here: true },
      { name: 'Astro', icon: siAstro, here: true },
      { name: 'HTML', icon: siHtml5, here: true },
      { name: 'CSS', icon: siCss, here: true },
    ],
  },
  {
    name: 'Back end and data',
    skills: [
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'FastAPI', icon: siFastapi },
      { name: 'PostgreSQL', icon: siPostgresql },
    ],
  },
  {
    name: 'AI and delivery',
    skills: [
      { name: 'Claude API', icon: siClaude },
      { name: 'n8n', icon: siN8n },
      { name: 'Docker', icon: siDocker },
      { name: 'Git', icon: siGit, here: true },
    ],
  },
];

// The logos floating around the portrait.
export const heroSkills = ['React', 'Python', 'TypeScript', 'Claude API'];
