import { PanelImageContentReverse as PanelImageContentReverseImpl, type PanelImageContentReverseProps } from './SectionPatterns'

export type { PanelImageContentReverseProps }

/** Pattern wrapper with readable props for library parity. */
export function PanelImageContentReverse(props: PanelImageContentReverseProps) {
  return <PanelImageContentReverseImpl {...props} />
}
