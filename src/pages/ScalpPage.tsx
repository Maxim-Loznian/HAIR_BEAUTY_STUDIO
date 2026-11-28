import { scalpCare } from '../data/scalp'
import { CatalogPage } from './CatalogPage'

export function ScalpPage() {
  return (
    <CatalogPage
      eyebrow="Комфорт"
      title="Догляд за шкірою голови"
      lead="М’яке очищення, пілінг, зволоження і ритуал комфорту. Опис — про свіжість, чистоту і відчуття доглянутої шкіри голови."
      items={scalpCare}
    />
  )
}
