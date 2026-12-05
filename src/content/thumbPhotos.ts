import type { Work } from './types'

import andreaCano from '../assets/photos/thumbs/andrea-cano-01.jpg'
import cintiaUrquiza from '../assets/photos/thumbs/cintia-gabriela-urquiza-02.jpg'
import daianaAndrade from '../assets/photos/thumbs/daiana-andrade-03.jpg'
import deborahFonceca from '../assets/photos/thumbs/deborah-fonceca-04.jpg'
import gabrielaCisare from '../assets/photos/thumbs/gabriela-cisare-05.jpg'
import gisellaDesanto from '../assets/photos/thumbs/gisella-desanto-06.jpg'
import glendaPanont from '../assets/photos/thumbs/glenda-panont-07.jpg'
import lauraHirsfel from '../assets/photos/thumbs/laura-hirsfel-08.jpg'
import lucilaRamirez from '../assets/photos/thumbs/lucila-ramirez-09.jpg'
import marcelaAmarillo from '../assets/photos/thumbs/marcela-amarillo-10.jpg'
import marcelaContreras from '../assets/photos/thumbs/marcela-contreras-11.jpg'
import skayOuvina from '../assets/photos/thumbs/skay-ouvina-12.jpg'
import soffiaMoralez from '../assets/photos/thumbs/soffia-moralez-13.jpg'
import soledadCardarelli from '../assets/photos/thumbs/soledad-cardarelli-14.jpg'
import yonatanCordoba from '../assets/photos/thumbs/yonatan-cordoba-15.jpg'
import yulianaMora from '../assets/photos/thumbs/yuliana-mora-16.jpg'

const thumbById: Record<string, string> = {
  'andrea-cano-1': andreaCano,
  'cintia-gabriela-urquiza-1': cintiaUrquiza,
  'daiana-andrade-1': daianaAndrade,
  'deborah-fonceca-1': deborahFonceca,
  'gabriela-cisare-1': gabrielaCisare,
  'gisella-desanto-1': gisellaDesanto,
  'glenda-panont-1': glendaPanont,
  'laura-hirsfel-1': lauraHirsfel,
  'lucila-ramirez-1': lucilaRamirez,
  'marcela-amarillo-1': marcelaAmarillo,
  'marcela-contreras-1': marcelaContreras,
  'skay-ouvina-1': skayOuvina,
  'soffia-moralez-1': soffiaMoralez,
  'soledad-cardarelli-1': soledadCardarelli,
  'yonatan-cordoba-1': yonatanCordoba,
  'yuliana-mora-1': yulianaMora,
}

/** Miniaturas livianas para el muro. */
export function thumbPhoto(work: Work) {
  return thumbById[work.id] ?? work.image
}
