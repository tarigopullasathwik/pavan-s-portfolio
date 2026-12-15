/**
 * SKILLS DATA
 * ------------------------------------------------------------------
 * Only confirmed capability areas are listed here. Do not add tools or
 * proficiency claims that have not been verified.
 */

export type SkillGroupId = 'bim' | 'structural' | 'drafting' | 'visualization'

export type SkillGroup = {
  id: SkillGroupId
  code: string
  title: string
  shortTitle: string
  summary: string
  items: string[]
  outcome: string
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'bim',
    code: 'A',
    title: 'BIM and Digital Modeling',
    shortTitle: 'BIM & Modeling',
    summary:
      'Building coordinated, information-rich models that connect structure, architecture and documentation in one place.',
    items: ['Autodesk Revit', 'Autodesk Construction Cloud', 'Autodesk BIM 360', 'Dynamo'],
    outcome: 'A single, reliable model that teams can review, coordinate and document from.',
  },
  {
    id: 'structural',
    code: 'B',
    title: 'Structural Engineering',
    shortTitle: 'Structural',
    summary:
      'Understanding how building systems carry load and how their members work together as a whole.',
    items: [
      'Structural Modelling',
      'Rebar Modelling',
      'Tekla Structures',
      'Structural Detailing & Data Management',
      'Quantity Takeoff (BOQ)',
    ],
    outcome: 'Framing concepts that are logical, buildable and clear to communicate.',
  },
  {
    id: 'drafting',
    code: 'C',
    title: 'Drafting and Documentation',
    shortTitle: 'Documentation',
    summary:
      'Turning a model into drawings that builders can read and trust, with consistency from plan to detail.',
    items: [
      'Construction Documentation',
      'Quantity Takeoff and BOQ',
      'Bluebeam Revu',
      'Project Planning and Scheduling',
      'Oracle Primavera P6',
    ],
    outcome: 'Clean drawing sets where plans, sections and details agree with each other.',
  },
  {
    id: 'visualization',
    code: 'D',
    title: 'Visualization',
    shortTitle: 'Visualization',
    summary:
      'Helping clients, reviewers and collaborators see the structure before it exists on site.',
    items: [
      'Architectural Modelling',
      'BIM Modeling — Architectural, Structural & MEP',
      'Point Cloud Modelling (ReCap Pro)',
      'Hospital 4D & 5D Simulation',
      '3D Coordination & Clash Detection (Navisworks)',
    ],
    outcome: 'Visuals that explain the design intent, not just decorate the presentation.',
  },
]

/** Confirmed tool and topic tags shown beneath the capability tabs. */
export const toolStack = [
  'Autodesk Revit',
  'Autodesk Civil 3D',
  'Tekla Structures',
  'Autodesk ReCap Pro',
  'Bluebeam Revu',
  'Autodesk Navisworks',
  'Autodesk Construction Cloud',
  'Autodesk BIM 360',
  'Oracle Primavera P6',
  'Dynamo',
]

export const skillsNotice =
  'Software skills from Pavan Kumar Vinjamara’s BIM Civil Portfolio PDF (pavan\'s.pdf).'
