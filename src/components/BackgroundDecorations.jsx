import './BackgroundDecorations.css'

export default function BackgroundDecorations() {
  return (
    <svg className="services-decoration" viewBox="0 0 1120 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="#4c8798" opacity=".34">
        <g transform="translate(112 120)">
          {Array.from({ length: 6 }, (_, i) => (
            <polygon key={i} points="72,0 120,30 120,78 72,108 24,78 24,30" transform={`scale(${1 - i * .12}) translate(${i * 7.2} ${i * 7.2})`} />
          ))}
        </g>
        <g transform="translate(420 10)">
          {Array.from({ length: 5 }, (_, i) => (
            <polygon key={i} points="72,0 120,30 120,78 72,108 24,78 24,30" transform={`scale(${1 - i * .1}) translate(${i * 6} ${i * 6})`} />
          ))}
        </g>
        <g transform="translate(470 410)">
          {Array.from({ length: 7 }, (_, i) => (
            <polygon key={i} points="72,0 120,30 120,78 72,108 24,78 24,30" transform={`scale(${1 - i * .09}) translate(${i * 5.5} ${i * 5.5})`} />
          ))}
        </g>
        <g transform="translate(900 430)">
          {Array.from({ length: 7 }, (_, i) => (
            <polygon key={i} points="72,0 120,30 120,78 72,108 24,78 24,30" transform={`scale(${1 - i * .09}) translate(${i * 5.5} ${i * 5.5})`} />
          ))}
        </g>
      </g>
      <g fill="#76a4b1" opacity=".24">
        {Array.from({ length: 22 }, (_, i) => {
          const x = 170 + (i % 7) * 8
          const y = 72 + Math.floor(i / 7) * 8
          return <circle key={i} cx={x} cy={y} r="2.2" />
        })}
      </g>
    </svg>
  )
}
