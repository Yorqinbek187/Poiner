import './Projects.css'

const projects = [
  'CRON TRAVEL',
  'TALENT MAP',
  'HOFF',
  'MAPPA',
  'METRO',
  'GID',
  'SUSAN CAPLAN',
  'ROSSO',
]

export default function Projects() {
  return (
    <main className="projects-page">
      <svg className="projects-decoration" viewBox="0 0 1120 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="#4d8aa0" strokeWidth="1.4" opacity=".34">
          <g transform="translate(565 72)">
            {Array.from({ length: 7 }, (_, i) => (
              <polygon key={i} points="72,0 126,31 126,88 72,120 18,88 18,31" transform={`scale(${1 - i * .07}) translate(${i * 5.2} ${i * 5.2})`} />
            ))}
          </g>
          <g transform="translate(915 150)">
            {Array.from({ length: 8 }, (_, i) => (
              <polygon key={i} points="72,0 126,31 126,88 72,120 18,88 18,31" transform={`translate(${i * 4} ${i * 3}) scale(${1 - i * .06})`} />
            ))}
          </g>
          <g transform="translate(75 390)">
            {Array.from({ length: 7 }, (_, i) => (
              <polygon key={i} points="72,0 126,31 126,88 72,120 18,88 18,31" transform={`scale(${1 - i * .07}) translate(${i * 5.2} ${i * 5.2})`} />
            ))}
          </g>
        </g>
        <g fill="#76a4b1" opacity=".38">
          {Array.from({ length: 44 }, (_, i) => {
            const row = Math.floor(i / 11)
            const col = i % 11
            return <circle key={i} cx={30 + col * 12} cy={405 + row * 12} r={row === 0 ? 2 : 1.8} />
          })}
          {Array.from({ length: 30 }, (_, i) => {
            const row = Math.floor(i / 10)
            const col = i % 10
            return <circle key={i} cx={510 + col * 12} cy={420 + row * 12} r="1.7" />
          })}
        </g>
      </svg>

      <div className="content-container projects-content">
        <h1>Наши проекты</h1>

        <div className="projects-layout">
          <svg className="project-connectors" viewBox="0 0 480 520" aria-hidden="true">
            <path d="M 2 62 H 150 V 100 H 360 V 128 H 310 V 160 H 150 V 198 H 310 V 230 H 335 V 280 H 150 V 318 H 310 V 355 H 150 V 390 H 395 V 426 H 150 V 470 H 0" />
            <circle cx="2" cy="62" r="4" />
            <circle cx="395" cy="426" r="4" />
          </svg>
          <div className="project-list">
            {projects.map((project) => <button type="button" key={project}>{project}</button>)}
          </div>
        </div>

        <div className="projects-brand">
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
