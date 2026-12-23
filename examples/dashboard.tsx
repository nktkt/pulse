import { Readable } from 'node:stream'
import { Worker } from 'node:worker_threads'
import { once } from 'node:events'
import { useState, useTransition } from 'react'
import { createRoot } from 'react-dom/client'

// Each stream item represents one day. Split orders by week and summarize
// the two weeks in isolated workers before mounting the chart.
const series = [[], []]
const orders = Readable.from([
  [58, 64], [83, 72], [66, 94], [75, 81], [98, 108], [128, 145], [112, 124]
])
for await (const row of orders) {
  series[0].push(row[0])
  series[1].push(row[1])
}
const summarize = `
  const { parentPort, workerData } = require("node:worker_threads")
  const sum = workerData.reduce((n, value) => n + value, 0)
  const peak = workerData.reduce((n, value) => Math.max(n, value), 0)
  parentPort.postMessage({ sum, peak, average: Math.round(sum / 7) })
`
const workers = series.map(values => new Worker(summarize, { eval: true, workerData: values }))
const stats = await Promise.all(workers.map(worker => once(worker, 'message')))
const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const dates = ['06.01 – 06.07', '06.08 – 06.14']
const css = `
  * { box-sizing: border-box }
  body { margin: 0; background: #f5f4ee; color: #163b33 }
  main { max-width: 1040px; margin: 0 auto; padding: 40px 54px }
  header, .hero, .line, .bars { display: flex; align-items: center }
  header, .line { justify-content: space-between }
  .brand { font-size: 23px; font-weight: bold }
  .sub { color: #557067; font-size: 14px }
  .line { margin: 30px 0 19px }
  h1 { font-size: 34px; margin: 0 }
  button { border: 1px solid #b4c2b7; background: #f5f4ee; padding: 10px 19px; border-radius: 25px; font-size: 15px }
  .hero { background: #103e34; border-radius: 22px; padding: 36px 40px; color: white; gap: 28px }
  .total { width: 250px }
  .range { font-size: 17px; color: #bed4c6 }
  .number { font-size: 86px; font-weight: bold; line-height: 1.15; margin: 5px 0 }
  .unit { font-size: 17px; color: #dbf597 }
  .bars { flex: 1; align-items: flex-end; gap: 14px; height: 202px }
  .day { flex: 1; text-align: center; font-size: 13px; color: #c6d8d0 }
  .bar { background: #5b957f; border-radius: 9px; margin: 9px 0 11px }
  .peak { background: #dcf595 }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 16px }
  article { padding: 22px 26px; background: #ffffff; border-radius: 17px }
  .metric { margin-top: 7px; font-size: 28px; font-weight: bold }
  @media (max-width: 800px) {
    main { padding: 25px 18px }
    .hero { display: block; padding: 24px }
    .number { font-size: 55px }
    .bars { gap: 7px }
    .day { font-size: 11px }
    article { padding: 14px 10px }
    .metric { font-size: 18px }
    .sub { font-size: 12px }
    .cards { gap: 7px }
    h1 { font-size: 24px }
  }
`

function Metric({ label, value }) {
  return <article><div className="sub">{label}</div><div className="metric">{value}</div></article>
}

function Dashboard() {
  const [week, select] = useState(1)
  const [pending, start] = useTransition()
  const values = series[week]
  const report = stats[week][0]
  const toggle = () => start(() => select(1 - week))
  return <main>
    <style>{css}</style>
    <header><div className="brand">Kissa Mori</div><div className="sub">WEEKLY REPORT / JUN 2026</div></header>
    <div className="line">
      <h1>コーヒーの注文数</h1>
      <button id="toggle" onClick={toggle}>{pending ? '集計中' : week ? '前の週へ' : '次の週へ'}</button>
    </div>
    <section className="hero">
      <div className="total">
        <div className="range">{dates[week]}</div>
        <div className="number">{report.sum}</div>
        <div className="unit">週間合計（杯）</div>
      </div>
      <div className="bars">
        {values.map((value, i) => <div key={i} className="day">
          <div>{value}</div>
          <div className={value === report.peak ? 'bar peak' : 'bar'} style={{ height: value }} />
          <div>{days[i]}</div>
        </div>)}
      </div>
    </section>
    <section className="cards">
      <Metric label="1日平均" value={report.average + ' 杯'} />
      <Metric label="最多注文" value={report.peak + ' 杯'} />
      <Metric label="一番忙しい日" value={days[values.indexOf(report.peak)]} />
    </section>
  </main>
}

const root = createRoot(document.body)
root.render(<Dashboard />)
console.log('Cups per week:', stats[0][0].sum, stats[1][0].sum)
