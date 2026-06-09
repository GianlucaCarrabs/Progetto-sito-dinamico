import { useRef, Suspense, lazy } from 'react'
import { motion, useInView } from 'framer-motion'

const AudioSphereScene = lazy(() => import('../three/AudioSphereScene'))

const STATS = [
  { n: '3,000', label: 'Frequency Points' },
  { n: '40kHz', label: 'Maximum Response' },
  { n: '0.003%', label: 'Harmonic Distortion' },
]

export default function SoundVisualizer3D() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="relative bg-[#060606] overflow-hidden min-h-screen flex items-center">
      {/* Ambient glow behind sphere */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: 0, top: 0, bottom: 0, width: '60%',
          background: 'radial-gradient(ellipse 70% 60% at 75% 50%, rgba(200,169,110,0.07) 0%, transparent 70%)',
        }}
      />
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(200,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div ref={ref} className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 py-24 flex flex-col md:flex-row items-center gap-12 md:gap-0">

        {/* Left: text & stats */}
        <motion.div
          className="flex-1 max-w-lg z-10"
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-4">
            3D Frequency Sphere
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-[#f0ece4] leading-[0.95]">
            Sound,<br />Visualised.
          </h2>
          <p className="mt-6 text-[#8a8580] text-base md:text-lg leading-relaxed max-w-sm">
            Each point in this sphere represents a harmonic frequency. Every pulse is a real-time rendering of how the SONARA S1 handles the full spectrum.
          </p>

          <div className="mt-12 space-y-5 border-l border-[rgba(200,169,110,0.2)] pl-6">
            {STATS.map(({ n, label }, i) => (
              <motion.div
                key={label}
                className="flex items-baseline gap-4"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-display text-3xl font-bold text-[#c8a96e]">{n}</span>
                <span className="text-xs tracking-[0.25em] uppercase text-[#8a8580]">{label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-10 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <div className="w-2 h-2 rounded-full bg-[#c8a96e] animate-pulse" />
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#8a8580]">
              Live 3D Simulation
            </span>
          </motion.div>
        </motion.div>

        {/* Right: 3D Canvas */}
        <motion.div
          className="flex-1 w-full md:w-auto"
          style={{ height: 'clamp(360px, 55vh, 640px)' }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Suspense fallback={null}>
            <AudioSphereScene />
          </Suspense>
        </motion.div>
      </div>
    </section>
  )
}
