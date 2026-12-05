import type { Work } from './types'

import andreaCano from '../assets/photos/andrea-cano-01.jpg'
import cintiaUrquiza from '../assets/photos/cintia-gabriela-urquiza-02.jpg'
import daianaAndrade from '../assets/photos/daiana-andrade-03.jpg'
import deborahFonceca from '../assets/photos/deborah-fonceca-04.jpg'
import gabrielaCisare from '../assets/photos/gabriela-cisare-05.jpg'
import gisellaDesanto from '../assets/photos/gisella-desanto-06.jpg'
import glendaPanont from '../assets/photos/glenda-panont-07.jpg'
import lauraHirsfel from '../assets/photos/laura-hirsfel-08.jpg'
import lucilaRamirez from '../assets/photos/lucila-ramirez-09.jpg'
import marcelaAmarillo from '../assets/photos/marcela-amarillo-10.jpg'
import marcelaContreras from '../assets/photos/marcela-contreras-11.jpg'
import skayOuvina from '../assets/photos/skay-ouvina-12.jpg'
import soffiaMoralez from '../assets/photos/soffia-moralez-13.jpg'
import soledadCardarelli from '../assets/photos/soledad-cardarelli-14.jpg'
import yonatanCordoba from '../assets/photos/yonatan-cordoba-15.jpg'
import yulianaMora from '../assets/photos/yuliana-mora-16.jpg'

/**
 * Versiones limpias solo para mostrar en el sitio.
 * Las rutas públicas en `work.image` (/photos/final/...) llevan marca de agua.
 */
const displayById: Record<string, string> = {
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

export function displayPhoto(work: Work) {
  return displayById[work.id] ?? work.image
}
