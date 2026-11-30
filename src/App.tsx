import { useForecast } from '@/hooks/useForecast'
import { useCityStore } from '@/store/useCityStore'
import { CitySearch } from '@/components/CitySearch'
import { CurrentCard } from '@/components/CurrentCard'
import { MetricTabs } from '@/components/MetricTabs'
import { ForecastChart } from '@/components/ForecastChart'
import { DailyStrip } from '@/components/DailyStrip'
import { DashboardSkeleton } from '@/components/DashboardSkeleton'
import { ErrorState } from '@/components/ErrorState'
import { EmptyState } from '@/components/EmptyState'

export default function App() {
  const city = useCityStore((s) => s.city)
  const { data, isPending, isError, error, refetch, isFetching } = useForecast(city)

  const renderContent = () => {
    if (city === null) return <EmptyState />
    if (isPending) return <DashboardSkeleton />
    if (isError) {
      return (
        <ErrorState error={error} onRetry={() => refetch()} isRetrying={isFetching} />
      )
    }
    return (
      <div className="space-y-4">
        <CurrentCard city={city} current={data.current} />
        <div className="space-y-3">
          <MetricTabs />
          <ForecastChart data={data.hourly} currentTime={data.current.time} />
        </div>
        <DailyStrip data={data.daily} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-6 sm:px-6 sm:py-10">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold sm:text-3xl">Cuaca Indonesia</h1>
          <p className="text-sm text-muted-foreground">
            Prakiraan cuaca kota dan kabupaten di Indonesia
          </p>
        </header>
        <CitySearch />
        {renderContent()}
        <footer className="pt-4 text-center text-xs text-muted-foreground">
          Data cuaca dari{' '}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            Open-Meteo
          </a>{' '}
          (CC BY 4.0). Koordinat kota dari data wilayah BMKG.
        </footer>
      </main>
    </div>
  )
}