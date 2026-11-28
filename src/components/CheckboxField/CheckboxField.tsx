import { useId, type InputHTMLAttributes } from 'react'
import './CheckboxField.css'

export type CheckboxValue = 'unchecked' | 'checked' | 'indeterminate'

export type CheckboxFieldProps = {
  label?: string
  description?: string
  showDescription?: boolean
  valueType?: 'unchecked' | 'checked' | 'indeterminate'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked'>

function CheckIcon() {
  return (
    <svg viewBox="0 0 11 7" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M1 3.5l3 3L10 1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 10 2" fill="none" aria-hidden="true" focusable="false">
      <path d="M1 1h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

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
      <span className="sds-choice__row">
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
              <span className="sds-choice__icon sds-choice__icon--check">
                <CheckIcon />
              </span>
            ) : null}
            {valueType === 'indeterminate' ? (
              <span className="sds-choice__icon sds-choice__icon--minus">
                <MinusIcon />
              </span>
            ) : null}
          </span>
        </span>
        <span className="sds-choice__label">{label}</span>
      </span>
      {showDescription ? (
        <span className="sds-choice__row">
          <span className="sds-choice__spacer" aria-hidden="true" />
          <span className="sds-choice__description" id={descriptionId}>
            {description}
          </span>
        </span>
      ) : null}
    </label>
  )
}

export default CheckboxField
