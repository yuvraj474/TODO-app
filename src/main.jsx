import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import {createBrowserRouter, RouterProvider} from 'react-router'
// import Header from './components/Header.jsx'
import Addtodo from './components/Addtodo.jsx'
import Alltodo from './components/Alltodo.jsx'


const router = createBrowserRouter([ 
   {path: '/', Component:App},
   {path:'add-to-do',Component:Addtodo},
   {path:'all-to-do',Component:Alltodo},
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
       <RouterProvider  router={router}/>

  </StrictMode>,
)