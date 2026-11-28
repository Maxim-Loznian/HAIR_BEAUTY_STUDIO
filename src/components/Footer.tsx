import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { contacts } from '../data/contacts'
import { navItems } from '../data/navigation'

function socialClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (href === '#') event.preventDefault()
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">Салон</p>
          <h2 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>{contacts.salon}</h2>
          <p className="muted">{contacts.address}</p>
          <p>
            <a href={contacts.phoneHref}>{contacts.phone}</a>
          </p>
        </div>
        <div>
          <p className="eyebrow">Розділи</p>
          <div className="footer-links">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">Соціальні мережі</p>
          <div className="footer-links">
            <a href={contacts.instagram} onClick={(event) => socialClick(event, contacts.instagram)}>
              Instagram
            </a>
            <a href={contacts.telegram} onClick={(event) => socialClick(event, contacts.telegram)}>
              Telegram
            </a>
            <Link to="/zapis">Онлайн-запис</Link>
          </div>
        </div>
      </div>
      <div className="container legal">
        <p>{contacts.note}</p>
        <p>Ілюстративні фото: Unsplash.</p>
      </div>
    </footer>
  )
}
