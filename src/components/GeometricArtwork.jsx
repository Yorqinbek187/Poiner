import './GeometricArtwork.css'

function NestedPolygon({ points, cx, cy, scaleX = 1, scaleY = 1, rotation = 0, count = 7, className = '' }) {
  const parse = points.trim().split(/\s+/).map((pair) => pair.split(',').map(Number))
  return (
    <g className={className} transform={`translate(${cx} ${cy}) rotate(${rotation}) scale(${scaleX} ${scaleY}) translate(${-cx} ${-cy})`}>
      {Array.from({ length: count }, (_, i) => {
        const inset = i * 7
        const offsetPoints = parse.map(([x, y]) => {
          const dx = cx - x
          const dy = cy - y
          const length = Math.sqrt(dx * dx + dy * dy) || 1
          return `${(x + dx / length * inset).toFixed(1)},${(y + dy / length * inset).toFixed(1)}`
        }).join(' ')
        return <polygon key={i} points={offsetPoints} fill="none" stroke="currentColor" strokeWidth={i === count - 1 ? 1.2 : 1.45} opacity={0.52 - i * 0.025} />
      })}
    </g>
  )
}

export default function GeometricArtwork() {
  return (
    <svg className="geometric-artwork" viewBox="0 0 760 700" aria-hidden="true">
      <g className="art-float art-float-a" color="#4e91a7">
        <NestedPolygon cx={648} cy={178} points="648,52 742,132 716,251 620,251 573,175" count={9} />
      </g>
      <g className="art-float art-float-b" color="#4c93aa">
        <NestedPolygon cx={470} cy={410} points="470,282 584,318 586,433 511,490 398,454 380,343" count={8} />
      </g>
      <g className="art-float art-float-c" color="#579ab0">
        <NestedPolygon cx={610} cy={454} points="610,383 712,403 745,492 681,558 590,551 552,466" count={8} />
      </g>
      <g className="art-float art-float-d" color="#579db2" opacity=".82">
        <NestedPolygon cx={252} cy={470} points="252,342 372,376 346,493 276,554 166,510 137,410" count={9} />
      </g>
      <g className="art-float art-float-e" color="#4d91a8" opacity=".7">
        <NestedPolygon cx={678} cy={596} points="678,536 718,564 702,632 645,649 611,605" count={7} />
      </g>
      <g className="art-float art-float-f" color="#4f91a6" opacity=".64">
        <NestedPolygon cx={392} cy={630} points="392,579 448,621 421,677 344,682 322,624" count={7} />
      </g>
      <g className="art-float art-float-g" color="#5794a7" opacity=".48">
        <NestedPolygon cx={100} cy={600} points="100,540 172,559 183,625 137,668 66,650 45,582" count={7} />
      </g>
      <g className="art-float art-float-h" color="#4d91a8" opacity=".48">
        <NestedPolygon cx={255} cy={235} points="255,155 322,184 307,260 234,279 179,238 194,180" count={7} />
      </g>
    </svg>
  )
}
