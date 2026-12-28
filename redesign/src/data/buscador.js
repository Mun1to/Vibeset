import { LANGUAGES } from './languages.js'
import { RESOURCES } from './resources.js'
import { CONCEPTS } from './concepts.js'
import { COMPONENT_ITEMS, COMPONENT_GROUPS } from './components.js'
import { FICHAS_COMPONENTE } from './componentesFicha.js'
import { SKILL_ITEMS } from './skills.js'
import { CONSEJOS, CONSEJO_GRUPOS } from './consejos.js'
import { ENCARGOS } from './encargos.js'
import { GLOSARIO, PALABRAS } from './glosario.js'
import { CASOS } from './casos.js'
import { SINONIMOS } from './sinonimos.js'
import { I18N } from './i18n.js'
import { nombreDe } from '../lib/nombreDe.js'
import { corregir, esFloja, limpiar, noDiceNada, palabrasDe, palabrasDeFicha, palabrasQueCuentan, parecido, pesoDe } from '../lib/palabras.js'
import { rutaDe, slugClave, slugConcepto, slugLenguaje } from '../lib/rutas.js'

// El buscador de la barra: una sola caja que mira en todo a la vez.
//
// Encuentra de tres maneras: por cómo lo llama la gente (`sinonimos.js`), por las
// palabras de cada ficha y, si con eso no sale nada, por lo más parecido.
//
// Cada entrada lleva ya su dirección, para que un resultado abra la cosa y no la sección.

// Debajo del nombre va la primera frase entera. Si no cabe, la corta la caja en su segundo
// renglón: cortarla aquí a tantas letras dejaba media palabra con sitio de sobra al lado.
const primeraFrase = (texto) => texto.split(/(?<=[.!?]) /)[0]

