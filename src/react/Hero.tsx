import FlyInWord from './FlyInWord'

export default function Hero({ away }: { away: boolean }) {
  return (
    <div className={away ? 'hero away' : 'hero'}>
      <h1 aria-label='Otto Mulari'>
        <FlyInWord word="Otto" cues={[[940, 215], [1060, 68], [1110, -68], [990, 25]]} />
        <span aria-hidden="true">&nbsp;</span><span aria-hidden="true">&nbsp;</span>
        <FlyInWord word="Mulari" cues={[[1270, 145], [1330, -112], [1390, 66], [1430, -60], [1520, 33], [1480, -26]]} />
      </h1>
      <p>
        <span className="sr-only">Frontend developer</span>
        <FlyInWord word="FE" cues={[[1680, -145], [1730, 38]]} />
        <span aria-hidden="true">&nbsp;</span>
        <FlyInWord word="Developer" cues={[
          [1890, 148], [1950, -60], [1990, 55], [2050, -35], [2100, 80],
          [2170, -55], [2210, 35], [2250, -42], [2320, 12],
        ]} />
      </p>
    </div>
  )
}
