import type { StatusTag } from './designSystemStatus'
import './SystemStatusChip.css'

type Props = {
  status: StatusTag
  /** Optional lane/surface name — one chip: `{label} · {status}`. */
  label?: string
}

/** Compact status chip for System Status docs — Tag-shaped, not the library Tag. */
export function SystemStatusChip({ status, label }: Props) {
  const tone = toneFor(status)
  return (
    <span className={`sds-dss-chip sds-dss-chip--${tone}`}>
      <span className="sds-dss-chip__label">
        {label ? `${label} · ${status}` : status}
      </span>
    </span>
  )
}

function toneFor(status: StatusTag): 'positive' | 'danger' | 'warning' | 'brand' | 'neutral' {
  switch (status) {
    case 'Agree':
      return 'positive'
    case 'Drift':
      return 'danger'
    case 'Not mirrored':
      return 'warning'
    case 'Not checked':
      return 'brand'
    case 'N/A':
    default:
      return 'neutral'
  }
}

export default SystemStatusChip
