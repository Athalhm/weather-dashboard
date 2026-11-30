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
        <pre className="text-xs overflow-auto max-h-96 bg-muted p-2 rounded">
          {JSON.stringify(data.current, null, 2)}
        </pre>
      )}
    </div>
  )
}