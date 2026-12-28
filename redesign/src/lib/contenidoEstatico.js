// El contenido del sitio, escrito en HTML plano dentro de cada dirección.
//
// SOLO lo usa el build (`prerenderMeta` en vite.config.js). No lo importa nada
// de la aplicación, así que no entra en el bundle que descarga el visitante.
//
// Por qué existe. Hasta el 2026-08-17 el HTML servido era la cabecera y
// `<div id="root"></div>`: 4 KB sin una sola palabra del catálogo. Los robots
// que dibujan la vista previa de un enlace ya tenían lo suyo con el meta
// cocinado, pero los que RESPONDEN preguntas (Claude, ChatGPT, Perplexity) no
// ejecutan JavaScript: entraban en `/languages/python` y no encontraban ni el
// nombre de Python. Google sí renderiza, pero tarde y con menos peso.
//
// No es cloaking, y la diferencia importa: esto dice exactamente lo mismo que
// ve una persona, sacado de los mismos archivos de `data/`. Si algún día dijera
// otra cosa, sería motivo de penalización y estaría bien merecida.
//
// Se escribe en un nodo aparte (`#pre`), no dentro de `#root`, y `main.jsx` lo
// borra justo antes de montar React. Aparece pintado mientras el bundle carga,
// que es mejor que la pantalla en blanco que había antes.

import { LANGUAGES } from '../data/languages.js'
import { PRIMERAS, RESOURCES } from '../data/resources.js'
import { DIEZ, PEDIDO, pedidoDe } from '../data/diezLenguajes.js'
import { CONCEPTS } from '../data/concepts.js'
import { CONCEPT_EXAMPLES } from '../data/conceptExamples.js'
import { CONCEPT_EXAMPLES_EN } from '../data/conceptExamplesEn.js'
import { FICHAS_CONCEPTO } from '../data/conceptosFicha.js'
import { COMPONENT_ITEMS, COMPONENT_GROUPS, nombreDe, formatoKb, originalDe, etiquetasDe } from '../data/components.js'
import { MERCADO, SKILL_ITEMS, skillFile, skillPath } from '../data/skills.js'
import { EJEMPLOS_SKILL } from '../data/skillsEjemplo.js'
import { CONSEJOS, CONSEJO_GRUPOS } from '../data/consejos.js'
import { trozosDe } from './marcado.js'
import { NIVELES, PASOS } from '../data/guia.js'
import { ENCARGOS } from '../data/encargos.js'
import { GLOSARIO } from '../data/glosario.js'
import { CASOS } from '../data/casos.js'
import { mensajeFalta, peticionEntera } from './encargo.js'
import { REVISADOS, cuesta } from './dinero.js'
import { fechaLarga } from './fecha.js'
import { AUTOR, PROMESAS } from '../data/quien.js'
import { gruposDelPie } from './pie.js'
import { vecinasDe } from './vecinas.js'
import { rutaDe, slugClave, slugConcepto, slugLenguaje } from './rutas.js'

const SECCIONES = ['languages', 'resources', 'concepts', 'components', 'skills', 'consejos']

