import { DocsNavLink } from './DocsNavLink'
import {
  buildSystemStatus,
  type Contract,
  type StatusTag,
  type SystemStatusSnapshot,
} from '../system/designSystemStatus'
import { SystemStatusChip } from '../system/SystemStatusChip'
import statusSnapshot from '../system/systemStatusSnapshot'
import './SurfaceStatusBanner.css'

type ContractJson = Contract

const contractModules = import.meta.glob('../contracts/*.contract.json', {
  eager: true,
  import: 'default',
}) as Record<string, ContractJson>

type Props = {
  /** Contract / surface name, e.g. `Button`. */
  name: string
}

function overallStatus(statuses: StatusTag[]): StatusTag {
  if (statuses.includes('Drift')) return 'Drift'
  if (statuses.includes('Not checked')) return 'Not checked'
  if (statuses.every((s) => s === 'N/A' || s === 'Not mirrored')) return 'Not mirrored'
  if (statuses.includes('Agree')) return 'Agree'
  return 'Not checked'
}

export function SurfaceStatusBanner({ name }: Props) {
  const snapshot = statusSnapshot as SystemStatusSnapshot
  const rows = buildSystemStatus(contractModules, snapshot)
  const row = rows.find((r) => r.area === 'Components' && r.name === name)
  if (!row) return null

  const status = overallStatus(row.checks.map((c) => c.status))
  const drift = row.checks.filter((c) => c.status === 'Drift')

  return (
    <aside className="sds-surface-status" aria-label={`${name} system status`}>
      <div className="sds-surface-status__row">
        <SystemStatusChip status={status} />
        <span className="sds-surface-status__name">{name}</span>
        <span className="sds-surface-status__meta">
          {row.agrees ? 'Agrees across recorded checks' : 'Has drift — see System Status'}
          {drift.length > 0 ? ` · ${drift.map((c) => c.label).join(', ')}` : null}
        </span>
      </div>
      <div className="sds-surface-status__links">
        <DocsNavLink href="?path=/docs/system-status--docs">System Status</DocsNavLink>
        {row.figmaHref ? (
          <>
            <span aria-hidden="true">·</span>
            <a href={row.figmaHref} target="_blank" rel="noopener noreferrer">
              Figma
            </a>
          </>
        ) : null}
      </div>
    </aside>
  )
}

export default SurfaceStatusBanner
