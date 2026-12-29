import type { Cabin } from '@/types'

/** Ej.: "1 cama matrimonial y 2 individuales". */
export function bedsLabel({ double, single }: Cabin['beds']) {
  const main = `${double} ${double === 1 ? 'cama matrimonial' : 'camas matrimoniales'}`
  if (single === 0) return main
  return `${main} y ${single} ${single === 1 ? 'individual' : 'individuales'}`
}
