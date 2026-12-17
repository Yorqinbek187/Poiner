import './CategoryLabels.css'

const labels = [
  { name: 'РАЗРАБОТКА', className: 'label-development', path: 'M 70 68 C 42 68, 44 115, 5 122', dot: '0,122', y: 68, x: -78 },
  { name: 'ОБУЧЕНИЕ', className: 'label-learning', path: 'M 116 55 C 96 55, 96 96, 48 96', dot: '48,96', y: 55, x: -98 },
  { name: 'БРЕНДИНГ', className: 'label-branding', path: 'M 112 48 C 82 48, 88 28, 38 28', dot: '38,28', y: 48, x: -96 },
  { name: 'ДИЗАЙН', className: 'label-design', path: 'M 76 44 C 48 44, 52 64, 8 64', dot: '8,64', y: 44, x: 80 },
  { name: 'WEB 3', className: 'label-web', path: 'M 70 0 C 70 28, 62 58, 25 58', dot: '25,58', y: 0, x: 32 },
]

export default function CategoryLabels() {
  return (
    <svg className="category-labels" viewBox="0 0 760 700" aria-label="Категории">
      {labels.map(({ name, className, path, dot, y, x }) => (
        <g className={className} key={name}>
          <path d={path} fill="none" stroke="#a47e82" strokeWidth="1" opacity=".58" />
          <circle cx={dot.split(',')[0]} cy={dot.split(',')[1]} r="5" fill="#bd777b" />
          <text x="122" y={y} dx={x}>{name}</text>
        </g>
      ))}
    </svg>
  )
}
