import { CurrentCard } from '@/components/CurrentCard'
import { DailyStrip } from '@/components/DailyStrip'
import { MetricTabs } from '@/components/MetricTabs'
import { ForecastChart } from '@/components/ForecastChart'
import { useForecast } from '@/hooks/useForecast'
import { useCityStore } from '@/store/useCityStore'
import { CitySearch } from '@/components/CitySearch'
import { Button } from '@/components/ui/button'

export default function App() {
  const city = useCityStore((s) => s.city)
  const clearCity = useCityStore((s) => s.clearCity)
  const { data, isPending, isError, error, refetch } = useForecast(city)

  return (
    <div className="mx-auto max-w-xl p-4 space-y-4">
      <CitySearch />

      <div className="flex items-center gap-2">
        <p>Kota: {city ? `${city.name}, ${city.province}` : '(belum dipilih)'}</p>
        {city && (
          <Button size="sm" variant="outline" onClick={clearCity}>
            Kosongkan
          </Button>
        )}
      </div>

      {city === null ? (
        <p>Pilih kota dulu</p>
      ) : isPending ? (
        <p>Memuat...</p>
      ) : isError ? (
        <div>
          <p className="text-red-600">Error: {error.message}</p>
          <Button onClick={() => refetch()}>Coba lagi</Button>
        </div>
      ) : (
        <div className="space-y-4">
          <CurrentCard city={city} current={data.current} />
          <div className="space-y-3">
            <MetricTabs />
            <ForecastChart data={data.hourly} currentTime={data.current.time} />
          </div>
          <DailyStrip data={data.daily} />
        </div>
      )}
    </div>
  )
}