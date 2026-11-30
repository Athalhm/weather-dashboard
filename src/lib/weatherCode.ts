type WeatherInfo = {
  label: string
  icon: string
}

export const getWeatherInfo = (code: number): WeatherInfo => {
  if (code === 0) return { label: 'Cerah', icon: '☀️' }
  if (code <= 2) return { label: 'Cerah berawan', icon: '🌤️' }
  if (code === 3) return { label: 'Berawan', icon: '☁️' }
  if (code <= 48) return { label: 'Berkabut', icon: '🌫️' }
  if (code <= 57) return { label: 'Gerimis', icon: '🌦️' }
  if (code <= 67) return { label: 'Hujan', icon: '🌧️' }
  if (code <= 77) return { label: 'Salju', icon: '❄️' }
  if (code <= 82) return { label: 'Hujan lokal', icon: '🌦️' }
  if (code <= 86) return { label: 'Hujan salju', icon: '🌨️' }
  if (code <= 99) return { label: 'Badai petir', icon: '⛈️' }
  return { label: 'Tidak diketahui', icon: '❔' }
}