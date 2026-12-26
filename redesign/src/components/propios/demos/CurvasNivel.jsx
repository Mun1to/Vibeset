import CurvasNivel from '../CurvasNivel'
import './demos.css'

// Encima va una frase, que es para lo que sirve un fondo así: dar relieve sin quitarle al
// texto el sitio. Y dice lo que pasa al tocarlo, porque a la vista no se adivina.
const FRASE = {
  es: 'El terreno sube por donde pasas',
  en: 'The ground rises wherever you go',
}

export default function DemoCurvasNivel({ values, compact, lang }) {
  return (
    <div className={`pd-marco${compact ? ' pd-compacto' : ''}`} style={{ padding: 0 }}>
      <CurvasNivel {...values}>
        <h3 style={{ margin: 0, fontSize: compact ? '1.05rem' : 'clamp(1.3rem, 3vw, 1.9rem)', fontWeight: 800, lineHeight: 1.2, maxWidth: '22ch', textWrap: 'balance' }}>
          {FRASE[lang]}
        </h3>
      </CurvasNivel>
    </div>
  )
}
