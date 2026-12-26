// Lo que cuesta una web de fuera y si pide cuenta, dicho en una frase. El dato vive en cada
// ficha (`dinero`, `cuenta`) y se miró en su página ese día: los precios cambian solos, así
// que la sección enseña la fecha al lado.
export const REVISADOS = '2026-12-26'

const TEXTO = {
  es: { gratis: 'Gratis', parte: 'En parte gratis', pago: 'De pago', con: 'pide cuenta', sin: 'sin cuenta' },
  en: { gratis: 'Free', parte: 'Partly free', pago: 'Paid', con: 'needs an account', sin: 'no account' },
}

export function cuesta({ dinero, cuenta }, lang) {
  const t = TEXTO[lang]
  if (!dinero) return ''
  // De pago y sin cuenta no dice nada útil: lo que se quiere saber es que hay que pagar.
  if (dinero === 'pago') return t.pago
  return `${t[dinero]}, ${cuenta ? t.con : t.sin}`
}
