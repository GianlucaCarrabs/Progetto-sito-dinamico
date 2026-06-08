import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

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
  const audioRef = useRef<HTMLDivElement>(null)

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #c8a96e 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-full h-1/3 opacity-20"
          style={{ background: 'linear-gradient(to top, #0a0a0a, transparent)' }} />
      </div>

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full border border-[rgba(200,169,110,0.15)]"
          style={{ background: 'radial-gradient(circle at 40% 35%, rgba(200,169,110,0.05) 0%, transparent 60%)' }}
        />
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <HeadphonesSVG />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-[-120px] md:mt-0">
        <motion.p
          className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >Scandinavian Audio Design</motion.p>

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
          >Explore Products</motion.button>
          <motion.button
            className="px-8 py-4 border border-[rgba(240,236,228,0.2)] text-sm tracking-[0.2em] uppercase text-[#f0ece4] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-colors duration-300"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >Watch Film</motion.button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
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

      <div ref={audioRef} className="absolute bottom-0 left-0 right-0 h-24 flex items-end justify-center gap-[2px] opacity-20 pointer-events-none overflow-hidden">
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

function HeadphonesSVG() {
  return (
    <svg width="320" height="300" viewBox="0 0 320 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80 md:scale-125">
      <path d="M60 170 C60 90 260 90 260 170" stroke="#c8a96e" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <rect x="30" y="160" width="50" height="80" rx="18" fill="#1a1a1a" stroke="#c8a96e" strokeWidth="2"/>
      <rect x="40" y="172" width="30" height="56" rx="12" fill="#111" stroke="rgba(200,169,110,0.3)" strokeWidth="1"/>
      <circle cx="55" cy="200" r="8" fill="rgba(200,169,110,0.15)" stroke="rgba(200,169,110,0.5)" strokeWidth="1"/>
      <rect x="240" y="160" width="50" height="80" rx="18" fill="#1a1a1a" stroke="#c8a96e" strokeWidth="2"/>
      <rect x="250" y="172" width="30" height="56" rx="12" fill="#111" stroke="rgba(200,169,110,0.3)" strokeWidth="1"/>
      <circle cx="265" cy="200" r="8" fill="rgba(200,169,110,0.15)" stroke="rgba(200,169,110,0.5)" strokeWidth="1"/>
      <path d="M80 130 C80 105 240 105 240 130" stroke="rgba(200,169,110,0.3)" strokeWidth="2" fill="none"/>
      <line x1="55" y1="168" x2="55" y2="156" stroke="rgba(200,169,110,0.4)" strokeWidth="1" strokeDasharray="3 2"/>
      <line x1="265" y1="168" x2="265" y2="156" stroke="rgba(200,169,110,0.4)" strokeWidth="1" strokeDasharray="3 2"/>
    </svg>
  )
}
