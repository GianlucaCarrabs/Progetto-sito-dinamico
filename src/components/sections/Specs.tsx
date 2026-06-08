import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Bluetooth, Wifi, Shield, Battery, Headphones } from 'lucide-react'

function AnimatedCounter({ target, suffix = '', duration = 2 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  useEffect(() => {
    if (!inView) return
    let startTime: number
    const step = (ts: number) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / (duration * 1000), 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const FEATURES = [
  { icon: Battery, title: '60h Battery', desc: 'Longest-lasting wireless headphones, tested in Arctic conditions.' },
  { icon: Bluetooth, title: 'BT 5.4', desc: 'Ultra-low latency multipoint connection. Two devices at once.' },
  { icon: Zap, title: '15min Quick Charge', desc: 'Graphene cells deliver 3 hours from a 15-minute charge.' },
  { icon: Shield, title: 'IPX4 Rated', desc: 'Sweat and rain resistant. Built for every environment.' },
  { icon: Wifi, title: 'Hi-Res Audio', desc: 'LDAC support. Studio-quality streaming up to 990kbps.' },
  { icon: Headphones, title: '8-mic ANC', desc: 'Adaptive Noise Cancellation with three custom profiles.' },
]

const STATS = [
  { value: 60, suffix: 'h', label: 'Battery Life' },
  { value: 40, suffix: 'mm', label: 'Driver Size' },
  { value: 8, suffix: '', label: 'Microphones' },
  { value: 3, suffix: '', label: 'ANC Profiles' },
]

export default function Specs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="specs" className="bg-[#0a0a0a] py-32 px-6 md:px-12 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-[1400px] mx-auto">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-0 mb-24">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="text-center py-12 border border-[rgba(255,255,255,0.04)]"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7 }}
            >
              <p className="font-display text-5xl md:text-7xl font-bold text-gradient">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs tracking-[0.3em] uppercase text-[#8a8580]">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">Specifications</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#f0ece4]">No Compromises.</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(255,255,255,0.04)]">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              className="bg-[#0a0a0a] p-8 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ backgroundColor: '#111111' }}
            >
              <div className="w-10 h-10 rounded-full border border-[rgba(200,169,110,0.3)] flex items-center justify-center mb-6 group-hover:border-[#c8a96e] group-hover:bg-[rgba(200,169,110,0.05)] transition-all duration-300">
                <f.icon size={18} className="text-[#c8a96e]" />
              </div>
              <h3 className="font-bold text-lg text-[#f0ece4] mb-2">{f.title}</h3>
              <p className="text-sm text-[#8a8580] leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
