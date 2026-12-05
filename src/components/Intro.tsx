import type { Workshop } from '../content/types'
import { SiteNav, type SiteSection } from './SiteNav'

type Props = {
  workshop: Workshop
  workCount: number
  section: Extract<SiteSection, 'home' | 'exhibition' | 'course' | 'teacher'>
  onNavigate: (section: SiteSection) => void
}

export function Intro({ workshop, workCount, section, onNavigate }: Props) {
  const placeLine = [workshop.period, workshop.place].filter(Boolean).join(' · ')

  return (
    <section
      className={['intro', section === 'home' ? 'intro--home' : 'intro--page']
        .filter(Boolean)
        .join(' ')}
      aria-label="Esencia Merlo"
    >
      <SiteNav current={section} onNavigate={onNavigate} />

      {section === 'home' ? (
        <div className="intro__hero">
          {placeLine ? <p className="intro__year">{placeLine}</p> : null}
          <h1 className="intro__title">{workshop.title}</h1>
          {workshop.subtitle ? (
            <p className="intro__subtitle">{workshop.subtitle}</p>
          ) : null}
          {workshop.kind ? <p className="intro__kind">{workshop.kind}</p> : null}
          <p className="intro__concept">{workshop.concept}</p>
          <div className="intro__actions">
            <button type="button" className="btn" onClick={() => onNavigate('gallery')}>
              Ver la muestra
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => onNavigate('guestbook')}
            >
              Libro de visitas
            </button>
            <p className="intro__meta">{workCount} obras</p>
          </div>
        </div>
      ) : null}

      {section === 'exhibition' && workshop.presentation?.length ? (
        <div className="intro__page">
          <p className="intro__block-kicker">Presentación</p>
          <h1 className="intro__page-title">La exposición</h1>
          {workshop.presentation.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="intro__block-text">
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      {section === 'course' && workshop.course?.length ? (
        <div className="intro__page">
          <p className="intro__block-kicker">El curso</p>
          <h1 className="intro__page-title">
            {workshop.courseTitle ?? 'Curso de Fotografía'}
          </h1>
          {workshop.course.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="intro__block-text">
              {paragraph}
            </p>
          ))}
          <dl className="intro__facts">
            {workshop.teacher ? (
              <div className="intro__fact">
                <dt>Formadora</dt>
                <dd>
                  {workshop.teacher}
                  {workshop.teacherRole ? ` – ${workshop.teacherRole}` : ''}
                </dd>
              </div>
            ) : null}
            {workshop.venue ? (
              <div className="intro__fact">
                <dt>Sede</dt>
                <dd>{workshop.venue}</dd>
              </div>
            ) : null}
            {workshop.period ? (
              <div className="intro__fact">
                <dt>Período</dt>
                <dd>{workshop.period}</dd>
              </div>
            ) : null}
            {workshop.endorsement ? (
              <div className="intro__fact">
                <dt>Aval</dt>
                <dd>{workshop.endorsement}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      ) : null}

      {section === 'teacher' && workshop.teacher ? (
        <div className="intro__page">
          <p className="intro__block-kicker">Formadora</p>
          <h1 className="intro__page-title">Sobre la formadora</h1>
          <p className="intro__teacher-name">{workshop.teacher}</p>
          {workshop.teacherRole ? (
            <p className="intro__teacher-role-line">{workshop.teacherRole}.</p>
          ) : null}
          {workshop.teacherBio ? (
            <p className="intro__block-text">{workshop.teacherBio}</p>
          ) : null}
          <ul className="intro__contacts">
            {workshop.teacherInstagram ? (
              <li>
                <a
                  href={`https://instagram.com/${workshop.teacherInstagram}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram @{workshop.teacherInstagram}
                </a>
              </li>
            ) : null}
            {workshop.teacherWhatsapp ? (
              <li>
                <a
                  href={`https://wa.me/54${workshop.teacherWhatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp {workshop.teacherWhatsapp.replace(/(\d{4})(\d+)/, '$1 $2')}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}

    </section>
  )
}
