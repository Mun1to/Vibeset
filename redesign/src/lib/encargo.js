// Lo que lleva hecho y escrito quien sigue un encargo de /start.
//
// No hay cuentas, así que vive en su navegador y en ningún sitio más. Para seguir en
// otro aparato viaja en el enlace, detrás de la almohadilla: esa parte de una
// dirección no se manda nunca al servidor.

const clave = (id) => `vibeset-encargo-${id}`
const VACIO = { hechos: [], campos: {}, falta: '', usuario: '' }

// Vale pegar el nombre, con arroba o sin ella, o la dirección entera del perfil.
export const limpiarUsuario = (texto) =>
  String(texto ?? '').toLowerCase()
    .replace(/^.*github\.com\//, '').replace(/[/.].*$/, '').replace(/[^a-z0-9-]/g, '').slice(0, 39)

// Lo que llega de un enlace lo puede haber escrito cualquiera: se queda solo lo que
// tiene la forma esperada, y con un tope de largo.
function sanear(dato) {
  if (!dato || typeof dato !== 'object') return { ...VACIO }
  const texto = (x, tope) => (typeof x === 'string' ? x.slice(0, tope) : '')
  const campos = dato.campos && typeof dato.campos === 'object' ? dato.campos : {}
  return {
    hechos: Array.isArray(dato.hechos) ? dato.hechos.filter((x) => /^[a-z-]{1,24}$/.test(x)).slice(0, 24) : [],
    campos: Object.fromEntries(
      Object.entries(campos).filter(([k]) => /^[a-z]{1,24}$/.test(k)).slice(0, 12).map(([k, v]) => [k, texto(v, 300)]),
    ),
    falta: texto(dato.falta, 2000),
    usuario: limpiarUsuario(dato.usuario),
  }
}

export function leerAvance(id) {
  try { return sanear(JSON.parse(localStorage.getItem(clave(id)) ?? 'null')) } catch { return { ...VACIO } }
}

export function guardarAvance(id, avance) {
  try { localStorage.setItem(clave(id), JSON.stringify(avance)) } catch { /* sin almacenamiento */ }
}

export function empaquetar(avance) {
  const bytes = new TextEncoder().encode(JSON.stringify(avance))
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

export function desempaquetar(hash) {
  const m = hash.match(/^#sigue=([\w-]{4,8000})$/)
  if (!m) return null
  try {
    const crudo = atob(m[1].replaceAll('-', '+').replaceAll('_', '/'))
    return sanear(JSON.parse(new TextDecoder().decode(Uint8Array.from(crudo, (c) => c.charCodeAt(0)))))
  } catch { return null }
}

// Un texto con `{huecos}`, partido en trozos: { texto } o { id, texto, lleno }. Lo que
// no se ha escrito sale entre corchetes, que es como el agente deja los suyos.
export function trozosDePlantilla(plantilla, valores, huecos) {
  return plantilla.split(/(\{\w+\})/).filter(Boolean).map((x) => {
    const id = x.match(/^\{(\w+)\}$/)?.[1]
    if (!id) return { texto: x }
    const valor = (valores[id] ?? '').trim().replace(/[.\s]+$/, '')
    return { id, texto: valor || `[${huecos[id]}]`, lleno: Boolean(valor) }
  })
}

export const rellenar = (plantilla, valores, huecos) =>
  trozosDePlantilla(plantilla, valores, huecos).map((x) => x.texto).join('')

export const huecosDe = (encargo, lang) => Object.fromEntries(encargo.campos.map((c) => [c.id, c[lang].hueco]))

export const peticionEntera = (encargo, campos, lang) =>
  encargo.peticion.map((p) => rellenar(p[lang].texto, campos, huecosDe(encargo, lang))).join('\n\n')

// El mensaje de «lo que falta»: cada línea escrita se convierte en un guion.
export function mensajeFalta(paso, falta, lang) {
  const lineas = falta.split('\n').map((l) => l.trim().replace(/^[-*]\s*/, '')).filter(Boolean)
  const lista = lineas.length ? lineas.map((l) => `- ${l}`).join('\n') : `[${paso[lang].hueco}]`
  return paso[lang].mensaje.replace('{falta}', () => lista)
}
