import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

export type SiteSection =
  | 'home'
  | 'exhibition'
  | 'course'
  | 'teacher'
  | 'gallery'
  | 'guestbook'

type Props = {
  current: SiteSection
  onNavigate: (section: SiteSection) => void
  /** Extra action on the right, e.g. Muro in the carousel */
  trailing?: ReactNode
}

const items: { id: SiteSection; label: string }[] = [
  { id: 'home', label: 'Inicio' },
  { id: 'exhibition', label: 'Exposición' },
  { id: 'course', label: 'Curso' },
  { id: 'teacher', label: 'Formadora' },
  { id: 'gallery', label: 'Muestra' },
  { id: 'guestbook', label: 'Visitas' },
]

export function SiteNav({ current, onNavigate, trailing }: Props) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLElement>(null)
  const currentLabel = items.find((item) => item.id === current)?.label ?? 'Menú'

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointer = (event: MouseEvent | TouchEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (!rootRef.current?.contains(target)) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onPointer)
    window.addEventListener('touchstart', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onPointer)
      window.removeEventListener('touchstart', onPointer)
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [current])

  const go = (section: SiteSection) => {
    setOpen(false)
    onNavigate(section)
  }

  return (
    <header
      ref={rootRef}
      className={['site-nav', open ? 'is-open' : ''].filter(Boolean).join(' ')}
    >
      <div className="site-nav__bar">
        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="site-nav__burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="site-nav__toggle-label">{currentLabel}</span>
        </button>

        <nav className="site-nav__list site-nav__list--desktop" aria-label="Secciones del sitio">
          {items.map((item) => {
            const active = item.id === current
            return (
              <button
                key={item.id}
                type="button"
                className={['ghost', 'site-nav__item', active ? 'is-active' : '']
                  .filter(Boolean)
                  .join(' ')}
                aria-current={active ? 'page' : undefined}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {trailing ? <div className="site-nav__trailing">{trailing}</div> : null}
      </div>

      <nav
        id={panelId}
        className="site-nav__panel"
        aria-label="Secciones del sitio"
        hidden={!open}
      >
        {items.map((item) => {
          const active = item.id === current
          return (
            <button
              key={item.id}
              type="button"
              className={['site-nav__panel-item', active ? 'is-active' : '']
                .filter(Boolean)
                .join(' ')}
              aria-current={active ? 'page' : undefined}
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          )
        })}
      </nav>
    </header>
  )
}
