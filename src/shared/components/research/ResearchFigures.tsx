import React, { useState } from 'react'
import { actuals, ablations, costResults, devResults, testResults } from '../../data/research/forecastPaper'
import { ARRIVALS_SOURCE, monthLabel, monthlyArrivals } from '../../data/research/tandagArrivals'
import { ChartDataTable } from '../charts/ChartDataTable'
import { DivergingBars } from '../charts/DivergingBars'
import { HBarChart } from '../charts/HBarChart'
import { LineWithBand } from '../charts/LineWithBand'
import { ScatterLog } from '../charts/ScatterLog'
import { SlopeChart } from '../charts/SlopeChart'
import { forest, muted, stone, sunset } from '../charts/Chart'

const naive = testResults.find(({ model }) => model === 'Naïve')!
const testMae = new Map(testResults.map(({ model, mae }) => [model, Number(mae)]))
const selectionMae = new Map(devResults.map(({ model, selectionMae }) => [model, Number(selectionMae)]))
const ranked = testResults.map(({ model, mae }) => ({
  label: model,
  selection: 1 + devResults.filter((result) => result.selectionMae < selectionMae.get(model)!).length,
  test: 1 + testResults.filter((result) => result.mae < mae).length,
}))
const costs = costResults.map(({ model, latency, size }) => ({ label: model, latency, size, mae: testMae.get(model)! }))
const colors = { Ridge: sunset, Naïve: muted, ETS: forest, LSTM: 'var(--color-sage)' } as const
const lineModels = ['Ridge', 'Naïve', 'ETS', 'LSTM'] as const

function Figure({ title, reference, children, note }: { title: string; reference: string; note: string; children: React.ReactNode }) {
  return (
    <figure className="min-w-0 rounded-[var(--radius-card)] border border-stone bg-surface p-4 sm:p-6">
      <h4 className="text-h4 text-forest-dark">{title}</h4>
      <p className="mt-2 text-small text-muted">{note}</p>
      <div className="mt-4">{children}</div>
      <figcaption className="mt-3 text-caption text-muted">{ARRIVALS_SOURCE} {reference}</figcaption>
    </figure>
  )
}

function Predictions() {
  const [fixed, setFixed] = useState(false)
  const [selected, setSelected] = useState<string[]>([...lineModels])
  const visible = lineModels.filter((model) => selected.includes(model)).map((model) => testResults.find((result) => result.model === model)!)
  return (
    <>
      <div role="group" aria-label="Test protocol" className="mb-2 flex flex-wrap gap-2">
        {[false, true].map((option) => <button key={String(option)} type="button" aria-pressed={fixed === option}
          onClick={() => setFixed(option)} className="rounded-full border border-stone px-3 py-1.5 text-small aria-pressed:bg-forest aria-pressed:text-surface">
          {option ? 'Fixed-origin MAE' : 'One-step forecasts'}
        </button>)}
      </div>
      <div role="group" aria-label="Models to compare" className="mb-3 flex flex-wrap gap-2">
        {lineModels.map((model) => <button key={model} type="button" aria-pressed={selected.includes(model)}
          onClick={() => setSelected((value) => value.includes(model) ? value.filter((entry) => entry !== model) : [...value, model])}
          className="rounded-full border border-stone px-2 py-1 text-small aria-pressed:border-forest aria-pressed:bg-sage-soft">
          <span aria-hidden="true" className="mr-1 inline-block size-2 rounded-full" style={{ backgroundColor: colors[model] }} />{model}
        </button>)}
      </div>
      {fixed ? (
        <>
          <p className="mb-2 text-small text-muted">Models were fitted once in March. Table V reports the aggregate MAE for the three-month horizon.</p>
          {visible.length ? <>
            <HBarChart title="Fixed-origin MAE" rows={visible.map(({ model, fixedMae }) => ({ label: model, value: fixedMae, color: colors[model as keyof typeof colors] }))} />
            <ChartDataTable title="Fixed-origin MAE" columns={['Model', 'MAE']} rows={visible.map(({ model, fixedMae }) => [model, fixedMae])} />
          </> : <p className="text-small text-muted">Select a model to compare fixed-origin error.</p>}
        </>
      ) : (
        <LineWithBand title="Actual and predicted arrivals" labels={['Apr 2026', 'May 2026', 'Jun 2026']}
          series={[{ name: 'Actual', color: 'var(--color-ink)', values: actuals },
            ...visible.map(({ model, apr, may, jun }) => ({ name: model, values: [apr, may, jun], color: colors[model as keyof typeof colors], dashed: true }))]} />
      )}
    </>
  )
}

