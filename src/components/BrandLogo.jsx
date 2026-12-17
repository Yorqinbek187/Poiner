import './BrandLogo.css'

export default function BrandLogo() {
  return (
    <div className="brand-lockup" aria-label="PIONER">
      <svg className="brand-mark" viewBox="0 0 150 150" aria-hidden="true">
        <defs>
          <linearGradient id="markFace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#72879a" />
            <stop offset=".58" stopColor="#678196" />
            <stop offset="1" stopColor="#425c70" />
          </linearGradient>
          <linearGradient id="markTop" x1=".1" y1=".1" x2=".9" y2=".9">
            <stop offset="0" stopColor="#df9a96" />
            <stop offset=".55" stopColor="#aab6bc" />
            <stop offset="1" stopColor="#5e7d91" />
          </linearGradient>
        </defs>
        <polygon points="75,14 137,57 128,113 58,133 12,91" fill="url(#markFace)" />
        <polygon points="75,14 137,57 72,83 12,91" fill="url(#markTop)" />
        <polygon points="12,91 72,83 58,133" fill="#6f899d" />
        <polygon points="72,83 137,57 128,113 58,133" fill="#55748a" opacity=".88" />
      </svg>
      <div className="wordmark">PIONER</div>
    </div>
  )
}
