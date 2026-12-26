// Cuánto está ampliada una demo. En la ficha de un concepto la caja va con `zoom`, y
// ahí el ratón se mide en la pantalla mientras que lo que se pinta dentro se mide en
// la caja sin ampliar: todo lo que siga al puntero en píxeles divide por esto.
export const escalaDe = (el) => el.getBoundingClientRect().width / el.offsetWidth || 1
