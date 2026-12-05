import { useState } from 'react'
import { Gallery } from './components/Gallery'
import { Guestbook } from './components/Guestbook'
import { Intro } from './components/Intro'
import { SiteCredit } from './components/SiteCredit'
import type { SiteSection } from './components/SiteNav'
import { workshop } from './content/workshop'

export default function App() {
  const [view, setView] = useState<SiteSection>('home')

  const contentSection =
    view === 'home' || view === 'exhibition' || view === 'course' || view === 'teacher'
      ? view
      : null

  return (
    <main className="app">
      {contentSection ? (
        <Intro
          workshop={workshop}
          workCount={workshop.works.length}
          section={contentSection}
          onNavigate={setView}
        />
      ) : view === 'guestbook' ? (
        <Guestbook onNavigate={setView} />
      ) : (
        <Gallery workshop={workshop} onNavigate={setView} />
      )}
      <SiteCredit />
    </main>
  )
}