const sinMarcas = (texto) => texto.replace(/[*`]/g, '')

// Lo que vale encontrar una palabra según dónde esté. Van de más a menos.
const TITULO = 10
const OTRO_NOMBRE = 8
const GRUPO = 4
const TEXTO = 2

function entrada({ seccion, clave, titulo, sub, ruta, url, color, otros = '', grupo = '', texto = '' }) {
  return {
    seccion, clave, titulo, sub, ruta, url, color,
    entero: limpiar(titulo),
    campos: [
      [TITULO, palabrasDeFicha(titulo)],
      [OTRO_NOMBRE, palabrasDeFicha(otros)],
      [GRUPO, palabrasDeFicha(grupo)],
      [TEXTO, palabrasDeFicha(texto)],
    ],
  }
}

export function construirIndice(lang) {
  const t = I18N[lang]
  const otro = lang === 'en' ? 'es' : 'en'
  const entradas = []
  const meter = (e) => entradas.push(entrada(e))

  for (const [seccion, sub] of [
    ['guia', t.guiaSub], ['languages', t.landingLangs], ['resources', t.landingRes], ['concepts', t.landingConcepts],
    ['components', t.landingComps], ['skills', t.landingSkills], ['consejos', t.landingConsejos], ['about', ''],
  ]) {
    meter({
      seccion: 'paginas', clave: seccion, titulo: t.nav[seccion], sub: primeraFrase(sub),
      ruta: rutaDe(seccion, null, lang), otros: I18N[otro].nav[seccion],
    })
  }

  for (const e of ENCARGOS) {
    meter({
      seccion: 'guia', clave: e.key, titulo: e[lang].nombre, sub: primeraFrase(e[lang].frase),
      ruta: rutaDe('guia', e.key, lang),
      otros: e.busca,
      texto: [e[lang].metaTitulo, e[lang].metaDesc, ...e.pasos.map((p) => p[lang].titulo)].join(' '),
    })
  }

  for (const c of CASOS) {
    meter({
      seccion: 'guia', clave: c.key, titulo: c[lang].nombre, sub: primeraFrase(c[lang].frase),
      ruta: rutaDe('guia', c.key, lang), otros: c.busca,
      texto: `${c[lang].metaTitulo} ${c[lang].metaDesc}`,
    })
  }

  meter({
    seccion: 'guia', clave: GLOSARIO.key,titulo: GLOSARIO[lang].nombre, sub: GLOSARIO[lang].frase,
    ruta: rutaDe('guia', GLOSARIO.key, lang), otros: 'glosario glossary vocabulario vocabulary palabras words',
  })
  for (const p of PALABRAS) {
    const d = p[lang]
    meter({
      seccion: 'guia', clave: `${GLOSARIO.key}#${p.key}`, titulo: d.palabra, sub: d.corto,
      ruta: `${rutaDe('guia', GLOSARIO.key, lang)}#${p.key}`,
      otros: p[otro].palabra, texto: `${d.corto} ${d.def}`,
    })
  }

  for (const l of LANGUAGES) {
    const d = l[lang]
    meter({
      seccion: 'languages', clave: l.name, titulo: l.name, sub: primeraFrase(d.desc),
      ruta: rutaDe('languages', slugLenguaje(l.name), lang), color: l.color[0],
      otros: l.extensions.join(' '), grupo: 'lenguaje language',
      texto: [l.creator, d.desc, d.paradigm, ...d.uses, ...l.eco].join(' '),
    })
  }

  for (const g of RESOURCES) {
    for (const r of g.items) {
      meter({
        seccion: 'resources', clave: r.name, titulo: r.name, sub: r[lang], url: r.url,
        grupo: `${g.label.es} ${g.label.en}`, texto: r[lang],
      })
    }
  }

  for (const g of CONCEPTS) {
    for (const c of g.items) {
      const slug = slugConcepto(c)
      meter({
        seccion: 'concepts', clave: slug, titulo: nombreDe(c, lang), sub: primeraFrase(c[lang].what),
        ruta: rutaDe('concepts', slug, lang),
        otros: `${nombreDe(c, otro)} ${slug}`, grupo: `${(lang === 'en' && c.tagEn) || c.tag} ${g.label[lang]}`,
        texto: `${c[lang].what} ${c[lang].use}`,
      })
    }
  }

  for (const c of COMPONENT_ITEMS) {
    const que = FICHAS_COMPONENTE[c.key]?.que[lang] ?? c.tag?.[lang] ?? ''
    meter({
      seccion: 'components', clave: c.key, titulo: nombreDe(c, lang), sub: que,
      ruta: rutaDe('components', slugClave(c.key), lang),
      otros: `${nombreDe(c, otro)} ${slugClave(c.key)}`,
      grupo: `${que} ${COMPONENT_GROUPS.find((g) => g.key === c.group)?.label[lang] ?? ''} ${c.origin}`,
      texto: `${c.tag?.[lang] ?? ''} ${c.desc?.[lang] ?? ''}`,
    })
  }

  for (const s of SKILL_ITEMS) {
    const d = s[lang]
    meter({
      seccion: 'skills', clave: s.key, titulo: d.label ?? nombreDe(s, lang), sub: primeraFrase(d.what),
      ruta: rutaDe('skills', slugClave(s.key), lang),
      otros: `${s.name} ${s.nameEn} ${s[otro].label ?? ''}`, texto: `${d.what} ${d.when}`,
    })
  }

  for (const c of CONSEJOS) {
    const limpio = sinMarcas(c[lang] ?? c.es)
    const grupo = CONSEJO_GRUPOS.find((g) => g.key === c.grupo)?.label[lang] ?? ''
    const e = entrada({
      seccion: 'consejos', clave: c.id, titulo: limpio, sub: c.autor ? `@${c.autor} · ${grupo}` : grupo,
      ruta: `${rutaDe('consejos', null, lang)}?q=${encodeURIComponent(limpio)}`,
      grupo: `${limpio} ${c.autor ?? ''}`, texto: grupo,
    })
    // Un consejo no tiene título, y sus primeras palabras no valen más que las demás.
    e.campos[0][1] = []
    entradas.push(e)
  }

  return entradas
}

// Las frases de la gente, ya partidas en palabras.
const DICEN = SINONIMOS.map(({ dicen, lleva, falta = false }) => ({
  lleva, falta, frases: dicen.map(palabrasQueCuentan),
}))

const suma = (palabras) => palabras.reduce((n, p) => n + pesoDe(p), 0)
const media = (numeros) => numeros.reduce((a, b) => a + b, 0) / numeros.length

