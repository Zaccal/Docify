import * as z from 'zod/mini'

import {
  isValidIin,
  isValidDdMmYyyyDate,
  isNotFutureDdMmYyyyDate
} from '@/features/documents/utils/document-validation/document-validation'
import { FULLNAME_CLIENT_REGEX, DD_MM_YYYY_DATE_REGEX } from '@/lib/constants'

export const clientSchema = z.object({
  fullnameClient: z
    .string()
    .check(z.regex(FULLNAME_CLIENT_REGEX, 'Укажите ФИО в формате "Иванов И.И."')),

  iin: z
    .string()
    .check(
      z.length(12, 'ИИН должен состоять из 12 цифр'),
      z.refine(isValidIin, 'Некорректный ИИН')
    ),

  clientIdNumber: z.string().check(z.length(9, 'Номер удостоверения должен состоять из 9 цифр')),

  clientIdDateFrom: z
    .string()
    .check(
      z.regex(DD_MM_YYYY_DATE_REGEX, 'Укажите дату в формате DD.MM.YYYY'),
      z.refine(isValidDdMmYyyyDate, 'Некорректная дата'),
      z.refine(isNotFutureDdMmYyyyDate, 'Дата не может быть в будущем')
    ),

  clientIdType: z.string().check(z.minLength(2, 'Укажите тип документа'))
})
