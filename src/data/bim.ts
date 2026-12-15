import { assets } from './assets'

/**
 * BIM / REVIT SHOWCASE
 * ------------------------------------------------------------------
 * No authentic Revit screenshots have been supplied yet.
 * Every item is labelled by what it actually is:
 *  - 'Concept visual'  : AI-generated placeholder model image
 *  - 'Concept drawing' : original schematic drawing, not for construction
 *  - 'Reference photo' : stock photograph, not Pavan's work
 *
 * Replace `src` and `kind` with your own Revit screenshots when ready
 * (use kind: 'Revit screenshot' by adding it to BimVisualKind below).
 */

export type BimCategoryId =
  | 'models'
  | 'framing'
  | 'foundations'
  | 'details'
  | 'drawings'
  | 'coordination'

export type BimVisualKind = 'Concept visual' | 'Concept drawing' | 'Reference photo'

export type BimItem = {
  id: string
  title: string
  category: BimCategoryId
  categoryLabel: string
  src: string
  alt: string
  description: string
  kind: BimVisualKind
}

export const bimCategories: { id: BimCategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All visuals' },
  { id: 'models', label: '3D models' },
  { id: 'framing', label: 'Framing' },
  { id: 'foundations', label: 'Foundations' },
  { id: 'details', label: 'Reinforcement' },
  { id: 'drawings', label: 'Drawings' },
  { id: 'coordination', label: 'Coordination' },
]

export const bimItems: BimItem[] = [
  {
    id: 'structural-model',
    title: '3D Structural Model',
    category: 'models',
    categoryLabel: '3D modeling',
    src: assets.bim.structure,
    alt: 'Conceptual axonometric model of a multi-storey concrete frame with columns, beams and slabs.',
    description:
      'An axonometric study of a concrete frame showing how columns, beams and slabs come together as one system.',
    kind: 'Concept visual',
  },
  {
    id: 'beam-column-framing',
    title: 'Beam–Column Framing',
    category: 'framing',
    categoryLabel: 'Framing',
    src: assets.bim.framing,
    alt: 'Blue structural steel columns and roof beams forming a single-storey frame under construction.',
    description:
      'A framing reference showing repetition, alignment and connection rhythm. Replace with a 3D Revit framing view.',
    kind: 'Reference photo',
  },
  {
    id: 'structural-foundations',
    title: 'Structural Foundations',
    category: 'foundations',
    categoryLabel: 'Foundations',
    src: assets.bim.foundation,
    alt: 'Conceptual 3D cutaway of pad footings, pedestals and reinforcement beneath a building.',
    description:
      'A concept cutaway of isolated pad footings, pedestals and starter bars — how the frame meets the ground.',
    kind: 'Concept visual',
  },
  {
    id: 'reinforcement-details',
    title: 'Reinforcement Details',
    category: 'details',
    categoryLabel: 'Reinforcement',
    src: assets.bim.rebar,
    alt: 'Conceptual close-up of reinforcement bars and stirrups at a concrete beam–column joint.',
    description:
      'A concept view of bar layering, stirrups and anchorage at a joint. Illustrative only — not a designed detail.',
    kind: 'Concept visual',
  },
  {
    id: 'building-sections',
    title: 'Building Sections',
    category: 'drawings',
    categoryLabel: 'Documentation',
    src: assets.drawings.section,
    alt: 'Blueprint-style concept building section with pad footings, concrete floors and a steel roof truss.',
    description:
      'A schematic section linking foundations, floor levels and roof form in one cut. Not for construction.',
    kind: 'Concept drawing',
  },
  {
    id: 'elevations',
    title: 'Elevations',
    category: 'drawings',
    categoryLabel: 'Documentation',
    src: assets.drawings.elevation,
    alt: 'Blueprint-style concept frame elevation with braced end bays, roof truss and level markers.',
    description:
      'A frame elevation used to study bay rhythm, bracing positions and vertical level markers.',
    kind: 'Concept drawing',
  },
  {
    id: 'structural-floor-plans',
    title: 'Structural Floor Plans',
    category: 'drawings',
    categoryLabel: 'Documentation',
    src: assets.drawings.floorPlan,
    alt: 'Blueprint-style concept structural floor framing plan with grid bubbles, beams and dimensions.',
    description:
      'A framing plan concept with grid references, primary and secondary beams, core and openings.',
    kind: 'Concept drawing',
  },
  {
    id: 'bim-coordination',
    title: 'BIM Coordination',
    category: 'coordination',
    categoryLabel: 'Model coordination',
    src: assets.bim.coordination,
    alt: 'Photograph of a monitor displaying a colour-coded building plan during a model review.',
    description:
      'A model-review placeholder image. Replace with a Revit coordination view, section box or clash review capture.',
    kind: 'Reference photo',
  },
]

export const bimProcess = [
  { step: '01', title: 'Set up', text: 'Levels, grids, origin and naming agreed first.' },
  { step: '02', title: 'Model', text: 'Columns, walls, beams and slabs built as clear systems.' },
  { step: '03', title: 'Coordinate', text: 'Architecture, structure and services reviewed together.' },
  { step: '04', title: 'Document', text: 'Plans, sections and details generated from the model.' },
]
