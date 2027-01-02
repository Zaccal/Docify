import path from 'node:path'

import type { PointOfSale, TemplateType } from '@/features/documents/form/schemas/document.schema'
import type { Company } from '@/types/company.type'
import type { Template } from '@/types/enums/template.enum'

const pointOfSaleDirectories: Record<PointOfSale, string> = {
  Караганда: 'karaganda',
  Жанаарка: 'zhanaarka'
}

export function getTemplatePath(
  templateRoot: string,
  organization: Company,
  template: Template,
  templateType: TemplateType = 'APARTMENT',
  pointOfSale: PointOfSale = 'Жанаарка'
) {
  if (organization !== 'XANSHA') {
    return path.join(templateRoot, organization, template)
  }

  const locationDirectory = pointOfSaleDirectories[pointOfSale]
  if (!locationDirectory) {
    throw new Error(`Invalid pointOfSale: ${pointOfSale}`)
  }

  const hotelDirectory = templateType === 'HOTEL' ? 'HOTEL' : ''
  return path.join(templateRoot, 'XANSHA', locationDirectory, hotelDirectory, template)
}
