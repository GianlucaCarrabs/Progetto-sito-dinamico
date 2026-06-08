import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const MARKETS = [
  { id: 'nyc', city: 'New York', country: 'USA', x: 23, y: 34, stores: 12 },
  { id: 'lon', city: 'London', country: 'UK', x: 46, y: 26, stores: 8 },
  { id: 'par', city: 'Paris', country: 'France', x: 48, y: 29, stores: 6 },
  { id: 'sto', city: 'Stockholm', country: 'Sweden', x: 51, y: 20, stores: 4 },
  { id: 'tok', city: 'Tokyo', country: 'Japan', x: 79, y: 34, stores: 15 },
  { id: 'sha', city: 'Shanghai', country: 'China', x: 77, y: 36, stores: 20 },
  { id: 'dub', city: 'Dubai', country: 'UAE', x: 60, y: 41, stores: 5 },
  { id: 'syd', city: 'Sydney', country: 'Australia', x: 82, y: 70, stores: 7 },
  { id: 'sao', city: 'São Paulo', country: 'Brazil', x: 30, y: 62, stores: 6 },
  { id: 'sin', city: 'Singapore', country: 'Singapore', x: 74, y: 52, stores: 9 },
  { id: 'ber', city: 'Berlin', country: 'Germany', x: 50, y: 25, stores: 7 },
  { id: 'mia', city: 'Miami', country: 'USA', x: 24, y: 42, stores: 5 },
]

function MapMarker({ market, index }: { market: typeof MARKETS[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="absolute"
      style={{ left: `${market.x}%`, top: `${market.y}%`, transform: 'translate(-50%, -50%)' }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5 + index * 0.07, type: 'spring', stiffness: 300 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {[0, 1, 2].map((ring) => (
        <motion.div
          key={ring}
          className="absolute rounded-full border border-[#c8a96e]"
          style={{ width: 10, height: 10, left: '50%', top: '50%', marginLeft: -5, marginTop: -5 }}
          animate={{ scale: [1, 2.5 + ring * 0.5], opacity: [0.6, 0] }}
          transition={{ duration: 2, delay: ring * 0.5, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}

      <motion.div
        className="relative w-3 h-3 rounded-full bg-[#c8a96e] z-10"
        animate={{ scale: hovered ? 1.5 : 1 }}
        transition={{ duration: 0.2 }}
      />

      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute z-20 bg-[#111] border border-[rgba(200,169,110,0.3)] px-4 py-3 whitespace-nowrap"
            style={{ left: '50%', bottom: '120%', transform: 'translateX(-50%)' }}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-xs font-bold text-[#c8a96e] tracking-wider">{market.city}</p>
            <p className="text-[10px] text-[#8a8580]">{market.country}</p>
            <p className="text-[10px] text-[#f0ece4] mt-1">{market.stores} flagship stores</p>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[rgba(200,169,110,0.3)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function GlobalMap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const totalStores = MARKETS.reduce((acc, m) => acc + m.stores, 0)

  return (
    <section id="global" className="bg-[#080808] py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">Global Presence</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#f0ece4]">Sound Without Borders</h2>
          <p className="mt-4 text-[#8a8580] max-w-xl mx-auto">
            {totalStores} flagship stores across {MARKETS.length} cities. Every continent. One standard of excellence.
          </p>
        </motion.div>

        <motion.div
          className="relative rounded-lg overflow-hidden border border-[rgba(255,255,255,0.06)]"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ aspectRatio: '2 / 1' }}
        >
          <WorldMapSVG />
          <div className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(200,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.03) 1px, transparent 1px)',
              backgroundSize: '10% 16.67%',
            }}
          />
          {inView && MARKETS.map((m, i) => <MapMarker key={m.id} market={m} index={i} />)}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap gap-3 justify-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {MARKETS.map((m) => (
            <span key={m.id} className="text-xs tracking-widest uppercase text-[#8a8580] px-3 py-1 border border-[rgba(255,255,255,0.06)] hover:text-[#c8a96e] hover:border-[rgba(200,169,110,0.3)] transition-colors duration-200">
              {m.city}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function WorldMapSVG() {
  return (
    <div className="absolute inset-0 bg-[#0d0d0d]">
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full opacity-20"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M50 80 L180 70 L220 100 L210 160 L190 200 L150 250 L120 260 L80 230 L60 180 L40 130 Z" fill="#c8a96e" opacity="0.3"/>
        <path d="M140 270 L200 260 L230 290 L240 360 L200 420 L160 410 L130 380 L120 320 Z" fill="#c8a96e" opacity="0.3"/>
        <path d="M420 60 L500 55 L520 80 L510 120 L480 130 L440 125 L420 105 Z" fill="#c8a96e" opacity="0.3"/>
        <path d="M450 140 L520 135 L545 160 L550 260 L510 320 L470 310 L440 280 L430 200 L445 160 Z" fill="#c8a96e" opacity="0.3"/>
        <path d="M530 50 L750 45 L820 80 L840 150 L780 190 L700 200 L630 170 L580 160 L540 130 L520 90 Z" fill="#c8a96e" opacity="0.3"/>
        <path d="M750 310 L840 305 L860 340 L830 380 L770 370 L745 340 Z" fill="#c8a96e" opacity="0.3"/>
      </svg>
    </div>
  )
}
