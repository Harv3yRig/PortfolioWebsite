import { createRoot } from 'react-dom/client'

const registry = {
  PrimaryNav: () => import('./components/PrimaryNav/PrimaryNav').then((m) => m.PrimaryNav),
}

export function mountComponents(root = document) {
  root.querySelectorAll('[data-component]').forEach(async (el) => {
    const load = registry[el.dataset.component]
    if (!load) return

    const propsScript = el.querySelector('script[type="application/json"]')
    const props = propsScript ? JSON.parse(propsScript.textContent) : {}

    const Component = await load()
    createRoot(el).render(<Component {...props} />)
  })
}
