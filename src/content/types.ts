export type Work = {
  id: string
  student: string
  title?: string
  /** Ruta bajo /public, ej. /photos/final/ana-01.jpg */
  image: string
  /** Orden de colgado en el tendedero / recorrido */
  order: number
  /** Orientación del print en el muro */
  orientation?: 'portrait' | 'landscape'
}

export type Workshop = {
  title: string
  year: number
  /** Frase corta para el hero */
  concept: string
  subtitle?: string
  /** Ej. "Exposición fotográfica colectiva" */
  kind?: string
  period?: string
  place?: string
  venue?: string
  endorsement?: string
  courseTitle?: string
  /** Texto largo de presentación de la exposición */
  presentation?: string[]
  /** Texto sobre el curso */
  course?: string[]
  teacher?: string
  teacherRole?: string
  teacherBio?: string
  teacherInstagram?: string
  teacherWhatsapp?: string
  works: Work[]
}

export type GuestbookEntry = {
  id: string
  name: string
  message: string
  createdAt: string
}
