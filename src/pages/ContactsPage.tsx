import type { MouseEvent } from 'react'
import { PageHero } from '../components/PageHero'
import { contacts } from '../data/contacts'
import { usePageTitle } from '../hooks/usePageTitle'

function holdPlaceholder(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (href === '#') event.preventDefault()
}

export function ContactsPage() {
  usePageTitle('Контакти')

  return (
    <>
      <PageHero
        eyebrow="Салон"
        title="Контакти"
        lead="Зателефонуйте або напишіть, щоб домовитися про візит. Онлайн-форма на сайті поки лише показує сценарій запису."
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="card pad">
            <p className="eyebrow">Адреса</p>
            <h2 style={{ fontSize: '2.2rem' }}>{contacts.address}</h2>
            <p>
              <a href={contacts.phoneHref}>{contacts.phone}</a>
            </p>
            <p className="muted">{contacts.email}</p>
            <h3 style={{ marginTop: '0.6rem' }}>Графік</h3>
            <ul>
              {contacts.schedule.map((row) => (
                <li key={row.days}>
                  {row.days}: {row.hours}
                </li>
              ))}
            </ul>
            <div className="card__links">
              <a href={contacts.instagram} onClick={(event) => holdPlaceholder(event, contacts.instagram)}>
                Instagram
              </a>
              <a href={contacts.telegram} onClick={(event) => holdPlaceholder(event, contacts.telegram)}>
                Telegram
              </a>
            </div>
            <p className="note">{contacts.note}</p>
          </div>
          <div className="map-placeholder" role="img" aria-label={`Приклад мапи: ${contacts.address}`}>
            <p className="eyebrow">На мапі</p>
            <h2 style={{ fontSize: '2.4rem' }}>{contacts.salon}</h2>
            <p>{contacts.address}</p>
            <p className="muted">Схема-приклад. Інтерактивна карта з’явиться разом із остаточною адресою.</p>
          </div>
        </div>
      </section>
    </>
  )
}
