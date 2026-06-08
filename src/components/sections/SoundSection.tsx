import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const EQ_BANDS = [
  { label: '32Hz', value: 0.4 },
  { label: '64Hz', value: 0.55 },
  { label: '125Hz', value: 0.7 },
  { label: '250Hz', value: 0.85 },
  { label: '500Hz', value: 0.9 },
  { label: '1kHz', value: 0.95 },
  { label: '2kHz', value: 0.88 },
  { label: '4kHz', value: 0.75 },
  { label: '8kHz', value: 0.6 },
  { label: '16kHz', value: 0.45 },
]

export default function SoundSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const waveRef = useRef<SVGSVGElement>(null)
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.to('.wave-path', {
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 2,
          start: 'top top',
          end: '+=200%',
        },
        attr: { d: generateWavePath(1.8) },
        duration: 1,
        ease: 'none',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} id="sound" className="relative bg-[#080808] py-32 overflow-hidden">
      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">Sound Science</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#f0ece4]">Pure Frequency</h2>
          <p className="mt-4 text-[#8a8580] max-w-xl mx-auto leading-relaxed">
            Our proprietary SONARA SoundStage™ algorithm calibrates output in real-time, ensuring flat response across the full spectrum.
          </p>
        </motion.div>

        <motion.div
          className="relative mb-16"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <svg ref={waveRef} viewBox="0 0 1200 120" className="w-full" preserveAspectRatio="none" style={{ height: 120 }}>
            <defs>
              <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(200,169,110,0)" />
                <stop offset="20%" stopColor="#c8a96e" />
                <stop offset="80%" stopColor="#c8a96e" />
                <stop offset="100%" stopColor="rgba(200,169,110,0)" />
              </linearGradient>
            </defs>
            <path className="wave-path" d={generateWavePath(1)} stroke="url(#waveGrad)" strokeWidth="2" fill="none"/>
            <path d={generateWavePath(0.5)} stroke="rgba(200,169,110,0.2)" strokeWidth="1" fill="none"/>
          </svg>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #080808 0%, transparent 15%, transparent 85%, #080808 100%)' }} />
        </motion.div>

        <motion.div
          className="flex items-end justify-center gap-2 md:gap-4"
          style={{ height: 160 }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {EQ_BANDS.map((band, i) => (
            <div key={band.label} className="flex flex-col items-center gap-2">
              <motion.div
                className="w-6 md:w-8 rounded-sm origin-bottom"
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: [0, band.value, band.value * 0.8, band.value] } : {}}
                transition={{ duration: 1.2, delay: 0.6 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                style={{ height: 120 * band.value, background: 'linear-gradient(to top, #c8a96e, rgba(200,169,110,0.3))' }}
              />
              <span className="text-[9px] text-[#8a8580] tracking-wide hidden md:block">{band.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[rgba(255,255,255,0.06)] pt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {[
            { val: '20Hz–40kHz', label: 'Frequency Response' },
            { val: '< 0.003%', label: 'Total Harmonic Distortion' },
            { val: '112dB', label: 'Max SPL' },
            { val: '32Ω', label: 'Impedance' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-2xl md:text-3xl font-bold text-[#c8a96e]">{s.val}</p>
              <p className="mt-1 text-xs tracking-wider uppercase text-[#8a8580]">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function generateWavePath(amplitude: number): string {
  const w = 1200, h = 60, points = 80
  let d = `M 0 ${h}`
  for (let i = 0; i <= points; i++) {
    const x = (i / points) * w
    const y = h + Math.sin(i * 0.4) * 30 * amplitude + Math.sin(i * 0.9 + 1) * 15 * amplitude + Math.sin(i * 1.7 + 2) * 8 * amplitude
    d += ` L ${x} ${y}`
  }
  return d
}
