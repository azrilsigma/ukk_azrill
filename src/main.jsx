import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ProfilSekolah from './ProfilSekolah.jsx'
import Ekstrakurikuler from './Ekstrakurikuler.jsx'
import Galeri from './Galeri.jsx'
import Kontak from './Kontak.jsx'
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();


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
  path: "/Ekstrakurikuler",
  element: <Ekstrakurikuler/>,
},
{
  path: "/Galeri",
  element: <Galeri/>
},
{
  path: "Kontak",
  element: <Kontak/>
},
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
