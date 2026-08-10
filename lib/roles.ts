/**
 * Role + Builder Title configuration for Hacker House Goa 2026.
 *
 * Progression levels (conceptual):
 *   Novice → Builder → Specialist → Vanguard → Architect
 *
 * Every role has a `category` word and a default `level`. The generated
 * Builder Title is simply `${category} ${level}`.
 *
 * This is the single source of truth — edit here to change any mapping.
 */

export const BUILDER_LEVELS = [
  { id: '01', name: 'Novice' },
  { id: '02', name: 'Builder' },
  { id: '03', name: 'Specialist' },
  { id: '04', name: 'Vanguard' },
  { id: '05', name: 'Architect' },
] as const

export type BuilderLevel = (typeof BUILDER_LEVELS)[number]['name']

export interface Role {
  label: string
  category: string
  level: BuilderLevel
}

export const ROLES: Role[] = [
  { label: 'Full-Stack Developer', category: 'Full-Stack', level: 'Architect' },
  { label: 'Frontend Developer', category: 'UI', level: 'Builder' },
  { label: 'Backend Developer', category: 'Backend', level: 'Specialist' },
  { label: 'AI/ML Engineer', category: 'AI', level: 'Vanguard' },
  { label: 'Generative AI / LLM Engineer', category: 'LLM', level: 'Architect' },
  { label: 'Data Scientist', category: 'Data', level: 'Vanguard' },
  { label: 'Data Engineer', category: 'Data', level: 'Architect' },
  { label: 'UI/UX Designer', category: 'Experience', level: 'Builder' },
  { label: 'Mobile App Developer', category: 'Mobile', level: 'Specialist' },
  { label: 'Cloud Engineer', category: 'Cloud', level: 'Architect' },
  { label: 'DevOps Engineer', category: 'DevOps', level: 'Specialist' },
  { label: 'Blockchain / Web3 Developer', category: 'Web3', level: 'Architect' },
  { label: 'Smart Contract Developer', category: 'Protocol', level: 'Architect' },
  { label: 'Cybersecurity Engineer', category: 'Security', level: 'Vanguard' },
  { label: 'Database Engineer', category: 'Database', level: 'Specialist' },
  { label: 'Software Architect', category: 'Systems', level: 'Architect' },
  { label: 'API / Integration Developer', category: 'API', level: 'Builder' },
  { label: 'Computer Vision Engineer', category: 'Vision', level: 'Vanguard' },
  { label: 'NLP Engineer', category: 'NLP', level: 'Specialist' },
  { label: 'IoT Developer', category: 'IoT', level: 'Builder' },
  { label: 'Embedded Systems Engineer', category: 'Embedded', level: 'Specialist' },
  { label: 'Robotics Engineer', category: 'Robotics', level: 'Vanguard' },
  { label: 'AR/VR Developer', category: 'Immersive', level: 'Builder' },
  { label: 'Game Developer', category: 'Game', level: 'Vanguard' },
  { label: 'QA / Testing Engineer', category: 'Quality', level: 'Specialist' },
  { label: 'Product Manager / Product Lead', category: 'Product', level: 'Specialist' },
  { label: 'Business / Market Strategist', category: 'Strategy', level: 'Vanguard' },
  { label: 'Researcher', category: 'Research', level: 'Vanguard' },
  { label: 'Pitch / Presentation Lead', category: 'Pitch', level: 'Architect' },
  { label: 'Project / Team Lead', category: 'Team', level: 'Architect' },
  { label: 'Others', category: 'Independent', level: 'Builder' },
]

/** Look up a role by its label. */
export function getRole(label: string): Role | undefined {
  return ROLES.find((r) => r.label === label)
}

/** Generate the default Builder Title for a given role label. */
export function generateBuilderTitle(label: string): string {
  const role = getRole(label)
  if (!role) return ''
  return `${role.category} ${role.level}`
}
