import type { Media } from '@/types'

const photoFiles = import.meta.glob<string>('../assets/fotos/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
const videoFiles = import.meta.glob<string>('../assets/videos/*.{mp4,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function find(files: Record<string, string>, path: string) {
  const url = files[path]
  if (!url) throw new Error(`Falta el archivo ${path}`)
  return url
}

/** Cada foto está en tres anchos y el navegador baja el que necesita: `carpeta/nombre-800.webp`. */
function photo(name: string, alt: string, position?: string): Media {
  const url = (width: number) => find(photoFiles, `../assets/fotos/${name}-${width}.webp`)
  return {
    src: url(1600),
    srcSet: [800, 1600, 2400].map((width) => `${url(width)} ${width}w`).join(', '),
    alt,
    position,
  }
}

/** Video sin sonido que se repite. La foto `nombre.webp` se ve mientras carga. */
function video(name: string, alt: string, options: { large?: boolean; position?: string } = {}): Media {
  const file = (suffix: string) => find(videoFiles, `../assets/videos/${name}${suffix}`)
  return {
    src: file('.webp'),
    alt,
    position: options.position,
    video: { small: file('-1280.mp4'), large: options.large ? file('-1600.mp4') : undefined },
  }
}

export const media = {
  llegada: video('llegada', 'Vista aérea del complejo y la pileta, con el mar en el horizonte', {
    large: true,
  }),
  complejo: video('complejo', 'Las cabañas y el jardín central vistos desde arriba', { large: true }),
  pileta: video('pileta', 'La pileta, con las reposeras y las sombrillas detrás'),
  piletaDesdeArriba: video('pileta-desde-arriba', 'La pileta y el solárium vistos desde arriba', {
    large: true,
  }),
  relax: video('relax', 'Reposeras, mesas y sombrillas de paja en el jardín'),
  parrillas: video('parrillas', 'Las parrillas al aire libre, con mesas bajo las sombrillas'),
  frente: photo('exterior/frente', 'Frente de Cabañas Vip, con el cartel de entrada'),
  desdeElAire: photo('exterior/desde-el-aire', 'El complejo visto desde el aire'),
  jardin: photo('jardin/pileta-y-sombrillas', 'Jardín con sombrillas de paja, reposeras y la pileta'),
  reposeras: photo('jardin/reposeras', 'Reposeras de madera sobre el césped'),
  quincho: photo('quincho/salon', 'Quincho cubierto, con parrilla y mesas'),
  cocina: photo('cabanas/cocina', 'Cocina de una cabaña, con la mesa puesta', '55% 50%'),
  dormitorio: photo('cabanas/dormitorio', 'Dormitorio con techo de madera y pared de ladrillo', '75% 50%'),
}
