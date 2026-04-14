import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Nav from './components/Nav.jsx'
import "@/styles/Global.css"
import Brand from './components/Brand.jsx'
import Joint from './components/Joint.jsx'
import Markiting from './components/Markiting.jsx'
import Login from './components/Login.jsx'
import Verifyotp from './components/Verifyotp.jsx'
import Forgetpassword from './components/Forgetpassword.jsx'
import Register from './components/Register.jsx'
import Product from './components/Product.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  {/* <Nav/> */}
    {/* <Brand/> */}
    {/* <Joint/> */}
    {/* <Markiting/> */}
    {/* <Forgetpassword/> */}
    {/* <Login/> */}
    {/* <Verifyotp/> */}
    {/* <Register/>/ */}
    <Product/>
  </StrictMode>,
)
