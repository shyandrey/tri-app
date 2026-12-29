import type { CSSProperties } from 'react'
import './winter.css'

function WinterGarland() {
  return <><img className="winter-garland" src="/winter-2026/garland.svg" alt="" />
    <div className="winter-bulbs">{Array.from({ length: 15 }, (_, i) => <i key={i} style={{ left: `${3 + i * 6.7}%`, top: `${3 + 12 * (1 - ((i - 7) / 7) ** 2)}px`, animationDelay: `${-i * 1.7}s` } as CSSProperties} />)}</div></>
}

export function WinterInteriorGarland() {
  return <div className="winter-header winter-interior" aria-hidden="true"><WinterGarland /></div>
}

export function WinterHeader() {
  return <div className="winter-header" aria-hidden="true">
    <WinterGarland />
    <div className="winter-ornaments">
      {['ruby', 'gold', 'graphite'].map(kind => <img key={kind} className={`winter-ornament winter-ornament--${kind}`} src={`/winter-2026/${kind}.svg`} alt="" />)}
    </div>
  </div>
}

export function WinterSnowflakes() {
  return <div className="winter-snowflakes" aria-hidden="true"><img src="/winter-2026/snowflake.svg" alt="" /><img src="/winter-2026/snowflake.svg" alt="" /></div>
}
