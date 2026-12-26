import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Check, Copy, CornerDownLeft, Search, X } from 'lucide-react'
import { atajoBuscar, esMac } from '../lib/atajos'
import { useCopiar } from '../lib/copiar'
import { rutaDe } from '../lib/rutas'

// Buscador: mira en todo el sitio a la vez, no solo en la sección abierta.
// Se maneja entero con el teclado y se abre con ⌘K / Ctrl+K.
//
// Desde el 2026-08-20 se abre como una paleta en el centro de la pantalla, con
// el resto de la página difuminada por detrás. Antes era un campo en la barra
// con una lista colgando, y eso tenía dos problemas de verdad, no de gusto:
// la lista competía en anchura con un campo pensado para caber en la barra, y
// buscar no se sentía como una acción sino como escribir en un hueco. Con la
// paleta, la página de detrás se aparta y solo queda lo que estás haciendo.
//
// Lo que hay en la barra pasa a ser un DISPARADOR, no un campo: mide lo mismo y
// se ve igual, pero es un botón. Un input que al enfocarse abre otro input
// distinto es una trampa para los lectores de pantalla y para el teclado.
const NADA = { grupos: [], cerca: false, corregida: '' }
const FALTA = 'https://github.com/Mun1to/Vibeset/issues/new?template=falta.yml&que='

