import { useEffect } from 'react'
import { HashRouter, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './components/AppRoutes'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#080D12] text-[#F9EBD1]">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}

export default App