const esc = (s) => String(s ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

const a = (href, texto) => `<a href="${esc(href)}">${esc(texto)}</a>`
const p = (texto) => (texto ? `<p>${esc(texto)}</p>` : '')
const ul = (lineas) => (lineas.length ? `<ul>${lineas.map((l) => `<li>${l}</li>`).join('')}</ul>` : '')
const nota = (texto) => (texto ? ` <span class="sec">${esc(texto)}</span>` : '')

// Los campos largos de una ficha vienen unas veces como lista y otras como
// frase suelta. Se pinta lo que haya en vez de asumir una forma.
const bloque = (titulo, valor) => {
  if (!valor || (Array.isArray(valor) && !valor.length)) return ''
  const cuerpo = Array.isArray(valor) ? ul(valor.map(esc)) : p(valor)
  return `<h2>${esc(titulo)}</h2>${cuerpo}`
}

// El texto de un consejo y el de la guía llevan **negrita** y `código`: se
// reutiliza el mismo troceador que usan en pantalla, para que digan lo mismo.
const marcadoHtml = (texto) => trozosDe(texto).map((t) =>
  t.tipo === 'fuerte' ? `<b>${esc(t.texto)}</b>`
    : t.tipo === 'codigo' ? `<code>${esc(t.texto)}</code>`
    : esc(t.texto)).join('')

function cabecera(t, vista, lang) {
  const enlaces = ['guia', ...SECCIONES]
    .filter((s) => s !== vista)
    .map((s) => a(rutaDe(s, null, lang), t.nav[s]))
  return `<header>${a(rutaDe('home', null, lang), 'Vibeset')}${ul(enlaces)}</header>`
}

const pie = (t, lang) =>
  `<footer>${p(t.pieGratis)}${gruposDelPie(t, lang).map(({ nombre, enlaces }) =>
    `<h2>${esc(nombre)}</h2>${ul(enlaces.map(([texto, url]) => a(url, texto)))}`).join('')}</footer>`

// ---------------------------------------------------------------- las vistas

const home = (t, lang) => `
  <h1>Vibeset</h1>
  ${p(`${t.heroTitle1} ${t.heroTitle2}`)}
  ${p(t.heroSub)}
  ${ul([
    a(rutaDe('languages', null, lang), t.nav.languages) + nota(t.langsSub(LANGUAGES.length)),
    a(rutaDe('resources', null, lang), t.nav.resources) + nota(t.resSub),
    a(rutaDe('concepts', null, lang), t.nav.concepts) + nota(t.conceptsSub),
    a(rutaDe('components', null, lang), t.nav.components) + nota(t.compSub),
    a(rutaDe('skills', null, lang), t.nav.skills) + nota(t.skillsSub),
    a(rutaDe('consejos', null, lang), t.nav.consejos) + nota(t.consejosSub),
  ])}`

const listaLenguajes = (t, lang) => `
  <h1>${esc(t.gridTitle)}</h1>
  ${p(t.diezSub)}
  ${p(t.diezQuien(PEDIDO.modelos.join(t.y), fechaLarga(PEDIDO.fecha, lang)))}
  ${DIEZ.map((d) => `<h2>${a(rutaDe('languages', slugLenguaje(d.nombre), lang), d.nombre)}</h2>
  ${p(d.sirve[lang])}<pre><code>${esc(d.codigo[lang].texto)}</code></pre><p>${marcadoHtml(d.revisa[lang])} ${esc(t.diezVeces(d.veces[lang]))}</p>`).join('')}
  <h2>${esc(t.diezResto(LANGUAGES.length - DIEZ.length))}</h2>
  ${ul(LANGUAGES.map((l) =>
    a(rutaDe('languages', slugLenguaje(l.name), lang), l.name) + nota(l[lang]?.desc)))}`

const fichaLenguaje = (l, t, lang) => {
  const d = l[lang] ?? l.es
  return `
  <h1>${esc(l.name)}</h1>
  ${p(d.fullDesc || d.desc)}
  ${ul([
    l.creator ? `${esc(t.creador)}: ${esc(l.creator)}` : '',
    l.year ? esc(t.aparicion(l.year)) : '',
    d.paradigm ? `${esc(t.paradigma)}: ${esc(d.paradigm)}` : '',
    l.extensions?.length ? `${esc(t.extensiones)}: ${esc(l.extensions.join(', '))}` : '',
  ].filter(Boolean))}
  ${bloque(t.usos, d.uses)}
  ${bloque(t.ventajas, d.pros)}
  ${bloque(t.desventajas, d.cons)}
  ${l.eco?.length ? bloque(t.ecosistema, l.eco) : ''}
  ${l.example ? `<h2>${esc(t.conceptExample)}</h2><pre><code>${esc(l.example)}</code></pre>` : ''}
  ${alPedirlo(DIEZ.find((x) => x.nombre === l.name), t, lang)}
  ${vecinas(vecinasDe(LANGUAGES, l, 'categories').map((x) => a(rutaDe('languages', slugLenguaje(x.name), lang), x.name)), t)}`
}

const vecinas = (enlaces, t) => (enlaces.length ? `<h2>${esc(t.cercaTitulo)}</h2>${ul(enlaces)}` : '')

const alPedirlo = (d, t, lang) => (d ? `
  <h2>${esc(t.diezFicha)}</h2><p>${marcadoHtml(d.revisa[lang])}</p>
  ${p(`${t.diezVeces(d.veces[lang])} ${t.diezFichaQuien(PEDIDO.modelos.join(t.y), fechaLarga(PEDIDO.fecha, lang))}`)}
  <blockquote>${esc(pedidoDe(d, lang))}</blockquote><pre><code>${esc(d.codigo[lang].texto)}</code></pre>` : '')

const listaRecursos = (t, lang) => `
  <h1>${esc(t.resTitle)}</h1>
  ${p(`${t.resSub} ${t.resMirado(fechaLarga(REVISADOS, lang))}`)}
  <h2>${esc(t.resPrimeras)}</h2>${ul(PRIMERAS.map((x) => `${esc(x.web)}: ${esc(x[lang])}`))}
  ${RESOURCES.map((g) => `<h2>${esc(g.label[lang])}</h2>${ul(g.items.map((i) =>
    `${a(i.url, i.name)}${nota(i[lang])} ${esc(cuesta(i, lang))}.`))}`).join('')}`

const listaConceptos = (t, lang) => `
  <h1>${esc(t.conceptsTitle)}</h1>
  ${p(t.conceptsSub)}
  ${CONCEPTS.map((g) => `<h2>${esc(g.label[lang])}</h2>${ul(g.items.map((i) => {
    const d = i[lang] ?? i.es
    // El «visto en» entra en el HTML plano igual que el resto: es contenido, y
    // encima el más citable de la ficha. Un robot que responde «¿qué webs usan
    // scroll-driven animations?» necesita leer esto sin ejecutar JavaScript.
    const visto = i.vistoEn
      ? ` ${esc(t.vistoEn)}: ${a(i.vistoEn.url, i.vistoEn.sitio)}, ${esc(i.vistoEn[lang])}.`
      : ''
    // Y el prompt igual, por el mismo motivo y con más razón: es la parte de la
    // ficha que alguien va a querer copiar tal cual, y quien pregunta «cómo le
    // pido a mi agente un scroll horizontal» está preguntando exactamente esto.
    const pedir = i.prompt?.[lang] ? ` ${esc(t.conceptPrompt)}: ${esc(i.prompt[lang])}` : ''
    return `${a(rutaDe('concepts', slugConcepto(i), lang), nombreDe(i, lang))}${nota((lang === 'en' && i.tagEn) || i.tag)}${d?.what ? ` ${esc(d.what)}` : ''}${d?.use ? ` ${esc(d.use)}` : ''}${visto}${pedir}`
  }))}`).join('')}`

// Los conceptos por su dirección, para resolver los enlaces entre fichas.
const CONCEPTO = Object.fromEntries(CONCEPTS.flatMap((g) => g.items).map((c) => [slugConcepto(c), c]))
const enlaceConcepto = (slug, lang) => a(rutaDe('concepts', slug, lang), nombreDe(CONCEPTO[slug], lang))

// Las casillas de la pantalla, aquí como lista: el orden importa y lo que solo se
// puede hacer en un ordenador lo dice igual.
const comprobaciones = (pasos, t, lang) => `<ol>${pasos.map((c) =>
  `<li>${esc(c[lang])}${c.solo === 'ordenador' ? nota(`(${t.compruebaSolo})`) : ''}</li>`).join('')}</ol>`

const fichaConcepto = (c, t, lang) => {
  const slug = slugConcepto(c)
  const extra = FICHAS_CONCEPTO[slug]
  const codigo = (lang === 'en' ? CONCEPT_EXAMPLES_EN : CONCEPT_EXAMPLES)[c.name] ?? []
  const piezas = COMPONENT_ITEMS.filter((x) => extra.piezas.includes(x.key))
  return `
  <h1>${esc(nombreDe(c, lang))}</h1>
  ${p(c[lang].what)}
  <h2>${esc(t.agenteCopiar)}</h2>${p(c.prompt[lang])}
  <h2>${esc(t.compruebaTitulo)}</h2>${comprobaciones(extra.comprueba, t, lang)}
  <h2>${esc(t.fallaTitulo)}</h2><p>${marcadoHtml(extra.falla[lang])}</p>
  <h2>${esc(t.funcionaTitulo)}</h2><p>${marcadoHtml(extra.como[lang])}</p>
  <p><b>${esc(t.conceptUse)}.</b> ${esc(c[lang].use)}</p>
  ${codigo.map(([, texto]) => `<pre><code>${esc(texto)}</code></pre>`).join('')}
  ${c.vistoEn ? `<p>${esc(t.vistoEn)}: ${a(c.vistoEn.url, c.vistoEn.sitio)}, ${esc(c.vistoEn[lang])}.</p>` : ''}
  <h2>${esc(t.sigueTitulo)}</h2>
  <p>${enlaceConcepto(extra.sigue, lang)}${nota(CONCEPTO[extra.sigue][lang].what)}</p>
  <h2>${esc(t.cercaTitulo)}</h2>${ul(extra.cerca.map((s) => enlaceConcepto(s, lang)))}
  ${piezas.length ? `<h2>${esc(t.piezasTitulo)}</h2>${ul(piezas.map((x) =>
    a(rutaDe('components', slugClave(x.key), lang), nombreDe(x, lang))))}` : ''}`
}

const listaComponentes = (t, lang) => `
  <h1>${esc(t.compTitle)}</h1>
  ${p(t.compSub)}
  ${COMPONENT_GROUPS.map((g) => {
    const items = COMPONENT_ITEMS.filter((c) => c.group === g.key)
    if (!items.length) return ''
    return `<h2>${esc(g.label[lang])}</h2>${ul(items.map((c) =>
      a(rutaDe('components', slugClave(c.key), lang), nombreDe(c, lang)) + nota(c.tag?.[lang])))}`
  }).join('')}`

// La ficha de referencia (análisis sin demo ni código) entra entera en el HTML
// plano: su texto ES el contenido, y el prompt es lo más citable de la ficha.
const analisisReferencia = (c, t, lang) => `
  ${p(t.compRefAviso)}
  <h2>${esc(t.compCuando)}</h2>${p(c.cuando[lang])}
  <h2>${esc(t.compCuidado)}</h2>${p(c.cuidado[lang])}
  <h2>${esc(t.compA11y)}</h2>${p(c.a11y[lang])}
  <h2>${esc(t.compFicha)}</h2>
  ${ul([
    `${esc(t.compDibuja)}: ${esc(etiquetasDe(c, lang).join(', '))}`,
    `${esc(t.compDepende)}: ${esc(c.deps.length ? c.deps.join(', ') : t.compNada)}`,
    `${esc(t.compPeso)}: ${esc(formatoKb(c.kb, lang))}`,
    c.pausa ? `${esc(t.compPausa)}: ${esc(t.compSi)}` : '',
  ].filter(Boolean))}
  <h2>${esc(t.compPrompt)}</h2>${p(c.prompt[lang])}`

// Lo que vimos del original de React Bits cuando la pieza propia se le parece.
const sobreElOriginal = (c, t, lang) => {
  const o = originalDe(c)
  if (!o) return ''
  return `
  <h2>${esc(t.compOriginalTitulo(o.name))}</h2>${p(t.compOriginalNota(o.name))}
  <h3>${esc(t.compCuando)}</h3>${p(o.cuando[lang])}
  <h3>${esc(t.compCuidado)}</h3>${p(o.cuidado[lang])}
  <h3>${esc(t.compA11y)}</h3>${p(o.a11y[lang])}
  ${ul([a(o.url, o.name), `<code>${esc(o.install)}</code>`])}`
}

const fichaComponente = (c, t, lang) => `
  <h1>${esc(nombreDe(c, lang))}</h1>
  ${p(c.desc?.[lang])}
  ${ul([
    c.labels?.length ? esc(etiquetasDe(c, lang).join(', ')) : '',
    c.url ? a(c.url, t.compDocsOriginal) : '',
  ].filter(Boolean))}
  ${c.clase === 'referencia' ? analisisReferencia(c, t, lang) : ''}
  ${c.install ? `<h2>${esc(t.compInstall)}</h2><pre><code>${esc(c.install)}</code></pre>` : ''}
  ${sobreElOriginal(c, t, lang)}
  <h2>${esc(t.sigueTitulo)}</h2>${ul(vecinasDe(COMPONENT_ITEMS, c, 'group', 1).map((x) => a(rutaDe('components', slugClave(x.key), lang), nombreDe(x, lang))))}
  ${tecnicas(CONCEPTS.flatMap((g) => g.items).filter((x) => FICHAS_CONCEPTO[slugConcepto(x)]?.piezas.includes(c.key)), t, lang)}`

const tecnicas = (lista, t, lang) => (lista.length
  ? `<h2>${esc(t.tecnicasTitulo)}</h2>${ul(lista.map((x) => a(rutaDe('concepts', slugConcepto(x), lang), nombreDe(x, lang))))}` : '')

const listaSkills = (t, lang) => `
  <h1>${esc(t.skillsTitle)}</h1>
  ${p(t.skillsSub)}
  ${ul(SKILL_ITEMS.map((s) =>
    a(rutaDe('skills', slugClave(s.key), lang), s[lang]?.label ?? s.name) + nota(s[lang]?.what)))}`

const fichaSkill = (s, t, lang) => {
  const d = s[lang] ?? s.es
  return `
  <h1>${esc(d.label ?? s.name)}</h1>
  ${p(d.what)}
  ${p(d.when)}
  ${s.plugin ? ul([`${esc(t.skillPega[0])} <code>/plugin marketplace add ${MERCADO}</code>`, `${esc(t.skillPega[1])} <code>/plugin install ${esc(s.plugin)}</code>`]) : ''}
  ${usoDeSkill(EJEMPLOS_SKILL[s.key], t, lang)}
  <h2>${esc(t.skillArchivo)}</h2>
  <p>${marcadoHtml(t.skillMano(skillPath(s, 'proyecto', lang), skillPath(s, 'personal', lang)))}</p>
  <pre><code>${esc(skillFile(s, lang))}</code></pre>
  ${vecinas(vecinasDe(SKILL_ITEMS, s, 'group').map((x) => a(rutaDe('skills', slugClave(x.key), lang), (x[lang] ?? x.es).label ?? x.name)), t)}`
}

const usoDeSkill = (x, t, lang) => (x ? `
  <h2>${esc(t.skillEscribes)}</h2><p><code>${esc(x[lang].escribes)}</code></p>
  <h2>${esc(t.skillContesta)}</h2>
  ${x[lang].contesta.split('\n\n').map((trozo) => `<p>${marcadoHtml(trozo)}</p>`).join('')}
  ${p(t.skillQuien(x.modelo, fechaLarga(x.fecha, lang)))}` : '')

const listaConsejos = (t, lang) => `
  <h1>${esc(t.consejosTitle)} (${esc(t.beta)})</h1>
  ${p(t.consejosSub)}
  ${CONSEJO_GRUPOS.map((g) => {
    const items = CONSEJOS.filter((c) => c.grupo === g.key)
    if (!items.length) return ''
    return `<h2>${esc(g.label[lang])}</h2>${ul(items.map((c) =>
      marcadoHtml(c[lang] ?? c.es) + (c.autor ? nota(`@${c.autor}`) : '')))}`
  }).join('')}`

// La guía entera, con sus ocho bloques y todos los niveles. En pantalla el
// nivel ATENÚA lo que no es tuyo pero no lo esconde, así que este HTML dice
// exactamente lo mismo que se ve: si escondiera, el texto cocinado y la página
// contarían cosas distintas, que es justo lo que penaliza un buscador.
const guia = (t, lang) => `
  <h1>${esc(t.guiaTitle)}</h1>
  ${p(t.guiaSub)}
  <h2>${esc(t.encargosTitulo)}</h2>
  ${ul(ENCARGOS.map((e) => a(rutaDe('guia', e.key, lang), e[lang].nombre) + nota(e[lang].frase)))}
  <h2>${esc(t.guiaCasos)}</h2>
  ${ul(CASOS.map((c) => a(rutaDe('guia', c.key, lang), c[lang].nombre) + nota(c[lang].frase)))}
  <h2>${esc(t.guiaNivelRotulo)}</h2>
  ${ul(NIVELES.map((n) => `<b>${esc(n[lang].nombre)}</b>${nota(n[lang].pie)}`))}
  ${PASOS.map((paso) => {
    const d = paso[lang] ?? paso.es
    const glosario = d.glosario
      ? ul(d.glosario.map((g) => `<b>${esc(g.palabra)}</b>${nota(g.def)}`))
      : ''
    const lista = d.lista ? ul(d.lista.map((x) => marcadoHtml(x))) : ''
    const enlaces = d.enlaces?.length
      ? ul(d.enlaces.map((e) => a(rutaDe(e.seccion, e.ficha ?? null, lang) + (e.cat ? `?cat=${e.cat}` : ''), e.texto)))
      : ''
    return `<h2>${esc(d.titulo)}</h2><p>${marcadoHtml(d.texto)}</p>` +
      (d.texto2 ? `<p>${marcadoHtml(d.texto2)}</p>` : '') +
      glosario + lista + (d.aviso ? p(d.aviso) : '') + enlaces
  }).join('')}
  ${p(t.guiaFinal)}`

// Un encargo, con todos sus pasos seguidos. En pantalla van de uno en uno y aquí uno
// detrás de otro, pero el texto es el mismo: el del paso, lo que se copia, lo que dice
// el dibujo de al lado y lo que hay que comprobar.
const encargo = (e, t, lang) => {
  const d = e[lang]
  const sinUsuario = e.pasos.find((x) => x.rellena === 'usuario')?.[lang].hueco ?? ''
  const poner = (x) => x.replaceAll('{usuario}', sinUsuario)
  return `
  <p>${a(rutaDe('guia', null, lang), t.encargoVolver)}</p>
  <h1>${esc(d.nombre)}</h1>
  ${p(d.frase)}
  ${typeof d.necesitas === 'string' ? p(d.necesitas.replace('{fecha}', fechaLarga(e.revisado, lang))) : ul([...d.necesitas, [t.encargoComprobado, fechaLarga(e.revisado, lang)]].map(([que, dato]) => `<b>${esc(que)}</b>${nota(dato)}`))}
  ${e.pasos.map((x, i) => {
    const s = x[lang]
    const { muestra } = x
    return `<h2>${esc(`${i + 1}. ${s.titulo}`)}</h2>${p(s.texto)}` +
      (x.rellena === 'campos' ? ul(e.campos.filter((c) => !c.opciones).map((c) => esc(c[lang].rotulo))) : '') +
      (x.copia === 'peticion' ? `<pre><code>${esc(peticionEntera(e, {}, lang))}</code></pre>${ul(e.peticion.map((q) => `<b>${esc(q[lang].rotulo)}</b>${nota(q[lang].por)}`))}` : '') +
      (x.copia === 'falta' ? `<pre><code>${esc(mensajeFalta(x, '', lang))}</code></pre>` : '') +
      (x.abre ? ul(x.abre.map((b) => a(b.sin ?? b.url, b[lang]))) : '') +
      (x.caza ? `${p(s.ves)}${p(s.porque)}<h3>${esc(t.cazaDilo)}</h3><blockquote>${esc(s.dilo)}</blockquote>` : '') +
      (muestra?.tipo === 'panel' ? ul(muestra.filas.map((f) => `<b>${esc([f.rotulo, poner(f.valor)].filter(Boolean).join(': '))}</b>${nota(f[lang])}`)) : '') +
      (x.senas ? ul(x.senas.map((q) => `<b>${esc(q[lang].rotulo)}</b>${nota(q[lang].dice)}`)) : '') +
      (x.toca === 'elige' ? e.campos.filter((c) => c.opciones).map((c) => `<h3>${esc(c[lang].rotulo)}</h3>${ul(c.opciones.map((o) => `<b>${esc(o[lang].nombre)}</b>${nota(o[lang].texto)}`))}`).join('') : '') +
      p(s.aviso) + p(s.avisoMac) + p(typeof s.pie === 'function' ? s.pie(e.probado[0], fechaLarga(e.fecha, lang)) : s.pie) +
      (x.comprueba ? `<h3>${esc(t.compruebaTitulo)}</h3>${comprobaciones(x.comprueba, t, lang)}` : '')
  }).join('')}
  <h2>${esc(d.fin.titulo)}</h2>${p(d.fin.texto)}
  ${e.lista ? comprobaciones(e.lista, t, lang) + `<h3>${esc(d.fin.agenteTitulo)}</h3>${p(d.fin.agente)}<pre><code>${esc(e.revisa[lang])}</code></pre>` : ''}
  <h3>${esc(d.fin.entrevistaTitulo)}</h3>${p(d.fin.entrevista)}${p(d.fin.ejemplo)}
  ${p(t.encargoFirma(fechaLarga(e.fecha, lang), e.probado))}`
}

const glosario = (t, lang) => `
  <h1>${esc(GLOSARIO[lang].nombre)}</h1>
  ${p(GLOSARIO[lang].frase)}
  ${ul([a(rutaDe('guia', 'first-link', lang), t.quienEmpezar)])}
  ${GLOSARIO.grupos.map((g) => `<h2>${esc(g[lang])}</h2>${g.palabras.map(({ key, va, [lang]: d }) =>
    `<h3 id="${key}">${esc(d.palabra)}</h3><p><b>${esc(d.corto)}</b> ${esc(d.def)}</p>${p(d.donde)}<pre><code>${esc(d.asi)}</code></pre>` +
    (va ? `<p>${a(rutaDe(va.seccion, va.ficha ?? null, lang) + (va.cat ? `?cat=${va.cat}` : ''), va[lang])}</p>` : '')).join('')}`).join('')}`

// Un caso de /start: lo que enseña su pieza, puesto seguido.
const caso = (c, t, lang) => {
  const d = c[lang]
  const pre = (x) => `<pre><code>${esc(x)}</code></pre>`
  const pieza = {
    'four-holes': () => c.agujeros.map((x) => `<h2>${esc(x[lang].nombre)}</h2><h3>${esc(d.entra)}</h3>${pre(x[lang].ataque)}<h3>${esc(d.sale)}</h3>${pre(x[lang].abierto)}<h3>${esc(d.cerrar)}</h3>${pre(x[lang].cerrado)}<h3>${esc(d.pideRotulo)}</h3>${p(x[lang].pide)}`).join(''),
    'fake-attack': () => p(d.roto) + p(d.arreglado) + ul(d.datos.map(([cifra, que]) => `<b>${esc(cifra)}</b> ${esc(que)}`)) + p(d.leccion),
    'show-your-project': () => c.campos.map((x) => `<h2>${esc(x[lang].rotulo)}</h2>${p(x[lang].hueco)}`).join('') + pre(d.vacio),
    'what-is-mcp': () => c.pasos.map((x) => `<h2>${esc(x[lang].nombre)}</h2>${p(x[lang].dice)}<h3>${esc(d.manda)}</h3>${pre(JSON.stringify(x.manda, null, 2))}<h3>${esc(d.contesta)}</h3>${pre(JSON.stringify(x.contesta, null, 2))}`).join('') +
      `<h2>${esc(d.conecta)}</h2>${c.agentes.map((x) => `<h3>${esc(x.nombre)}</h3>${p(x[lang])}${pre(x.codigo)}<p>${a(x.url, d.doc)}</p>`).join('')}`,
  }[c.key]
  return `
  <p>${a(rutaDe('guia', null, lang), t.encargoVolver)}</p>
  <h1>${esc(d.nombre)}</h1>
  ${p(d.frase)}
  ${pieza()}
  ${p(d.nota)}
  ${ul(c.fuentes.map((f) => a(f.url, f[lang])))}
  ${p(t.casoFirma(c.revisado))}`
}

const quien = (t, lang) => `
  <h1>${esc(t.quienTitulo)}</h1>
  ${ul([a(rutaDe('guia', 'first-link', lang), t.quienEmpezar)])}
  ${PROMESAS.map((x) => `<h2>${esc(x[lang].titulo)}</h2>${p(x[lang].texto)}<p>${
    a(x.encargo ? rutaDe('guia', x.encargo, lang) : x.url, x[lang].boton)}</p>`).join('')}`

const noHay = (t) => `<h1>${esc(t.noHayTitulo)}</h1>${p(t.noHayTexto)}`

// ------------------------------------------------------------------- público

// El HTML que se cocina dentro de `<div id="pre">` para una dirección.
export function contenidoDePagina({ vista, ficha, lang, t }) {
  const cuerpo =
    vista === '404' ? noHay(t)
    : vista === 'home' ? home(t, lang)
    : vista === 'languages' ? (ficha ? fichaLenguaje(ficha, t, lang) : listaLenguajes(t, lang))
    : vista === 'components' ? (ficha ? fichaComponente(ficha, t, lang) : listaComponentes(t, lang))
    : vista === 'skills' ? (ficha ? fichaSkill(ficha, t, lang) : listaSkills(t, lang))
    : vista === 'resources' ? listaRecursos(t, lang)
    : vista === 'concepts' ? (ficha ? fichaConcepto(ficha, t, lang) : listaConceptos(t, lang))
    : vista === 'consejos' ? listaConsejos(t, lang)
    : vista === 'guia' ? (!ficha ? guia(t, lang) : ficha === GLOSARIO ? glosario(t, lang) : CASOS.includes(ficha) ? caso(ficha, t, lang) : encargo(ficha, t, lang))
    : vista === 'about' ? quien(t, lang)
    : home(t, lang)

  return `${cabecera(t, vista, lang)}<main>${cuerpo}</main>${pie(t, lang)}`
}

// El nombre a secas, para las migas: el título de la página lleva detrás lo que se
// busca («qué es y cómo pedírselo a tu IA») y ahí sobra.
const nombreDeFicha = (vista, ficha, lang) =>
  vista === 'skills' ? ficha[lang].label
    : vista === 'guia' ? ficha[lang].nombre
    : nombreDe(ficha, lang)

// Los datos estructurados de una dirección, ya en JSON.
//
// Se queda corto a propósito: solo se declara lo que de verdad se ve en la
// página. Marcar de más es motivo de penalización, y aquí no hay ni precios ni
// valoraciones que fingir.
export function jsonLdDePagina({ vista, ficha, lang, t, base, url, titulo, descripcion }) {
  const organizacion = {
    '@type': 'Organization',
    '@id': `${base}/#organizacion`,
    name: 'Vibeset',
    url: base,
    // El logo, no la tarjeta social: `og.png` es un banner de 1200x630 con
    // texto dentro, y quien pide el logo de una organización espera la marca.
    logo: `${base}/brand/icon-512.png`,
    sameAs: ['https://github.com/Mun1to/Vibeset'],
  }

  // El sitio y la organización van en TODAS las páginas, no solo en la portada.
  // Antes se emitían solo ahí, y las otras 137 referenciaban `#sitio` y
  // `#organizacion` con un `@id` que en ese documento no existía: quien lee el
  // grafo de forma estricta se encontraba una referencia colgando y descartaba
  // la asociación de la página con el sitio.
  const sitio = {
    '@type': 'WebSite',
    '@id': `${base}/#sitio`,
    name: 'Vibeset',
    url: base,
    inLanguage: lang === 'en' ? 'en' : 'es',
    publisher: { '@id': `${base}/#organizacion` },
  }

  if (vista === 'home') return [organizacion, { ...sitio, description: descripcion }]

  const migas = [{ '@type': 'ListItem', position: 1, name: 'Vibeset', item: base + rutaDe('home', null, lang) }]
  if (vista !== '404') {
    migas.push({ '@type': 'ListItem', position: 2, name: t.nav[vista] ?? vista, item: base + rutaDe(vista, null, lang) })
    if (ficha) migas.push({ '@type': 'ListItem', position: 3, name: nombreDeFicha(vista, ficha, lang), item: url })
  }

  const nodos = [organizacion, sitio, { '@type': 'BreadcrumbList', itemListElement: migas }]

  // Un encargo sí es un artículo: lo firma alguien y tiene fecha, y las dos cosas se
  // leen al pie de la página.
  if (ficha?.fecha) {
    nodos.push({
      '@type': 'Article',
      headline: ficha[lang].nombre,
      description: descripcion,
      url,
      mainEntityOfPage: url,
      inLanguage: lang === 'en' ? 'en' : 'es',
      image: `${base}/brand/${lang === 'en' ? 'og-en' : 'og'}.png`,
      author: { '@type': 'Person', name: AUTOR.nombre, url: AUTOR.url },
      publisher: { '@id': `${base}/#organizacion` },
      datePublished: ficha.fecha,
      dateModified: ficha.revisado,
      isPartOf: { '@id': `${base}/#sitio` },
    })
  }

  // En una sección sin fichas propias, la lista es la página entera: se declara
  // cuántas cosas hay, que es justo lo que se enseña.
  if (!ficha && vista !== '404') {
    const cuantos = {
      languages: LANGUAGES.length,
      resources: RESOURCES.reduce((n, g) => n + g.items.length, 0),
      concepts: CONCEPTS.reduce((n, g) => n + g.items.length, 0),
      components: COMPONENT_ITEMS.length,
      skills: SKILL_ITEMS.length,
      consejos: CONSEJOS.length,
    }[vista]

    if (cuantos) {
      nodos.push({
        '@type': 'CollectionPage',
        name: titulo,
        description: descripcion,
        url,
        inLanguage: lang === 'en' ? 'en' : 'es',
        isPartOf: { '@id': `${base}/#sitio` },
        mainEntity: { '@type': 'ItemList', numberOfItems: cuantos },
      })
    }
  }

  return nodos
}
