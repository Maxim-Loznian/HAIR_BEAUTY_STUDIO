import { Link } from 'react-router-dom'
import { BeforeAfter } from '../components/BeforeAfter'
import { Button } from '../components/Button'
import { ReviewSlider } from '../components/ReviewSlider'
import { Section } from '../components/Section'
import { gallery } from '../data/gallery'
import { masters } from '../data/masters'
import { services } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'

const categories = [
  {
    to: '/poslugy',
    title: 'Фарбування і стрижки',
    text: 'AirTouch, balayage, стрижка й укладка.',
    image: '/images/color.jpg',
    alt: 'Волосся з м’яким кольором',
  },
  {
    to: '/vidnovlennia',
    title: 'Відновлення волосся',
    text: 'Гладкість, блиск і комфорт на дотик.',
    image: '/images/care.jpg',
    alt: 'Гладке доглянуте волосся',
  },
  {
    to: '/shkira-golovy',
    title: 'Шкіра голови',
    text: 'Очищення, свіжість і спокійний догляд.',
    image: '/images/wash.jpg',
    alt: 'Догляд за волоссям у салоні',
  },
]

export function HomePage() {
  usePageTitle('Головна')

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">HAIR BEAUTY STUDIO</p>
          <h1>Волосся, у якому хочеться лишатися</h1>
          <p>
            Преміальний салон кольору, стрижки й догляду. Молочні, теплі тони і спокійна робота майстра —
            без поспіху і без зайвих обіцянок.
          </p>
          <div className="hero__actions">
            <Button to="/zapis">Записатися</Button>
            <Button to="/poslugy" variant="light">
              Послуги
            </Button>
          </div>
        </div>
      </section>

      <Section eyebrow="Салон" title="Три напрями, одна естетика" lead="Оберіть, з чого почати візит.">
        <div className="grid cards-3">
          {categories.map((item) => (
            <Link className="category" key={item.to} to={item.to}>
              <img src={item.image} alt={item.alt} width={900} height={700} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        tone="beige"
        eyebrow="Послуги"
        title="Колір і форма"
        lead="Кілька технік, з яких найчастіше починають знайомство з салоном."
      >
        <div className="grid cards-4">
          {services.slice(0, 4).map((service) => (
            <article className="card" key={service.id}>
              <img src={service.image} alt={service.imageAlt} width={800} height={600} />
              <div className="card__body">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <Link className="link" to={`/zapis?service=${service.id}`}>
                  Записатися
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div style={{ marginTop: '1.4rem' }}>
          <Button to="/poslugy" variant="ghost">
            Усі послуги
          </Button>
        </div>
      </Section>

      <Section
        eyebrow="Галерея"
        title="До і після"
        lead="Потягніть повзунок. Це ілюстративні приклади, не фото клієнтів салону."
      >
        <div className="grid cards-3">
          {gallery.slice(0, 3).map((item) => (
            <div key={item.id}>
              <BeforeAfter
                before={item.before}
                after={item.after}
                beforeAlt={item.beforeAlt}
                afterAlt={item.afterAlt}
                title={item.title}
              />
              <h3 style={{ marginTop: '0.8rem' }}>{item.title}</h3>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '1.4rem' }}>
          <Button to="/galereia" variant="ghost">
            Уся галерея
          </Button>
        </div>
      </Section>

      <Section tone="powder" eyebrow="Команда" title="Майстри" lead="Імена й описи — приклад. Їх легко замінити у файлі даних.">
        <div className="grid cards-4">
          {masters.map((master) => (
            <article className="card master" key={master.id}>
              <img src={master.image} alt={master.imageAlt} width={700} height={700} />
              <div className="card__body">
                <h3>{master.name}</h3>
                <p className="meta">
                  {master.role} · {master.experience}
                </p>
                <Link className="link" to={`/zapis?master=${master.id}`}>
                  Обрати в демо-записі
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Відгуки" title="Що кажуть після візиту">
        <ReviewSlider />
        <div style={{ marginTop: '1.2rem' }}>
          <Button to="/vidguky" variant="ghost">
            Усі відгуки
          </Button>
        </div>
      </Section>

      <Section tone="ink" eyebrow="Візит" title="Запис поки демонстраційний" lead="Форма показує, як виглядатиме запис. Дані не зберігаються і не надсилаються.">
        <Button to="/zapis">Спробувати запис</Button>
      </Section>
    </>
  )
}
