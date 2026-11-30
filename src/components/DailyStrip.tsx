import type { DailyPoint } from '@/api/forecast'
import { getWeatherInfo } from '@/lib/weatherCode'
import { formatDay } from '@/lib/format'

type DailyStripProps = {
  data: DailyPoint[]
}

export function DailyStrip({ data }: DailyStripProps) {
  return (
    <ul className="grid grid-flow-col auto-cols-[minmax(5rem,1fr)] gap-2 overflow-x-auto pb-2">
      {data.map((day, i) => {
        const weather = getWeatherInfo(day.weatherCode)
        return (
          <li
            key={day.date}
            className="flex flex-col items-center gap-1 rounded-lg border p-3 text-sm"
          >
            <span className="font-medium">
              {i === 0 ? 'Hari ini' : formatDay(day.date)}
            </span>
            <span className="text-2xl" title={weather.label}>
              {weather.icon}
            </span>
            <span className="sr-only">{weather.label}</span>
            <span>
              <span className="font-semibold">{Math.round(day.tempMax)}°</span>
              <span className="text-muted-foreground"> / {Math.round(day.tempMin)}°</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}