import type { HourlyPoint } from '@/api/forecast'

export type MetricKey = Exclude<keyof HourlyPoint, 'time'>

type MetricConfig = {
  label: string
  unit: string
  color: string
  domain: [number | string, number | string]
}

export const METRICS: Record<MetricKey, MetricConfig> = {
  temperature: {
    label: 'Suhu',
    unit: '°C',
    color: '#2563eb',
    domain: ['dataMin - 1', 'dataMax + 1'],
  },
  precipitation: {
    label: 'Peluang hujan',
    unit: '%',
    color: '#0891b2',
    domain: [0, 100],
  },
  wind: {
    label: 'Angin',
    unit: 'km/h',
    color: '#16a34a',
    domain: [0, 'dataMax + 2'],
  },
}