import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { City } from '@/lib/cities'

type CityState = {
  city: City | null
  setCity: (city: City) => void
  clearCity: () => void
}

export const useCityStore = create<CityState>()(
  persist(
    (set) => ({
      city: null,
      setCity: (city) => set({ city }),
      clearCity: () => set({ city: null }),
    }),
    {
      name: 'cuaca-selected-city',
      version: 1,
    },
  ),
)