import Mainroutes from './routes/Mainroutes'
import Nav from './component/Nav'
import { UIProvider } from './context/UIContext'
import BenefitsBar from './component/layout/BenefitsBar'
import SiteFooter from './component/layout/SiteFooter'
import { useLocation } from 'react-router-dom'

const App = () => {
  const { pathname } = useLocation();

  const isAuthPage =
    pathname === '/login' || pathname === '/register';

  return (
    <UIProvider>
      <div className='app-shell'>
        {!isAuthPage && <Nav /> }
        <main><Mainroutes /></main>

        {!isAuthPage && <BenefitsBar /> }
        {!isAuthPage &&  <SiteFooter />}
        
      </div>
    </UIProvider>
  )
}

export default App
