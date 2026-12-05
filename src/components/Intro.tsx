import type { Workshop } from '../content/types'

type Props = {
  workshop: Workshop
  workCount: number
  onEnter: () => void
  onGuestbook: () => void
}

export function Intro({ workshop, workCount, onEnter, onGuestbook }: Props) {
  const placeLine = [workshop.period, workshop.place].filter(Boolean).join(' · ')

  return (
    <section className="intro" aria-label="Presentación de la exposición">
      <div className="intro__atmosphere" aria-hidden="true" />

      <div className="intro__hero">
        {placeLine ? <p className="intro__year">{placeLine}</p> : null}
        <h1 className="intro__title">{workshop.title}</h1>
        {workshop.subtitle ? (
          <p className="intro__subtitle">{workshop.subtitle}</p>
        ) : null}
        {workshop.kind ? <p className="intro__kind">{workshop.kind}</p> : null}
        <p className="intro__concept">{workshop.concept}</p>
        <div className="intro__actions">
          <button type="button" className="btn" onClick={onEnter}>
            Ver la muestra
          </button>
          <button type="button" className="btn btn--ghost" onClick={onGuestbook}>
            Libro de visitas
          </button>
          <p className="intro__meta">{workCount} obras</p>
        </div>
      </div>

      <div className="intro__body">
        {workshop.presentation?.length ? (
          <section className="intro__block" aria-labelledby="intro-presentation">
            <p className="intro__block-kicker">Presentación</p>
            <h2 id="intro-presentation" className="intro__block-title">
              La exposición
            </h2>
            {workshop.presentation.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="intro__block-text">
                {paragraph}
              </p>
            ))}
          </section>
        ) : null}

        {workshop.course?.length ? (
          <section className="intro__block" aria-labelledby="intro-course">
            <p className="intro__block-kicker">El curso</p>
            <h2 id="intro-course" className="intro__block-title">
              {workshop.courseTitle ?? 'Curso de Fotografía'}
            </h2>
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
          </section>
        ) : null}

        {workshop.teacher ? (
          <section className="intro__block" aria-labelledby="intro-teacher">
            <p className="intro__block-kicker">Formadora</p>
            <h2 id="intro-teacher" className="intro__block-title">
              Sobre la formadora
            </h2>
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
          </section>
        ) : null}
      </div>

      <p className="site-credit site-credit--flow">
        diseño y desarrollo <span className="site-credit__brand">+Silber</span>
        <span className="site-credit__sep">|</span>
        Gustavo Silber
      </p>
    </section>
  )
}
