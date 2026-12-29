import { PageHero } from '@/components/layout/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { media } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Página no encontrada')

  return (
    <PageHero
      media={media.reposeras}
      size="full"
      title={
        <>
          Esta página <em>no existe</em>
        </>
      }
    >
      <ButtonLink to="/" variant="light" arrow>
        Volver al inicio
      </ButtonLink>
    </PageHero>
  )
}
