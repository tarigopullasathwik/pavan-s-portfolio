/**
 * CENTRAL ASSET CONFIGURATION
 * ------------------------------------------------------------------
 * Change an image path here once and it updates everywhere it is used.
 * Put your own files in `public/images/...` and keep the same paths,
 * or update the paths below.
 *
 * Placeholder status:
 * - portrait-pavan.webp        : AI-generated placeholder portrait
 * - bim/bim-*.webp             : AI-generated concept visuals (not Revit exports)
 * - drawings/*.svg             : original concept drawings (not for construction)
 * - gallery/*, personal/*      : Unsplash reference photographs (see README credits)
 */

export const assets = {
  resume: '/resume/pavan-resume.pdf',

  portrait: '/images/portrait-pavan.webp',
  portraitAlt:
    'Placeholder portrait of Pavan in a dark blazer and charcoal roll-neck, standing in a concrete-walled studio.',

  about: {
    drafting: '/images/about-drafting.webp',
    draftingAlt: 'Close view of hands drafting a technical drawing on a desk.',
    detail: '/images/personal/concrete-detail.webp',
    detailAlt: 'Exposed concrete edge with a steel fixing detail.',
  },

  projects: {
    residential: '/images/projects/residential.webp',
    commercial: '/images/projects/commercial.webp',
    concrete: '/images/projects/concrete.webp',
    steel: '/images/projects/steel.webp',
    bridge: '/images/projects/bridge.webp',
    industrial: '/images/projects/industrial.webp',
    bim: '/images/projects/bim.webp',
    documentation: '/images/projects/documentation.webp',
  },

  bim: {
    structure: '/images/bim/bim-structure.webp',
    foundation: '/images/bim/bim-foundation.webp',
    rebar: '/images/bim/bim-rebar.webp',
    framing: '/images/bim/bim-framing.webp',
    coordination: '/images/bim/bim-coordination.webp',
  },

  drawings: {
    floorPlan: '/images/drawings/floor-plan.svg',
    elevation: '/images/drawings/elevation.svg',
    section: '/images/drawings/section.svg',
    rebarDetail: '/images/drawings/rebar-detail.svg',
  },

  gallery: {
    goldenGate: '/images/gallery/golden-gate.webp',
    manhattanBridge: '/images/gallery/manhattan-bridge.webp',
    cableStayed: '/images/gallery/cable-stayed.webp',
    suspensionKyiv: '/images/gallery/suspension-kyiv.webp',
    cliftonBridge: '/images/gallery/clifton-bridge.webp',
    ravenelBridge: '/images/gallery/ravenel-bridge.webp',
    steelTruss: '/images/gallery/steel-truss.webp',
    bridgeUnderside: '/images/gallery/bridge-underside.webp',
    rebarColumns: '/images/gallery/rebar-columns.webp',
    foundationCrew: '/images/gallery/foundation-crew.webp',
    skyscraperGrid: '/images/gallery/skyscraper-grid.webp',
    financialDistrict: '/images/gallery/financial-district.webp',
    towerCranes: '/images/gallery/tower-cranes.webp',
    concreteFrame: '/images/gallery/concrete-frame.webp',
    steelWelding: '/images/gallery/steel-welding.webp',
    citySkyline: '/images/gallery/city-skyline.webp',
    skylineHero: '/images/gallery/skyline-hero.webp',
    concreteDetail: '/images/personal/concrete-detail.webp',
    industrialPlant: '/images/projects/industrial.webp',
  },

  personal: {
    workspace: '/images/personal/studio-workspace.webp',
    workspaceAlt: 'Over-the-shoulder view of an engineer reviewing a model on a workstation.',
    sketch: '/images/personal/sketch-plan.webp',
    sketchAlt: 'Two people sketching a building plan on paper at a desk.',
    concrete: '/images/personal/concrete-detail.webp',
    concreteAlt: 'Exposed concrete with a steel fixing detail.',
    studio: '/images/personal/studio-interior.webp',
    studioAlt: 'Modern architecture studio interior with large windows.',
  },
} as const

/** Shown in the footer and README. Add your own images here as you replace placeholders. */
export const imageCredits = [
  'Portrait and BIM concept visuals: AI-generated placeholders.',
  'Concept drawings: original schematic illustrations, not for construction.',
  'Engineering and architecture photographs: Unsplash contributors.',
]
