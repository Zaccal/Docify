import { Field, FieldError, FieldLabel } from '@Docify/ui/components/field'
import { Input } from '@Docify/ui/components/input'
import { DocumentAttachmentIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { useCompanySelect } from '@/components/company-select/company-select-store'
import { DatePicker } from '@/components/date-picker'
import {
  documentAddressSchema,
  pointOfSaleSchema,
  type PointOfSale
} from '@/features/documents/form/schemas/document.schema'
import { DEFAULT_COMPANY_TYPE, DEFAULT_TEMPLATE_TYPE } from '@/lib/constants'

import { DOCUMENT_FORM_DEFAULTS } from '../../../document-form.defaults'
import { TEMPLATE_TYPE_OPTIONS } from '../../../libs/constants'
import DocumentFieldCard from '../../document-field-card/index'
import GenericSelect from '../../selects/generic-select'
import { useDocumentFields } from '../document-fields-store'

export default function DocumentSection() {
  const { company } = useCompanySelect()
  const { errors, values } = useDocumentFields()
  const [selectedPointOfSale, setSelectedPointOfSale] = useState<PointOfSale | null>(
    values?.pointOfSale ?? DOCUMENT_FORM_DEFAULTS.pointOfSale
  )

  return (
    <DocumentFieldCard.Root>
      <DocumentFieldCard.Header
        icon={DocumentAttachmentIcon}
        color="green"
        title="Информация о документе"
        description="Данные документа и его статус"
      />
      <DocumentFieldCard.Content>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel>Нумерация</FieldLabel>
            <Input
              data-testid="enumeration-input"
              aria-invalid={Boolean(errors?.enumeration?.length)}
              defaultValue={values?.enumeration}
              name="enumeration"
              placeholder="0004"
            />
            <FieldError errors={errors?.enumeration} />
          </Field>

          <Field>
            <FieldLabel>Дата документа</FieldLabel>
            <DatePicker
              data-testid="document-date-input"
              name="documentDate"
              invalid={Boolean(errors?.documentDate?.length)}
              defaultValue={values?.documentDate}
            />
            <FieldError errors={errors?.documentDate} />
          </Field>
        </div>
        {company === DEFAULT_COMPANY_TYPE && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Field>
              <FieldLabel>Шаблон</FieldLabel>
              <GenericSelect
                name="templateType"
                options={TEMPLATE_TYPE_OPTIONS}
                defaultValue={values?.templateType ?? DEFAULT_TEMPLATE_TYPE}
                placeholder="Выберите шаблон"
                testId="template-select"
              />
            </Field>
            <Field>
              <FieldLabel>Адрес документа</FieldLabel>
              <GenericSelect
                disabled={selectedPointOfSale === 'Караганда'}
                name="documentAddress"
                options={documentAddressSchema.options}
                defaultValue={values?.documentAddress ?? documentAddressSchema.options[0]}
                placeholder="Выберите адрес"
                testId="document-address-select"
              />
            </Field>
            <Field>
              <FieldLabel>Точка продаж</FieldLabel>
              <GenericSelect
                onValueChange={setSelectedPointOfSale}
                name="pointOfSale"
                options={pointOfSaleSchema.options}
                defaultValue={values?.pointOfSale ?? pointOfSaleSchema.options[1]}
                placeholder="Выберите точку продаж"
                testId="point-of-sale-select"
              />
            </Field>
          </div>
        )}
      </DocumentFieldCard.Content>
    </DocumentFieldCard.Root>
  )
}
