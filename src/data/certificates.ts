// The certifications page is built from this list.
//   planned  -> shown under "Up next"
//   learning -> shown under "Studying now"
//   earned   -> shown first, with its picture and a link to verify it
// When you pass one, change its status, fill in `date` and `verifyUrl`,
// and save a picture of it as src/assets/certificates/<id>.png
export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  status: 'earned' | 'learning' | 'planned';
  /** When you earned it, or when you hope to. */
  date?: string;
  /** What it proves you can do. */
  covers: string;
  verifyUrl?: string;
  /** Shows a "Sample" label. Remove it once the entry is real. */
  sample?: boolean;
}

export const certificates: Certificate[] = [
  {
    id: 'n8n-academy',
    name: 'n8n Academy courses',
    issuer: 'n8n',
    status: 'learning',
    covers: 'Building workflows, connecting apps, calling APIs and putting AI to work in n8n.',
  },
  {
    id: 'claude-courses',
    name: 'Claude courses',
    issuer: 'Anthropic Academy',
    status: 'planned',
    covers: 'Building with Claude, the AI model behind the automations in my projects.',
  },
];