// Cuánto se parece lo escrito a una frase de la gente. Vale mucho si la frase entera está
// en lo escrito («quiero un menú desplegable para mi web»), y menos si solo se ha escrito
// una parte, que es lo que pasa mientras se teclea.
const ENTERA = 20
const A_MEDIAS = 18
function puntosDeFrase(escritas, frase) {
  if (escritas.join('') === frase.join('')) return ENTERA + 10
  // Una frase como «mi web» solo cuenta si no se ha escrito nada que diga más.
  if (frase.every(esFloja) && !escritas.every(esFloja)) return 0
  const dentro = frase.map((f) => Math.max(...escritas.map((e) => parecido(e, f))))
  if (dentro.every((x) => x > 0.9)) {
    return (ENTERA + 10 * Math.min(1, suma(frase) / suma(escritas))) * media(dentro)
  }
  const parte = escritas.map((e) => Math.max(...frase.map((f) => parecido(e, f))))
  return parte.every(Boolean) ? A_MEDIAS * Math.min(1, suma(escritas) / suma(frase)) * media(parte) : 0
}

const estaEntera = (escritas, frase) => frase.every((f) => escritas.some((e) => parecido(e, f) > 0.9))

function porComoSeDice(escritas) {
  const puntos = new Map()
  let mejor = 0
  let falta = false
  // «Que no parezca de plantilla» lleva dentro «plantilla», que pide justo lo contrario: lo
  // que ya está en una frase más larga no cuenta otra vez por su cuenta.
  const largas = DICEN.flatMap((g) => g.frases).filter((f) => f.length > 1 && estaEntera(escritas, f))
  const yaDicha = (frase) => largas.some((f) => f.length > frase.length && estaEntera(f, frase))
  for (const grupo of DICEN) {
    const suyos = Math.max(0, ...grupo.frases.filter((f) => !yaDicha(f)).map((f) => puntosDeFrase(escritas, f)))
    if (!suyos) continue
    // A media palabra todavía no se sabe qué busca, así que no se dice que falta.
    if (suyos > mejor) { mejor = suyos; falta = grupo.falta && suyos > A_MEDIAS }
    grupo.lleva.forEach((ficha, i) => {
      puntos.set(ficha, Math.max(puntos.get(ficha) ?? 0, suyos - i * 3))
    })
  }
  return { puntos, falta }
}

// Cuánto se parece lo escrito a las palabras de una ficha, y cuántas de las que mandan
// están en ella.
function porSusPalabras(e, escritas, entero) {
  const todoFlojo = escritas.every(esFloja)
  let total = 0
  let estan = 0
  let enTitulo = 0
  escritas.forEach((palabra, i) => {
    const ultima = i === escritas.length - 1
    let mejor = 0
    for (const [vale, suyas] of e.campos) {
      if (vale <= mejor) break
      for (const s of suyas) mejor = Math.max(mejor, vale * parecido(palabra, s, ultima && vale === TITULO ? 2 : 3))
    }
    if (mejor && (todoFlojo || !esFloja(palabra))) estan++
    if (mejor > OTRO_NOMBRE) enTitulo++
    total += mejor * pesoDe(palabra)
  })
  // El nombre exacto manda. Y si es una de las palabras escritas («aprender c», «mi primer
  // commit»), también cuenta, aunque fuera de las que no suelen decir nada.
  const exacto = e.entero === entero
  const entre = !exacto && ` ${entero} `.includes(` ${e.entero} `)
  const extra = exacto ? 20 : entre ? 12 : enTitulo && enTitulo >= e.campos[0][1].length ? 6 : 0
  return { puntos: total / suma(escritas) + extra, estan, exacto }
}

function rebuscar(indice, escritas, entero, { aMedias = false } = {}) {
  const { puntos: dichas, falta } = porComoSeDice(escritas)
  // Con «para mi web» detrás se busca lo mismo, así que lo flojo no obliga a nada.
  const obligadas = escritas.filter((p) => !esFloja(p)).length || escritas.length
  const salen = []
  let exacto = false
  for (const e of indice) {
    const dicho = dichas.get(`${e.seccion}/${e.clave}`) ?? 0
    const suyo = porSusPalabras(e, escritas, entero)
    const basta = aMedias ? suyo.estan > 0 && suyo.puntos >= GRUPO / escritas.length : suyo.estan >= obligadas
    if (!dicho && !basta) continue
    exacto ||= suyo.exacto
    salen.push({ e, puntos: dicho + (basta ? suyo.puntos : 0) })
  }
  return { salen, cerca: falta && !exacto, exacto }
}

