export type ProjectCategoryId =
  | 'bim'
  | 'concrete'
  | 'residential'
  | 'documentation'
  | 'steel'
  | 'bridge'

export type ProjectVisualKind = 'Portfolio slide' | 'Concept visual' | 'Concept drawing' | 'Reference photo'

export type ProjectVisual = {
  src: string
  alt: string
  caption: string
  kind: ProjectVisualKind
}

export type Project = {
  slug: string
  title: string
  category: ProjectCategoryId
  categoryName: string
  image: string
  imageAlt: string
  shortDescription: string
  tools: string[]
  role: string
  isConcept: boolean
  overview: string
  objectives: string[]
  structuralConcept: string
  modelingMethodology: string
  bimWorkflow: string
  visuals: ProjectVisual[]
  challenges: string[]
  learningOutcomes: string[]
}

const pdf = (n: number) => `/images/pdf/page-${String(n).padStart(2, '0')}.webp`

export const projectCategories: { id: ProjectCategoryId | 'all'; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All Projects', shortLabel: 'All' },
  { id: 'bim', label: 'BIM Modelling', shortLabel: 'BIM Modelling' },
  { id: 'concrete', label: 'RCC & Rebar', shortLabel: 'RCC & Rebar' },
  { id: 'residential', label: 'Residential Buildings', shortLabel: 'Residential' },
  { id: 'steel', label: 'Steel — Tekla', shortLabel: 'Tekla Steel' },
  { id: 'bridge', label: 'Civil 3D — Road & Bridge', shortLabel: 'Civil 3D' },
  { id: 'documentation', label: 'BOQ, Schedule & Automation', shortLabel: 'BOQ & Dynamo' },
]

function slide(n: number, caption: string, alt: string): ProjectVisual {
  return { src: pdf(n), alt, caption, kind: 'Portfolio slide' }
}