export default function Buscador({ t, lang, onAbrir, corto = false, className = '' }) {
  const [consulta, setConsulta] = useState('')
  const [abierto, setAbierto] = useState(false)
  const [activo, setActivo] = useState(0)
  const [mac, setMac] = useState(false)
  const [copia, copiar] = useCopiar(6000)
  const campoRef = useRef(null)
  const cerrarRef = useRef(null)
  const listaRef = useRef(null)
  const disparadorRef = useRef(null)
  const id = useId()

  useEffect(() => { setMac(esMac()) }, [])

  // El índice del buscador se trae cuando se abre la paleta, no al cargar la
  // página, y ese detalle vale casi la mitad del peso de la portada.
  //
  // El motivo: para poder buscar en todo hay que tener todo, así que
  // `data/buscador.js` importa los cien lenguajes, las skills y el resto del
  // catálogo. Con un import normal, ese peso viajaba con la barra, o sea en TODAS
  // las páginas y también en la portada, que no enseña ni una ficha. Ahora llega
  // con el primer ⌘K y se queda cacheado para el resto.
  const [motor, setMotor] = useState(null)
  useEffect(() => {
    if (!abierto || motor) return
    let vivo = true
    import('../data/buscador').then((m) => { if (vivo) setMotor(m) })
    return () => { vivo = false }
  }, [abierto, motor])

  // El índice se arma una vez por idioma. Y se busca con lo escrito en cuanto hay un
  // hueco, no antes de pintar la letra: en un móvil lento, escribir va primero.
  const indice = useMemo(() => (motor ? motor.construirIndice(lang) : []), [motor, lang])
  const buscada = useDeferredValue(consulta).trim()
  const { grupos, cerca, corregida } = useMemo(
    () => (motor && buscada ? motor.buscar(indice, buscada) : NADA), [motor, indice, buscada],
  )

  // Cuando no hay nada, tres sitios adonde seguir. Con una o dos letras todavía se está
  // escribiendo, así que no se dice nada.
  const sinNada = motor !== null && buscada.length > 2 && !grupos.length
  const opciones = useMemo(() => (!sinNada ? grupos.flatMap((g) => g.items) : [
    { clave: 'pedir', titulo: t.buscarPedir, sub: t.buscarPedirSub, copia: t.buscarPeticion(buscada) },
    { clave: 'empezar', titulo: t.buscarEmpezar, sub: t.buscarEmpezarSub, ruta: rutaDe('guia', null, lang) },
    { clave: 'falta', titulo: t.buscarFalta, sub: t.buscarFaltaSub, url: FALTA + encodeURIComponent(buscada) },
  ]), [sinNada, grupos, t, buscada, lang])

  useEffect(() => { setActivo(0) }, [buscada])

  // ⌘K / Ctrl+K desde cualquier sitio de la página.
  useEffect(() => {
    const atajo = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setAbierto(true)
      }
    }
    window.addEventListener('keydown', atajo)
    return () => window.removeEventListener('keydown', atajo)
  }, [])

  // Con la paleta abierta: el foco entra en el campo y la página de detrás no se
  // mueve. Sin bloquear el scroll, la rueda del ratón desplaza el catálogo por
  // debajo del velo, que es de las cosas que más delatan un modal mal hecho.
  useEffect(() => {
    if (!abierto) return
    const previo = document.body.style.overflow
    // El disparador se guarda AL ABRIR y no se lee al cerrar: para entonces el
    // ref puede apuntar a otro nodo (el mismo componente se pinta en la barra y
    // en el panel del móvil), y el foco acabaría en el botón equivocado.
    const volverA = disparadorRef.current
    document.body.style.overflow = 'hidden'
    const foco = requestAnimationFrame(() => campoRef.current?.focus())

    // Escape se escucha en la VENTANA, no en el panel, y esto no es una
    // redundancia: mientras estuvo solo en el `onKeyDown` del diálogo, bastaba
    // con que el foco saliera del campo para que la única salida dejara de
    // funcionar con el scroll de la página ya bloqueado. Eso es una paleta que
    // atrapa al visitante, y pasó de verdad. La salida de emergencia no puede
    // depender de dónde esté el foco.
    const salir = (e) => { if (e.key === 'Escape') { e.preventDefault(); cerrar() } }
    window.addEventListener('keydown', salir)

    return () => {
      window.removeEventListener('keydown', salir)
      document.body.style.overflow = previo
      cancelAnimationFrame(foco)
      // El foco vuelve de donde salió, que es lo que espera quien navega con el
      // tabulador: si se pierde, el siguiente tabulador empieza desde el
      // principio del documento.
      volverA?.focus()
    }
  }, [abierto])

  // Mantiene a la vista la fila señalada al moverse con las flechas.
  useEffect(() => {
    listaRef.current?.querySelector('[data-activo="true"]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [activo, opciones])

  const cerrar = () => { setAbierto(false); setConsulta('') }

  const elegir = (opcion) => {
    if (!opcion) return
    if (opcion.copia) { copiar(opcion.copia); return }
    cerrar()
    onAbrir(opcion)
  }

  // Las flechas y Enter son del campo. Escape vive en la ventana, arriba, para que
  // funcione aunque el foco se haya escapado del panel.
  const teclas = (e) => {
    if (!opciones.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setActivo((i) => (i + 1) % opciones.length) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActivo((i) => (i - 1 + opciones.length) % opciones.length) }
    else if (e.key === 'Enter') { e.preventDefault(); elegir(opciones[activo]) }
  }

  // El tabulador da vueltas entre lo que se puede tocar: el campo y la equis. Los
  // resultados se recorren con las flechas, y la página de detrás no está disponible.
  const encerrar = (e) => {
    if (e.key !== 'Tab') return
    e.preventDefault()
    const otro = document.activeElement === campoRef.current ? cerrarRef : campoRef
    otro.current.focus()
  }

  const aviso = sinNada ? t.buscarNada : cerca ? t.buscarCerca(corregida) : corregida ? t.buscarCorregida(corregida) : ''

  const fila = (o, i) => (
    <Opcion
      key={`${o.seccion}/${o.clave}`} id={`${id}-${i}`} o={o} señalada={i === activo}
      copiada={Boolean(o.copia) && copia === 'hecho'} fallo={Boolean(o.copia) && copia === 'fallo'} t={t}
      alSeñalar={() => setActivo(i)} alElegir={() => elegir(o)}
    />
  )

  return (
    <>
      {/* El disparador. Mide y pesa lo mismo que el campo de antes para no mover
          la simetría de la barra, pero es un botón. */}
      <button
        ref={disparadorRef}
        type="button"
        onClick={() => setAbierto(true)}
        aria-label={t.ariaSearch}
        aria-haspopup="dialog"
        // El fondo va al color del panel y no a un gris. `tinta-suave` es el
        // gris más bajo que pasa AA, pero eso solo vale sobre el fondo base:
        // sobre `zinc-100` cae a 4,46:1 y deja de cumplir. Lo destapó el kitchen
        // sink midiendo el fondo REAL del control en vez del de la página, que
        // es lo que se le escapaba a las auditorías anteriores. Con el borde
        // basta para que se lea como campo, y además es el lenguaje de la casa.
        className={`group/b flex items-center gap-2.5 w-full h-9 px-3 rounded-[10px] bg-panel border border-linea hover:border-linea-viva text-left cursor-pointer transition-colors ${corto ? 'max-sm:w-11 max-sm:h-11 max-sm:justify-center max-sm:p-0 max-sm:border-0 max-sm:bg-transparent' : ''} ${className}`}
      >
        <Search size={corto ? 20 : 15} className={`shrink-0 text-tinta-suave ${corto ? 'sm:w-[15px]' : ''}`} />
        <span className={`flex-1 min-w-0 truncate text-sm text-tinta-suave ${corto ? 'max-sm:hidden' : ''}`}>{t.buscarTodoPh}</span>
        <span className="hidden sm:block font-mono text-[12px] text-tinta-suave select-none">
          {atajoBuscar(mac)}
        </span>
      </button>

      {/* El velo se cuelga del `body` con un portal, y esto no es preferencia de
          estilo: es la única forma de que funcione. El componente vive dentro
          del `<header>`, y ese header lleva `backdrop-blur` para su barra
          translúcida; un ancestro con `backdrop-filter` crea un bloque
          contenedor para todo lo `fixed` que lleve dentro, así que el velo
          «a pantalla completa» medía 1440x126 en una ventana de 900. De ahí
          salían los tres fallos a la vez: el desenfoque solo tapaba la barra, el
          clic fuera no encontraba velo que pulsar, y ese clic se llevaba el foco
          al body dejando la paleta abierta con el scroll bloqueado. */}
      {abierto && createPortal(
        <div
          className="fixed inset-0 z-[60] bg-zinc-900/30 dark:bg-black/50 backdrop-blur-md px-3 pt-3 sm:px-4 sm:pt-[12vh]"
          // El velo cierra al pulsarlo, pero solo si el clic empieza Y acaba en
          // él: sin esta comprobación, arrastrar para seleccionar texto dentro
          // del panel y soltar fuera cerraba la paleta y borraba la búsqueda.
          onMouseDown={(e) => { if (e.target === e.currentTarget) cerrar() }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.ariaSearch}
            onKeyDown={encerrar}
            className="mx-auto w-full max-w-[640px] rounded-[16px] overflow-hidden border border-linea bg-white dark:bg-zinc-950 shadow-2xl shadow-zinc-900/20 dark:shadow-black/60"
          >
            <div className="flex items-center gap-3 pl-4">
              <Search size={17} className="shrink-0 text-tinta-suave" />
              <input
                ref={campoRef}
                type="text"
                role="combobox"
                aria-expanded={opciones.length > 0}
                aria-controls={`${id}-lista`}
                aria-activedescendant={opciones.length ? `${id}-${activo}` : undefined}
                aria-label={t.ariaSearch}
                autoComplete="off"
                spellCheck="false"
                maxLength={120}
                value={consulta}
                onChange={(e) => setConsulta(e.target.value)}
                onKeyDown={teclas}
                placeholder={t.buscarPalabras}
                className="flex-1 min-w-0 h-14 bg-transparent text-base text-tinta placeholder:text-tinta-suave outline-none"
              />
              <button
                ref={cerrarRef} type="button" onClick={cerrar} aria-label={t.buscarCerrar}
                className="grid place-items-center shrink-0 w-12 h-14 text-tinta-suave hover:text-tinta cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <p
              role="status"
              className={aviso ? 'px-4 py-3 border-t border-linea text-sm text-tinta' : 'sr-only'}
            >
              {aviso || (opciones.length ? t.buscarCuantos(opciones.length) : '')}
            </p>

            <div
              ref={listaRef}
              id={`${id}-lista`}
              role="listbox"
              aria-label={t.ariaSearch}
              className={opciones.length ? `max-h-[54dvh] overflow-y-auto pb-2 ${aviso ? '' : 'border-t border-linea'}` : ''}
            >
              {sinNada ? opciones.map(fila) : grupos.map((g, n) => {
                const desde = grupos.slice(0, n).reduce((suma, otro) => suma + otro.items.length, 0)
                return (
                  <div key={g.seccion} role="group" aria-labelledby={`${id}-${g.seccion}`}>
                    <div id={`${id}-${g.seccion}`} className="px-4 pt-3 pb-1 text-sm text-tinta-suave">{t.nav[g.seccion]}</div>
                    {g.items.map((o, i) => fila(o, desde + i))}
                  </div>
                )
              })}
            </div>

            <p aria-hidden="true" className="pointer-coarse:hidden flex gap-5 px-4 py-2.5 border-t border-linea text-xs text-tinta-suave">
              {t.buscarTeclas.map(([tecla, que]) => (
                <span key={tecla}><kbd className="mr-1.5 font-mono text-tinta">{tecla}</kbd>{que}</span>
              ))}
            </p>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}

function Opcion({ id, o, señalada, copiada, fallo, t, alSeñalar, alElegir }) {
  const Icono = copiada ? Check : o.copia ? Copy : o.url ? ArrowUpRight : señalada ? CornerDownLeft : null
  return (
    <button
      type="button"
      id={id}
      role="option"
      tabIndex={-1}
      aria-selected={señalada}
      data-activo={señalada}
      // Con el movimiento y no al entrar: si la lista se desliza bajo un ratón quieto,
      // la fila señalada sigue siendo la de las flechas.
      onPointerMove={señalada ? undefined : alSeñalar}
      // El foco se queda en el campo, que es quien escucha las flechas.
      onMouseDown={(e) => e.preventDefault()}
      onClick={alElegir}
      className={`w-full flex items-center gap-3 px-4 py-2.5 text-left cursor-pointer ${señalada ? 'bg-zinc-100 dark:bg-zinc-900' : ''}`}
    >
      <span className="min-w-0 flex-1">
        <span className="text-base font-semibold leading-snug text-tinta line-clamp-2">{copiada ? t.buscarCopiada : o.titulo}</span>
        {o.sub && (
          <span className="mt-0.5 text-sm leading-snug text-tinta-fuerte line-clamp-2">
            {copiada ? t.buscarPegar : fallo ? t.buscarNoCopia : o.sub}
          </span>
        )}
      </span>
      {Icono && <Icono size={15} className="shrink-0 text-tinta-suave" />}
    </button>
  )
}
