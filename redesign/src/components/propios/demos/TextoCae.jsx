import TextoCae from '../TextoCae'
import './demos.css'

// La frase es el titular real de la portada. Una frase de relleno no enseña cómo se reparten
// palabras de longitud desigual al apilarse, que es donde se nota si la física va bien.
const TEXTO = {
  es: 'Aprende a construir con agentes de IA y a saber si lo que te dan está bien',
  en: 'Learn to build with AI agents and tell if what they give you is any good',
}

export default function DemoTextoCae({ values, compact, lang }) {
  return (
    <div className={`pd-marco${compact ? ' pd-compacto' : ''}`} style={{ padding: compact ? '0.5rem' : '1rem' }}>
      <TextoCae
        {...values}
        texto={TEXTO[lang] ?? TEXTO.es}
        alto={compact ? 12.5 : values.alto}
        tamano={compact ? 1 : values.tamano}
        idioma={lang}
      />
    </div>
  )
}
