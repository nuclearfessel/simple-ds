import { DocsNavLink } from './DocsNavLink'
import { SystemStatusChip } from '../system/SystemStatusChip'
import type { StatusTag } from '../system/designSystemStatus'
import latestMetrics from '../system/metrics/latest'
import type { CheckMetrics } from '../system/metrics/types'
import adoption from '../system/adoption.json'
import './MeasuredHome.css'

function asStatus(value: string | undefined): StatusTag {
  if (value === 'Agree' || value === 'Drift' || value === 'Not checked') return value
  if (value === 'pass') return 'Agree'
  if (value === 'fail') return 'Drift'
  return 'Not checked'
}

export function MeasuredHome() {
  const metrics = latestMetrics as CheckMetrics
  const checkedAt = metrics.generatedAt
    ? new Date(metrics.generatedAt).toLocaleString()
    : null
  const { summary, interactions, figma, lanes } = metrics
  const storyCount = interactions.storyCount
  const checkLanes = [
    ['Contracts', lanes.contracts],
    ['Tokens', lanes.lintTokens],
    ['Docs', lanes.docs],
    ['Storybook', lanes.storybookLinks],
    ['Interactions', lanes.interactions],
    ['Consumer', lanes.consumer],
    ['Foundations', figma.foundationsLiveParity],
    ['Patterns', figma.patternsCompositionParity],
    ['Recipes', figma.recipesCompositionParity],
  ] as const

  return (
    <section className="sds-measured-home" aria-label="Measured system status">
      <p className="sds-measured-home__lede">
        Measured from the last Check! — not asserted by hand.
        {checkedAt ? ` · ${checkedAt}` : null}
      </p>

      <div className="sds-measured-home__stats" role="list">
        <div className="sds-measured-home__stat" role="listitem">
          <span className="sds-measured-home__label">Surfaces agree</span>
          <span className="sds-measured-home__value">
            {summary.agreeCount}/{summary.total}
          </span>
        </div>
        <div className="sds-measured-home__stat" role="listitem">
          <span className="sds-measured-home__label">Drift</span>
          <span className="sds-measured-home__value">{summary.driftCount}</span>
        </div>
        <div className="sds-measured-home__stat" role="listitem">
          <span className="sds-measured-home__label">Axe / interactions</span>
          <span className="sds-measured-home__value">
            {interactions.axe}
            {typeof storyCount === 'number' ? ` · ${storyCount} stories` : null}
          </span>
        </div>
        <div className="sds-measured-home__stat" role="listitem">
          <span className="sds-measured-home__label">Figma Console</span>
          <span className="sds-measured-home__value">{figma.overall}</span>
        </div>
      </div>

      <div
        className="sds-measured-home__checks"
        role="list"
        aria-label="Check! lanes"
      >
        {checkLanes.map(([label, status]) => (
          <div key={label} className="sds-measured-home__item" role="listitem">
            <SystemStatusChip label={label} status={asStatus(status)} />
          </div>
        ))}
      </div>

      <div className="sds-measured-home__footer">
        <p className="sds-measured-home__adoption">
          Adoption · {adoption.packages.map((p) => `${p.name}@${p.version}`).join(' · ')} ·{' '}
          <DocsNavLink href="?path=/docs/guidelines-adoption--docs">Guidelines/Adoption</DocsNavLink>
        </p>

        <p className="sds-measured-home__link">
          Full matrix on{' '}
          <DocsNavLink href="?path=/docs/system-status--docs">System Status</DocsNavLink>.
        </p>
      </div>
    </section>
  )
}

export default MeasuredHome
