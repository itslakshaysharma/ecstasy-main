export type Template = {
  id: string
  index: string
  name: string
  tagline: string
  description: string
  preview: string
  spreads: number
  slotsPerSpread: number
  palette: string
  finish: string
}

export const templates: Template[] = [
  {
    id: 'riot',
    index: '00_1',
    name: 'Riot',
    tagline: 'Culture clash',
    description:
      'Overlapping frames and colour blocks that refuse to sit still. For batches that were never quiet.',
    preview: '/templates/template-riot.png',
    spreads: 12,
    slotsPerSpread: 4,
    palette: 'Cream / Burnt orange',
    finish: 'Matte laminate',
  },
  {
    id: 'grain',
    index: '00_2',
    name: 'Grain',
    tagline: 'Quiet mornings',
    description:
      'Wide margins, small captions, nothing shouting. The photos do all of the talking here.',
    preview: '/templates/template-grain.png',
    spreads: 14,
    slotsPerSpread: 3,
    palette: 'Off white / Warm grey',
    finish: 'Uncoated stock',
  },
  {
    id: 'neon',
    index: '00_3',
    name: 'Neon',
    tagline: 'After hours',
    description:
      'Full bleed duotone spreads soaked in orange. Built for the nights nobody fully remembers.',
    preview: '/templates/template-neon.png',
    spreads: 10,
    slotsPerSpread: 2,
    palette: 'Orange / Deep red',
    finish: 'Gloss spot varnish',
  },
  {
    id: 'tape',
    index: '00_4',
    name: 'Tape',
    tagline: 'Found footage',
    description:
      'Polaroids, torn edges and room for your own handwriting. A scrapbook that got printed properly.',
    preview: '/templates/template-tape.png',
    spreads: 16,
    slotsPerSpread: 5,
    palette: 'Paper / Masking tape',
    finish: 'Textured board',
  },
  {
    id: 'strip',
    index: '00_5',
    name: 'Strip',
    tagline: 'Contact sheet',
    description:
      'Every frame, in order, indexed. The unedited roll of four years laid out end to end.',
    preview: '/templates/template-strip.png',
    spreads: 18,
    slotsPerSpread: 6,
    palette: 'Mono / Warm grey',
    finish: 'Archival matte',
  },
  {
    id: 'pop',
    index: '00_6',
    name: 'Pop',
    tagline: 'Fifteen minutes',
    description:
      'One face, repeated until it becomes a poster. The most Warhol thing we print.',
    preview: '/templates/template-pop.png',
    spreads: 12,
    slotsPerSpread: 9,
    palette: 'Vivid flats',
    finish: 'Screenprint texture',
  },
]

export function getTemplate(id: string | null | undefined) {
  if (!id) return undefined
  return templates.find((template) => template.id === id)
}
