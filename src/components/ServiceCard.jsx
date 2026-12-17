import './ServiceCard.css'

export default function ServiceCard({ title, items = [], variant }) {
  return (
    <article className={`service-card service-card-${variant}`}>
      <h2>{title}</h2>
      {items.length > 0 && (
        <ul>
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
    </article>
  )
}
