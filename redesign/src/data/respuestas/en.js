// Las mismas respuestas, a la petición en inglés. Ver `es.js`.
const ARCHIVOS = import.meta.glob('./planes-en-*.html', { query: '?raw', import: 'default', eager: true })

export default Object.fromEntries(
  Object.entries(ARCHIVOS).map(([ruta, html]) => [ruta.match(/-(\w+)\.html$/)[1], html]),
)
