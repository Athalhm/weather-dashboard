import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MetricKey } from '@/lib/metrics'

export type Range = '24h' | '7d'

type ChartState = {
  metric: MetricKey
  range: Range
  setMetric: (metric: MetricKey) => void
  setRange: (range: Range) => void
}

export const useChartStore = create<ChartState>()(
  persist(
    (set) => ({
      metric: 'temperature',
      range: '24h',
      setMetric: (metric) => set({ metric }),
      setRange: (range) => set({ range }),
    }),
    { name: 'cuaca-chart-settings', version: 1 },
  ),
)