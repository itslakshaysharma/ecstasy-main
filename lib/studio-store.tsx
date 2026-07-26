'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import { getTemplate, type Template } from '@/lib/templates'

export type Photo = {
  id: string
  url: string
  name: string
}

export type Spread = {
  id: string
  label: string
  title: string
  caption: string
  quote: string
  slots: (string | null)[]
}

export type BookTheme = {
  id: string
  name: string
  page: string
  ink: string
  accent: string
}

export const bookThemes: BookTheme[] = [
  { id: 'paper', name: 'Paper', page: '#faf8f4', ink: '#1b1512', accent: '#c2410c' },
  { id: 'bone', name: 'Bone', page: '#efe9dd', ink: '#241c17', accent: '#9a3412' },
  { id: 'ash', name: 'Ash', page: '#1c1a19', ink: '#f5efe4', accent: '#f97316' },
  { id: 'ember', name: 'Ember', page: '#2a1512', ink: '#fbe9d8', accent: '#fb923c' },
]

export const bookMaterials = [
  { id: 'linen', name: 'Linen hardcover', note: 'Woven cloth, blind deboss' },
  { id: 'board', name: 'Printed board', note: 'Edge to edge artwork' },
  { id: 'leather', name: 'Vegan leather', note: 'Foil stamped spine' },
  { id: 'softcover', name: 'Softcover', note: 'Flexible, lay flat' },
]

export type BookState = {
  projectName: string
  themeId: string
  materialId: string
  spreads: Spread[]
}

type Action =
  | { type: 'assign'; spreadId: string; slotIndex: number; photoId: string | null }
  | { type: 'text'; spreadId: string; field: 'title' | 'caption' | 'quote'; value: string }
  | { type: 'theme'; themeId: string }
  | { type: 'material'; materialId: string }
  | { type: 'projectName'; value: string }
  | { type: 'shuffle' }
  | { type: 'reset'; state: BookState }
  | { type: 'undo' }
  | { type: 'redo' }

type History = {
  past: BookState[]
  present: BookState
  future: BookState[]
}

const spreadTitles = [
  ['The First Night', 'Chapter 01 — Arrival', 'We did not know each other yet.'],
  ['Corridor Light', 'Chapter 02 — Routine', 'Same seats, every single morning.'],
  ['Loud Hours', 'Chapter 03 — Noise', 'Somebody always had a speaker.'],
  ['The Quiet Morning', 'Chapter 04 — Serenity', 'Moments preserved in the rhythm of light.'],
  ['Exam Week', 'Chapter 05 — Panic', 'Nobody slept. Everybody survived.'],
  ['Rooftop', 'Chapter 06 — Altitude', 'The city looked smaller from up there.'],
  ['Last Bus', 'Chapter 07 — Departure', 'We kept saying next week.'],
  ['Still Here', 'Chapter 08 — Forever', 'The nights blurred. The friendships did not.'],
]

export function createBook(template: Template): BookState {
  const spreads: Spread[] = Array.from({ length: template.spreads }, (_, index) => {
    const copy = spreadTitles[index % spreadTitles.length]

    return {
      id: `spread-${index}`,
      label: index === 0 ? 'Cover' : `Page ${index * 2}-${index * 2 + 1}`,
      title: copy[0],
      caption: copy[1],
      quote: copy[2],
      slots: Array.from(
        { length: index === 0 ? 1 : template.slotsPerSpread },
        () => null as string | null,
      ),
    }
  })

  return {
    projectName: `${template.name} Book`,
    themeId: template.id === 'neon' || template.id === 'pop' ? 'ash' : 'paper',
    materialId: 'linen',
    spreads,
  }
}

const emptyBook: BookState = {
  projectName: 'Untitled Book',
  themeId: 'paper',
  materialId: 'linen',
  spreads: [],
}

