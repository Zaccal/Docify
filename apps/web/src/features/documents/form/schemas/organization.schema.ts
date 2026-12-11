import * as z from 'zod/mini'

import { isValidBin } from '@/features/documents/utils/document-validation/document-validation'
import { ADDRESS_REGEX, CITY_REGEX } from '@/lib/constants'

export const organizationSchema = z.object({
  organization: z.string().check(z.minLength(3, 'Укажите название организации')),

  bin: z
    .string()
    .check(
      z.length(12, 'БИН должен состоять из 12 цифр'),
      z.refine(isValidBin, 'Некорректный БИН')
    ),

  city: z.string().check(z.minLength(2), z.regex(CITY_REGEX, 'Некорректное название города')),

  address: z.string().check(z.minLength(5), z.regex(ADDRESS_REGEX, 'Некорректный адрес')),

  index: z.optional(z.string().check(z.regex(/^(\d{6})?$/, 'Некорректный почтовый индекс')))
})
