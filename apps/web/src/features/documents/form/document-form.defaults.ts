import type { DocumentFormSchema } from './schemas/document-form.schema'

export const DOCUMENT_FORM_DEFAULTS = {
  templateType: 'APARTMENT',
  pointOfSale: 'Жанаарка',
  documentAddress: 'Сарыарка д 6 кв 1',
  cellsLine: {},
  index: '',
  knp: '',
  kbe: ''
} satisfies Partial<DocumentFormSchema>
