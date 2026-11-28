import { PageHero } from '../components/PageHero'
import { PriceTable } from '../components/PriceTable'
import { priceDisclaimer, prices } from '../data/prices'
import { usePageTitle } from '../hooks/usePageTitle'

export function PricesPage() {
  usePageTitle('Прайс')

  return (
    <>
      <PageHero
        eyebrow="Вартість"
        title="Прайс-лист"
        lead="Орієнтовні ціни для знайомства з салоном. Точну суму називаємо після того, як бачимо довжину і густоту волосся."
      />
      <section className="section">
        <div className="container">
          {prices.map((group) => (
            <PriceTable key={group.id} group={group} />
          ))}
          <p className="note">{priceDisclaimer}</p>
        </div>
      </section>
    </>
  )
}
