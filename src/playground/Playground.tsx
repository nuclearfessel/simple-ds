import { useEffect, useMemo, useState } from 'react'
import { Button } from '../components'
import { playgroundRegistry } from './registry'
import './playground.css'

type Theme = 'sds-light' | 'sds-dark'

export function Playground() {
  const [theme, setTheme] = useState<Theme>('sds-light')
  const [activeId, setActiveId] = useState(playgroundRegistry[0]?.id ?? '')

  const active = useMemo(
    () => playgroundRegistry.find((entry) => entry.id === activeId) ?? playgroundRegistry[0],
    [activeId],
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  if (!active) {
    return (
      <main className="playground">
        <p className="playground__empty">No components registered yet.</p>
      </main>
    )
  }

  const Demo = active.Demo

  return (
    <div className="playground">
      <aside className="playground__nav" aria-label="Components">
        <div className="playground__brand">
          <p className="playground__brand-name">Simple DS</p>
          <p className="playground__brand-sub">Component playground</p>
        </div>

        <nav className="playground__list">
          <p className="playground__list-label">Components</p>
          <ul>
            {playgroundRegistry.map((entry) => {
              const isActive = entry.id === active.id
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    className={
                      isActive
                        ? 'playground__nav-item playground__nav-item--active'
                        : 'playground__nav-item'
                    }
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setActiveId(entry.id)}
                  >
                    {entry.name}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="playground__theme">
          <Button
            size="small"
            variant={theme === 'sds-light' ? 'primary' : 'neutral'}
            onClick={() => setTheme('sds-light')}
          >
            Light
          </Button>
          <Button
            size="small"
            variant={theme === 'sds-dark' ? 'primary' : 'neutral'}
            onClick={() => setTheme('sds-dark')}
          >
            Dark
          </Button>
        </div>
      </aside>

      <main className="playground__main">
        <header className="playground__header">
          <h1 className="playground__title">{active.name}</h1>
          <p className="playground__description">{active.description}</p>
        </header>
        <Demo />
      </main>
    </div>
  )
}

export default Playground
