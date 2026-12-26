// Lo que contestó el agente a la petición de la portada, entero y sin retocar: una
// respuesta por cada combinación de frases encendidas. Claude Haiku 5.5, 2026-12-26.
//
// El final de cada nombre dice qué frases llevaba la petición: a, que quepan los tres
// planes; b, que se lea la primera casilla; c, que no invente precios. El 0, ninguna.
const ARCHIVOS = import.meta.glob('./planes-es-*.html', { query: '?raw', import: 'default', eager: true })

export default Object.fromEntries(
  Object.entries(ARCHIVOS).map(([ruta, html]) => [ruta.match(/-(\w+)\.html$/)[1], html]),
)
