/**
 * App shell is unused for the public playground — Storybook is the site.
 * Keep a tiny mount target so `npm run dev` still boots for smoke checks.
 */
import { Button } from './components'

export default function App() {
  return (
    <main style={{ padding: 24, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <p>Component playground lives in Storybook.</p>
      <p>
        Run <code>npm run storybook</code>, or open the deployed Pages site.
      </p>
      <Button label="Smoke check" />
    </main>
  )
}
