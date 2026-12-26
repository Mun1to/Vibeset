// Una fecha escrita para leerse. Al mediodía a propósito: a medianoche, quien está al
// oeste de Greenwich vería el día anterior.
export const fechaLarga = (iso, lang) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-ES', { dateStyle: 'long' }).format(new Date(`${iso}T12:00:00`))
