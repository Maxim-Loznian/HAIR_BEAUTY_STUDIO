type Props = {
  eyebrow: string
  title: string
  lead: string
}

export function PageHero({ eyebrow, title, lead }: Props) {
  return (
    <header className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </header>
  )
}
