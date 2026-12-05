import { guestbookSeed } from '../content/guestbook'
import type { GuestbookEntry } from '../content/types'

const STORAGE_KEY = 'art-gallery.guestbook.v1'

function isEntry(value: unknown): value is GuestbookEntry {
  if (!value || typeof value !== 'object') return false
  const entry = value as Partial<GuestbookEntry>
  return (
    typeof entry.id === 'string' &&
    typeof entry.name === 'string' &&
    typeof entry.message === 'string' &&
    typeof entry.createdAt === 'string'
  )
}

function sortEntries(entries: GuestbookEntry[]) {
  return [...entries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

function readLocal(): GuestbookEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isEntry)
  } catch {
    return []
  }
}

function writeLocal(entries: GuestbookEntry[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

function mergeWithSeed(entries: GuestbookEntry[]) {
  const byId = new Map<string, GuestbookEntry>()
  for (const entry of guestbookSeed) byId.set(entry.id, entry)
  for (const entry of entries) byId.set(entry.id, entry)
  return sortEntries([...byId.values()])
}

async function parseEntriesResponse(response: Response): Promise<GuestbookEntry[]> {
  const data = (await response.json()) as { entries?: unknown; error?: string }
  if (!response.ok) {
    throw new Error(data.error || 'No se pudieron cargar los mensajes.')
  }
  if (!Array.isArray(data.entries)) {
    throw new Error('Respuesta inválida del libro de visitas.')
  }
  return sortEntries(data.entries.filter(isEntry))
}

/** Carga sincronizada desde el JSON compartido (API). Fallback local solo en dev/offline. */
export async function loadGuestbook(): Promise<GuestbookEntry[]> {
  try {
    const response = await fetch('/api/guestbook', { cache: 'no-store' })
    const entries = await parseEntriesResponse(response)
    writeLocal(entries)
    return entries
  } catch {
    return mergeWithSeed(readLocal())
  }
}

export async function addGuestbookEntry(input: {
  name: string
  message: string
}): Promise<{ entry: GuestbookEntry; entries: GuestbookEntry[] }> {
  const payload = {
    name: input.name.trim(),
    message: input.message.trim(),
  }

  try {
    const response = await fetch('/api/guestbook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = (await response.json()) as {
      entry?: unknown
      entries?: unknown
      error?: string
    }
    if (!response.ok) {
      throw new Error(data.error || 'No se pudo guardar el mensaje.')
    }
    if (!isEntry(data.entry) || !Array.isArray(data.entries)) {
      throw new Error('Respuesta inválida al guardar.')
    }
    const entries = sortEntries(data.entries.filter(isEntry))
    writeLocal(entries)
    return { entry: data.entry, entries }
  } catch (error) {
    // Solo en local/offline: guarda en este dispositivo para no perder el mensaje.
    if (import.meta.env.DEV) {
      const entry: GuestbookEntry = {
        id: `local-${crypto.randomUUID()}`,
        name: payload.name,
        message: payload.message,
        createdAt: new Date().toISOString(),
      }
      const entries = sortEntries([entry, ...readLocal()])
      writeLocal(entries)
      return { entry, entries: mergeWithSeed(entries) }
    }
    throw error instanceof Error
      ? error
      : new Error('No se pudo guardar el mensaje.')
  }
}
