import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Volume2 } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Sound', href: '#sound' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Global', href: '#global' },
  { label: 'Story', href: '/story' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const handleAnchor = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{ background: scrolled ? 'rgba(10,10,10,0.9)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none' }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Volume2 className="w-5 h-5 text-[#c8a96e] group-hover:scale-110 transition-transform duration-300" />
            <span className="font-display text-2xl font-bold tracking-[0.15em] text-[#f0ece4]">SONARA</span>
          </Link>

          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((l) => (
              <li key={l.label}>
                {l.href.startsWith('#') ? (
                  <button
                    onClick={() => handleAnchor(l.href)}
                    className="text-sm tracking-widest uppercase text-[#8a8580] hover:text-[#c8a96e] transition-colors duration-300"
                  >{l.label}</button>
                ) : (
                  <Link to={l.href} className="text-sm tracking-widest uppercase text-[#8a8580] hover:text-[#c8a96e] transition-colors duration-300">{l.label}</Link>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href="#configure"
              onClick={(e) => { e.preventDefault(); handleAnchor('#configure') }}
              className="px-6 py-2.5 text-xs tracking-[0.2em] uppercase font-medium border border-[#c8a96e] text-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#0a0a0a] transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >Shop Now</motion.a>
          </div>

          <button
            className="md:hidden p-2 text-[#f0ece4]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center"
            initial={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 95% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="flex flex-col items-center gap-8">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                >
                  {l.href.startsWith('#') ? (
                    <button
                      onClick={() => handleAnchor(l.href)}
                      className="font-display text-5xl font-bold text-[#f0ece4] hover:text-[#c8a96e] transition-colors duration-300"
                    >{l.label}</button>
                  ) : (
                    <Link to={l.href} className="font-display text-5xl font-bold text-[#f0ece4] hover:text-[#c8a96e] transition-colors duration-300">{l.label}</Link>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
