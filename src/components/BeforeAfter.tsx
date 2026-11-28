import { useState } from 'react'

type Props = {
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
  title?: string
}

export function BeforeAfter({ before, after, beforeAlt, afterAlt, title }: Props) {
  const [value, setValue] = useState(52)

  return (
    <figure className="compare">
      <img src={after} alt={afterAlt} width={900} height={1200} />
      <img
        src={before}
        alt={beforeAlt}
        width={900}
        height={1200}
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      />
      <span className="compare__tag compare__tag--before">До</span>
      <span className="compare__tag compare__tag--after">Після</span>
      <input
        className="compare__range"
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={title ? `Порівняння «${title}»: до і після` : 'Порівняння фото до і після'}
        onChange={(event) => setValue(Number(event.target.value))}
      />
    </figure>
  )
}
