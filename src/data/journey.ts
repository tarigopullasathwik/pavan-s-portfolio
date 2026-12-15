/**
 * EDUCATION & PROFESSIONAL JOURNEY
 * ------------------------------------------------------------------
 * IMPORTANT: Nothing is invented here. Every entry is a clearly marked
 * placeholder until you add verified details.
 *
 * To add a real entry, copy an item and replace:
 *   kind, title, organisation, period, description, placeholder: false
 * Keep entries in the order you want them to appear (newest first).
 */

export type JourneyEntry = {
  id: string
  kind: 'Education' | 'Certifications' | 'Internships' | 'Workshops' | 'Achievements' | 'Experience'
  title: string
  organisation: string
  period: string
  description: string
  /** true = this is an unfilled template slot, not a claim. */
  placeholder: boolean
}

export const journeyEntries: JourneyEntry[] = [
  {
    id: 'education',
    kind: 'Education',
    title: 'Degree details to be added',
    organisation: 'Institution to be added',
    period: 'Dates to be added',
    description:
      'Add your civil or structural engineering qualification, institution, graduation year and relevant coursework here.',
    placeholder: true,
  },
  {
    id: 'certifications',
    kind: 'Certifications',
    title: 'Certifications to be added',
    organisation: 'Issuing body to be added',
    period: 'Dates to be added',
    description:
      'List only certificates you have completed. Include the issuing organisation, date and credential link.',
    placeholder: true,
  },
  {
    id: 'workshops',
    kind: 'Workshops',
    title: 'Workshops to be added',
    organisation: 'Host or provider to be added',
    period: 'Dates to be added',
    description:
      'Add workshops you attended or completed — for example software, detailing or site practice sessions.',
    placeholder: true,
  },
  {
    id: 'internships',
    kind: 'Internships',
    title: 'Internship details to be added',
    organisation: 'Organisation to be added',
    period: 'Dates to be added',
    description:
      'Describe verified internships, the team you joined and the tasks you actually handled.',
    placeholder: true,
  },
  {
    id: 'experience',
    kind: 'Experience',
    title: 'Professional experience to be added',
    organisation: 'Organisation to be added',
    period: 'Dates to be added',
    description:
      'Add relevant roles, responsibilities and contributions once they are confirmed.',
    placeholder: true,
  },
  {
    id: 'achievements',
    kind: 'Achievements',
    title: 'Technical achievements to be added',
    organisation: 'Context to be added',
    period: 'Dates to be added',
    description:
      'Add verified awards, competition results, publications or recognised technical contributions.',
    placeholder: true,
  },
]
