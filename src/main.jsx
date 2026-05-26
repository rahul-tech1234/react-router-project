import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router/dom";
import './index.css'
import router from './Router/Route';
import InstallesAppProvider from './Context/InstalledAppProvider';
import { ToastContainer } from 'react-toastify';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InstallesAppProvider>
        <RouterProvider router={router} />
    </InstallesAppProvider>
    <ToastContainer /> 
  </StrictMode>,
)
