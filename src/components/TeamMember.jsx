import './TeamMember.css'

export default function TeamMember({ name, role, image }) {
  return (
    <article className="team-member">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{role}</p>
    </article>
  )
}
