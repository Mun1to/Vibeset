import { Fragment } from 'react'
import Texto from '../Texto'
import { PORTADAS } from '../../data/portadas'
import { TROZOS } from '../../lib/trozos'

// Lo mismo que enseña cada trozo de `Trozos.jsx`, en el tamaño de un sello: una sola cosa de
// dentro y con la letra que se lee. Solo en el teléfono, y solo para mirar: lo que se pulsa es
// el renglón entero.
const FOTOS = import.meta.glob('../../assets/minis/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const Foto = ({ de }) => <img src={FOTOS[`../../assets/minis/${de}.webp`]} alt="" width="224" height="160" loading="lazy" decoding="async" />

const MINIS = {
  concepts: ({ lang }) => <Foto de={`concepto-${lang}`} />,
  components: ({ lang }) => PORTADAS[lang].preguntas[0].q,
  skills: () => <>/revisar-<wbr />responsive</>,
  resources: () => <Foto de="recurso" />,
  consejos: ({ lang }) => <span><Texto texto={TROZOS[lang].consejo.texto.split(/(?<=\.) /)[0]} /></span>,
  languages: ({ lang }) => TROZOS[lang].codigo.texto.split(' AS ')[0].split(/(?<=\()/).map((x) => <Fragment key={x}>{x}<wbr /></Fragment>),
}
const CLASE = { concepts: 'mn-foto', resources: 'mn-foto', skills: 'mn-codigo', languages: 'mn-codigo', consejos: 'cj-nota' }

export default function Mini({ de, lang }) {
  const Suyo = MINIS[de]
  return (
    <div data-demo aria-hidden="true" className={`mn ${CLASE[de] ?? ''}`} data-grupo={de === 'consejos' ? TROZOS[lang].consejo.grupo : undefined}>
      <Suyo lang={lang} />
    </div>
  )
}
