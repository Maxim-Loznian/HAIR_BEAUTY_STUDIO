import type { ReactNode } from 'react'

type Props = {
  id?: string
  eyebrow?: string
  title?: string
  lead?: string
  children: ReactNode
  tone?: 'milk' | 'beige' | 'powder' | 'ink'
}

export function Section({ id, eyebrow, title, lead, children, tone = 'milk' }: Props) {
  return (
    <section id={id} className={tone === 'milk' ? 'section' : `section section--${tone}`}>
      <div className="container">
        {(eyebrow || title || lead) && (
          <header className="section__head">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
            {lead && <p className="lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
