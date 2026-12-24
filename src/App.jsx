import React from 'react'
import Mainroutes from './routes/Mainroutes'
import Nav from './component/Nav'
import { UIProvider } from './context/UIContext'
import BenefitsBar from './component/layout/BenefitsBar'
import SiteFooter from './component/layout/SiteFooter'

const App = () => {
  return (
    <UIProvider>
      <div className='app-shell'>
        <Nav />
        <main><Mainroutes /></main>
        <BenefitsBar />
        <SiteFooter />
      </div>
    </UIProvider>
  )
}

export default App
