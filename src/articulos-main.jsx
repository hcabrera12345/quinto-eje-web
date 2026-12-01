import React from 'react'
import ReactDOM from 'react-dom/client'
import Articulos from './pages/Articulos.jsx'
import './index.css'

import ErrorBoundary from './components/ErrorBoundary.jsx'

// Página /articulos/: entrada HTML propia para que Hostinger la sirva como archivo real.
ReactDOM.createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <Articulos />
  </ErrorBoundary>,
)
