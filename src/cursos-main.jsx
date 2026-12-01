import React from 'react'
import ReactDOM from 'react-dom/client'
import Cursos from './pages/Cursos.jsx'
import './index.css'

import ErrorBoundary from './components/ErrorBoundary.jsx'

// Página /cursos/: entrada HTML propia para que Hostinger la sirva como archivo real.
ReactDOM.createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <Cursos />
  </ErrorBoundary>,
)
