/**
 * ILLUSTRATIVE DATA ONLY. Not an actual MLAYA tourist arrival forecast, not
 * research results, not real visitor counts. Values are a unitless example
 * index used solely to demonstrate how the chart controls behave.
 */
export type ExamplePoint = { period: string; kind: 'history' | 'forecast'; value: number }

export const ILLUSTRATIVE_LABEL = 'Illustrative data only. Not an actual MLAYA tourist arrival forecast.'

export const exampleSeries: ExamplePoint[] = [
  { period: 'P1', kind: 'history', value: 42 },
  { period: 'P2', kind: 'history', value: 38 },
  { period: 'P3', kind: 'history', value: 51 },
  { period: 'P4', kind: 'history', value: 63 },
  { period: 'P5', kind: 'history', value: 58 },
  { period: 'P6', kind: 'history', value: 47 },
  { period: 'P7', kind: 'history', value: 44 },
  { period: 'P8', kind: 'history', value: 49 },
  { period: 'P9', kind: 'history', value: 55 },
  { period: 'P10', kind: 'forecast', value: 60 },
  { period: 'P11', kind: 'forecast', value: 57 },
  { period: 'P12', kind: 'forecast', value: 52 },
]
