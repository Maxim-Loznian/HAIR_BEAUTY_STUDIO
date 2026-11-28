import { Button } from '../components/Button'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Сторінку не знайдено')

  return (
    <section className="page-hero empty">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Такої сторінки немає</h1>
        <p className="lead">Поверніться на головну або відкрийте запис.</p>
        <div className="hero__actions">
          <Button to="/">На головну</Button>
          <Button to="/zapis" variant="ghost">
            Запис
          </Button>
        </div>
      </div>
    </section>
  )
}
