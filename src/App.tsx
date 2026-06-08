import { useEffect } from 'react'
import { HashRouter as BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CustomCursor from './components/ui/CustomCursor'
import Home from './pages/Home'
import Story from './pages/Story'
import { initLenis, destroyLenis } from './lib/lenis'

function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])

  return (
    <BrowserRouter>
      <div className="pointer-fine-only" style={{ display: 'contents' }}>
        <CustomCursor />
      </div>
      <Navbar />
      <AppRoutes />
      <Footer />
    </BrowserRouter>
  )
}
