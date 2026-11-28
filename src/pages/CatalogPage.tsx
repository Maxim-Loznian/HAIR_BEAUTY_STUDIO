import { PageHero } from '../components/PageHero'
import { ServiceCard } from '../components/ServiceCard'
import type { Offering } from '../data/types'
import { usePageTitle } from '../hooks/usePageTitle'

type Props = {
  eyebrow: string
  title: string
  lead: string
  items: Offering[]
}

export function CatalogPage({ eyebrow, title, lead, items }: Props) {
  usePageTitle(title)

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <section className="section">
        <div className="container grid cards-2">
          {items.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  )
}
