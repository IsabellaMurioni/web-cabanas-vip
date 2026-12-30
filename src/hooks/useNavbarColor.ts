import { useEffect } from 'react'

/** Color de la barra mientras la página está abierta. Al salir vuelve al amarillo pastel. */
export function useNavbarColor(color: string) {
  useEffect(() => {
    document.documentElement.style.setProperty('--navbar', color)
  }, [color])

  useEffect(() => () => void document.documentElement.style.removeProperty('--navbar'), [])
}
