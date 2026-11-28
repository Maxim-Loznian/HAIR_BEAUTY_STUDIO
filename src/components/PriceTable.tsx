import type { PriceGroup } from '../data/types'

export function PriceTable({ group }: { group: PriceGroup }) {
  return (
    <div className="price-block">
      <h2>{group.title}</h2>
      <table className="price-table">
        <thead>
          <tr>
            <th scope="col">Послуга</th>
            <th scope="col">Вартість</th>
          </tr>
        </thead>
        <tbody>
          {group.items.map((item) => (
            <tr key={item.name}>
              <td>
                {item.name}
                {item.note ? <span className="muted"> · {item.note}</span> : null}
              </td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
