import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ProfilSekolah from './ProfilSekolah.jsx'

const router = createBrowserRouter ([{
  path: "/",
  element: <App />,
  errorElement: <h1>EROR 404</h1>
}, 
{
  path: "/Profil",
  element: <ProfilSekolah/>,
},
{
  
}
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
