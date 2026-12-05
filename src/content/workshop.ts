import type { Work, Workshop } from './types'

/**
 * Única fuente de contenido del sitio.
 * 1. Editá este archivo
 * 2. Tirás las fotos en /public/photos/final/
 * 3. Listo
 */
const works: Work[] = [
  {
    id: 'andrea-cano-1',
    student: 'Andrea Cano',
    title: 'Buscando un símbolo de paz',
    image: '/photos/final/andrea-cano-01.jpg',
    order: 1,
    orientation: 'landscape',
  },
  {
    id: 'cintia-gabriela-urquiza-1',
    student: 'Cintia Gabriela Urquiza',
    title: 'El corredor del poeta',
    image: '/photos/final/cintia-gabriela-urquiza-02.jpg',
    order: 2,
    orientation: 'portrait',
  },
  {
    id: 'daiana-andrade-1',
    student: 'Daiana Andrade',
    title: 'Entre gigantes de piedra',
    image: '/photos/final/daiana-andrade-03.jpg',
    order: 3,
    orientation: 'portrait',
  },
  {
    id: 'deborah-fonceca-1',
    student: 'Deborah Fonceca',
    title: 'Centinela de atardecer',
    image: '/photos/final/deborah-fonceca-04.jpg',
    order: 4,
    orientation: 'landscape',
  },
  {
    id: 'gabriela-cisare-1',
    student: 'Gabriela Cisare',
    title: 'Silueta de un instante',
    image: '/photos/final/gabriela-cisare-05.jpg',
    order: 5,
    orientation: 'portrait',
  },
  {
    id: 'gisella-desanto-1',
    student: 'Gisella Desanto',
    title: 'Nostalgia',
    image: '/photos/final/gisella-desanto-06.jpg',
    order: 6,
    orientation: 'landscape',
  },
  {
    id: 'glenda-panont-1',
    student: 'Glenda Panont',
    title: 'Siempre',
    image: '/photos/final/glenda-panont-07.jpg',
    order: 7,
    orientation: 'portrait',
  },
  {
    id: 'laura-hirsfel-1',
    student: 'Laura Hirsfel',
    title: 'Instante',
    image: '/photos/final/laura-hirsfel-08.jpg',
    order: 8,
    orientation: 'portrait',
  },
  {
    id: 'lucila-ramirez-1',
    student: 'Lucila Ramirez',
    title: 'Caricia fugaz',
    image: '/photos/final/lucila-ramirez-09.jpg',
    order: 9,
    orientation: 'landscape',
  },
  {
    id: 'marcela-amarillo-1',
    student: 'Marcela Amarillo',
    title: 'Creación serrana',
    image: '/photos/final/marcela-amarillo-10.jpg',
    order: 10,
    orientation: 'portrait',
  },
  {
    id: 'marcela-contreras-1',
    student: 'Marcela Contreras',
    title: 'Reencuentro',
    image: '/photos/final/marcela-contreras-11.jpg',
    order: 11,
    orientation: 'portrait',
  },
  {
    id: 'skay-ouvina-1',
    student: 'Skay Ouviña',
    title: 'Madurar',
    image: '/photos/final/skay-ouvina-12.jpg',
    order: 12,
    orientation: 'landscape',
  },
  {
    id: 'soffia-moralez-1',
    student: 'Soffia Moralez',
    title: 'Un legado entre manos',
    image: '/photos/final/soffia-moralez-13.jpg',
    order: 13,
    orientation: 'portrait',
  },
  {
    id: 'soledad-cardarelli-1',
    student: 'Soledad Cardarelli',
    title: 'Testigo de otros tiempos',
    image: '/photos/final/soledad-cardarelli-14.jpg',
    order: 14,
    orientation: 'portrait',
  },
  {
    id: 'yonatan-cordoba-1',
    student: 'Yonatan Córdoba',
    title: 'Silencio de altura',
    image: '/photos/final/yonatan-cordoba-15.jpg',
    order: 15,
    orientation: 'landscape',
  },
  {
    id: 'yuliana-mora-1',
    student: 'Yuliana Mora',
    title: 'Mburucuyá, flor de hilos',
    image: '/photos/final/yuliana-mora-16.jpg',
    order: 16,
    orientation: 'portrait',
  },
]

export const workshop: Workshop = {
  title: 'Taller de Fotografía',
  subtitle: 'Apuntes de lo cercano',
  year: 2026,
  teacher: 'Gimena Yahari',
  teacherRole: 'Fotógrafa',
  concept:
    'Dieciséis miradas sobre lo cercano: paisajes, detalles y encuentros del camino. Esta muestra digital acompaña la exposición impresa del taller.',
  works,
}