function apply(state: BookState, action: Action): BookState {
  switch (action.type) {
    case 'assign':
      return {
        ...state,
        spreads: state.spreads.map((spread) =>
          spread.id === action.spreadId
            ? {
                ...spread,
                slots: spread.slots.map((slot, index) =>
                  index === action.slotIndex ? action.photoId : slot,
                ),
              }
            : spread,
        ),
      }
    case 'text':
      return {
        ...state,
        spreads: state.spreads.map((spread) =>
          spread.id === action.spreadId ? { ...spread, [action.field]: action.value } : spread,
        ),
      }
    case 'theme':
      return { ...state, themeId: action.themeId }
    case 'material':
      return { ...state, materialId: action.materialId }
    case 'projectName':
      return { ...state, projectName: action.value }
    default:
      return state
  }
}

function reducer(history: History, action: Action): History {
  if (action.type === 'undo') {
    if (history.past.length === 0) return history
    const previous = history.past[history.past.length - 1]
    return {
      past: history.past.slice(0, -1),
      present: previous,
      future: [history.present, ...history.future].slice(0, 50),
    }
  }

  if (action.type === 'redo') {
    if (history.future.length === 0) return history
    const next = history.future[0]
    return {
      past: [...history.past, history.present].slice(-50),
      present: next,
      future: history.future.slice(1),
    }
  }

  if (action.type === 'reset') {
    return { past: [], present: action.state, future: [] }
  }

  const present = apply(history.present, action)
  if (present === history.present) return history

  return {
    past: [...history.past, history.present].slice(-50),
    present,
    future: [],
  }
}

type StudioValue = {
  templateId: string | null
  template: Template | undefined
  selectTemplate: (id: string) => void
  photos: Photo[]
  addPhotos: (files: File[]) => void
  removePhoto: (id: string) => void
  book: BookState
  dispatch: (action: Action) => void
  canUndo: boolean
  canRedo: boolean
  photoById: (id: string | null) => Photo | undefined
  usedPhotoIds: Set<string>
}

const StudioContext = createContext<StudioValue | null>(null)

export function StudioProvider({ children }: { children: ReactNode }) {
  const [templateId, setTemplateId] = useState<string | null>(null)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [history, rawDispatch] = useReducer(reducer, {
    past: [],
    present: emptyBook,
    future: [],
  })

  const template = getTemplate(templateId)

  const selectTemplate = useCallback((id: string) => {
    setTemplateId(id)
    const next = getTemplate(id)
    if (next) rawDispatch({ type: 'reset', state: createBook(next) })
  }, [])

  const addPhotos = useCallback((files: File[]) => {
    const next = files
      .filter((file) => file.type.startsWith('image/'))
      .map((file) => ({
        id: `${file.name}-${file.size}-${crypto.randomUUID()}`,
        url: URL.createObjectURL(file),
        name: file.name,
      }))

    setPhotos((current) => [...current, ...next])
  }, [])

  const removePhoto = useCallback((id: string) => {
    setPhotos((current) => {
      const target = current.find((photo) => photo.id === id)
      if (target) URL.revokeObjectURL(target.url)
      return current.filter((photo) => photo.id !== id)
    })
  }, [])

  const photoById = useCallback(
    (id: string | null) => (id ? photos.find((photo) => photo.id === id) : undefined),
    [photos],
  )

  const usedPhotoIds = useMemo(() => {
    const used = new Set<string>()
    for (const spread of history.present.spreads) {
      for (const slot of spread.slots) if (slot) used.add(slot)
    }
    return used
  }, [history.present.spreads])

  const value = useMemo<StudioValue>(
    () => ({
      templateId,
      template,
      selectTemplate,
      photos,
      addPhotos,
      removePhoto,
      book: history.present,
      dispatch: rawDispatch,
      canUndo: history.past.length > 0,
      canRedo: history.future.length > 0,
      photoById,
      usedPhotoIds,
    }),
    [
      templateId,
      template,
      selectTemplate,
      photos,
      addPhotos,
      removePhoto,
      history,
      photoById,
      usedPhotoIds,
    ],
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio() {
  const context = useContext(StudioContext)
  if (!context) throw new Error('useStudio must be used inside StudioProvider')
  return context
}
