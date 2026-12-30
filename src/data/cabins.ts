import { photo } from './media'
import type { Cabin, Photo } from '@/types'

const cabinPhoto = (label: string, file: string, alt: string): Photo => ({
  label,
  media: photo(`cabanas/${file}`, alt),
})

/** Cada tipo reúne varias cabañas: el nombre dice a cuál corresponde la foto. */
const photosFor2 = [
  cabinPhoto(
    'Dormitorio · Bahama',
    'bahama/dormitorio',
    'Cama matrimonial bajo techo de madera, con pared de ladrillo',
  ),
  cabinPhoto(
    'Comedor · Bahama',
    'bahama/comedor',
    'Mesa junto a la escalera de madera, con la cocina al lado',
  ),
  cabinPhoto('Cocina · Bahama', 'bahama/cocina', 'Cocina con horno, pava eléctrica y microondas'),
  cabinPhoto('Placard · Bahama', 'bahama/dormitorio-placard', 'Dormitorio con placard de madera'),
  cabinPhoto('Baño · Bahama', 'bahama/bano', 'Baño con lavatorio y espejo'),
  cabinPhoto('Entrada · Bahama', 'bahama/entrada', 'Puerta de entrada con el cartel de Bahama'),
]

const photosFor4 = [
  cabinPhoto(
    'Comedor · Acapulco',
    'acapulco/comedor',
    'Comedor con techo de madera y dos camas individuales detrás',
  ),
  cabinPhoto('Dormitorio · Acapulco', 'acapulco/dormitorio', 'Cama matrimonial bajo techo de madera'),
  cabinPhoto('Cocina · Acapulco', 'acapulco/cocina', 'Cocina con horno y microondas'),
  cabinPhoto('Dormitorio · Hawai', 'hawai/dormitorio', 'Cama matrimonial, placard y ventilador'),
  cabinPhoto('Camas individuales · Hawai', 'hawai/camas', 'Dos camas individuales vistas desde la escalera'),
  cabinPhoto('Cocina · Hawai', 'hawai/cocina', 'Cocina con mesada, microondas y horno'),
  cabinPhoto('Baño · Hawai', 'hawai/bano', 'Baño con ducha y lavatorio'),
  cabinPhoto('Dormitorio · Ibiza', 'ibiza/dormitorio', 'Cama matrimonial bajo techo de madera'),
  cabinPhoto('Camas individuales · Ibiza', 'ibiza/camas', 'Dos camas individuales en la planta baja'),
  cabinPhoto('Comedor · Ibiza', 'ibiza/comedor', 'Mesa de madera junto a la ventana'),
  cabinPhoto('Cocina · Ibiza', 'ibiza/cocina', 'Cocina con horno, pava eléctrica y microondas'),
  cabinPhoto('Entrada · Acapulco', 'acapulco/entrada', 'Puerta de entrada con el cartel de Acapulco'),
]

const photosFor7 = [
  cabinPhoto(
    'Comedor · Vallarta',
    'vallarta/living',
    'Comedor amplio con barra, televisor y escalera de madera',
  ),
  cabinPhoto('Dormitorio · Vallarta', 'vallarta/dormitorio', 'Cama matrimonial bajo techo de madera'),
  cabinPhoto('Planta alta · Vallarta', 'vallarta/camas-altas', 'Tres camas individuales en la planta alta'),
  cabinPhoto('Planta baja · Vallarta', 'vallarta/camas-bajas', 'Dos camas individuales en la planta baja'),
  cabinPhoto('Cocina · Vallarta', 'vallarta/cocina', 'Cocina con horno, microondas y barra'),
  cabinPhoto('Baño · Vallarta', 'vallarta/bano', 'Baño con ducha y lavatorio'),
  cabinPhoto('Entrada · Vallarta', 'vallarta/entrada', 'Puerta de entrada con el cartel de Vallarta'),
]

const photosJamaica = [
  cabinPhoto('Frente', 'jamaica/frente', 'Frente de ladrillo de Casa Jamaica, con jardín y sauce'),
  cabinPhoto('Mesa afuera', 'jamaica/mesa', 'Mesa y sillas junto a la entrada'),
  cabinPhoto('Horno de barro', 'jamaica/horno', 'Horno de barro en el jardín'),
  cabinPhoto('Comedor', 'jamaica/comedor', 'Comedor con mesa de madera y paredes de ladrillo'),
  cabinPhoto('Cocina', 'jamaica/cocina', 'Cocina con alacenas de madera, horno y microondas'),
  cabinPhoto('Dormitorio', 'jamaica/dormitorio', 'Dormitorio con cama matrimonial'),
  cabinPhoto('Camas individuales', 'jamaica/camas', 'Cama marinera y cama individual'),
  cabinPhoto('Baño', 'jamaica/bano', 'Baño con ducha y lavatorio'),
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
    photos: photosFor2,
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
    // Falta el material de Maui, la única para 3.
    photos: [],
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
    photos: photosFor4,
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
    photos: photosFor7,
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
    photos: photosJamaica,
  },
]
