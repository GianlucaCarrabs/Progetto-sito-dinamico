import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const PARTS = [
  { id: 'driver', label: '40mm Bio-Cellulose Driver', desc: 'Handcrafted diaphragms for near-zero distortion at any volume.', x: '50%', y: '40%', dx: -220, dy: -80 },
  { id: 'cushion', label: 'Memory Foam Ear Cushion', desc: 'Skin-friendly protein leather with acoustic sealing properties.', x: '50%', y: '60%', dx: 220, dy: 60 },
  { id: 'headband', label: 'Carbon Fibre Headband', desc: 'Aerospace-grade composite. Featherlight. Indestructible.', x: '50%', y: '20%', dx: 0, dy: -160 },
  { id: 'anc', label: 'Adaptive ANC Module', desc: 'Eight microphones, three noise-cancellation profiles.', x: '30%', y: '55%', dx: -240, dy: 100 },
  { id: 'battery', label: '60-Hour Battery', desc: 'Graphene-enhanced cells. 15 min charge = 3 hours play.', x: '70%', y: '55%', dx: 240, dy: 100 },
]

export default function ProductExploded() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1.5,
          start: 'top top',
          end: '+=300%',
          anticipatePin: 1,
        }
      })

      PARTS.forEach((p, i) => {
        const el = document.querySelector(`[data-part="${p.id}"]`)
        const label = document.querySelector(`[data-label="${p.id}"]`)
        if (!el || !label) return
        tl.to(el, { x: p.dx, y: p.dy, duration: 1, ease: 'power2.out' }, i * 0.15)
        tl.to(label, { opacity: 1, x: 0, duration: 0.5 }, i * 0.15 + 0.3)
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <section ref={sectionRef} id="products" className="relative bg-[#0a0a0a] overflow-hidden">
      <div ref={pinRef} className="h-screen flex items-center justify-center">
        <div ref={ref} className="relative w-full max-w-4xl mx-auto px-6 py-20">
          <motion.div
            className="text-center mb-16 relative z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">The Architecture</p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[#f0ece4]">Built Different</h2>
            <p className="mt-4 text-[#8a8580] max-w-md mx-auto">Scroll to deconstruct the SONARA S1. Every component matters.</p>
          </motion.div>

          <div className="relative flex items-center justify-center" style={{ height: 440 }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div style={{ filter: 'drop-shadow(0 0 60px rgba(200,169,110,0.15))' }}>
                <CenterHeadphoneSVG />
              </div>
            </div>

            {PARTS.map((p) => (
              <div
                key={p.id}
                data-part={p.id}
                className="absolute"
                style={{ left: p.x, top: p.y, transform: 'translate(-50%, -50%)' }}
              >
                <div className="w-14 h-14 rounded-full bg-[#1a1a1a] border border-[rgba(200,169,110,0.3)] flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-[rgba(200,169,110,0.4)]" />
                </div>
              </div>
            ))}

            {PARTS.map((p) => (
              <div
                key={p.id + '-label'}
                data-label={p.id}
                className="absolute opacity-0"
                style={{
                  left: `calc(${p.x} + ${p.dx}px)`,
                  top: `calc(${p.y} + ${p.dy}px)`,
                  transform: 'translate(-50%, -50%)',
                } as React.CSSProperties}
              >
                <div className="bg-[#111] border border-[rgba(200,169,110,0.2)] px-4 py-3 max-w-[180px]">
                  <p className="text-[11px] font-bold tracking-wider text-[#c8a96e] uppercase mb-1">{p.label}</p>
                  <p className="text-[10px] text-[#8a8580] leading-tight hidden md:block">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="md:hidden mt-8 space-y-3">
            {PARTS.map(p => (
              <motion.div
                key={p.id}
                className="bg-[#111] border border-[rgba(200,169,110,0.15)] p-4"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: PARTS.indexOf(p) * 0.1 + 0.4 }}
              >
                <p className="text-xs font-bold tracking-wider text-[#c8a96e] uppercase">{p.label}</p>
                <p className="text-xs text-[#8a8580] mt-1">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CenterHeadphoneSVG() {
  return (
    <svg width="240" height="220" viewBox="0 0 320 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 170 C60 90 260 90 260 170" stroke="#c8a96e" strokeWidth="5" strokeLinecap="round" fill="none"/>
      <rect x="30" y="160" width="50" height="80" rx="18" fill="#1a1a1a" stroke="#c8a96e" strokeWidth="2"/>
      <rect x="40" y="172" width="30" height="56" rx="12" fill="#0f0f0f" stroke="rgba(200,169,110,0.3)" strokeWidth="1"/>
      <circle cx="55" cy="200" r="8" fill="rgba(200,169,110,0.12)" stroke="rgba(200,169,110,0.4)" strokeWidth="1"/>
      <rect x="240" y="160" width="50" height="80" rx="18" fill="#1a1a1a" stroke="#c8a96e" strokeWidth="2"/>
      <rect x="250" y="172" width="30" height="56" rx="12" fill="#0f0f0f" stroke="rgba(200,169,110,0.3)" strokeWidth="1"/>
      <circle cx="265" cy="200" r="8" fill="rgba(200,169,110,0.12)" stroke="rgba(200,169,110,0.4)" strokeWidth="1"/>
      <path d="M80 130 C80 105 240 105 240 130" stroke="rgba(200,169,110,0.25)" strokeWidth="2" fill="none"/>
    </svg>
  )
}
