import { PanelImageDouble as PanelImageDoubleImpl, type PanelImageDoubleProps } from './SectionPatterns'

export type { PanelImageDoubleProps }

/** Pattern wrapper with readable props for library parity. */
export function PanelImageDouble(props: PanelImageDoubleProps) {
  return <PanelImageDoubleImpl {...props} />
}
