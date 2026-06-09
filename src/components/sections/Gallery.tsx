import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const FEATURED_IMG = 'https://d8j0ntlcm91z4.cloudfront.net/user_3EoLLgW1tMES0sSKJC30Gqk5eD2/hf_20260609_201545_28884fd9-8243-40e2-a5e3-d011002e5074.png'

const PRODUCTS = [
  { id: 1, name: 'S1 Over-Ear', category: 'Headphones', price: '€449', color: '#1a1a1a', accent: '#c8a96e', badge: 'Bestseller' },
  { id: 2, name: 'A3 True Wireless', category: 'Earbuds', price: '€249', color: '#0f0f0f', accent: '#8ab4f8', badge: 'New' },
  { id: 3, name: 'H2 Home Speaker', category: 'Hi-Fi', price: '€899', color: '#1a1514', accent: '#d4a574', badge: null },
  { id: 4, name: 'S1 Pro Studio', category: 'Headphones', price: '€649', color: '#111418', accent: '#c8a96e', badge: 'Limited' },
  { id: 5, name: 'A5 Sport', category: 'Earbuds', price: '€179', color: '#0f1a0f', accent: '#7ec89e', badge: null },
  { id: 6, name: 'H5 Tower', category: 'Hi-Fi', price: '€2,499', color: '#191412', accent: '#e8b87e', badge: 'Flagship' },
]

function ProductCard({ product, index }: { product: typeof PRODUCTS[0]; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect()
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 14
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -14
    setTilt({ x, y })
  }

  const onMouseLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      ref={cardRef}
      className="relative overflow-hidden bg-[#111] group"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-10%' }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
    >
      <div
        className="relative overflow-hidden"
        style={{ height: 320, background: `radial-gradient(ellipse at 50% 60%, ${product.accent}18 0%, ${product.color} 70%)` }}
      >
        {product.badge && (
          <span className="absolute top-4 left-4 z-10 text-[10px] tracking-[0.2em] uppercase px-3 py-1 bg-[#c8a96e] text-[#0a0a0a] font-bold">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <ProductIllustration category={product.category} accent={product.accent} />
        </div>
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(0,0,0,0.5)' }}
        >
          <motion.button
            className="px-6 py-3 text-xs tracking-[0.2em] uppercase font-semibold border border-[#c8a96e] text-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#0a0a0a] transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >Discover More</motion.button>
        </motion.div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#8a8580] mb-1">{product.category}</p>
            <h3 className="font-display text-xl font-bold text-[#f0ece4]">{product.name}</h3>
          </div>
          <span className="font-display text-xl text-[#c8a96e] font-bold">{product.price}</span>
        </div>
      </div>
    </motion.div>
  )
}

function ProductIllustration({ category, accent }: { category: string; accent: string }) {
  if (category === 'Earbuds') return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
      <ellipse cx="40" cy="60" rx="22" ry="28" fill="#1a1a1a" stroke={accent} strokeWidth="1.5"/>
      <circle cx="40" cy="60" r="10" fill={`${accent}20`} stroke={accent} strokeWidth="1"/>
      <ellipse cx="80" cy="60" rx="22" ry="28" fill="#1a1a1a" stroke={accent} strokeWidth="1.5"/>
      <circle cx="80" cy="60" r="10" fill={`${accent}20`} stroke={accent} strokeWidth="1"/>
    </svg>
  )
  if (category === 'Hi-Fi') return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
      <rect x="20" y="15" width="80" height="90" rx="6" fill="#1a1a1a" stroke={accent} strokeWidth="1.5"/>
      <circle cx="60" cy="65" r="28" fill="#111" stroke={accent} strokeWidth="1.5"/>
      <circle cx="60" cy="65" r="16" fill={`${accent}15`} stroke={accent} strokeWidth="1"/>
      <circle cx="60" cy="65" r="5" fill={accent}/>
      <rect x="36" y="25" width="48" height="18" rx="3" fill="#111" stroke={`${accent}50`} strokeWidth="1"/>
    </svg>
  )
  return (
    <svg width="140" height="120" viewBox="0 0 180 160" fill="none">
      <path d="M30 95 C30 50 150 50 150 95" stroke={accent} strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <rect x="10" y="88" width="36" height="52" rx="12" fill="#1a1a1a" stroke={accent} strokeWidth="1.5"/>
      <circle cx="28" cy="114" r="6" fill={`${accent}20`} stroke={accent} strokeWidth="1"/>
      <rect x="134" y="88" width="36" height="52" rx="12" fill="#1a1a1a" stroke={accent} strokeWidth="1.5"/>
      <circle cx="152" cy="114" r="6" fill={`${accent}20`} stroke={accent} strokeWidth="1"/>
    </svg>
  )
}

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="gallery" className="bg-[#0a0a0a] py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={ref}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">The Collection</p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[#f0ece4]">Every Form.<br />Every Function.</h2>
          </div>
          <p className="text-[#8a8580] max-w-xs leading-relaxed">Six product lines. One obsession with sound.</p>
        </motion.div>

        {/* AI-generated featured banner */}
        <motion.div
          className="relative overflow-hidden mb-px"
          style={{ height: 'clamp(240px, 35vw, 480px)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: '-10%' }}
        >
          <img
            src={FEATURED_IMG}
            alt="SONARA S1 – AI generated product render"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.2) 50%, transparent 100%)' }} />
          <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-16">
            <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-3">Hero Model</p>
            <h3 className="font-display text-3xl md:text-5xl font-bold text-[#f0ece4] mb-2">SONARA S1</h3>
            <p className="text-[#8a8580] text-sm md:text-base max-w-xs mb-6">The flagship over-ear. Engineered for silence. Built to last.</p>
            <motion.button
              className="self-start px-6 py-3 bg-[#c8a96e] text-[#0a0a0a] text-xs tracking-[0.2em] uppercase font-bold"
              whileHover={{ scale: 1.04, backgroundColor: '#e8c98e' }}
              whileTap={{ scale: 0.97 }}
            >
              Shop Now — €449
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-px bg-[rgba(255,255,255,0.04)]">
          {PRODUCTS.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
