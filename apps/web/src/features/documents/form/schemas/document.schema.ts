import * as z from 'zod/mini'

import {
  isValidDate,
  isDateRangeOrdered
} from '@/features/documents/utils/document-validation/document-validation'
import { ENUMERATION_REGEX, DD_MM_YYYY_DATE_REGEX } from '@/lib/constants'

const enumerationSchema = z
  .string()
  .check(z.minLength(4, 'Нумерация должна быть 4 цифры'), z.regex(ENUMERATION_REGEX))

const dateSchema = z
  .string()
  .check(z.regex(DD_MM_YYYY_DATE_REGEX), z.refine(isValidDate, 'Некорректная дата'))

const documentDateSchema = z
  .tuple([dateSchema, dateSchema])
  .check(z.refine(([from, to]) => isDateRangeOrdered(from, to), 'Некорректный период'))

const costPerDaySchema = z.number().check(
  z.positive('Стоимость должна быть больше 0'),
  z.refine(
    (value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-7,
    'Допускается не более двух знаков после запятой'
  )
)

export const templateTypeSchema = z.enum(['HOTEL', 'APARTMENT'])

export const pointOfSaleSchema = z.enum(['Караганда', 'Жанаарка'])

export const documentAddressSchema = z.enum([
  'Сарыарка д 6 кв 1',
  'Сарыарка д 6 кв 4',
  'Сарыарка 6 кв 12',
  'Сарыарка д 14 кв 9',
  'Сарыарка д 1 кв 7',
  'Сарыарка д 1 кв 5',
  'Сейфулина 64 кв 6'
])

export const documentSchema = z.object({
  enumeration: enumerationSchema,
  documentDate: documentDateSchema,
  costPerDay: costPerDaySchema,
  templateType: z._default(templateTypeSchema, 'APARTMENT'),
  documentAddress: z._default(documentAddressSchema, 'Сарыарка д 6 кв 1'),
  pointOfSale: z._default(pointOfSaleSchema, 'Жанаарка')
})

export type TemplateType = z.infer<typeof templateTypeSchema>
export type DocumentAddress = z.infer<typeof documentAddressSchema>
export type PointOfSale = z.infer<typeof pointOfSaleSchema>
