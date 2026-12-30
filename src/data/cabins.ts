import { photo } from './media'
import type { Cabin, Photo } from '@/types'

/** Fotos de una cabaña: título, archivo y descripción. */
function photosOf(
  folder: string,
  list: [label: string, file: string, alt: string][],
  unit?: string,
): Photo[] {
  return list.map(([label, file, alt]) => ({
    label: unit ? `${label} · ${unit}` : label,
    unit,
    media: photo(`cabanas/${folder}/${file}`, alt),
  }))
}

/**
 * La web agrupa las cabañas por capacidad. Cada foto dice a cuál corresponde.
 * Sin fotos por ahora: Bahia (2), Cozumel e Itaparica (4), Aruba, Buzios y Cancún (7).
 */
const bahama = photosOf(
  'bahama',
  [
    ['Dormitorio', 'dormitorio', 'Cama matrimonial bajo techo de madera, con pared de ladrillo'],
    ['Comedor', 'comedor', 'Mesa junto a la escalera de madera, con la cocina al lado'],
    ['Cocina', 'cocina', 'Cocina con horno, pava eléctrica y microondas'],
    ['Placard', 'dormitorio-placard', 'Dormitorio con placard de madera'],
    ['Baño', 'bano', 'Baño con lavatorio y espejo'],
    ['Entrada', 'entrada', 'Puerta de entrada con el cartel de Bahama'],
  ],
  'Bahama',
)

const maui = photosOf(
  'maui',
  [
    ['Dormitorio', 'dormitorio', 'Cama matrimonial en la planta alta, con pared de ladrillo'],
    ['Planta baja', 'ambiente', 'Cama individual junto a la escalera de madera, con la cocina al lado'],
    ['Cama individual', 'cama', 'Cama individual en la planta baja'],
    ['Comedor', 'comedor', 'Mesa puesta para tres junto a la pared de ladrillo'],
    ['Cocina', 'cocina', 'Cocina con horno y pava eléctrica'],
    ['Baño', 'bano', 'Baño con ducha y lavatorio'],
    ['Entrada', 'entrada', 'Puerta de entrada con el cartel de Maui'],
  ],
  'Maui',
)

const acapulco = photosOf(
  'acapulco',
  [
    ['Comedor', 'comedor', 'Comedor con techo de madera y dos camas individuales detrás'],
    ['Dormitorio', 'dormitorio', 'Cama matrimonial bajo techo de madera'],
    ['Cocina', 'cocina', 'Cocina con horno y microondas'],
    ['Entrada', 'entrada', 'Puerta de entrada con el cartel de Acapulco'],
  ],
  'Acapulco',
)

const hawai = photosOf(
  'hawai',
  [
    ['Dormitorio', 'dormitorio', 'Cama matrimonial, placard y ventilador'],
    ['Camas individuales', 'camas', 'Dos camas individuales vistas desde la escalera'],
    ['Cocina', 'cocina', 'Cocina con mesada, microondas y horno'],
    ['Baño', 'bano', 'Baño con ducha y lavatorio'],
  ],
  'Hawai',
)

const ibiza = photosOf(
  'ibiza',
  [
    ['Dormitorio', 'dormitorio', 'Cama matrimonial bajo techo de madera'],
    ['Camas individuales', 'camas', 'Dos camas individuales en la planta baja'],
    ['Comedor', 'comedor', 'Mesa de madera junto a la ventana'],
    ['Cocina', 'cocina', 'Cocina con horno, pava eléctrica y microondas'],
  ],
  'Ibiza',
)

const ipanema = photosOf(
  'ipanema',
  [
    ['Comedor', 'comedor', 'Mesa bajo la escalera de madera y dos camas individuales'],
    ['Dormitorio', 'dormitorio', 'Cama matrimonial con pared de ladrillo'],
    ['Camas individuales', 'camas', 'Dos camas individuales vistas desde arriba'],
    ['Cocina', 'cocina', 'Cocina y mesa en un mismo ambiente'],
  ],
  'Ipanema',
)

