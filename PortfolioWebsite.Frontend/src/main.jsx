import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { mountComponents } from './mounts.jsx'
import { PrimaryNav } from './components/PrimaryNav/PrimaryNav'
import { Footer } from './components/Footer/Footer'

function mountAlways(id, Component) {
  const el = document.getElementById(id)
  if (!el) return

  const propsScript = el.querySelector('script[type="application/json"]')
  const props = propsScript ? JSON.parse(propsScript.textContent) : {}

  createRoot(el).render(<Component {...props} />)
}

mountAlways('primary-nav-root', PrimaryNav)
mountAlways('footer-root', Footer)

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

mountComponents()
