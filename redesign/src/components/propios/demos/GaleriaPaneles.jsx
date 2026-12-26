import GaleriaPaneles from '../GaleriaPaneles'
import './demos.css'

// Cinco fotos, que es para lo que se usa casi siempre. Van con la demo y no con la pieza: a
// quien se la lleva le toca poner las suyas (o ninguna, que también se sostiene), y así la
// galería no pide imágenes a la web de nadie.
const FOTOS = import.meta.glob('../../../assets/galeria/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const fotoDe = (nombre) => FOTOS[`../../../assets/galeria/${nombre}.webp`]

const TEXTO = {
  es: {
    rotulo: 'Fotos de un viaje',
    fotos: {
      valle: ['El valle', 'Una carretera entre las montañas.'],
      cascada: ['La cascada', 'Se oye antes de verla.'],
      canal: ['El canal', 'Casas con los pies en el agua.'],
      prado: ['El prado', 'La última luz del día.'],
      fiordo: ['El fiordo', 'El mar, muy abajo.'],
    },
  },
  en: {
    rotulo: 'Photos from a trip',
    fotos: {
      valle: ['The valley', 'A road between the hills.'],
      cascada: ['The waterfall', 'You hear it before you see it.'],
      canal: ['The canal', 'Houses with their feet in the water.'],
      prado: ['The meadow', 'The last light of the day.'],
      fiordo: ['The fjord', 'The sea, a long way down.'],
    },
  },
}

export default function DemoGaleriaPaneles({ values, compact, lang }) {
  const tx = TEXTO[lang] ?? TEXTO.es
  const paneles = Object.entries(tx.fotos).map(([id, [etiqueta, detalle]]) => ({ id, etiqueta, detalle, imagen: fotoDe(id) }))

  return (
    <div className={`pd-marco${compact ? ' pd-compacto' : ''}`} style={compact ? { padding: 0 } : undefined}>
      <GaleriaPaneles
        {...values}
        paneles={paneles}
        inicial={1}
        rotulo={tx.rotulo}
        style={compact ? { height: '100%' } : undefined}
      />
    </div>
  )
}
