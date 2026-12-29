import type { Cabin, Photo } from '@/types'

/** Lugares de la galería, a la espera de las fotos de cada cabaña. */
const pendingPhotos: Photo[] = [
  { label: 'Dormitorio' },
  { label: 'Comedor' },
  { label: 'Cocina' },
  { label: 'Baño' },
  { label: 'Exterior' },
]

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
    photos: pendingPhotos,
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
    photos: pendingPhotos,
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
    photos: pendingPhotos,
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
    photos: pendingPhotos,
  },
  {
    slug: 'casa-jamaica',
    name: 'Casa Jamaica',
    kind: 'casa',
    capacity: { min: 5, max: 5 },
    bedrooms: 1,
    beds: { double: 1, single: 3 },
    bathrooms: 1,
    summary:
      'Casa individual del complejo, con acceso a la pileta y a todas las instalaciones.',
    photos: pendingPhotos,
  },
]
