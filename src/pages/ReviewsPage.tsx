import { PageHero } from '../components/PageHero'
import { reviews } from '../data/reviews'
import { usePageTitle } from '../hooks/usePageTitle'

export function ReviewsPage() {
  usePageTitle('Відгуки')

  return (
    <>
      <PageHero
        eyebrow="Враження"
        title="Відгуки"
        lead="Короткі історії після фарбування, стрижки і догляду. Тексти прикладні, їх можна замінити реальними відгуками."
      />
      <section className="section">
        <div className="container grid cards-3">
          {reviews.map((review) => (
            <article className="quote" key={review.id}>
              <p>«{review.text}»</p>
              <div>
                <strong>{review.name}</strong>
                <div className="meta">{review.service}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
