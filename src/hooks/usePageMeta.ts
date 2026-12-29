import { useEffect } from 'react'
import { site } from '@/data/site'

/** Título y descripción de cada página para el navegador y los buscadores. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | ${site.name}`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
