import { DocsNavLink } from '../docs/DocsNavLink'
import {
  AREA_BLURBS,
  STATUS_TAG_LEGEND,
  SYSTEM_AREA_ORDER,
  type StatusTag,
  type SurfaceStatus,
  type SystemArea,
  type SystemStatusSnapshot,
  buildSystemStatus,
  summarizeStatuses,
} from './designSystemStatus'
import { SystemStatusChip } from './SystemStatusChip'
import statusSnapshot from './systemStatusSnapshot'
import './DesignSystemStatusView.css'

type ContractJson = {
  name: string
  figma: { source: 'figma' | 'code'; fileKey: string; nodeId?: string }
  storybook: { title: string }
  props: Array<{
    name: string
    values?: string[]
    bindings: { figma: { pairWith?: string; omit?: true } }
  }>
}

const contractModules = import.meta.glob('../contracts/*.contract.json', {
  eager: true,
  import: 'default',
}) as Record<string, ContractJson>

function StatusCell({ status }: { status: StatusTag }) {
  return <SystemStatusChip status={status} />
}

function AreaMatrix({ area, rows }: { area: SystemArea; rows: SurfaceStatus[] }) {
  if (rows.length === 0) return null
  const headingId = `sds-dss-area-${area.toLowerCase()}`

  return (
    <section className="sds-dss__matrix" aria-labelledby={headingId}>
      <h2 id={headingId}>{area}</h2>
      <p>{AREA_BLURBS[area]}</p>
      <div className="sds-dss__scroll">
        <table className="sds-dss__table sds-dss__table--matrix sb-unstyled">
          <thead>
            <tr>
              <th scope="col">Surface</th>
              <th scope="col">Check</th>
              <th scope="col">Status</th>
              <th scope="col">Link</th>
            </tr>
          </thead>
          <tbody>
            {rows.flatMap((row, rowIndex) =>
              row.checks.map((check, index) => (
                <tr key={`${area}-${row.name}-${check.id}`}>
                  {index === 0 ? (
                    <th
                      scope="row"
                      rowSpan={row.checks.length}
                      className={
                        rowIndex === rows.length - 1
                          ? 'sds-dss__component sds-dss__component--last'
                          : 'sds-dss__component'
                      }
                    >
                      <DocsNavLink href={row.docsHref}>{row.name}</DocsNavLink>
                    </th>
                  ) : null}
                  <td>
                    <span className="sds-dss__check-label">{check.label}</span>
                    {check.detail ? (
                      <span className="sds-dss__check-detail">{check.detail}</span>
                    ) : null}
                  </td>
                  <td>
                    <StatusCell status={check.status} />
                  </td>
                  <td>
                    {index === 0 ? (
                      <span className="sds-dss__links">
                        <DocsNavLink href={row.docsHref}>Open</DocsNavLink>
                        {row.figmaHref ? (
                          <>
                            <span className="sds-dss__links-sep" aria-hidden="true">
                              ·
                            </span>
                            <a href={row.figmaHref} target="_blank" rel="noopener noreferrer">
                              Figma
                            </a>
                          </>
                        ) : null}
                      </span>
                    ) : (
                      <span className="sds-dss__muted">—</span>
                    )}
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function DesignSystemStatusView() {
  const snapshot = statusSnapshot as SystemStatusSnapshot
  const rows = buildSystemStatus(contractModules, snapshot)
  const summary = summarizeStatuses(rows)
  const checkedAt = snapshot?.generatedAt
    ? new Date(snapshot.generatedAt).toLocaleString()
    : null

  return (
    <div className="sds-dss">
      <p className="sds-dss__summary" role="status">
        <strong>
          {summary.agreeCount} of {summary.total}
        </strong>{' '}
        system surfaces agree across design and code
        {summary.driftCount > 0 ? ` · ${summary.driftCount} with drift` : null}
        {summary.notMirroredCount > 0
          ? ` · ${summary.notMirroredCount} not mirrored by design`
          : null}
        {summary.notCheckedCount > 0 ? ` · some checks not checked yet` : null}
        {checkedAt ? ` · last Check ${checkedAt}` : null}.
      </p>

      <div className="sds-dss__area-summary" role="list">
        {SYSTEM_AREA_ORDER.map((area) => {
          const stats = summary.byArea[area]
          return (
            <div key={area} className="sds-dss__area-summary-item" role="listitem">
              <span className="sds-dss__area-summary-name">{area}</span>
              <span className="sds-dss__area-summary-count">
                {stats.agreeCount}/{stats.total}
              </span>
            </div>
          )
        })}
      </div>

      <section className="sds-dss__legend" aria-labelledby="sds-dss-legend-heading">
        <h2 id="sds-dss-legend-heading">Status tags</h2>
        <p>
          How to read the matrix. Everything that travels between design and code is in
          scope: Foundations tokens, contracted components, Patterns masters, Recipes
          gallery, and the guidelines that keep those surfaces coherent.
        </p>
        <table className="sds-dss__table sb-unstyled">
          <thead>
            <tr>
              <th scope="col">Tag</th>
              <th scope="col">Meaning</th>
            </tr>
          </thead>
          <tbody>
            {STATUS_TAG_LEGEND.map((row) => (
              <tr key={row.tag}>
                <td>
                  <StatusCell status={row.tag} />
                </td>
                <td>{row.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {SYSTEM_AREA_ORDER.map((area) => (
        <AreaMatrix
          key={area}
          area={area}
          rows={rows.filter((row) => row.area === area)}
        />
      ))}
    </div>
  )
}

export default DesignSystemStatusView
