import { BlobPreconditionFailedError, get, put } from '@vercel/blob'

type GuestbookEntry = {
  id: string
  name: string
  message: string
  createdAt: string
}

const PATH = 'guestbook.json'
const MAX_ENTRIES = 400
const MAX_NAME = 60
const MAX_MESSAGE = 420

const seed: GuestbookEntry[] = [
  {
    id: 'seed-1',
    name: 'Ana',
    message: 'Qué lindo recorrido. Se siente el taller en cada foto.',
    createdAt: '2026-11-08T18:20:00.000Z',
  },
  {
    id: 'seed-2',
    name: 'Diego R.',
    message: 'Me quedé un rato largo en el muro. Gracias por abrir la muestra.',
    createdAt: '2026-11-09T15:05:00.000Z',
  },
  {
    id: 'seed-3',
    name: 'Lucía',
    message: 'Las fotos de lo cercano me hicieron mirar distinto el camino a casa.',
    createdAt: '2026-11-10T21:40:00.000Z',
  },
]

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

function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  })
}

async function streamToText(stream: ReadableStream<Uint8Array>) {
  return new Response(stream).text()
}

async function readStore(): Promise<{
  entries: GuestbookEntry[]
  etag?: string
}> {
  const result = await get(PATH, { access: 'private', useCache: false })
  if (!result || result.statusCode !== 200 || !result.stream) {
    return { entries: sortEntries(seed) }
  }

  try {
    const raw = await streamToText(result.stream)
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return { entries: sortEntries(seed), etag: result.blob.etag }
    const entries = sortEntries(parsed.filter(isEntry))
    return {
      entries: entries.length > 0 ? entries : sortEntries(seed),
      etag: result.blob.etag,
    }
  } catch {
    return { entries: sortEntries(seed), etag: result.blob.etag }
  }
}

async function writeStore(entries: GuestbookEntry[], etag?: string) {
  return put(PATH, JSON.stringify(entries), {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
    ...(etag ? { ifMatch: etag } : {}),
  })
}

export async function GET() {
  try {
    const { entries, etag } = await readStore()
    if (!etag) {
      await writeStore(entries)
    }
    return json({ entries })
  } catch (error) {
    console.error('guestbook GET failed', error)
    return json({ error: 'No se pudieron cargar los mensajes.' }, 500)
  }
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Pedido inválido.' }, 400)
  }

  if (!body || typeof body !== 'object') {
    return json({ error: 'Pedido inválido.' }, 400)
  }

  const name = typeof (body as { name?: unknown }).name === 'string'
    ? (body as { name: string }).name.trim()
    : ''
  const message = typeof (body as { message?: unknown }).message === 'string'
    ? (body as { message: string }).message.trim()
    : ''

  if (name.length < 2 || name.length > MAX_NAME) {
    return json({ error: 'Escribí tu nombre.' }, 400)
  }
  if (message.length < 3 || message.length > MAX_MESSAGE) {
    return json({ error: 'Revisá el largo del mensaje.' }, 400)
  }

  const entry: GuestbookEntry = {
    id: `g-${crypto.randomUUID()}`,
    name,
    message,
    createdAt: new Date().toISOString(),
  }

  try {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const { entries, etag } = await readStore()
      const next = sortEntries([entry, ...entries]).slice(0, MAX_ENTRIES)
      try {
        await writeStore(next, etag)
        return json({ entry, entries: next }, 201)
      } catch (error) {
        if (error instanceof BlobPreconditionFailedError && attempt < 2) {
          continue
        }
        throw error
      }
    }
    return json({ error: 'No se pudo guardar. Probá de nuevo.' }, 409)
  } catch (error) {
    console.error('guestbook POST failed', error)
    return json({ error: 'No se pudo guardar el mensaje.' }, 500)
  }
}
