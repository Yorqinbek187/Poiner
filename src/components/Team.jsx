import teamPhoto from '../assets/ja.png'
import teamMembers from './teamMembers'
import TeamMember from './TeamMember'
import './Team.css'

function TeamDecorations() {
  return (
    <svg className="team-decorations" viewBox="0 0 1200 670" preserveAspectRatio="none" aria-hidden="true">
      <g className="team-connector">
        <path d="M 34 79 H 392 V 123 H 34 V 517 H 511 V 461 H 610 V 352 H 811 V 296 H 1015 V 28 H 692 V 79 H 511 V 352" />
        <path d="M 700 543 H 895 V 478 H 1089 V 612" />
        <circle cx="34" cy="79" r="4" />
        <circle cx="1089" cy="612" r="4" />
        <circle cx="511" cy="517" r="3" />
      </g>
      <g className="team-dots">
        {Array.from({ length: 60 }, (_, i) => {
          const row = Math.floor(i / 12)
          const col = i % 12
          return <circle key={`left-${i}`} cx={34 + col * 15} cy={580 + row * 15} r={row > 2 ? 2.3 : 2} />
        })}
        {Array.from({ length: 45 }, (_, i) => {
          const row = Math.floor(i / 9)
          const col = i % 9
          return <circle key={`center-${i}`} cx={490 + col * 14} cy={525 + row * 14} r="1.8" />
        })}
      </g>
      <g className="team-polygons">
        <polygon points="988,92 1032,68 1072,101 1060,143 1010,148" />
        <polygon points="425,44 454,36 475,56 464,81 435,74" />
      </g>
    </svg>
  )
}

function TeamRows() {
  const rows = ['top', 'middle', 'bottom']
  return (
    <div className="team-member-rows">
      {rows.map((row) => (
        <div className={`team-member-row team-row-${row}`} key={row}>
          {teamMembers.filter((member) => member.row === row).map((member) => (
            <TeamMember key={member.name} {...member} />
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Team() {
  return (
    <main className="team-page">
      <TeamDecorations />
      <div className="content-container team-container">
        <h1>Наша команда</h1>
        <div className="team-layout">
          <img className="team-group-photo" src={teamPhoto} alt="Команда PIONER" />
          <TeamRows />
        </div>
        <div className="team-brand">
          <svg viewBox="0 0 54 54" aria-hidden="true">
            <polygon points="27,5 50,20 44,43 17,49 4,28" fill="#6d8997" />
            <polygon points="27,5 50,20 27,29 4,28" fill="#98adb4" />
            <polygon points="27,29 50,20 44,43 17,49" fill="#5f7d8c" />
          </svg>
          <span>PIONER</span>
          <i />
        </div>
      </div>
    </main>
  )
}
