export type FoodOption =
  | 'sushi'
  | 'italiana'
  | 'cafeteria'
  | 'tacos'
  | 'coreana'
  | 'pizza'

export interface DateSelection {
  month: number
  day: number
  hour: number
  minute: number
  period: 'AM' | 'PM'
}

export interface DatePlan {
  date: DateSelection
  food: FoodOption
}

export const FOOD_OPTIONS: {
  id: FoodOption
  label: string
  image: string
}[] = [
  {
    id: 'sushi',
    label: 'Sushi',
    image: `${import.meta.env.BASE_URL}images/sushi.png`,
  },
  {
    id: 'italiana',
    label: 'Italiana',
    image: `${import.meta.env.BASE_URL}images/italiana.png`,
  },
  {
    id: 'cafeteria',
    label: 'Cafetería',
    image: `${import.meta.env.BASE_URL}images/cafeteria.png`,
  },
  {
    id: 'tacos',
    label: 'Tacos',
    image: `${import.meta.env.BASE_URL}images/tacos.png`,
  },
  {
    id: 'coreana',
    label: 'Coreana',
    image: `${import.meta.env.BASE_URL}images/coreana.png`,
  },
  {
    id: 'pizza',
    label: 'Pizza casera',
    image: `${import.meta.env.BASE_URL}images/pizza.png`,
  },
]

export const MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
]

export function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month + 1, 0).getDate()
}

export function formatDateSelection(date: DateSelection): string {
  const hour12 = date.hour === 0 ? 12 : date.hour > 12 ? date.hour - 12 : date.hour
  const minute = date.minute.toString().padStart(2, '0')
  return `${date.day} de ${MONTHS[date.month]} · ${hour12}:${minute} ${date.period}`
}
