import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/mona-sans/standard.css'
import '@fontsource/monaspace-neon/400.css'
import '@fontsource/monaspace-neon/600.css'
import '@fontsource/monaspace-radon/400.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
