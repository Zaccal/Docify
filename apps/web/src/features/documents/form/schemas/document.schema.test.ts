import { expect, test } from 'bun:test'

import { fakerRU as faker } from '@faker-js/faker'

import { generateMockData } from '../../../../../../../cypress/support/utils/generate-mock-data'
import { documentFormSchema } from './document-form.schema'
import { documentSchema } from './document.schema'

test('generated E2E form data passes document validation across seeded samples', () => {
  faker.seed(123)

  const today = new Date()
  const documentDate = [10, 15].map((day) =>
    new Date(today.getFullYear(), today.getMonth(), day).toLocaleDateString('ru-RU')
  )

  try {
    for (let sample = 0; sample < 1000; sample++) {
      const data = generateMockData()
      const result = documentFormSchema.safeParse({
        ...data,
        documentDate,
        costPerDay: Number(data.costPerDay),
        iik: `KZ${data.iik}`,
        cellsLine: Object.fromEntries(data.dynamicCell.map(({ key, value }) => [key, value])),
        company: 'XANSHA',
        operationId: '00000000-0000-4000-8000-000000000000'
      })

      expect(
        result.error?.issues,
        `Validation errors in generated sample ${sample}`
      ).toBeUndefined()
    }
  } finally {
    faker.seed()
  }
})

test('omitted company-specific fields use defaults', () => {
  const result = documentSchema.safeParse({
    enumeration: '0004',
    documentDate: ['10.09.2026', '15.09.2026'],
    costPerDay: 15000
  })

  expect(result.success).toBe(true)
  if (result.success) {
    expect(result.data.templateType).toBe('APARTMENT')
    expect(result.data.documentAddress).toBe('Сарыарка д 6 кв 1')
    expect(result.data.pointOfSale).toBe('Жанаарка')
  }
})

test('disabled address uses its default while preserving the selected point of sale', () => {
  const result = documentSchema.safeParse({
    enumeration: '0004',
    documentDate: ['10.09.2026', '15.09.2026'],
    costPerDay: 15000,
    templateType: 'HOTEL',
    pointOfSale: 'Караганда'
  })

  expect(result.success).toBe(true)
  if (result.success) {
    expect(result.data.documentAddress).toBe('Сарыарка д 6 кв 1')
    expect(result.data.templateType).toBe('HOTEL')
    expect(result.data.pointOfSale).toBe('Караганда')
  }
})