const masAlto = (salen) => salen.reduce((n, { puntos }) => Math.max(n, puntos), 0)

// Una letra o una palabra de las que no dicen nada («de», «para») solo encuentran lo que se
// llame exactamente así: C, R o Go.
const seLlamaAsi = (indice, entero) =>
  indice.filter((e) => e.seccion === 'languages' && e.entero === entero).map((e) => ({ e, puntos: 30 }))

/**
 * Los resultados agrupados por sección, con la que mejor responde delante, y en `lista` los
 * mismos de mejor a peor. `cerca` dice que el catálogo no tiene lo que se ha pedido y eso es
 * lo más parecido, y `suelto`, que además solo casa alguna palabra suelta. `corregida`, que
 * lo escrito no existe y se ha buscado otra palabra.
 *
 * `corte` es lo mínimo que tiene que valer una respuesta al lado de la mejor.
 */
export function buscar(indice, consulta, { porSeccion = 4, tope = 14, corte = 0.15 } = {}) {
  const entero = limpiar(consulta).trim().replace(/\s+/g, ' ')
  const escritas = palabrasQueCuentan(entero)
  if (!escritas.length) return { grupos: [], lista: [], cerca: false, suelto: false, corregida: '' }

  const corta = entero.length === 1 || noDiceNada(entero)
  let { salen, cerca, exacto } = corta
    ? { salen: seLlamaAsi(indice, entero), cerca: false }
    : rebuscar(indice, escritas, entero)
  let corregida = ''
  let suelto = false

  if (!corta) {
    // Una palabra que no conoce nadie puede ser una errata. Se busca también con la buena, y
    // se cambia solo si así responde mejor: «photo galery» ya encontraba fotos.
    const conocidas = conocidasDe(indice)
    const otras = escritas.map((p) => corregir(p, conocidas.keys()) ?? p)
    if (otras.some((p, i) => p !== escritas[i])) {
      const otra = rebuscar(indice, otras, otras.join(' '))
      if (masAlto(otra.salen) > masAlto(salen)) {
        ({ salen, cerca, exacto } = otra)
        corregida = otras.map((p) => conocidas.get(p) ?? p).join(' ')
      }
    }
    // Y si aun así no hay nada, vale lo que tenga alguna de las palabras.
    if (!salen.length && escritas.length > 1) {
      ({ salen } = rebuscar(indice, escritas, entero, { aMedias: true }))
      cerca = suelto = salen.length > 0
    }
  }

  salen.sort((a, b) => b.puntos - a.puntos || a.e.titulo.length - b.e.titulo.length)

  // Lo que se parece muy poco al lado de lo mejor no acompaña, estorba. Y más cuando se ha
  // escrito un nombre entero: quien pone «go» no busca Google Fonts.
  const suelo = masAlto(salen) * Math.max(corte, exacto ? 0.3 : 0)
  const grupos = new Map()
  const lista = []
  for (const { e, puntos } of salen) {
    if (lista.length >= tope || puntos < suelo) break
    const suyos = grupos.get(e.seccion) ?? []
    if (suyos.length >= porSeccion) continue
    suyos.push(e)
    grupos.set(e.seccion, suyos)
    lista.push(e)
  }
  return { grupos: [...grupos].map(([seccion, items]) => ({ seccion, items })), lista, cerca, suelto, corregida }
}

// Las palabras que el buscador conoce, cada una con su tilde, para corregir una mal
// escrita. Se juntan la primera vez que hacen falta y se guardan con su índice.
const guardadas = new WeakMap()
function conocidasDe(indice) {
  if (!guardadas.has(indice)) {
    const textos = [...SINONIMOS.flatMap((g) => g.dicen), ...indice.map((e) => e.titulo)]
    guardadas.set(indice, new Map(textos.flatMap((texto) => texto.toLowerCase().split(/\s+/))
      .flatMap((escrita) => palabrasDe(escrita).map((p) => [p, escrita.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}+#]+$/gu, '')]))))
  }
  return guardadas.get(indice)
}
