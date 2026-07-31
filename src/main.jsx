import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Nav from './components/Nav.jsx'
import HeroComponent from './components/HeroComponent.jsx'
import Cards from './components/Cards.jsx'
import FooterComponent from './components/footerComponent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="bg-slate-900 text-white shadow-md">
      <Nav/>
    </div>

    <HeroComponent/>
    <div className='flex justify-center'><Cards/>
    </div>
    <FooterComponent/>
  </StrictMode>,
)
