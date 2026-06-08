import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  { id: 1, name: 'Elias Bergström', role: 'Music Producer, Stockholm', quote: 'The S1 changed how I hear my own mixes. Reference-level accuracy in a wireless headphone — I thought that was impossible.', rating: 5, avatar: 'EB' },
  { id: 2, name: 'Naomi Tanaka', role: 'Sound Engineer, Tokyo', quote: "I've tried everything from Sennheiser to Sony. SONARA's driver technology is in a different league. The detail retrieval is extraordinary.", rating: 5, avatar: 'NT' },
  { id: 3, name: 'Marcus Chen', role: 'Audiophile Reviewer', quote: "SONARA S1 gets my highest recommendation. The combination of build quality, comfort over long sessions, and sonic performance is unmatched at this price.", rating: 5, avatar: 'MC' },
  { id: 4, name: 'Isabelle Moreau', role: 'Classical Musician, Paris', quote: "The spatial imaging is remarkable. I can close my eyes and feel like I'm in the concert hall. Nothing else comes close.", rating: 5, avatar: 'IM' },
  { id: 5, name: 'Kai Andersen', role: 'Tech Journalist, Oslo', quote: 'Battery life alone would sell these. But then you put them on and everything else disappears. Simply the best ANC on the market.', rating: 5, avatar: 'KA' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), 4000)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section className="bg-[#080808] py-32 px-6 md:px-12 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">Voices</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#f0ece4]">Heard Around<br />the World</h2>
        </motion.div>

        <motion.div
          className="relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="text-center py-8 px-4 md:px-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex justify-center mb-6">
                {Array.from({ length: TESTIMONIALS[current].rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-[#c8a96e] fill-[#c8a96e]" />
                ))}
              </div>

              <blockquote className="font-display text-2xl md:text-3xl font-medium text-[#f0ece4] leading-relaxed mb-10">
                “{TESTIMONIALS[current].quote}”
              </blockquote>

              <div className="flex items-center justify-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[rgba(200,169,110,0.15)] border border-[rgba(200,169,110,0.3)] flex items-center justify-center">
                  <span className="text-xs font-bold text-[#c8a96e]">{TESTIMONIALS[current].avatar}</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-[#f0ece4]">{TESTIMONIALS[current].name}</p>
                  <p className="text-xs text-[#8a8580]">{TESTIMONIALS[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="transition-all duration-300"
                style={{ width: current === i ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: current === i ? '#c8a96e' : 'rgba(200,169,110,0.3)' }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
