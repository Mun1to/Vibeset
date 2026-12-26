// Los objetos en 3D de las caras nuevas. Los modela y los pinta una escena propia; aquí solo
// llegan las fotos, así que la portada no carga ningún motor 3D.
const FOTOS = import.meta.glob('../../assets/objetos/*.webp', { eager: true, query: '?url', import: 'default' })
export const objeto = (nombre) => FOTOS[`../../assets/objetos/${nombre}.webp`]
