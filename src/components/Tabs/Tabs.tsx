import { useId, useState, type HTMLAttributes, type ReactNode } from 'react'
import './Tabs.css'

export type TabItem = {
  label?: string
  panel?: ReactNode
}

export type TabsProps = {
  /** Default tab label from Figma `Label` */
  label?: string
  items?: TabItem[]
  selectedIndex?: number
  defaultSelectedIndex?: number
  onSelectedIndexChange?: (index: number) => void
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

const defaultTabs: TabItem[] = [
  { label: 'Label', panel: 'First panel content.' },
  { label: 'Label', panel: 'Second panel content.' },
  { label: 'Label', panel: 'Third panel content.' },
]

/** Tabs - Figma `3729:13362` (Tab `3729:12963` Active on/off) */
export function Tabs({
  label = 'Label',
  items,
  selectedIndex,
  defaultSelectedIndex = 0,
  onSelectedIndexChange,
  className,
  ...rest
}: TabsProps) {
  const baseId = useId()
  const tabs = items ?? defaultTabs.map((tab) => ({ ...tab, label: tab.label ?? label }))
  const [uncontrolledIndex, setUncontrolledIndex] = useState(defaultSelectedIndex)
  const activeIndex = selectedIndex ?? uncontrolledIndex

  function select(index: number) {
    if (selectedIndex === undefined) setUncontrolledIndex(index)
    onSelectedIndexChange?.(index)
  }

  const classes = ['sds-tabs', className].filter(Boolean).join(' ')

  return (
    <div className={classes} {...rest}>
      <div role="tablist" aria-label="Tabs" className="sds-tabs__list">
        {tabs.map((tab, index) => {
          const tabId = `${baseId}-tab-${index}`
          const panelId = `${baseId}-panel-${index}`
          const isSelected = index === activeIndex
          return (
            <button
              key={`${tab.label}-${index}`}
              type="button"
              role="tab"
              id={tabId}
              className={[
                'sds-tabs__tab',
                isSelected && 'sds-tabs__tab--selected',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => select(index)}
            >
              {tab.label ?? label}
            </button>
          )
        })}
      </div>
      {tabs.map((tab, index) => {
        const tabId = `${baseId}-tab-${index}`
        const panelId = `${baseId}-panel-${index}`
        const isSelected = index === activeIndex
        return (
          <div
            key={`panel-${tab.label}-${index}`}
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId}
            hidden={!isSelected}
            className="sds-tabs__panel"
          >
            {tab.panel}
          </div>
        )
      })}
    </div>
  )
}

export default Tabs