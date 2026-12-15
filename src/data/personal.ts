import { assets } from './assets'

/**
 * PERSONAL PROFILE
 * ------------------------------------------------------------------
 * All photos here are placeholders or reference images. Replace the
 * files in `public/images/personal/` with your own photos and update
 * captions and labels below.
 */

export type PersonalPhoto = {
  id: string
  src: string
  alt: string
  title: string
  caption: string
  /** 'placeholder' = replace with your photo · 'reference' = stock image */
  status: 'placeholder' | 'reference'
  layout: 'tall' | 'wide' | 'square'
}

export const personalIntro = {
  heading: 'I like the part where an idea becomes buildable.',
  body:
    'The process matters to me: sketching options, testing the frame, reading the model and cleaning up a drawing until it is easy for someone else to follow. This section is where the working side of that process will live.',
}

export const personalPhotos: PersonalPhoto[] = [
  {
    id: 'workspace',
    src: assets.personal.workspace,
    alt: assets.personal.workspaceAlt,
    title: 'At the workstation',
    caption: 'Model review and drawing production. Placeholder — swap in a photo of your own workspace.',
    status: 'placeholder',
    layout: 'tall',
  },
  {
    id: 'sketch',
    src: assets.personal.sketch,
    alt: assets.personal.sketchAlt,
    title: 'Thinking on paper',
    caption: 'Testing layouts by hand before committing them to a model. Placeholder photograph.',
    status: 'placeholder',
    layout: 'wide',
  },
  {
    id: 'studio',
    src: assets.personal.studio,
    alt: assets.personal.studioAlt,
    title: 'Studio context',
    caption: 'Where design conversations and model reviews happen. Reference photo.',
    status: 'reference',
    layout: 'square',
  },
  {
    id: 'concrete',
    src: assets.personal.concrete,
    alt: assets.personal.concreteAlt,
    title: 'Reading the material',
    caption: 'Concrete edge and steel fixing detail — a reminder that every model line has a physical consequence. Reference photo.',
    status: 'reference',
    layout: 'square',
  },
]
