import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

window.__BIB_BASE_URL__ = import.meta.env.BASE_URL

async function iniciarAplicacion() {
  try {
    const { iniciarServidorSimulado } = await import('./mocks/browser')
    await iniciarServidorSimulado(import.meta.env.BASE_URL)
  } catch (error) {
    console.error('No se pudo iniciar la información de ejemplo:', error)
  }
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode><App /></React.StrictMode>
  )
}

iniciarAplicacion()
