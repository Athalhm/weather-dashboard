import { useMemo, useState } from 'react'
import { searchCities } from '@/lib/cities'
import { useCityStore } from '@/store/useCityStore'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'

export function CitySearch() {
  const [query, setQuery] = useState('')
  const setCity = useCityStore((s) => s.setCity)

  const results = useMemo(() => searchCities(query), [query])
  const showList = query.trim().length > 0

  return (
    <Command shouldFilter={false} className="rounded-lg border">
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder="Cari kota atau kabupaten..."
      />
      {showList && (
        <CommandList>
          <CommandEmpty>Kota tidak ditemukan.</CommandEmpty>
          <CommandGroup heading="Hasil">
            {results.map((c) => (
              <CommandItem
                key={c.slug}
                value={c.slug}
                onSelect={() => {
                  setCity(c)
                  setQuery('')
                }}
              >
                <span className="flex-1 truncate">{c.name}</span>
                <span className="text-xs text-muted-foreground">
                {c.province}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      )}
    </Command>
  )
}