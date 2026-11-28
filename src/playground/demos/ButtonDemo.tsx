import { useState } from 'react'
import { Button, type ButtonSize, type ButtonVariant } from '../../components'

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5l2.2 4.6 5.1.7-3.7 3.6.9 5.1L12 15.9 7.5 17.5l.9-5.1-3.7-3.6 5.1-.7L12 3.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const variants: ButtonVariant[] = ['primary', 'neutral', 'subtle']
const sizes: ButtonSize[] = ['medium', 'small']

export function ButtonDemo() {
  const [variant, setVariant] = useState<ButtonVariant>('primary')
  const [size, setSize] = useState<ButtonSize>('medium')
  const [disabled, setDisabled] = useState(false)
  const [iconStart, setIconStart] = useState(false)
  const [iconEnd, setIconEnd] = useState(false)
  const [label, setLabel] = useState('Button')
  const [clicks, setClicks] = useState(0)

  return (
    <div className="demo">
      <section className="demo__block">
        <h3 className="demo__heading">Interactive</h3>
        <p className="demo__hint">Adjust props, then click to verify hover and press.</p>

        <div className="demo__stage">
          <Button
            variant={variant}
            size={size}
            disabled={disabled}
            iconStart={iconStart ? <StarIcon /> : undefined}
            iconEnd={iconEnd ? <StarIcon /> : undefined}
            onClick={() => setClicks((n) => n + 1)}
          >
            {label}
          </Button>
        </div>

        <p className="demo__meta" aria-live="polite">
          Clicks: {clicks}
        </p>

        <div className="demo__controls">
          <label className="demo__field">
            <span>Label</span>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </label>

          <label className="demo__field">
            <span>Variant</span>
            <select
              value={variant}
              onChange={(e) => setVariant(e.target.value as ButtonVariant)}
            >
              {variants.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="demo__field">
            <span>Size</span>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value as ButtonSize)}
            >
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className="demo__check">
            <input
              type="checkbox"
              checked={disabled}
              onChange={(e) => setDisabled(e.target.checked)}
            />
            Disabled
          </label>

          <label className="demo__check">
            <input
              type="checkbox"
              checked={iconStart}
              onChange={(e) => setIconStart(e.target.checked)}
            />
            Icon start
          </label>

          <label className="demo__check">
            <input
              type="checkbox"
              checked={iconEnd}
              onChange={(e) => setIconEnd(e.target.checked)}
            />
            Icon end
          </label>
        </div>
      </section>

      <section className="demo__block">
        <h3 className="demo__heading">Variants × sizes</h3>
        <div className="demo__matrix">
          {variants.map((v) => (
            <div key={v} className="demo__matrix-row">
              <span className="demo__matrix-label">{v}</span>
              {sizes.map((s) => (
                <Button key={`${v}-${s}`} variant={v} size={s}>
                  {s === 'medium' ? 'Medium' : 'Small'}
                </Button>
              ))}
              <Button variant={v} size="medium" disabled>
                Disabled
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="demo__block">
        <h3 className="demo__heading">With icons</h3>
        <div className="demo__row">
          <Button variant="primary" iconStart={<StarIcon />}>
            Start
          </Button>
          <Button variant="neutral" iconEnd={<StarIcon />}>
            End
          </Button>
          <Button variant="subtle" iconStart={<StarIcon />} iconEnd={<StarIcon />}>
            Both
          </Button>
        </div>
      </section>
    </div>
  )
}
