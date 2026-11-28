import { useId, type InputHTMLAttributes } from 'react'
import '../_field.css'
import './SliderField.css'

export type SliderFieldProps = {
  label?: string
  showLabel?: boolean
  description?: string
  showDescription?: boolean
  value?: number
  min?: number
  max?: number
  step?: number
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'min' | 'max' | 'step' | 'value'>

/** Slider Field - Figma `589:17676` */
export function SliderField({
  label = 'Label',
  showLabel = true,
  description = 'Description',
  showDescription = true,
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  onChange,
  id,
  className,
  ...rest
}: SliderFieldProps) {
  const uid = useId()
  const inputId = id ?? uid
  const descriptionId = `${inputId}-description`

  return (
    <div
      className={['sds-field', 'sds-slider-field', className].filter(Boolean).join(' ')}
    >
      {showLabel ? (
        <div className="sds-slider-field__label-row">
          <label className="sds-field__label" htmlFor={inputId}>
            {label}
          </label>
          <output className="sds-slider-field__value" htmlFor={inputId}>
            {value}
          </output>
        </div>
      ) : null}
      <input
        id={inputId}
        type="range"
        className="sds-slider-field__control"
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        aria-describedby={showDescription ? descriptionId : undefined}
        {...rest}
      />
      {showDescription ? (
        <p className="sds-field__description" id={descriptionId}>
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SliderField