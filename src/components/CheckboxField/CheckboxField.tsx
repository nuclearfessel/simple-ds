import { useId, type InputHTMLAttributes } from 'react'
import './CheckboxField.css'

export type CheckboxValue = 'unchecked' | 'checked' | 'indeterminate'

export type CheckboxFieldProps = {
  label?: string
  description?: string
  showDescription?: boolean
  valueType?: CheckboxValue
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked'>

/** Checkbox Field - Figma `9762:1441` */
export function CheckboxField({
  label = 'Label',
  description = 'Description',
  showDescription = true,
  valueType = 'checked',
  disabled = false,
  id,
  className,
  onChange,
  ...rest
}: CheckboxFieldProps) {
  const uid = useId()
  const fieldId = id ?? uid
  const descriptionId = `${fieldId}-description`
  const checked = valueType === 'checked'
  const indeterminate = valueType === 'indeterminate'

  return (
    <label
      className={['sds-choice', 'sds-checkbox-field', disabled && 'sds-choice--disabled', className]
        .filter(Boolean)
        .join(' ')}
      htmlFor={fieldId}
    >
      <span className="sds-choice__control">
        <input
          id={fieldId}
          type="checkbox"
          className="sds-choice__input"
          disabled={disabled}
          checked={checked || indeterminate}
          aria-checked={indeterminate ? 'mixed' : checked}
          aria-describedby={showDescription ? descriptionId : undefined}
          ref={(el) => {
            if (el) el.indeterminate = indeterminate
          }}
          onChange={onChange}
          {...rest}
        />
        <span className="sds-choice__box" aria-hidden="true">
          {valueType === 'checked' ? (
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5l5 5L19 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
          {valueType === 'indeterminate' ? (
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M6 12h12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : null}
        </span>
      </span>
      <span className="sds-choice__copy">
        <span className="sds-choice__label">{label}</span>
        {showDescription ? (
          <span className="sds-choice__description" id={descriptionId}>
            {description}
          </span>
        ) : null}
      </span>
    </label>
  )
}

export default CheckboxField