export function ResearchFigures() {
  return (
    <section aria-labelledby="research-figures" className="mt-10">
      <h3 id="research-figures" className="text-h3 text-forest-dark">Forecasting benchmark figures</h3>
      <div className="mt-4 grid items-start gap-5 lg:grid-cols-2">
        <Figure title="Monthly arrivals" reference="Table I, Table V and Fig. 2." note="The record covers one full annual cycle and six additional months. Gaps indicate months awaiting the supplementary dataset.">
          <LineWithBand title="Reported monthly arrivals" labels={monthlyArrivals.map(({ month }) => monthLabel(month))}
            series={[{ name: 'Total arrivals', values: monthlyArrivals.map(({ total }) => total) }]}
            windows={[{ from: 8, to: 14, label: 'Development' }, { from: 15, to: 17, label: 'Test' }]} highlights={[3, 8]} />
          <p className="mt-2 text-small text-muted">Foreign arrivals ranged from 7 to 32 per month. Monthly breakdowns are pending.</p>
        </Figure>
        <Figure title="Test MAE by model" reference="Table V." note="The dashed line marks the naïve baseline (500.7 MAE). Ridge had the lowest observed test error across three months. The outline marks ETS, the development selection.">
          <HBarChart title="Test mean absolute error by model" reference={naive.mae}
            rows={testResults.map(({ model, mae }) => ({
              label: model, value: mae, outline: model === 'ETS',
              color: model === 'Ridge' ? sunset : ['MLP', 'LSTM', 'GRU', 'CNN-GRU'].includes(model) ? 'var(--color-sage)' : stone,
            }))} />
          <ChartDataTable title="Final test metrics" columns={['Model', 'MAE', 'RMSE', 'MAPE (%)', 'MASE', 'Improvement (%)']}
            rows={testResults.map(({ model, mae, rmse, mape, mase, delta }) => [model, mae, rmse, mape, mase, delta])} />
        </Figure>
        <Figure title="Actual vs. predicted arrivals" reference="Table V and Fig. 7." note="Observed arrivals rose from April to May. Ridge tracked the increase more closely than ETS during this test.">
          <Predictions />
        </Figure>
        <Figure title="Accuracy vs. computational cost" reference="Tables V and VI." note="The dashed frontier connects models with the lowest error at their latency. Measurements come from one CPU test machine.">
          <ScatterLog points={costs} />
          <ChartDataTable title="Model cost" columns={['Model', 'Training (ms)', 'Latency (ms)', 'Size (KiB)', 'Complexity', 'MAE']}
            rows={costResults.map(({ model, train, latency, size, complexity }) => [model, train, latency, size, complexity, testMae.get(model)!])} />
        </Figure>
        <Figure title="Rank stability" reference="Tables IV–V and Fig. 6." note="ETS moved from first to eighth. Ridge moved from fourth (after two models tied for second) to first. Spearman ρ = 0.59.">
          <SlopeChart rows={ranked} />
          <ChartDataTable title="Development and test ranks" columns={['Model', 'Development MAE', 'Selection MAE', 'Selection rank', 'Test rank']}
            rows={ranked.map(({ label, selection, test }) => [label, devResults.find(({ model }) => model === label)?.devMae ?? 'Unavailable', selectionMae.get(label as typeof testResults[number]['model'])!, selection, test])} />
        </Figure>
        <Figure title="What helped, what hurt" reference="Table VII." note="Differencing and month encoding lowered development error. Adding a linear ETS trend raised it by 67.8%.">
          <DivergingBars rows={ablations.map(({ model, change, delta }) => ({ label: `${model} · ${change}`, value: delta }))} />
          <ChartDataTable title="Single-factor ablations" columns={['Model and change', 'MAE before', 'MAE after', 'Change (%)']}
            rows={ablations.map(({ model, change, before, after, delta }) => [`${model} · ${change}`, before, after, delta])} />
        </Figure>
      </div>
    </section>
  )
}
