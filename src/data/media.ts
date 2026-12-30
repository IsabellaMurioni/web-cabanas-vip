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
export function photo(name: string, alt: string, position?: string): Media {
  const url = (width: number) => find(photoFiles, `../assets/fotos/${name}-${width}.webp`)
  return {
    src: url(1600),
    srcSet: [800, 1600, 2400].map((width) => `${url(width)} ${width}w`).join(', '),
    alt,
    position,
  }
}

/** Video sin sonido que se repite, con una versión para celular. La foto `nombre.webp` se ve mientras carga. */
function video(name: string, alt: string, position?: string): Media {
  const file = (suffix: string) => find(videoFiles, `../assets/videos/${name}${suffix}`)
  return { src: file('.webp'), alt, position, video: { phone: file('-celular.mp4'), desktop: file('.mp4') } }
}

export const media = {
  llegada: video('llegada', 'Vista aérea del complejo y la pileta, con el mar en el horizonte'),
  complejo: video('complejo', 'Las cabañas y el jardín central vistos desde arriba'),
  pileta: video('pileta', 'La pileta, con las reposeras y las sombrillas detrás'),
  piletaDesdeArriba: video('pileta-desde-arriba', 'La pileta y el solárium vistos desde arriba', '50% 70%'),
  relax: video('relax', 'Reposeras, mesas y sombrillas de paja en el jardín'),
  parrillas: video('parrillas', 'Las parrillas al aire libre, con mesas bajo las sombrillas'),
  frente: photo('exterior/frente', 'Frente de Cabañas Vip, con el cartel de entrada'),
  desdeElAire: photo('exterior/desde-el-aire', 'El complejo visto desde el aire'),
  jardin: photo('jardin/pileta-y-sombrillas', 'Jardín con sombrillas de paja, reposeras y la pileta'),
  reposeras: photo('jardin/reposeras', 'Reposeras de madera sobre el césped'),
  jugo: photo('servicios/jugo', 'Jarra de jugo sobre una mesa, frente a las reposeras y la pileta'),
  desayuno: photo('servicios/desayuno', 'Desayuno servido en la mesa de una cabaña'),
  dormitorio: photo('servicios/dormitorio', 'Cama matrimonial con toallas limpias, bajo techo de madera'),
  comedor: photo('servicios/comedor', 'Comedor de Casa Jamaica, con mesa de madera junto a la ventana'),
  solarium: photo('servicios/reposeras', 'Reposeras en fila sobre el césped, con sombrillas de paja'),
  hamacas: photo('servicios/hamacas', 'Hamacas de madera en el jardín, con la pileta detrás'),
  picada: photo('servicios/picada', 'Picada y bebidas en una mesa del quincho'),
  jardinDeNoche: photo('servicios/jardin-de-noche', 'El jardín y la pileta iluminados de noche'),
  quincho: photo('servicios/quincho', 'Quincho cubierto, con parrilla y mesas'),
  cascada: photo('servicios/cascada', 'Cascada del jardín iluminada de azul'),
}
