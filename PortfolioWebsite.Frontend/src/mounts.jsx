import { createRoot } from 'react-dom/client'

const registry = {
  ScrollingHero: () => import('./components/ScrollingHero/ScrollingHero').then((m) => m.ScrollingHero),
  MediaWithText: () => import('./components/MediaWithText/MediaWithText').then((m) => m.MediaWithText),
  Form: () => import('./components/Form/Form').then((m) => m.Form),
  GithubProjects: () => import('./components/GithubProjects/GithubProjects').then((m) => m.GithubProjects),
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
