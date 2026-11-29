import { PanelImageContent as PanelImageContentImpl, type PanelImageContentProps } from './SectionPatterns'

export type { PanelImageContentProps }

/** Pattern wrapper with readable props for library parity. */
export function PanelImageContent(props: PanelImageContentProps) {
  return <PanelImageContentImpl {...props} />
}
