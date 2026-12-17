import './LoadingScreen.css'

export default function LoadingScreen({ onComplete }) {
  return (
    <div
      className="loading-screen"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onComplete()
      }}
    >
      <div className="loading-logo">
        <svg viewBox="0 0 180 180" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => {
            const inset = i * 7
            const points = [
              [90, 12 + inset],
              [158 - inset * .35, 54 + inset * .32],
              [158 - inset * .7, 132 - inset * .25],
              [112 - inset * .25, 168 - inset * .75],
              [25 + inset * .55, 132 - inset * .25],
              [20 + inset * .7, 58 + inset * .35],
            ].map((point) => point.join(',')).join(' ')
            return (
              <polygon
                key={i}
                className="loading-ring"
                points={points}
                fill="none"
                stroke="#5a9bb0"
                strokeWidth="2"
                style={{ '--ring-index': i }}
              />
            )
          })}
        </svg>
        <div className="loading-wordmark">PIONER</div>
      </div>
    </div>
  )
}
