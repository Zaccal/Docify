import { isArray, isPlainObject, isString } from 'es-toolkit/compat'

function parseCellsLine(value: FormDataEntryValue | undefined) {
  if (!isString(value)) {
    return {}
  }

  try {
    const parsedValue = JSON.parse(value)

    if (isPlainObject(parsedValue) && !isArray(parsedValue)) {
      return parsedValue
    }
  } catch {
    return {}
  }

  return {}
}

function parseDocumentDate(value: FormDataEntryValue | undefined): [string, string] | [] {
  if (!isString(value)) {
    return []
  }

  try {
    const parsedValue = JSON.parse(value)

    if (
      isArray(parsedValue) &&
      parsedValue.length === 2 &&
      parsedValue.every((date) => typeof date === 'string')
    ) {
      return [parsedValue[0], parsedValue[1]]
    }
  } catch {
    return []
  }

  return []
}

function parseCostPerDay(value: FormDataEntryValue | undefined) {
  if (typeof value !== 'string') {
    return undefined
  }

  const normalized = value.trim().replace(',', '.')

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return undefined
  }

  const number = Number(normalized)

  return Number.isFinite(number) ? number : undefined
}

export function parseDocumentFormData(formData: FormData) {
  const data = Object.fromEntries(formData.entries())

  return {
    ...data,
    costPerDay: parseCostPerDay(data.costPerDay),
    documentDate: parseDocumentDate(data.documentDate),
    cellsLine: parseCellsLine(data.cellsLine)
  }
}
