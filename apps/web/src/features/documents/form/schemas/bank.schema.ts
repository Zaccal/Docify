import * as z from 'zod/mini'

export const bankSchema = z.object({
  bank: z.string().check(z.minLength(3, 'Укажите название банка')),

  iik: z.string().check(z.regex(/^KZ[A-Z0-9]{18}$/, 'Некорректный ИИК')),

  bik: z.string().check(z.length(8, 'Некорректный БИК')),

  knp: z.optional(z.union([z.string().check(z.length(3)), z.literal('')])),

  kbe: z.optional(z.union([z.string().check(z.length(2)), z.literal('')]))
})
