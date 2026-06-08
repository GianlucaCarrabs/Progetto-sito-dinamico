import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const MILESTONES = [
  { year: '2012', title: 'Founded in Stockholm', desc: 'Two audio engineers leave Bose to start SONARA in a garage in Södermalm.' },
  { year: '2015', title: 'First Driver Patent', desc: 'Bio-cellulose driver technology patented. Industry press calls it "a leap forward in consumer audio."' },
  { year: '2018', title: 'S1 Launch', desc: 'The S1 Over-Ear ships to 40 countries in 48 hours. 30,000 units sell in the first week.' },
  { year: '2021', title: 'Global Flagship Stores', desc: 'SONARA opens flagship locations in Tokyo, London, New York and Dubai.' },
  { year: '2024', title: '5 Million Listeners', desc: 'SONARA reaches 5 million active users worldwide. The movement grows.' },
]

export default function Story() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-28 pb-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#8a8580] hover:text-[#c8a96e] transition-colors mb-12">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#c8a96e] mb-4">Our Story</p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-[#f0ece4] mb-8 leading-[0.95]">
            Sound is<br />our language.
          </h1>
          <p className="text-lg text-[#8a8580] leading-relaxed max-w-2xl mb-20">
            SONARA was born from an obsession with how music should feel. Not just sound — but feel. We believe the best audio products disappear, leaving only the music.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[rgba(255,255,255,0.06)]" />
          <div className="space-y-16 pl-12">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                className="relative"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="absolute -left-12 top-1.5 w-3 h-3 rounded-full bg-[#c8a96e]" style={{ left: -13 }} />
                <span className="font-display text-4xl font-bold text-gradient block mb-2">{m.year}</span>
                <h3 className="text-xl font-bold text-[#f0ece4] mb-2">{m.title}</h3>
                <p className="text-[#8a8580] leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
