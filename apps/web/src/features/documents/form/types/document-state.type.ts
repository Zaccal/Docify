import type { DocumentResult } from '@/types/document-result.type'
import type { FieldError } from '@/types/field-error'

import type { DocumentFormSchema } from '../schemas/document-form.schema'

export type DocumentValues = Partial<Omit<DocumentFormSchema, 'documentDate'>> & {
  documentDate?: DocumentFormSchema['documentDate'] | []
}

export type DocumentFormError = Partial<Record<keyof DocumentFormSchema, FieldError[]>>

export interface DocumentState extends DocumentResult<{ documentId: string }> {
  error?: DocumentFormError
  message?: string
  values?: DocumentValues
}
