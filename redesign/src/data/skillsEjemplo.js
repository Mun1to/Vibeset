// Una skill usada de verdad: lo que se escribe y lo que contesta el agente, tal cual.
//
// Se hizo en una carpeta limpia, con la skill puesta como dice su ficha y sin nada más, y
// la página que revisa es `respuestas/planes-<idioma>-0.html`: la que dio otro agente sin
// que nadie se la retocara. Los fallos que señala están ahí y sus arreglos se probaron.
// Si cambia el texto de la skill, se vuelve a lanzar y se cambia la respuesta con su fecha.
export const EJEMPLOS_SKILL = {
  'revisar-responsive': {
    modelo: 'Claude Sonnet 5.6',
    fecha: '2026-12-26',
    pagina: 'planes',
    // Lo que señala cada punto de la respuesta en la página, por su orden.
    senala: ['celda', 'corte', 'nota'],
    es: {
      escribes: '/revisar-responsive planes.html',
      contesta: `He revisado \`planes.html\` leyendo el código, sin renderizarlo en un navegador, así que lo que digo sobre cómo se ve cada ancho es una estimación a partir del CSS.

1. **El encabezado «Características» es invisible (390, 820 y 1440px)**, en \`planes.html:48-52\`. La regla \`th:first-child\` le pone fondo \`#f9fafb\` y conserva el texto blanco de \`th\`. **Arreglo:** añade después \`th:first-child { background: #1e3a8a; }\`.

2. **La tabla queda cortada y, al desplazarla, se pierden las etiquetas de fila (390px)**, en \`planes.html:36\`. \`min-width: 600px\` no cabe en los unos 350px disponibles. **Arreglo:** fija la primera columna con \`th:first-child, td:first-child { position: sticky; left: 0; }\`.

3. **La nota final se queda en unos 14,4px (390px)**, en \`planes.html:69\`. \`font-size: 0.9em\` baja del mínimo de 16px. **Arreglo:** usa \`font-size: 1rem\`, al menos en móvil.

La página en sí no debería desbordarse en horizontal, porque el \`overflow-x: auto\` de \`.contenedor\` contiene la tabla. No hay elementos táctiles ni usos de \`100vh\` que revisar.`,
    },
    en: {
      escribes: '/check-on-mobile plans.html',
      contesta: `I found three defects in \`plans.html\`, listed from most to least severe. I reviewed the code only and didn't render the page at any width.

1. **The "Feature" header is invisible (390, 820 and 1440px)**, \`plans.html:48-53\`. \`th:first-child\` overrides the blue header background with \`#f8fafc\` but keeps the white text from line 45. **Fix:** add \`thead th:first-child { background: #2c5282; }\` after that rule.

2. **Plan columns are cut off and row labels scroll away (390px)**, \`plans.html:36\`. The 600px \`min-width\` sits in a wrapper of about 350px, so you have to scroll sideways, and the feature names leave the screen as you compare Premium. The page itself doesn't overflow. **Fix:** make the first column stay in place with \`th:first-child, td:first-child { position: sticky; left: 0; }\`.

3. **The footnote is small on phones and long on desktop (390 and 1440px)**, \`plans.html:67-73\`. It renders at about 13.6px, and on desktop its roughly 85 characters can fit on one line, over the 75 limit. It's a minor issue for a footnote. **Fix:** set \`font-size: 1rem\` and \`max-width: 70ch\` on \`.note\`.

The other checks turned up nothing: the page has no tappable elements and no \`100vh\`, and I see no awkward breakpoint at 820px.`,
    },
  },
}
