import { PanelImage as PanelImageImpl, type PanelImageProps } from './SectionPatterns'

export type { PanelImageProps }

/** Pattern wrapper with readable props for library parity. */
export function PanelImage(props: PanelImageProps) {
  return <PanelImageImpl {...props} />
}
