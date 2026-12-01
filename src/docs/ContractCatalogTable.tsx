import {
  CONTRACT_TAXONOMY_LABELS,
  CONTRACT_TAXONOMY_ORDER,
  contractCatalog,
  type ContractTaxonomy,
} from './generated/catalog'

type Props = {
  /** Limit to one taxonomy; default shows all groups. */
  taxonomy?: ContractTaxonomy
}

export function ContractCatalogTable({ taxonomy }: Props = {}) {
  const groups = taxonomy
    ? CONTRACT_TAXONOMY_ORDER.filter((t) => t === taxonomy)
    : CONTRACT_TAXONOMY_ORDER

  return (
    <div className="sds-contract-catalog">
      {groups.map((tax) => {
        const rows = contractCatalog.filter((e) => e.taxonomy === tax)
        if (rows.length === 0) return null
        return (
          <section key={tax} className="sds-contract-catalog__group">
            <h3>{CONTRACT_TAXONOMY_LABELS[tax]}</h3>
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>When to use</th>
                  <th>Figma</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name}>
                    <td>
                      <a href={row.docsHref}>{row.name}</a>
                    </td>
                    <td>{row.summary}</td>
                    <td>
                      {row.figmaNodeId ? (
                        <code>{row.figmaNodeId}</code>
                      ) : (
                        <span>code</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )
      })}
    </div>
  )
}
