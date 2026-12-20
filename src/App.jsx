import React from 'react'
import Mainroutes from './routes/Mainroutes'
import Nav from './component/Nav'
import { UIProvider } from './context/UIContext'

const App = () => {
  return (
    <UIProvider>
      <div className='app-shell'>
        <Nav />
        <main><Mainroutes /></main>
      </div>
    </UIProvider>
  )
}

export default App
