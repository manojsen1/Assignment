import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Profile from './pages/Profile.jsx'
import Register from './pages/Register.jsx'


const router  = createBrowserRouter([
    {
      path: "/",
      element: <App />,
      children:[
        
      { index: true, path: "/", element: <Home /> },       
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/profile", element: <Profile /> },

        
      ],
    },
   

  ])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
 
)