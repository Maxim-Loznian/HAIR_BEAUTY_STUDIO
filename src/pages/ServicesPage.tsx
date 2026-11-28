import { services } from '../data/services'
import { CatalogPage } from './CatalogPage'

export function ServicesPage() {
  return (
    <CatalogPage
      eyebrow="Колір і форма"
      title="Послуги"
      lead="AirTouch, balayage, shatush, мелірування, фарбування, стрижки та укладки. Тривалість орієнтовна і залежить від довжини волосся."
      items={services}
    />
  )
}
