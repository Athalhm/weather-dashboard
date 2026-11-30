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

type ForecastChartProps = {
  data: HourlyPoint[]
}

const formatHour = (time: string) => time.slice(11, 16)

export function ForecastChart({ data }: ForecastChartProps) {
  const points = data.slice(0, 24)

  return (
    <div className="h-72 w-full rounded-lg border p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={points} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="time"
            tickFormatter={formatHour}
            interval={2}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            unit="°C"
            width={48}
            allowDecimals={false}
            domain={['dataMin - 1', 'dataMax + 1']}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            labelFormatter={(label) => `Jam ${formatHour(String(label))}`}
            formatter={(value) => [`${value} °C`, 'Suhu']}
          />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}