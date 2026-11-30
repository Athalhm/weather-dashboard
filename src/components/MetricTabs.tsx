import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { METRICS, type MetricKey } from '@/lib/metrics'
import { useChartStore, type Range } from '@/store/useChartStore'

const METRIC_KEYS = Object.keys(METRICS) as MetricKey[]

export function MetricTabs() {
  const metric = useChartStore((s) => s.metric)
  const range = useChartStore((s) => s.range)
  const setMetric = useChartStore((s) => s.setMetric)
  const setRange = useChartStore((s) => s.setRange)

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <Tabs value={metric} onValueChange={(v) => setMetric(v as MetricKey)}>
        <TabsList>
          {METRIC_KEYS.map((key) => (
            <TabsTrigger key={key} value={key}>
              {METRICS[key].label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Tabs value={range} onValueChange={(v) => setRange(v as Range)}>
        <TabsList>
          <TabsTrigger value="24h">24 jam</TabsTrigger>
          <TabsTrigger value="7d">7 hari</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}