import type { TemplateType } from '../schemas/document.schema'

export const CARD_HEADER_COLORS = {
  blue: 'bg-blue-100 text-blue-400',
  green: 'bg-green-100 text-green-400',
  orange: 'bg-orange-100 text-orange-400',
  purple: 'bg-purple-100 text-purple-400',
  red: 'bg-red-100 text-red-400',
  gray: 'bg-gray-100 text-gray-400'
} as const

export const TEMPLATE_TYPE_OPTIONS = [
  { value: 'APARTMENT', label: 'Квартирная' },
  { value: 'HOTEL', label: 'Гостиничный' }
] as const satisfies readonly {
  value: TemplateType
  label: string
}[]
