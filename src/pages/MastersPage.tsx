import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { masters } from '../data/masters'
import { usePageTitle } from '../hooks/usePageTitle'

export function MastersPage() {
  usePageTitle('Майстри')

  return (
    <>
      <PageHero
        eyebrow="Команда"
        title="Майстри салону"
        lead="Картки з прикладами імен, спеціалізацій і стажу. Замініть тексти та фото у файлі майстрів, коли з’являться дані команди."
      />
      <section className="section">
        <div className="container grid cards-2">
          {masters.map((master) => (
            <article className="card master" key={master.id}>
              <img src={master.image} alt={master.imageAlt} width={800} height={800} />
              <div className="card__body">
                <h2>{master.name}</h2>
                <p className="meta">
                  {master.role} · {master.experience}
                </p>
                <p>{master.bio}</p>
                <div className="tags">
                  {master.focus.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <Link className="link" to={`/zapis?master=${master.id}`}>
                  Обрати в демо-записі
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
