import * as z from 'zod/mini'

import { documentFormSchema } from '@/features/documents/form/schemas/document-form.schema'

export const companySchema = z.enum(['XANSHA', 'NomadDocs'])

export const createDocumentSchema = z.extend(documentFormSchema, {
  operationId: z.uuid(),
  company: companySchema,
  documentId: z.optional(z.uuid())
})

export type CreateDocumentInput = z.infer<typeof createDocumentSchema>
