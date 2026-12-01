import { DocsNavLink } from './DocsNavLink'
import {
  CONTRACT_TAXONOMY_LABELS,
  type ContractTaxonomy,
} from './generated/catalog'
import './ComponentDocPage.css'

export type ComponentDocs = {
  summary: string
  whenToUse: string[]
  whenNotToUse: string[]
  a11y: string[]
  do: string[]
  dont: string[]
  related: string[]
}

type ContractJson = {
  name: string
  taxonomy: ContractTaxonomy
  summary: string
  docs?: ComponentDocs
  figma: { source: 'figma' | 'code'; fileKey: string; nodeId?: string }
  storybook: { title: string }
}

const contractModules = import.meta.glob('../contracts/*.contract.json', {
  eager: true,
  import: 'default',
}) as Record<string, ContractJson>

function relatedHref(ref: string): string {
  if (ref.startsWith('Guidelines/')) {
    const slug = ref
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9/-]/g, '')
    return `?path=/docs/${slug.replace(/\//g, '-')}--docs`
  }
  if (ref.startsWith('Patterns/') || ref.startsWith('Recipes/')) {
    const slug = ref
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9/-]/g, '')
    return `?path=/docs/${slug.replace(/\//g, '-')}--docs`
  }
  // Component name → Components/{Name}
  const slug = `components-${ref.toLowerCase()}`
  return `?path=/docs/${slug}--docs`
}

type Props = {
  name: string
}

/** Authored guidance block for component Docs (contract `docs.*`). */
export function ComponentDocPage({ name }: Props) {
  const contract = Object.values(contractModules).find((c) => c.name === name)
  if (!contract?.docs) return null
  const { docs, taxonomy } = contract

  return (
    <section className="sds-component-doc" aria-label={`${name} guidance`}>
      <div className="sds-component-doc__meta">
        <span className="sds-component-doc__taxonomy">
          {CONTRACT_TAXONOMY_LABELS[taxonomy]}
        </span>
      </div>
      <p className="sds-component-doc__summary">{docs.summary}</p>

      <div className="sds-component-doc__grid">
        <div>
          <h3>When to use</h3>
          <ul>
            {docs.whenToUse.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>When not to</h3>
          <ul>
            {docs.whenNotToUse.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <h3>Accessibility</h3>
      <ul>
        {docs.a11y.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="sds-component-doc__grid">
        <div>
          <h3>Do</h3>
          <ul className="sds-component-doc__do">
            {docs.do.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Don’t</h3>
          <ul className="sds-component-doc__dont">
            {docs.dont.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {docs.related.length > 0 ? (
        <>
          <h3>Related</h3>
          <ul className="sds-component-doc__related">
            {docs.related.map((ref) => (
              <li key={ref}>
                <DocsNavLink href={relatedHref(ref)}>{ref}</DocsNavLink>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  )
}

export default ComponentDocPage
