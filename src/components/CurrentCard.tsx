import type { CurrentWeather } from '@/api/forecast'
import type { City } from '@/lib/cities'
import { getWeatherInfo } from '@/lib/weatherCode'
import { formatDay, formatHour } from '@/lib/format'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type CurrentCardProps = {
  city: City
  current: CurrentWeather
}

export function CurrentCard({ city, current }: CurrentCardProps) {
  const weather = getWeatherInfo(current.weatherCode)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{city.name}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {city.province} · {formatDay(current.time)}, {formatHour(current.time)}
        </p>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-5xl" aria-hidden="true">
            {weather.icon}
          </span>
          <div>
            <p className="text-4xl font-semibold">
              {Math.round(current.temperature)}°C
            </p>
            <p className="text-muted-foreground">{weather.label}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Kelembapan</dt>
          <dd className="font-medium">{current.humidity}%</dd>
          <dt className="text-muted-foreground">Angin</dt>
          <dd className="font-medium">{current.wind} km/h</dd>
        </dl>
      </CardContent>
    </Card>
  )
}