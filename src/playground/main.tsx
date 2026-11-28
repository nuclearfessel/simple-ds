import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ComponentPlayground } from './ComponentPlayground'
import '../styles/generated/tokens.css'
import '../styles/type-rhythm.css'
import '../styles/app.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ComponentPlayground />
  </StrictMode>,
)
