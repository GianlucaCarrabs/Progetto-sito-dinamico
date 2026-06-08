import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'

const COLORS = [
  { id: 'midnight', name: 'Midnight Black', hex: '#1a1a1a', accent: '#c8a96e' },
  { id: 'arctic', name: 'Arctic White', hex: '#e8e4dc', accent: '#6b8fa0' },
  { id: 'dusk', name: 'Dusk Rose', hex: '#8a6060', accent: '#d4a574' },
  { id: 'forest', name: 'Forest Green', hex: '#2d4a3a', accent: '#7ec89e' },
  { id: 'ocean', name: 'Deep Ocean', hex: '#1a2840', accent: '#8ab4f8' },
]

export default function ColorConfigurator() {
  const [selected, setSelected] = useState(COLORS[0])
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })

  return (
    <section id="configure" className="bg-[#0a0a0a] py-32 px-6 md:px-12 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">Personalise</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#f0ece4]">Your Colour.<br />Your Sound.</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full flex items-center justify-center"
              style={{ background: `radial-gradient(circle at 40% 35%, ${selected.accent}20 0%, transparent 70%)` }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, scale: 0.9, rotateY: -30 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotateY: 30 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ConfigHeadphonesSVG color={selected.hex} accent={selected.accent} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <p className="text-sm text-[#8a8580] mb-2 tracking-wider uppercase">Selected finish</p>
            <AnimatePresence mode="wait">
              <motion.h3
                key={selected.id}
                className="font-display text-3xl font-bold mb-8"
                style={{ color: selected.accent }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >{selected.name}</motion.h3>
            </AnimatePresence>

            <div className="flex gap-4 mb-10">
              {COLORS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="relative w-10 h-10 rounded-full transition-transform duration-200 hover:scale-110"
                  style={{ backgroundColor: c.hex, border: selected.id === c.id ? `2px solid ${c.accent}` : '2px solid transparent' }}
                  aria-label={c.name}
                >
                  {selected.id === c.id && (
                    <motion.div
                      className="absolute inset-[-4px] rounded-full border"
                      style={{ borderColor: c.accent }}
                      layoutId="color-ring"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-4 mb-10">
              {['Brushed aluminium yoke', 'Premium protein leather', 'Laser-engraved logo'].map((feat) => (
                <div key={feat} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: selected.accent }} />
                  <span className="text-sm text-[#8a8580]">{feat}</span>
                </div>
              ))}
            </div>

            <motion.button
              className="w-full md:w-auto px-10 py-4 text-sm tracking-[0.2em] uppercase font-semibold"
              style={{ backgroundColor: selected.accent, color: '#0a0a0a' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >Add to Cart — €449</motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ConfigHeadphonesSVG({ color, accent }: { color: string; accent: string }) {
  return (
    <svg width="260" height="240" viewBox="0 0 320 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 170 C60 90 260 90 260 170" stroke={accent} strokeWidth="6" strokeLinecap="round" fill="none"/>
      <rect x="30" y="160" width="50" height="80" rx="18" fill={color} stroke={accent} strokeWidth="2"/>
      <rect x="40" y="172" width="30" height="56" rx="12" fill="rgba(0,0,0,0.3)" stroke={`${accent}50`} strokeWidth="1"/>
      <circle cx="55" cy="200" r="8" fill={`${accent}20`} stroke={`${accent}80`} strokeWidth="1"/>
      <rect x="240" y="160" width="50" height="80" rx="18" fill={color} stroke={accent} strokeWidth="2"/>
      <rect x="250" y="172" width="30" height="56" rx="12" fill="rgba(0,0,0,0.3)" stroke={`${accent}50`} strokeWidth="1"/>
      <circle cx="265" cy="200" r="8" fill={`${accent}20`} stroke={`${accent}80`} strokeWidth="1"/>
      <path d="M80 130 C80 105 240 105 240 130" stroke={`${accent}40`} strokeWidth="2" fill="none"/>
    </svg>
  )
}
