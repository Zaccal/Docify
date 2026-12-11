import * as z from 'zod/mini'

export const cellsSchema = z.optional(
  z.record(z.string().check(z.minLength(1)), z.string().check(z.minLength(1)))
)
