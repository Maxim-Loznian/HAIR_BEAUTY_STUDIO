import { useState } from 'react'
import { BeforeAfter } from '../components/BeforeAfter'
import { PageHero } from '../components/PageHero'
import { gallery, galleryFilters, galleryNote } from '../data/gallery'
import type { GalleryCategory } from '../data/types'
import { usePageTitle } from '../hooks/usePageTitle'

export function GalleryPage() {
  usePageTitle('Галерея')
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all')
  const items = filter === 'all' ? gallery : gallery.filter((item) => item.category === filter)

  return (
    <>
      <PageHero
        eyebrow="Роботи"
        title="Галерея до і після"
        lead="Порівняйте кадри повзунком. Фото показують напрям образів і не є реальними роботами клієнтів цього салону."
      />
      <section className="section">
        <div className="container">
          <div className="filters" role="toolbar" aria-label="Фільтр галереї">
            {galleryFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={filter === item.id ? 'is-active' : undefined}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="grid cards-3">
            {items.map((item) => (
              <article key={item.id}>
                <BeforeAfter
                  before={item.before}
                  after={item.after}
                  beforeAlt={item.beforeAlt}
                  afterAlt={item.afterAlt}
                  title={item.title}
                />
                <h3 style={{ marginTop: '0.75rem' }}>{item.title}</h3>
              </article>
            ))}
          </div>
          <p className="note">{galleryNote}</p>
        </div>
      </section>
    </>
  )
}
