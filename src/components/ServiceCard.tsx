import { Link } from 'react-router-dom'
import type { Offering } from '../data/types'

export function ServiceCard({ item }: { item: Offering }) {
  return (
    <article className="card">
      <img src={item.image} alt={item.imageAlt} width={900} height={675} />
      <div className="card__body">
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <p className="muted">{item.forWhom}</p>
        <ul>
          {item.includes.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="meta">Орієнтовно {item.duration}</p>
        <div className="card__links">
          <Link className="link" to="/prays">
            Прайс
          </Link>
          <Link className="link" to={`/zapis?service=${item.id}`}>
            Записатися
          </Link>
        </div>
      </div>
    </article>
  )
}
