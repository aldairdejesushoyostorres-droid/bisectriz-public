import { StrictMode } from 'react'
import './notice.css'
import ClosedNotice from './ClosedNotice'

export function mount(root) {
  document.title = 'Estamos construyendo algo nuevo · We’re building something new'
  root.render(
    <StrictMode>
      <ClosedNotice />
    </StrictMode>
  )
}
