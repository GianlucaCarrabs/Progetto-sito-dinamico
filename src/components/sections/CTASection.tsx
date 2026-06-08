import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })

  return (
    <section className="relative bg-[#0a0a0a] py-40 px-6 md:px-12 overflow-hidden border-t border-[rgba(255,255,255,0.04)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, #c8a96e 0%, transparent 65%)' }} />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto text-center">
        <motion.p
          className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >Begin Your Journey</motion.p>

        <motion.h2
          className="font-display text-5xl md:text-7xl xl:text-8xl font-bold text-[#f0ece4] leading-[0.95] mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Hear Everything.<br />
          <span className="text-gradient">Miss Nothing.</span>
        </motion.h2>

        <motion.p
          className="text-lg text-[#8a8580] max-w-xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Free shipping worldwide. 60-day return policy. 3-year warranty on every SONARA product.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <motion.button
            className="group flex items-center gap-3 px-10 py-5 bg-[#c8a96e] text-[#0a0a0a] text-sm tracking-[0.2em] uppercase font-bold"
            whileHover={{ scale: 1.04, backgroundColor: '#e8c98e' }}
            whileTap={{ scale: 0.97 }}
          >
            Shop the Collection
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </motion.button>
          <motion.button
            className="px-10 py-5 border border-[rgba(240,236,228,0.2)] text-sm tracking-[0.2em] uppercase text-[#f0ece4] hover:border-[#c8a96e] hover:text-[#c8a96e] transition-all duration-300"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >Book a Demo</motion.button>
        </motion.div>
      </div>
    </section>
  )
}
