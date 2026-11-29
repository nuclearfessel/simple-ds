import type { StatusTag } from './designSystemStatus'
import './SystemStatusChip.css'

/** Compact status chip for System Status docs only — not a library Tag. */
export function SystemStatusChip({ status }: { status: StatusTag }) {
  const tone = toneFor(status)
  return (
    <span className={`sds-dss-chip sds-dss-chip--${tone}`}>{status}</span>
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
