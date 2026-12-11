import * as z from 'zod/mini'

import { bankSchema } from './bank.schema'
import { cellsSchema } from './cells.schema'
import { clientSchema } from './client.schema'
import { documentSchema } from './document.schema'
import { organizationSchema } from './organization.schema'

export const documentFormSchema = z.object({
  ...clientSchema.shape,
  ...organizationSchema.shape,
  ...bankSchema.shape,
  ...documentSchema.shape,

  cellsLine: cellsSchema
})

export type DocumentFormSchema = z.infer<typeof documentFormSchema>
