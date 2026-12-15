import { assets } from './assets'

/**
 * ENGINEERING REFERENCE GALLERY
 * ------------------------------------------------------------------
 * Inspirational engineering and architecture photography only.
 * None of these images are Pavan's projects.
 * Source: Unsplash (free-to-use licence; credits in README).
 */

export type GalleryCategoryId = 'bridges' | 'buildings' | 'construction' | 'industrial' | 'details'

export type GalleryItem = {
  id: string
  src: string
  alt: string
  title: string
  category: GalleryCategoryId
  categoryLabel: string
  note: string
}

export const galleryCategories: { id: GalleryCategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All images' },
  { id: 'bridges', label: 'Bridges' },
  { id: 'buildings', label: 'Buildings' },
  { id: 'construction', label: 'Construction' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'details', label: 'Details' },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'golden-gate',
    src: assets.gallery.goldenGate,
    alt: 'Suspension bridge with a red-orange tower crossing blue water.',
    title: 'Suspension span over the strait',
    category: 'bridges',
    categoryLabel: 'Bridges',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'cable-stayed',
    src: assets.gallery.cableStayed,
    alt: 'Tall concrete pylon and fan cables of a cable-stayed bridge seen from below.',
    title: 'Cable-stayed pylon from below',
    category: 'bridges',
    categoryLabel: 'Bridges',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'clifton',
    src: assets.gallery.cliftonBridge,
    alt: 'Stone-towered suspension bridge spanning a green gorge.',
    title: 'Clifton Suspension Bridge',
    category: 'bridges',
    categoryLabel: 'Bridges',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'steel-truss',
    src: assets.gallery.steelTruss,
    alt: 'Symmetrical view down the deck of a steel truss bridge.',
    title: 'Inside a steel truss span',
    category: 'bridges',
    categoryLabel: 'Bridges',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'bridge-underside',
    src: assets.gallery.bridgeUnderside,
    alt: 'Close view of a riveted steel bridge truss against a pale sky.',
    title: 'Riveted steel from below',
    category: 'bridges',
    categoryLabel: 'Bridges',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'ravenel',
    src: assets.gallery.ravenelBridge,
    alt: 'Cable-stayed bridge silhouetted against a golden sunset over water.',
    title: 'Cable-stayed crossing at golden hour',
    category: 'bridges',
    categoryLabel: 'Bridges',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'skyscraper-grid',
    src: assets.gallery.skyscraperGrid,
    alt: 'Looking up at a white skyscraper facade with repeating window grids.',
    title: 'Facade grid against the sky',
    category: 'buildings',
    categoryLabel: 'Buildings',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'financial-district',
    src: assets.gallery.financialDistrict,
    alt: 'Tall glass office towers photographed from street level looking up.',
    title: 'Financial district from below',
    category: 'buildings',
    categoryLabel: 'Buildings',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'city-skyline',
    src: assets.gallery.citySkyline,
    alt: 'Aerial view over a dense city skyline beside the water at dusk.',
    title: 'City density at dusk',
    category: 'buildings',
    categoryLabel: 'Buildings',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'skyline-hero',
    src: assets.gallery.skylineHero,
    alt: 'Evening skyline of a city with towers lit against the last light.',
    title: 'Last light over the towers',
    category: 'buildings',
    categoryLabel: 'Buildings',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'rebar-columns',
    src: assets.gallery.rebarColumns,
    alt: 'Workers standing beside tall reinforcement cages for concrete columns.',
    title: 'Reinforcement cages on site',
    category: 'construction',
    categoryLabel: 'Construction',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'foundation-crew',
    src: assets.gallery.foundationCrew,
    alt: 'Construction crew standing on a wide concrete slab with starter bars in the foreground.',
    title: 'Foundation works',
    category: 'construction',
    categoryLabel: 'Construction',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'tower-cranes',
    src: assets.gallery.towerCranes,
    alt: 'Concrete towers under construction with cranes against a blue sky.',
    title: 'Towers under construction',
    category: 'construction',
    categoryLabel: 'Construction',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'concrete-frame',
    src: assets.gallery.concreteFrame,
    alt: 'Interior view of a stripped-out concrete frame with exposed floor edges.',
    title: 'Frame exposed during alteration',
    category: 'construction',
    categoryLabel: 'Construction',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'steel-welding',
    src: assets.gallery.steelWelding,
    alt: 'Welder working on a steel connection with sparks flying.',
    title: 'Welding a steel connection',
    category: 'industrial',
    categoryLabel: 'Industrial',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'industrial-plant',
    src: assets.gallery.industrialPlant,
    alt: 'Stainless steel pipework, valves and a blue pump inside an industrial plant.',
    title: 'Process plant pipework',
    category: 'industrial',
    categoryLabel: 'Industrial',
    note: 'Reference photograph — not a Pavan project.',
  },
  {
    id: 'concrete-detail',
    src: assets.gallery.concreteDetail,
    alt: 'Monochrome close-up of a chipped concrete edge revealing steel fixing hardware.',
    title: 'Concrete edge and steel fixing',
    category: 'details',
    categoryLabel: 'Details',
    note: 'Reference photograph — not a Pavan project.',
  },
]
