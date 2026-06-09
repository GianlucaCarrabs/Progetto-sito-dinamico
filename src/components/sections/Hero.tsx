import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const HeroCanvas = lazy(() => import('../three/HeroCanvas'))

const HEADLINE = 'Engineered\nfor Silence.'

function SplitText({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotion()
  const lines = text.split('\n')
  return (
    <span className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={reduced ? { opacity: 0 } : { y: '110%', opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 + li * 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {line.split('').map((char, ci) => (
              <motion.span
                key={ci}
                className="inline-block"
                initial={reduced ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: reduced ? 0.3 : 0.5 + li * 0.2 + ci * 0.03 }}
              >{char === ' ' ? ' ' : char}</motion.span>
            ))}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">

      {/* 3D canvas: fills the section, mouse parallax + particles + headphone model */}
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      {/* Bottom fade-to-black */}
      <div
        className="absolute bottom-0 left-0 w-full h-1/4 pointer-events-none z-[1]"
        style={{ background: 'linear-gradient(to top, #0a0a0a, transparent)' }}
      />

      {/* Main copy */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Scandinavian Audio Design
        </motion.p>

        <h1 className="font-display text-6xl md:text-8xl xl:text-[9rem] font-bold leading-[0.95] text-[#f0ece4]">
          <SplitText text={HEADLINE} />
        </h1>

        <motion.p
          className="mt-8 text-lg md:text-xl text-[#8a8580] max-w-lg mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          Precision-crafted audio instruments for those who demand more from silence.
        </motion.p>

        <motion.div
          className="mt-10 flex items-center justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <motion.button
            className="px-8 py-4 bg-[#c8a96e] text-[#0a0a0a] text-sm tracking-[0.2em] uppercase font-semibold"
            whileHover={{ scale: 1.04, backgroundColor: '#e8c98e' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Products
          </motion.button>
          <motion.button
            className="px-8 py-4 border border-[rgba(240,236,228,0.2)] text-sm tracking-[0.2em] uppercase text-[#f0ece4] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-colors duration-300"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Watch Film
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[2]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a8580]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-[#c8a96e]" />
        </motion.div>
      </motion.div>

      {/* Animated audio bars at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 flex items-end justify-center gap-[2px] opacity-15 pointer-events-none overflow-hidden z-[1]">
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-[2px] bg-[#c8a96e] rounded-full origin-bottom"
            style={{ height: Math.random() * 40 + 4 }}
            animate={{ scaleY: [1, Math.random() * 2 + 0.5, 1] }}
            transition={{ duration: 1.5 + Math.random(), repeat: Infinity, delay: Math.random() * 2, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </section>
  )
}
