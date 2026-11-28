import { BookingForm } from '../components/BookingForm'
import { PageHero } from '../components/PageHero'
import { usePageTitle } from '../hooks/usePageTitle'

export function BookingPage() {
  usePageTitle('Онлайн-запис')

  return (
    <>
      <PageHero
        eyebrow="Демонстрація"
        title="Онлайн-запис"
        lead="Оберіть послугу, дату й час, щоб побачити, як працює форма. Заявку не збережено і не надіслано — персональні дані нікуди не потрапляють."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <BookingForm />
        </div>
      </section>
    </>
  )
}
