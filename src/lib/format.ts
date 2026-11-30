const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

export const formatHour = (time: string) => time.slice(11, 16)

export const formatDay = (time: string) => {
  const date = new Date(`${time.slice(0, 10)}T00:00:00`)
  return `${DAYS[date.getDay()]} ${time.slice(8, 10)}`
}