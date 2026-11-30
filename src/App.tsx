import { useForecast } from '@/hooks/useForecast'
import { useCityStore } from '@/store/useCityStore'
import { searchCities } from '@/lib/cities'
import { Button } from '@/components/ui/button'

const bandung = searchCities('kota bandung')[0]
const jayapura = searchCities('kota jayapura')[0]

function CityButtons() {
  const setCity = useCityStore((s) => s.setCity)
  const clearCity = useCityStore((s) => s.clearCity)

  return (
    <div className="flex gap-2">
      <Button onClick={() => setCity(bandung)}>Bandung</Button>
      <Button onClick={() => setCity(jayapura)}>Jayapura</Button>
      <Button variant="outline" onClick={clearCity}>Kosongkan</Button>
    </div>
  )
}

export default function App() {
  const city = useCityStore((s) => s.city)
  const { data, isPending, isError, error, refetch } = useForecast(city)

  return (
    <div className="p-4 space-y-4">
      <CityButtons />
      <p>Kota: {city?.name ?? '(belum dipilih)'}</p>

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