const maceio = photosOf(
  'maceio',
  [
    ['Comedor', 'comedor', 'Mesa con el desayuno servido, junto a la pared de ladrillo'],
    ['Dormitorio', 'dormitorio', 'Cama matrimonial en la planta alta'],
    ['Camas individuales', 'camas', 'Dos camas individuales vistas desde arriba'],
    ['Cocina', 'cocina', 'Mesa de madera junto a la cocina'],
    ['Entrada', 'entrada', 'Puerta de entrada de Maceio, con ventana y enredadera'],
  ],
  'Maceio',
)

const vallarta = photosOf(
  'vallarta',
  [
    ['Comedor', 'living', 'Comedor amplio con barra, televisor y escalera de madera'],
    ['Dormitorio', 'dormitorio', 'Cama matrimonial bajo techo de madera'],
    ['Planta alta', 'camas-altas', 'Tres camas individuales en la planta alta'],
    ['Planta baja', 'camas-bajas', 'Dos camas individuales en la planta baja'],
    ['Cocina', 'cocina', 'Cocina con horno, microondas y barra'],
    ['Baño', 'bano', 'Baño con ducha y lavatorio'],
    ['Entrada', 'entrada', 'Puerta de entrada con el cartel de Vallarta'],
  ],
  'Vallarta',
)

const jamaica = photosOf('jamaica', [
  ['Frente', 'frente', 'Frente de ladrillo de Casa Jamaica, con jardín y sauce'],
  ['Mesa afuera', 'mesa', 'Mesa y sillas junto a la entrada'],
  ['Horno de barro', 'horno', 'Horno de barro en el jardín'],
  ['Comedor', 'comedor', 'Comedor con mesa de madera y paredes de ladrillo'],
  ['Cocina', 'cocina', 'Cocina con alacenas de madera, horno y microondas'],
  ['Dormitorio', 'dormitorio', 'Dormitorio con cama matrimonial'],
  ['Camas individuales', 'camas', 'Cama marinera y cama individual'],
  ['Baño', 'bano', 'Baño con ducha y lavatorio'],
])

/** 14 cabañas + Casa Jamaica. */
export const TOTAL_UNITS = 15

export const cabins: Cabin[] = [
  {
    slug: 'para-2',
    name: 'Para 2 personas',
    kind: 'cabana',
    capacity: { min: 1, max: 2 },
    area: 32,
    beds: { double: 1, single: 0 },
    bathrooms: 1,
    summary: 'Dúplex con cocina equipada, comedor y dormitorio matrimonial en planta alta.',
    photos: bahama,
  },
  {
    slug: 'para-3',
    name: 'Para 3 personas',
    kind: 'cabana',
    capacity: { min: 3, max: 3 },
    area: 42,
    bedrooms: 1,
    beds: { double: 1, single: 1 },
    bathrooms: 1,
    summary: 'Dúplex con una cama individual en planta baja y dormitorio matrimonial en planta alta.',
    photos: maui,
  },
  {
    slug: 'para-4',
    name: 'Para 4 personas',
    kind: 'cabana',
    capacity: { min: 4, max: 4 },
    area: 52,
    bedrooms: 1,
    beds: { double: 1, single: 2 },
    bathrooms: 1,
    summary: 'Dúplex con dos camas individuales en planta baja y dormitorio matrimonial en planta alta.',
    photos: [...acapulco, ...hawai, ...ibiza, ...ipanema, ...maceio],
  },
  {
    slug: 'para-6-7',
    name: 'Para 6/7 personas',
    kind: 'cabana',
    capacity: { min: 6, max: 7 },
    area: 78,
    bedrooms: 2,
    beds: { double: 1, single: 5 },
    bathrooms: 1,
    summary: 'La más amplia del complejo: dúplex con dos dormitorios en planta alta.',
    photos: vallarta,
  },
  {
    slug: 'casa-jamaica',
    name: 'Casa Jamaica',
    kind: 'casa',
    capacity: { min: 5, max: 5 },
    bedrooms: 1,
    beds: { double: 1, single: 3 },
    bathrooms: 1,
    summary: 'Casa individual del complejo, con acceso a la pileta y a todas las instalaciones.',
    photos: jamaica,
  },
]
