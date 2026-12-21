// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import './styles/index.css'

async function enableStubApi() {
  if (import.meta.env.VITE_STUB_API !== 'true') return
  const { startStubApi } = await import('./mocks/browser')
  await startStubApi()
}

void enableStubApi().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