export const projects: Project[] = [
  {
    slug: 'kia-showroom-structural',
    title: 'KIA Showroom (G+3 RCC Frame) — Structural Modelling',
    category: 'bim',
    categoryName: 'BIM Modelling',
    image: pdf(6),
    imageAlt: 'KIA Showroom G+3 RCC 3D structural model in Autodesk Revit from Pavan portfolio page 6',
    shortDescription: '3D structural model of a multi-storey KIA Showroom in Revit — RCC frame, isolated footings, columns, beams, slabs and staircase core.',
    tools: ['Autodesk Revit', 'RCC Frame', '3D Coordination'],
    role: 'Structural Modelling — KIA Showroom (G+3 RCC Frame)',
    isConcept: false,
    overview: 'This project presents the 3D structural model of a multi-storey KIA Showroom building, developed in Autodesk Revit. The structure is a reinforced concrete (RCC) framed system consisting of isolated footings, columns, beams, and slabs, arranged on a regular column grid to give large, open floor plates suited to vehicle display. The model includes a staircase core with a brick-clad stair/lift head room at roof level, an entrance staircase and canopy at the front, and glazed openings on the facade.',
    objectives: ['Open column grid for wide, column-free display spaces', 'Consistent beam–column framing for a clear load path', 'Separate levels and grids for accurate coordination', 'Parametric families for footings, columns and beams', 'Facade openings and signage integrated for presentation'],
    structuralConcept: 'Reinforced concrete frame on a regular grid: isolated footings, columns, beams and slabs carry loads to foundations. A staircase core with roof head room and a front entrance canopy complete the system. The model was built to visualise load paths and produce reliable drawings and quantities.',
    modelingMethodology: 'Built in Autodesk Revit with shared levels and grids. Parametric families were used for footings, columns and beams so changes stay quick. Elevation and plan sheets (West & South elevations, floor plan, foundation/column layout) were generated from the same model.',
    bimWorkflow: 'Levels, grids and origin were set up first, then structural systems were modelled and coordinated with the architectural facade. This shows the ability to translate architectural intent into a clear, buildable structural system.',
    visuals: [
      slide(6, 'Structural Modelling — KIA Showroom (G+3 RCC Frame), PDF page 6.', 'KIA Showroom structural modelling page'),
      slide(7, 'Design and Modelling Highlights — PDF page 7.', 'KIA highlights page'),
      slide(8, 'Drawing sheet: West & South elevations, floor plan and foundation layout — PDF page 8.', 'KIA drawing sheet'),
    ],
    challenges: ['Keeping a wide open display floor while the frame stays clear and buildable', 'Coordinating the stair/lift core and roof head room with the regular grid'],
    learningOutcomes: ['Translate architectural intent into a clear, buildable structural system', 'Use parametric families and shared levels for reliable coordination'],
  },
  {
    slug: 'kia-rebar-modelling',
    title: 'KIA Showroom — Rebar Modelling & BBS',
    category: 'concrete',
    categoryName: 'RCC & Rebar',
    image: pdf(9),
    imageAlt: 'Rebar Modelling Portfolio for KIA Showroom G+3 RCC Frame, PDF page 9',
    shortDescription: 'Full reinforcement detailing in Revit for every RCC element — footings, columns, beams, slabs and staircase — with BBS and steel quantities (IS 456 / IS 13920).',
    tools: ['Autodesk Revit', 'Rebar Detailing', 'BBS', 'IS 456 · IS 13920'],
    role: 'Rebar Modelling — KIA Showroom (G+3 RCC Frame)',
    isConcept: false,
    overview: 'Following the structural modelling of the KIA Showroom, I developed the reinforcement (rebar) detailing for its RCC frame in Autodesk Revit. Every major concrete element — isolated footings, columns, beams, slabs and the staircase — was reinforced with accurately placed main bars, stirrups, ties and distribution steel, following the structural drawings and IS 456 / IS 13920 detailing practice. The model captures cover, lap lengths, anchorage, hooks and bend shapes, so the reinforcement is clash-free and buildable on site. From this model I generated bar bending schedules (BBS) and steel quantities, reducing manual errors and wastage.',
    objectives: ['Reinforce every major element following IS 456 / IS 13920', 'Capture cover, laps, anchorage, hooks and bend shapes', 'Keep reinforcement clash-free and buildable on site', 'Generate BBS and steel quantities from the model'],
    structuralConcept: 'Footing meshes, column cages with ties, beam stirrups and slab bars were modelled element by element so bar paths stay continuous and inspectable in 3D.',
    modelingMethodology: 'Rebar was placed in Revit directly on the structural model, then schedules were extracted for the BBS and quantity take-off.',
    bimWorkflow: 'Model → reinforcement → BBS / steel quantities → BOQ. This shows the ability to turn a structural design into practical, site-ready reinforcement detailing.',
    visuals: [
      slide(9, 'Rebar Modelling Portfolio: KIA Showroom (G+3 RCC Frame) — PDF page 9.', 'Rebar modelling page'),
      slide(10, 'Schedule and BOQ for the KIA Showroom package — PDF page 10.', 'Schedule and BOQ page'),
      slide(11, 'Sheet list, view list and graphical column schedule — PDF page 11.', 'Schedules page'),
    ],
    challenges: ['Avoiding congestion and clashes in cages and joints', 'Keeping bar schedules clean and error-free'],
    learningOutcomes: ['Turn structural design into site-ready reinforcement detailing', 'Use the model to cut manual errors and steel wastage'],
  },
  {
    slug: 'g11-residential',
    title: 'G + 11 Multi-storey Residential Building',
    category: 'residential',
    categoryName: 'Residential Buildings',
    image: pdf(12),
    imageAlt: 'G+11 Multi-story Residential Building project page, PDF page 12',
    shortDescription: '3D structural model of a 14–15 floor high-rise RCC building in Revit — raft & isolated footings, full-height column grid, lift/stair cores and setbacks.',
    tools: ['Autodesk Revit', 'High-rise RCC', 'Quantity Takeoff'],
    role: 'Structural Modelling — G + 11 Residential Building',
    isConcept: false,
    overview: 'I developed the 3D structural model of a high-rise RCC framed building of about 14 to 15 floors in Autodesk Revit. The model includes raft and isolated footings of varying sizes, a grid of columns running the full height, beams and slabs at every level, and opening cut-outs for the lift and stair cores. The layout is irregular in plan, with staggered slab edges and cantilevered portions, which required careful coordination of columns, beams and floor levels.',
    objectives: ['Keep column grids and levels aligned from foundation to terrace', 'Coordinate lift and stair core openings at every floor', 'Handle staggered edges and cantilevered portions', 'Prepare the model for reinforcement detailing and quantity take-off'],
    structuralConcept: 'RCC frame with raft and isolated footings of varying sizes, columns running the full height, and beams/slabs at every level.',
    modelingMethodology: 'Column grids and levels were set up so the structure stays aligned from foundation to terrace, then floors were modelled level by level.',
    bimWorkflow: 'This project shows the ability to model a complex multi-storey structure accurately and prepare it for reinforcement detailing and quantity take-off.',
    visuals: [
      slide(12, 'G + 11 Multi-story Residential Building — PDF page 12.', 'G+11 project page'),
      slide(13, '3D structural model of the G+11 building in Revit — PDF page 13.', 'G+11 3D model page'),
    ],
    challenges: ['Irregular plan with staggered slabs and cantilevers', 'Aligning grids and levels across 14–15 floors'],
    learningOutcomes: ['Model complex high-rise structures accurately in Revit', 'Set up a model ready for detailing and takeoff'],
  },
  {
    slug: 'hospital-4d-5d',
    title: 'Hospital Building — Structural, Architectural & 4D/5D BIM',
    category: 'bim',
    categoryName: 'BIM Modelling',
    image: pdf(14),
    imageAlt: 'Hospital Building structural and architectural BIM model, PDF page 14',
    shortDescription: 'Hospital BIM model in Revit (structure + layout, domes, wards) linked in Navisworks for 4D construction sequence and 5D cost simulation.',
    tools: ['Autodesk Revit', 'Navisworks', '4D / 5D Simulation', 'Primavera'],
    role: 'BIM Modelling & 4D/5D Simulation — Hospital Building',
    isConcept: false,
    overview: 'I developed a detailed 3D BIM model of a hospital building in Autodesk Revit, covering both its structural framework and its internal layout — a low-rise, wide-plan structure with a footing-supported frame, load-bearing and partition walls, and a flat roof with three dome features over key halls. The plan includes patient rooms and wards, consultation/treatment rooms, a central corridor, a service core and a curved entrance and ramp zone. I then created 4D and 5D BIM simulations by linking the Revit structural model to the construction schedule and cost data in Navisworks.',
    objectives: ['Coordinate structure, circulation and room planning together', 'Show the building rising stage by stage (foundations to roof) in 4D', 'Combine model quantities with unit rates for 5D cost and cash-flow curves', 'Detect sequencing conflicts and plan site logistics early'],
    structuralConcept: 'Footing-supported frame with a flat roof and three domes over key halls; wards and treatment rooms arranged around a central corridor and service core.',
    modelingMethodology: 'Doors, windows, grids and levels were coordinated so circulation, room planning and structure work together. The schedule was linked to model elements in Navisworks for the 4D animation.',
    bimWorkflow: 'Design + time + cost in one workflow: Revit model → Primavera/MS Project timeline → Navisworks 4D sequence and 5D activity-wise costs.',
    visuals: [
      slide(14, 'Hospital Building: Structural and Architectural BIM Model — PDF page 14.', 'Hospital model page'),
      slide(19, '4D and 5D BIM Simulation — PDF page 19.', '4D 5D simulation page'),
    ],
    challenges: ['Balancing structural accuracy with practical healthcare space planning', 'Linking schedule and cost data cleanly to model elements'],
    learningOutcomes: ['Connect design, time and cost in one BIM workflow', 'Use simulation to catch sequencing conflicts early'],
  },
  {
    slug: 'point-cloud-scan-to-bim',
    title: 'Point Cloud to BIM — Scan-to-BIM Modelling',
    category: 'bim',
    categoryName: 'BIM Modelling',
    image: pdf(16),
    imageAlt: 'Point Cloud to BIM Model scan-to-BIM page, PDF page 16',
    shortDescription: 'Scan-to-BIM workflow: laser-scan point cloud in ReCap linked into Revit, as-built walls/floors/openings traced over the scan with tolerance checks.',
    tools: ['Autodesk ReCap Pro', 'Autodesk Revit', 'Scan-to-BIM'],
    role: 'Scan-to-BIM Modelling — Point Cloud to BIM Model',
    isConcept: false,
    overview: 'I worked on a Scan-to-BIM workflow, converting point cloud data of an existing building into an accurate 3D model in Autodesk Revit. The point cloud, captured through laser scanning or photogrammetry, was imported using Autodesk ReCap and linked into Revit as a reference. Walls, floors, columns, beams, doors, windows and roof elements were traced directly over the scan data to reproduce as-built conditions.',
    objectives: ['Scan-to-BIM and reality-capture workflow', 'Point cloud handling and registration', 'Accurate as-built modelling and tolerance checking', 'Model cleanup and data organisation'],
    structuralConcept: 'Existing-building geometry reproduced from scan data: structure and openings traced over cloud slices and checked against the real building.',
    modelingMethodology: 'Point cloud imported in ReCap and linked into Revit. Deviations were checked using section boxes and cloud slices so the final model reflects real geometry within a defined tolerance.',
    bimWorkflow: 'Turn raw reality-capture data into a clean, intelligent BIM model for renovation, documentation and facility management.',
    visuals: [
      slide(16, 'Point Cloud to BIM Model — PDF page 16.', 'Point cloud page'),
      slide(17, 'Scan-to-BIM skills demonstrated — PDF page 17.', 'Scan-to-BIM skills page'),
    ],
    challenges: ['Matching the model to real geometry within tolerance', 'Cleaning and organising the as-built model'],
    learningOutcomes: ['Turn reality-capture data into an intelligent BIM model', 'Check deviations with section boxes and cloud slices'],
  },
  {
    slug: 'tekla-structures',
    title: 'Tekla Structures — Fabrication-Ready Steel & Concrete',
    category: 'steel',
    categoryName: 'Steel — Tekla',
    image: pdf(20),
    imageAlt: 'Tekla Structures modelling page, PDF page 20',
    shortDescription: 'Detailed 3D structural model in Tekla — foundations to connections, bolted/welded joints and reinforcement — with GA, assembly/part drawings and NC files.',
    tools: ['Tekla Structures', 'Steel Detailing', 'Fabrication Drawings'],
    role: 'Tekla Structures Modelling',
    isConcept: false,
    overview: 'I created a detailed 3D structural model in Tekla Structures, covering foundations, columns, beams, bracing, slabs and connections. Steel and concrete elements were modelled to fabrication-level accuracy, including bolted and welded joints and full reinforcement. Numbering, clash checks and custom components kept the model clean, consistent and efficient.',
    objectives: ['Model foundations, columns, beams, bracing, slabs and connections', 'Fabrication-level accuracy: bolted/welded joints + full reinforcement', 'Generate GA drawings, assembly/part drawings, material reports and NC files'],
    structuralConcept: 'Steel and concrete modelled together to fabrication accuracy, with connections as first-class elements.',
    modelingMethodology: 'Numbering, clash checks and custom components kept the model clean and consistent before drawings were generated.',
    bimWorkflow: 'From the coordinated Tekla model, fabrication-ready detailing was delivered directly — drawings, reports and NC files from one model.',
    visuals: [
      slide(20, 'Tekla Structures Modelling — PDF page 20.', 'Tekla page'),
      slide(21, 'Detailed Tekla 3D structural model with connections — PDF page 21.', 'Tekla model page'),
    ],
    challenges: ['Holding fabrication-level accuracy across steel and concrete', 'Keeping numbering and components consistent'],
    learningOutcomes: ['Deliver fabrication-ready detailing from a coordinated BIM model'],
  },
  {
    slug: 'dynamo-automation',
    title: 'Automation Using Dynamo',
    category: 'documentation',
    categoryName: 'BOQ, Schedule & Automation',
    image: pdf(22),
    imageAlt: 'Automation Using Dynamo page, PDF page 22',
    shortDescription: 'Dynamo scripts for Revit: auto-placement, numbering, tagging, sheet creation, parameter updates and two-way Excel exchange for schedules & BOQ.',
    tools: ['Dynamo', 'Autodesk Revit', 'Excel', 'Python'],
    role: 'Dynamo Automation — Revit Workflow',
    isConcept: false,
    overview: 'I developed Dynamo scripts to automate repetitive tasks in Autodesk Revit, including element placement, parameter updates, numbering, tagging and sheet creation. Excel integration allowed data to flow between the model and external schedules or BOQs. Custom nodes and Python scripting added flexibility for more complex logic. The scripts were shared through Dynamo Player so the team could use them easily.',
    objectives: ['Auto-place columns, beams or footings from grids or Excel data', 'Bulk-create levels, grids, sheets and views', 'Auto-number and auto-tag elements across views', 'Batch-update parameters and exchange data with Excel'],
    structuralConcept: 'Automation removes repetitive modelling and documentation setup so effort goes into the engineering, not the clicking.',
    modelingMethodology: 'Custom nodes and Python scripting in Dynamo, shared via Dynamo Player for easy team use.',
    bimWorkflow: 'Standardise BIM workflows: save time, cut errors and keep schedules/BOQ in sync through two-way Excel exchange.',
    visuals: [
      slide(22, 'Automation Using Dynamo — PDF page 22.', 'Dynamo page'),
      slide(23, 'Automation tasks developed — PDF page 23.', 'Dynamo tasks page'),
    ],
    challenges: ['Making scripts robust enough for the whole team via Dynamo Player', 'Keeping model data and Excel schedules in sync'],
    learningOutcomes: ['Save time and cut errors through automation', 'Standardise repeatable BIM workflows'],
  },
  {
    slug: 'civil-3d-road-bridge',
    title: 'Road & Bridge Modelling in Civil 3D',
    category: 'bridge',
    categoryName: 'Civil 3D — Road & Bridge',
    image: pdf(24),
    imageAlt: 'Road and Bridge Modelling in Civil 3D page, PDF page 24',
    shortDescription: '3D road corridor and bridge model in Civil 3D from survey data — alignment, profile, corridor, cross-sections, cut/fill volumes and bridge quantities.',
    tools: ['Autodesk Civil 3D', 'Corridor Modelling', 'Quantity Reports'],
    role: 'Civil 3D — Road & Bridge Modelling',
    isConcept: false,
    overview: 'I created a 3D road corridor and bridge model in Autodesk Civil 3D, starting from survey data and ending with a coordinated infrastructure model. The road was designed with a horizontal alignment, vertical profile, assemblies and a corridor, producing cross-sections and cut and fill volumes. The bridge was modelled with abutments, piers, girders, a deck slab and approach slabs, aligned to the road chainage.',
    objectives: ['Alignment and profile linked so changes update the corridor automatically', 'Bridge positioned accurately on road alignment and chainage', 'Intersections, junctions and side drains with corridor regions and targets', 'Surface comparison for cut/fill; clash check between bridge, embankment and road'],
    structuralConcept: 'Bridge with abutments, piers, girders, deck slab and approach slabs aligned to the road corridor and chainage.',
    modelingMethodology: 'Survey data → alignment/profile → assemblies → corridor → sample lines, profiles and quantity reports for drawings and estimation.',
    bimWorkflow: 'A coordinated infrastructure model in a BIM environment, checked for clashes between bridge, embankment and road layers.',
    visuals: [
      slide(24, 'Road and Bridge Modelling in Civil 3D — PDF page 24.', 'Civil 3D page'),
      slide(25, 'Civil 3D modelling highlights — PDF page 25.', 'Civil 3D highlights page'),
    ],
    challenges: ['Keeping corridor, bridge and terrain coordinated as design changes', 'Handling junctions and side drains cleanly'],
    learningOutcomes: ['Deliver accurate, design-ready infrastructure models in Civil 3D'],
  },
]

export function getProjectBySlug(slug: string | null): Project | undefined {
  if (!slug) return undefined
  return projects.find((project) => project.slug === slug)
}
