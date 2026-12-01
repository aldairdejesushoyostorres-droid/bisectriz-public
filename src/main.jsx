import { createRoot } from 'react-dom/client'
import { registerOfflineWorker } from './app/registerOfflineWorker'
// Set in vite.config.js: the closed-site notice in production builds (PLAN F0-3),
// the new app in `npm run dev` or with VITE_FULL_APP=true.
import { mount } from 'virtual-entry'

mount(createRoot(document.getElementById('root')))

if (import.meta.env.PROD) {
  window.addEventListener('load', registerOfflineWorker, { once: true })
}
