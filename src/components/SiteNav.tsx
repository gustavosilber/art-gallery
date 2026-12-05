import type { ReactNode } from 'react'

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
  return (
    <header className="site-nav">
      <nav className="site-nav__list" aria-label="Secciones del sitio">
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
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          )
        })}
      </nav>
      {trailing ? <div className="site-nav__trailing">{trailing}</div> : null}
    </header>
  )
}
