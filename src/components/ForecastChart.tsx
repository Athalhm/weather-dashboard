import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { HourlyPoint } from '@/api/forecast'
import { METRICS } from '@/lib/metrics'
import { useChartStore } from '@/store/useChartStore'

type ForecastChartProps = {
  data: HourlyPoint[]
  currentTime: string
}

const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

const formatHour = (time: string) => time.slice(11, 16)

const formatDay = (time: string) => {
  const date = new Date(`${time.slice(0, 10)}T00:00:00`)
  return `${DAYS[date.getDay()]} ${time.slice(8, 10)}`
}

export function ForecastChart({ data, currentTime }: ForecastChartProps) {
  const metric = useChartStore((s) => s.metric)
  const range = useChartStore((s) => s.range)
  const config = METRICS[metric]

  const nowIndex = data.findIndex(
    (p) => p.time.slice(0, 13) === currentTime.slice(0, 13),
  )
  const start = Math.max(nowIndex, 0)

  const points = range === '24h' ? data.slice(start, start + 24) : data
  const dayTicks = points
    .filter((p) => p.time.endsWith('T00:00'))
    .map((p) => p.time)

  return (
    <div className="h-72 w-full rounded-lg border p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={points}
          margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
          accessibilityLayer
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="time"
            tickFormatter={range === '24h' ? formatHour : formatDay}
            ticks={range === '7d' ? dayTicks : undefined}
            interval={range === '24h' ? 2 : 0}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            unit={config.unit}
            width={56}
            allowDecimals={false}
            domain={config.domain}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            labelFormatter={(label) => {
              const t = String(label)
              return `${formatDay(t)}, jam ${formatHour(t)}`
            }}
            formatter={(value) => [`${value} ${config.unit}`, config.label]}
          />
          <Line
            type="monotone"
            dataKey={metric}
            stroke={config.color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}