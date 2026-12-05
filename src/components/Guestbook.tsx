import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { addGuestbookEntry, loadGuestbook } from '../lib/guestbookStore'
import type { GuestbookEntry } from '../content/types'
import { SiteNav, type SiteSection } from './SiteNav'

type Props = {
  onNavigate: (section: SiteSection) => void
}

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat('es-AR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return ''
  }
}

export function Guestbook({ onNavigate }: Props) {
  const [entries, setEntries] = useState<GuestbookEntry[]>([])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const next = await loadGuestbook()
        if (!cancelled) setEntries(next)
      } catch {
        if (!cancelled) setError('No se pudieron cargar los mensajes.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const countLabel = useMemo(() => {
    if (loading) return 'Cargando…'
    const n = entries.length
    return n === 1 ? '1 mensaje' : `${n} mensajes`
  }, [entries.length, loading])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextName = name.trim()
    const nextMessage = message.trim()

    if (nextName.length < 2) {
      setError('Escribí tu nombre.')
      return
    }
    if (nextMessage.length < 3) {
      setError('Escribí un mensaje un poco más largo.')
      return
    }
    if (nextMessage.length > 420) {
      setError('El mensaje es demasiado largo.')
      return
    }

    setSaving(true)
    setError('')
    try {
      const { entries: nextEntries } = await addGuestbookEntry({
        name: nextName,
        message: nextMessage,
      })
      setEntries(nextEntries)
      setName('')
      setMessage('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el mensaje.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="guestbook" aria-label="Libro de visitas">
      <SiteNav
        current="guestbook"
        onNavigate={onNavigate}
        trailing={<p className="guestbook__count">{countLabel}</p>}
      />

      <div className="guestbook__frame">
        <p className="guestbook__kicker">Libro de visitas</p>
        <h1 className="guestbook__title">Dejá tu huella</h1>
        <p className="guestbook__lead">
          Dejá un saludo o contá qué te llegó de Esencia Merlo.
        </p>

        <form className="guestbook__form" onSubmit={onSubmit}>
          <label className="guestbook__field">
            <span className="guestbook__label">Nombre</span>
            <input
              className="guestbook__input"
              name="name"
              autoComplete="nickname"
              maxLength={60}
              value={name}
              disabled={saving}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <label className="guestbook__field">
            <span className="guestbook__label">Mensaje</span>
            <textarea
              className="guestbook__textarea"
              name="message"
              rows={4}
              maxLength={420}
              value={message}
              disabled={saving}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>

          <div className="guestbook__form-foot">
            <button type="submit" className="btn" disabled={saving || loading}>
              {saving ? 'Guardando…' : 'Firmar'}
            </button>
            {error ? <p className="guestbook__error">{error}</p> : null}
          </div>
        </form>

        <ul className="guestbook__list">
          {entries.map((entry) => (
            <li key={entry.id} className="guestbook__entry">
              <div className="guestbook__entry-head">
                <h2 className="guestbook__name">{entry.name}</h2>
                <time className="guestbook__date" dateTime={entry.createdAt}>
                  {formatDate(entry.createdAt)}
                </time>
              </div>
              <p className="guestbook__message">{entry.message}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
