import { useRef } from 'react'
import { reviews } from '../data/reviews'

export function ReviewSlider() {
  const scroller = useRef<HTMLDivElement>(null)

  function move(direction: number) {
    scroller.current?.scrollBy({ left: direction * 320, behavior: 'smooth' })
  }

  return (
    <div className="slider-wrap">
      <div className="slider-nav">
        <button type="button" onClick={() => move(-1)} aria-label="Попередній відгук">
          ←
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Наступний відгук">
          →
        </button>
      </div>
      <div className="slider" ref={scroller}>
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
    </div>
  )
}
