import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './index.css'
import App from './App.jsx'

// Se você criou os arquivos separados, importe-os aqui:
// import Lanches from './Lanches.jsx'
// import Bebidas from './Bebidas.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/lanches",
    element: <div style={{padding: "20px"}}><h1>Página de Lanches</h1><a href="/">Voltar</a></div>
  },
  {
    path: "/bebidas",
    element: <div style={{padding: "20px"}}><h1>Página de Bebidas</h1><a href="/">Voltar</a></div>
  },
  {
    path: "/acompanhamentos",
    element: <div style={{padding: "20px"}}><h1>Página de Acompanhamentos</h1><a href="/">Voltar</a></div>
  },
  {
    path: "/sobremesas",
    element: <div style={{padding: "20px"}}><h1>Página de Sobremesas</h1><a href="/">Voltar</a></div>
  },
  {
    path: "/combos",
    element: <div style={{padding: "20px"}}><h1>Página de Combos</h1><a href="/">Voltar</a></div>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)