import { restoration } from '../data/restoration'
import { CatalogPage } from './CatalogPage'

export function RestorationPage() {
  return (
    <CatalogPage
      eyebrow="Догляд"
      title="Відновлення волосся"
      lead="Гарячий і холодний ботокс, кератин, нанопластика, реконструкція та SPA. Це салонний догляд для гладкості, блиску і комфорту — без медичних обіцянок."
      items={restoration}
    />
  )
}
